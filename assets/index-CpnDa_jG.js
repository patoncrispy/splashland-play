(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={oceanRadius:10,maxPixelRatio:2,spotCount:24,seas:{keyboard:{wide:1,deep:1,places:24},upright:{wide:.36,deep:.68,places:8},sideways:{wide:.8,deep:.34,places:8}},phoneTilt:{upright:46,sideways:40},spotSpread:8.3,neighbourReach:.6,joinClearance:.18,islandMost:4,leftoverReach:.75,takesAfter:.5,nearbyReach:.12,placesASecond:2,fullShare:.75,reachStep:1.3,phoneReachStep:1.45,phoneNewSpots:6,newSpots:10,newSpotsAt:.9,ringTries:40,popSeconds:1,popOver:.8,squash:.85,bounce:{cheerSeconds:1.4,cheerHeight:.4,hopSeconds:.6,bobSeconds:1.3,bobHeight:.25,bobGive:.05,perk:.12,perkMost:2,perkSeconds:1.5,cheers:1,crowd:2,neighbourRest:1},splashes:{dropsEvery:.9,ringRoom:6,ringEvery:.9,drops:5,fewDrops:2,dabSpeed:.6},joinSpreadSeconds:1.4,crossSeconds:2.5,windmillSpeed:.1,windmillWindSpeed:.35,windmillCheerSpeed:.45,visitors:{most:1,restSeconds:5},phoneVisitors:{birdSize:.7,planeSize:.8,flockSize:.75,flock:4},visitorPopSeconds:.45,visitorSeconds:{birds:9,boat:11,plane:11,ducks:10},palmKeys:4,palmSeconds:.15,palmGapSeconds:14,flockWaits:{calm:1.2,most:2},visitorWaits:{calm:.6,most:2},flockSeconds:7,seaLife:{most:{keyboard:4,phone:2},offshore:.06,things:{pads:.08,gull:.065,buoy:.055},animals:{fish:.065,turtle:.095,seal:.08,whale:.14},aside:.14,lane:.1,near:.35,whaleEvery:5,further:.3,riseSeconds:1,sinkSeconds:.5},maxEffects:40,maxVoices:4,calmNotes:3,gentleNote:.5,callGapSeconds:.3,mashingCallGapSeconds:2.5,tune:{chordSeconds:{calm:.5,mashing:4},restSeconds:4,phraseSeconds:1.5,quickSeconds:.25,clearly:.05,lowest:57,highest:81},masterVolume:.65,pointerHideSeconds:3,sea:{rings:34,fewRings:22},ripples:{cells:96,fewCells:64,speed:.47,fadeSeconds:5.5,maxHeight:.022,landRising:.6,raindrop:.008},foam:{streaks:40},toys:{radius:.06,fromRim:.09,reach:.35,glide:.3,glideSeconds:1,fastest:.3,carried:.25,hopSeconds:1.8},tilt:{least:.1,most:.6,softSeconds:.4,levelSeconds:6},wind:{breezeLeast:.2,breezeMost:.4,gust:.4,gustSpeed:.6,gustEveryLeast:10,gustEveryMost:20,puff:.6,puffSpeed:1.2,puffSeconds:2,swipe:.4,swipeSeconds:3,tilt:.2,treeLean:.6,current:.1},swipe:{step:.08,fullSpeed:2,sweepKeys:4,sweepLeast:.1,sweepMost:.5,sweepTravel:.4,sweepSteady:.9,sweepNarrow:.4},detail:{slowest:45,helps:1.15,nearly:.85,judgeSeconds:2,settleSeconds:3,tryAfterSeconds:30,pauseSeconds:.5,sharpness:.75},clouds:{skies:{round:{count:3,widthLeast:3.5,widthMost:4.5,up:4.6,fromRim:.28,side:.72,back:-.46,fading:.16},upright:{count:2,widthLeast:2.3,widthMost:2.8,up:4.3,fromRim:.2,side:.23,back:-.16,fading:.12},sideways:{count:2,widthLeast:2.3,widthMost:2.8,up:4.3,fromRim:.14,side:.52,back:.1,fading:.07}},speed:1.35,rainSeconds:3,leftAfterRain:.35,enoughToRain:.6,refillSeconds:20,generous:1.25,slideMost:.75,slideAlong:.25,slideAll:.5,slideHeld:3},rainbow:{stays:5,every:30}},t=new URL(`60.56-D6lpaSEx.mp3`,import.meta.url).href,n=new URL(`63.55-CM6UWfYl.mp3`,import.meta.url).href,r=new URL(`65.40-84q3keYr.mp3`,import.meta.url).href,i=new URL(`70.52-DlXMlBh6.mp3`,import.meta.url).href,a=new URL(`75.34-Cyu5apSd.mp3`,import.meta.url).href,o=new URL(`77.28-BnQYiIOW.mp3`,import.meta.url).href,s=new URL(`60.01-WSAN9h-2.mp3`,import.meta.url).href,c=new URL(`64.01-DPgLst2d.mp3`,import.meta.url).href,l=new URL(`71.00-57v4CkZE.mp3`,import.meta.url).href,u=new URL(`74.00-W1YGjf1Z.mp3`,import.meta.url).href,d=new URL(`77.00-9yf-DCQ-.mp3`,import.meta.url).href,f=new URL(`81.00-tA3BFYmB.mp3`,import.meta.url).href,p=Object.assign({"./recordings/kalimba/60.56.mp3":t,"./recordings/kalimba/63.55.mp3":n,"./recordings/kalimba/65.40.mp3":r,"./recordings/kalimba/70.52.mp3":i,"./recordings/kalimba/75.34.mp3":a,"./recordings/kalimba/77.28.mp3":o,"./recordings/vibraphone/60.01.mp3":s,"./recordings/vibraphone/64.01.mp3":c,"./recordings/vibraphone/71.00.mp3":l,"./recordings/vibraphone/74.00.mp3":u,"./recordings/vibraphone/77.00.mp3":d,"./recordings/vibraphone/81.00.mp3":f}),m=.004;async function h(e){let t={vibraphone:[],kalimba:[]};return await Promise.all(Object.entries(p).map(async([n,r])=>{let[i,a]=n.split(`/`).slice(-2),o=await fetch(r);if(!o.ok)throw Error(`${r}: ${o.status}`);let s=await e.decodeAudioData(await o.arrayBuffer());t[i].push({midi:parseFloat(a),buffer:s,from:function(e){let t=e.getChannelData(0).findIndex(e=>Math.abs(e)>m);return Math.max(0,t/e.sampleRate-.004)}(s)})})),t}function g(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var _={vibraphone:2,kalimba:.8},v=(e,t)=>[1,6,11].includes(Math.abs(e-t)%12),y=[0,2,3,5],b=[0,2,4,7,9],x=b.length,S=e=>(e%x+x)%x,C={rungs:[0,2,3]},w={rungs:[4,0,2]},T={rungs:[2,4,0],bends:[2,1]},E={rungs:[3,0,1],bends:[0,-1]},D=(e,{bends:t})=>12*Math.floor(e/x)+b[S(e)]+(t?.[0]===S(e)?t[1]:0),O=(e,t)=>t.rungs.includes(S(e)),k=(e,t)=>O(e,t)&&O(e,C)&&t.bends?.[0]!==S(e),A={at:[0,-1,0,-1,0,-1],arpeggio:!0},j=[{at:[0,1,2,3,2,1],arpeggio:!0},{at:[2,1,0,1,2,3],arpeggio:!0},{at:[2,3,1,2,0,1]},{at:[0,1,2,1,0,1],arpeggio:!0}],M=[{at:[0,2,4,3,2]},{at:[0,1,3,2]},{at:[0,3,2,1,2]}],N=[{at:[2,4,5,3]},{at:[2,1,3,4,3]},{at:[3,1,2,4,3]},{at:[2,3,5,4,3]}],P=({at:e})=>({at:[...e].reverse()}),F={harmony:()=>[C,w,T,E].map(e=>({shape:A,over:e,lands:e})),arpeggios:()=>[C,w,T,E].map((e,t)=>({shape:j[t],over:e,lands:e})),themes(e){let t=t=>t.splice(Math.floor(e()*t.length),1)[0],n=[...N],[r,i,a]=[t([...M]),t(n),t(n)];return[{shape:r,over:C,lands:C},{shape:r,over:T,lands:C,home:!0},{shape:i,over:w,lands:E},{shape:P(r),over:C,lands:C,home:!0},{shape:a,over:T,lands:C},{shape:r,over:w,lands:C,home:!0},{shape:P(i),over:T,lands:E}]}},ee=7,te=.85,ne=.5,re=[.4,.36,.32],ie=[.5,1.5,2],ae={usual:.6,least:.4,most:.65},oe={3:0,4:0,8:0,9:0,7:1,0:1.5,5:2.5},se={0:0,7:.4,3:1,4:1,8:1,9:1,5:2.5},ce=e=>e.reduce((e,t)=>e+t,0)/e.length,le=(e,t)=>e.map(e=>({thing:e,cost:t(e)})).reduce((e,t)=>t.cost<e.cost?t:e).thing,ue=(e,t)=>le(e,e=>Math.abs(e-t)),de=(e,t)=>t-1-Math.abs(t-1-Math.abs(e)%(2*t-2));function fe(t,n=`themes`){let{chordSeconds:r,restSeconds:i,phraseSeconds:a,quickSeconds:o,clearly:s,lowest:c,highest:l}=e.tune,u=g(t),d=y[Math.floor(u()*y.length)],f=F[n](u),p=n===`themes`,m=Array.from({length:60},(e,t)=>t).filter(e=>[C,T,E].every(t=>d+D(e,t)>=c&&d+D(e,t)<=l)),[h,v]=[m[0],m.at(-1)],b=C,w=0,A=-1,j=0,M=0,N={now:-1/0,height:0,rung:0},P=[],fe=1/0,pe=0,me=ae.usual,he=[],ge=e=>d+D(e,b),_e=({at:e,arpeggio:t},n,r)=>{let i=t?m.filter(e=>O(e,b)):m;return i[de(i.indexOf(ue(i,n))+e[r],i.length)]},ve=({shape:e},t,n)=>le(m.filter(t=>e.arpeggio||e.at.every(e=>t+e>=h&&t+e<=v)),r=>{let i=e.at.map((t,n)=>_e(e,r,n)),a=i[0]-N.rung,o=a===0||n!==0&&Math.sign(a)!==Math.sign(n);return(ce(i)-t)**2/2+(p&&S(r)!==0?2:0)+(p&&!O(i[0],b)?1:0)+(o?4:0)}),ye=(e,t)=>{let n=t=>Math.abs(ge(t)-ge(e)),r=t?se:oe,i=P.at(-1)?.rung??e;return le(m.filter(e=>n(e)>2&&n(e)%12 in r),a=>{let o=Math.sign(a-i),s=o===0?2.1:(o===Math.sign(e-N.rung)?.6:0)+.8*Math.max(0,Math.abs(a-i)-2);return r[n(a)%12]+s+(O(a,b)?0:2)+ +(a===N.rung)+(t&&a<e?.5:0)+.3*u()})},be=({shape:e,home:t},n)=>{let r=t?[N.rung,n]:[...e.at.slice(0,3)].reverse(),i=le(Array.from({length:13},(e,t)=>r.map(e=>e+x*(t-1))).filter(e=>e.every(e=>e>=h&&e<=v)),e=>Math.abs(ce(e)-n)+(t&&e[1]===n?6:0)),a=ue(m.filter(e=>O(e,b)&&e!==i[1]),i[0]),o=i.length>2?i[1]:a;return[a,...i.slice(1,-1),ue(m.filter(e=>k(e,b)&&e!==o),i.at(-1))]},xe=e=>{let t=e-N.now>i?C:b;return t.rungs.map(e=>(d+D(e,t)+12)%12)};return{key:d,chord:xe,climb(e,t,n,r=!1){r&&(w=n+_.vibraphone);let i=xe(n);return Array.from({length:12*t},(t,n)=>e+n).filter(e=>i.includes(e%12)).slice(0,t)},press({u:t,v:n},c){let l=c-N.now,u=l===1/0,d=l<=a,g=l<o,_=t*te+(1-n)*.15000000000000002,y=h+_*(v-h),T=u||Math.abs(_-N.height)<s?0:_-N.height;he=he.filter(e=>e>c-1).concat(c),P=P.filter(e=>e.from<=c).slice(-1);let E=he.length<=e.calmNotes;d&&!g&&(me=Math.min(ae.most,Math.max(ae.least,(me+l)/2)));let D=l>i,F=c>fe;pe=F?1:pe+1,D&&(A=-1,b=C,w=c);let oe=D||F||j===f[A].shape.at.length;oe&&(A=(A+1)%f.length,j=0);let se=f[A],ce=p&&j===se.shape.at.length-1,le=g?3:T?(ce?3:2)+Math.floor(Math.abs(T)/.35):oe?x:3,de=m.filter(e=>(T>0?e>N.rung:T<0?e<N.rung:e!==N.rung)&&(!d||Math.abs(e-N.rung)<=le)),xe=ce?de.some(e=>k(e,se.lands))?se.lands:C:se.over;xe!==b&&de.length>0&&c-w>=(E?r.calm:r.mashing)&&(b=xe,w=c),(oe||!d&&T)&&(M=ve(se,y,T));let Se=_e(se.shape,M,j),I=T||(!u&&Math.abs(y-N.rung)>3?y-N.rung:0),Ce=I===0||!g&&Math.sign(Se-N.rung)===Math.sign(I)&&(oe||(Se-y)*Math.sign(I)<3),we=Ce?Se:I>0?Math.max(N.rung+1,y):Math.min(N.rung-1,y),Te=ue([ce&&se.home?de.filter(e=>k(e,b)&&S(e)===0):[],ce?de.filter(e=>k(e,b)):[],g?de.filter(e=>O(e,b)&&Math.abs(ge(e)-ge(N.rung))<=ee):[],ce||oe||g?de.filter(e=>O(e,b)):[],de,[N.rung]].find(e=>e.length>0),we);Ce||(M+=Te-Se);let L=[{instrument:`vibraphone`,midi:ge(Te),after:0,share:1}],Ee=(e,t,n)=>{P.push({rung:e,from:c+t}),L.push({instrument:`kalimba`,midi:ge(e),after:t,share:n})},R=ce&&!se.home&&E;(E?!p||ce||j%2==0:j===0)&&!R&&!g&&Ee(ye(Te,ce),0,ne),p&&E&&!g&&(ce?be(se,Te).forEach((e,t,{length:n})=>Ee(e,me*ie[t+ie.length-n],re[t])):pe>=3&&!k(Te,b)&&Ee(ue(m.filter(e=>k(e,b)),Te),me*ie[1],re[0]));let z=L.at(-1).after;return fe=z>0?c+z:1/0,N={now:c,height:_,rung:Te},j++,L}}}var pe=[523.3,587.3,659.3,784,880,1046.5],me=24,he={swells:.02,dies:.02,seconds:.13};function ge(e){let t=0;for(let n of e)t=Math.max(t,Math.abs(n));return e.map(e=>e/t)}function _e(e){let t=g(1),n=Math.floor(e/8),r=new Float32Array(e+n),i=0;for(let e=0;e<r.length;e++)r[e]=i=i*.94+(t()*2-1)*.06;let a=r.slice(0,e);for(let t=0;t<n;t++){let i=t/n;a[t]=r[t]*Math.sqrt(i)+r[e+t]*Math.sqrt(1-i)}return ge(a)}function ve(e,t){let n=g(2),r=new Float32Array(e),i=Math.round(e/t*me);for(let a=0;a<i;a++){let o=Math.floor((a+n())/i*e),s=pe[Math.floor(n()*pe.length)],c=.25+.75*n()**2;for(let n=0;n<he.seconds*t&&o+n<e;n++){let e=n/t,i=Math.sin(Math.PI/2*Math.min(1,e/he.swells))**2*Math.exp(-e/he.dies);r[o+n]+=c*i*Math.sin(2*Math.PI*s*(e+e*e*2))}}for(let t=0;t<e;t++){let n=t/e;r[t]*=Math.min(1,n/.2)*Math.min(1,(1-n)/.35)}return ge(r)}var ye=[`along`,`extra`,`note`],be=.32,xe=.6,Se={vibraphone:{recorded:1.36,madeUp:.18,overtones:[1,.12],left:.35},kalimba:{recorded:1.4,madeUp:.35,overtones:[1,.06],left:.1}},I=.05,Ce={vibraphone:.018,kalimba:.055},we=.045,Te=.35,L=.06,Ee={from:60,apart:.11,swell:.07,ring:1.5,volume:.13},R={from:55,apart:.3,swell:.3,ring:2.2,volume:.1},z={from:69,volume:.22,below:.6,ring:2},et={seconds:1.1,rise:.25,fall:.75,mouth:[300,620],volume:.13},tt={seconds:7.6,rise:2,fall:3.2,mouth:[350,650],volume:.11},nt=1,rt=.045,it=be/18,at=12,ot=.2,st=.1,ct=.8,lt=350,ut=8,dt=.07,ft={sheep:{from:60,sings:[[0,0,-1],[.14,0,0],[.55,0,0],[.85,0,-1.5]],overtones:[1,.7,.6,.45,.25,.1],mouth:[600,1300],wobble:[6,.4],volume:.055},goat:{from:67,sings:[[0,0,-1.5],[.1,0,0],[.35,0,0],[.55,0,-1]],overtones:[1,.8,.5,.2],mouth:[800,1500],wobble:[9,.45],volume:.042},cow:{from:45,sings:[[0,0,-3],[.35,0,0],[.85,0,0],[1.25,0,-3]],overtones:[1,.9,.6,.4,.25,.1],mouth:[220,700],volume:.105},person:{from:67,sings:[[0,0,0],[.18,0,0],[.26,1,0],[.55,1,0]],overtones:[1,.2,.1],mouth:[800,1400],volume:.03}},pt=.18,mt={from:60,sings:[[0,0,-4],[.22,0,0],[.38,1,0],[.6,1,0]],overtones:[1,.12],mouth:[350,900],volume:.034},ht={birds:{from:84,sings:[[0,0,-2],[.08,1,0],[.17,0,0],[.24,0,-2],[.32,1,0],[.45,0,0]],overtones:[1],mouth:[2e3,2e3],wobble:[4.5,1],volume:.032},ducks:{from:62,sings:[[0,0,-1],[.08,0,0],[.22,0,-2],[.32,0,0],[.5,0,-2]],overtones:[.6,1,.9,.5,.15],mouth:[700,1300],wobble:[4.2,1],volume:.05},plane:{from:55,sings:[[0,0,0],[.6,1,0],[1.7,2,0]],overtones:[1,.3,.12],mouth:[450,800],wobble:[6,.25],volume:.055},boat:{from:57,sings:[[0,0,-1],[.1,0,0],[.32,0,0],[.42,1,0],[.75,1,0]],overtones:[1,.6,.45,.25,.1],mouth:[380,750],wobble:[2.8,1],volume:.06},fish:mt,turtle:mt,seal:mt,whale:mt},gt={from:72,sings:[[0,0,0],[.6,1,0],[1.7,2,0]],overtones:[1,.1],mouth:[500,1200],wobble:[8,.8],volume:.03},_t=e=>440*2**((e-69)/12),vt=15,yt=(e,t)=>e.map((e,n)=>[e,t+n]),bt=e=>[...e].map(e=>`Key${e}`),xt=[0,.1,.325,.55,.775,1],St=[[[`Escape`,.5],...yt([`F1`,`F2`,`F3`,`F4`],2.5),...yt([`F5`,`F6`,`F7`,`F8`],7),...yt([`F9`,`F10`,`F11`,`F12`],11.5)],[[`Backquote`,.5],...yt([...`1234567890`].map(e=>`Digit${e}`),1.5),[`Minus`,11.5],[`Equal`,12.5],[`Backspace`,14]],[[`Tab`,.75],...yt(bt(`QWERTYUIOP`),2),[`BracketLeft`,12],[`BracketRight`,13],[`Backslash`,14.25]],[[`CapsLock`,.9],...yt(bt(`ASDFGHJKL`),2.25),[`Semicolon`,11.25],[`Quote`,12.25],[`Enter`,13.9]],[[`ShiftLeft`,1.1],[`IntlBackslash`,1.75],...yt(bt(`ZXCVBNM`),2.75),[`Comma`,9.75],[`Period`,10.75],[`Slash`,11.75],[`ShiftRight`,13.6]],[[`ControlLeft`,.6],[`MetaLeft`,1.9],[`AltLeft`,3.1],[`Space`,6.9],[`AltRight`,10.6],[`MetaRight`,11.9],[`ContextMenu`,13.1],[`ControlRight`,14.4]]],Ct=new Map(Object.entries({PrintScreen:{u:.82,v:0},ScrollLock:{u:.86,v:0},Pause:{u:.9,v:0},Insert:{u:.82,v:.2},Home:{u:.86,v:.2},PageUp:{u:.9,v:.2},Delete:{u:.82,v:.4},End:{u:.86,v:.4},PageDown:{u:.9,v:.4},ArrowUp:{u:.86,v:.8},ArrowLeft:{u:.82,v:1},ArrowDown:{u:.86,v:1},ArrowRight:{u:.9,v:1},NumLock:{u:.88,v:.2},NumpadDivide:{u:.92,v:.2},NumpadMultiply:{u:.96,v:.2},NumpadSubtract:{u:1,v:.2},Numpad7:{u:.88,v:.4},Numpad8:{u:.92,v:.4},Numpad9:{u:.96,v:.4},NumpadAdd:{u:1,v:.5},Numpad4:{u:.88,v:.6},Numpad5:{u:.92,v:.6},Numpad6:{u:.96,v:.6},Numpad1:{u:.88,v:.8},Numpad2:{u:.92,v:.8},Numpad3:{u:.96,v:.8},NumpadEnter:{u:1,v:.9},Numpad0:{u:.9,v:1},NumpadDecimal:{u:.96,v:1}}));St.forEach((e,t)=>{for(let[n,r]of e)Ct.set(n,{u:r/vt,v:xt[t]})}),St.flat().map(([e])=>e);function wt(e){let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;let n=/^(Audio|Media|Brightness)/.test(e)?0:Math.floor(t/1e3)%1e3/999;return{u:t%1e3/999,v:n}}function Tt(e,t){let n=new Set,r=e=>{var r;e.preventDefault(),e.repeat||(n.add(e.code),t({kind:`poke`,id:e.code,place:(r=e.code,Ct.get(r)??wt(r))}))},i=e=>{e.preventDefault(),n.delete(e.code)&&t({kind:`release`,id:e.code})},a=()=>{for(let e of n)t({kind:`release`,id:e});n.clear()};return e.addEventListener(`keydown`,r),e.addEventListener(`keyup`,i),e.addEventListener(`blur`,a),()=>{a(),e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i),e.removeEventListener(`blur`,a)}}var Et=.1,en=Math.PI/180;function tn(){let t=e.tilt,n=null,r={dx:0,dz:0},i=r,a=r,o=0,s=(e,t,n,r)=>{let i=1-Math.exp(-n/r);return{dx:e.dx+(t.dx-e.dx)*i,dz:e.dz+(t.dz-e.dz)*i}};return{turned(e){n||(r=i=a=e),n=e},swiped(){o=e.wind.swipeSeconds},update(e){if(!n)return null;let c=Math.min(e,Et);o-=c,r=s(r,n,c,t.levelSeconds),i=s(i,n,c,t.softSeconds),a=s(a,i,c,t.softSeconds);let[l,u]=[a.dx-r.dx,a.dz-r.dz],d=Math.min(1,(Math.hypot(l,u)-t.least)/(t.most-t.least));return o>0||d<=0?null:{dx:l,dz:u,strength:d}}}}function nn(e,t,n,r=()=>{}){let i=new Set,a=e=>{if(e.pointerType===`mouse`)return;let a=`touch-${e.pointerId}`;i.add(a),n({kind:`poke`,id:a,place:t(e.clientX,e.clientY)}),r(`start`,a,e.clientX,e.clientY,e.timeStamp/1e3)},o=e=>{let t=`touch-${e.pointerId}`;i.has(t)&&r(`move`,t,e.clientX,e.clientY,e.timeStamp/1e3)},s=e=>{let t=`touch-${e.pointerId}`;i.delete(t)&&(n({kind:`release`,id:t}),r(`end`,t,e.clientX,e.clientY,e.timeStamp/1e3))},c=e=>e.preventDefault();return e.addEventListener(`pointerdown`,a),e.addEventListener(`pointermove`,o),e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`touchstart`,c,{passive:!1}),()=>{for(let e of i)n({kind:`release`,id:e});i.clear(),e.removeEventListener(`pointerdown`,a),e.removeEventListener(`pointermove`,o),e.removeEventListener(`pointerup`,s),e.removeEventListener(`pointercancel`,s),e.removeEventListener(`touchstart`,c)}}var rn=1e3,an=1001,on=1002,sn=1003,cn=1004,ln=1005,un=1006,dn=1007,fn=1008,pn=1009,mn=1010,hn=1011,gn=1012,_n=1013,vn=1014,yn=1015,bn=1016,xn=1017,Sn=1018,Cn=1020,wn=35902,Tn=35899,En=1021,er=1022,tr=1023,nr=1026,rr=1027,ir=1028,ar=1029,or=1030,sr=1031,cr=1033,lr=33776,ur=33777,dr=33778,fr=33779,pr=35840,mr=35841,hr=35842,gr=35843,_r=36196,vr=37492,yr=37496,br=37488,xr=37489,Sr=37490,Cr=37491,wr=37808,Tr=37809,Er=37810,ei=37811,ti=37812,ni=37813,ri=37814,ii=37815,ai=37816,oi=37817,si=37818,ci=37819,li=37820,ui=37821,di=36492,fi=36494,pi=36495,mi=36283,hi=36284,gi=36285,_i=36286,vi=2300,yi=2301,bi=2302,xi=2303,Si=2400,Ci=2401,wi=2402,Ti=3200,Ei=`srgb`,ea=`srgb-linear`,ta=`linear`,na=`srgb`,ra=7680,ia=35044,aa=35048,oa=2e3;function sa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ca(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function la(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ua(){let e=la(`canvas`);return e.style.display=`block`,e}var da={};function fa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pa(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=pa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=pa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ma(...e){let t=e.join(` `);t in da||(da[t]=!0,B(...e))}function ha(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ga={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_a=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},va=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ya=1234567,ba=Math.PI/180,xa=180/Math.PI;function Sa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(va[e&255]+va[e>>8&255]+va[e>>16&255]+va[e>>24&255]+`-`+va[t&255]+va[t>>8&255]+`-`+va[t>>16&15|64]+va[t>>24&255]+`-`+va[n&63|128]+va[n>>8&255]+`-`+va[n>>16&255]+va[n>>24&255]+va[r&255]+va[r>>8&255]+va[r>>16&255]+va[r>>24&255]).toLowerCase()}function Ca(e,t,n){return Math.max(t,Math.min(n,e))}function wa(e,t){return(e%t+t)%t}function Ta(e,t,n){return(1-n)*e+n*t}function Ea(e){return 2**Math.floor(Math.log2(e))}function eo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function to(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function no(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ro={DEG2RAD:ba,RAD2DEG:xa,generateUUID:Sa,clamp:Ca,euclideanModulo:wa,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ta,damp:function(e,t,n,r){return Ta(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wa(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ya=e);let t=ya+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ba},radToDeg:function(e){return e*xa},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Ea,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:no,denormalize:to},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ca(this.x,e.x,t.x),this.y=Ca(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ca(this.x,e,t),this.y=Ca(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ca(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},io=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ca(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ca(this.x,e.x,t.x),this.y=Ca(this.y,e.y,t.y),this.z=Ca(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ca(this.x,e,t),this.y=Ca(this.y,e,t),this.z=Ca(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ca(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ao=new U,oo=new io,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ma(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(so.makeScale(e,t)),this}rotate(e){return ma(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(so.makeRotation(-e)),this}translate(e,t){return ma(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},so=new W,co=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lo=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),uo=function(){let e={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fo(e.r),e.g=fo(e.g),e.b=fo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=po(e.r),e.g=po(e.g),e.b=po(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ta:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ea]:{primaries:t,whitePoint:r,transfer:ta,toXYZ:co,fromXYZ:lo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:t,whitePoint:r,transfer:na,toXYZ:co,fromXYZ:lo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),e}();function fo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function po(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mo,ho=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mo===void 0&&(mo=la(`canvas`)),mo.width=e.width,mo.height=e.height;let t=mo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=la(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fo(t[e]/255)*255):t[e]=fo(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},go=0,_o=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=Sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vo(r[t].image)):e.push(vo(r[t]))}else e=vo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ho.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var yo=0,bo=new U,xo=class e extends _a{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=an,i=an,a=un,o=fn,s=tr,c=pn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=Sa(),this.name=``,this.source=new _o(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x-=Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case on:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y-=Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case on:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xo.DEFAULT_IMAGE=null,xo.DEFAULT_MAPPING=300,xo.DEFAULT_ANISOTROPY=1;var So=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ca(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ca(this.x,e.x,t.x),this.y=Ca(this.y,e.y,t.y),this.z=Ca(this.z,e.z,t.z),this.w=Ca(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ca(this.x,e,t),this.y=Ca(this.y,e,t),this.z=Ca(this.z,e,t),this.w=Ca(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends _a{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new So(0,0,e,t),this.scissorTest=!1,this.viewport=new So(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _o(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wo=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},To=class extends xo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Eo=class extends xo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},es=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),i=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rs,e,is)}lookAt(e,t,n){let r=this.elements;return ss.subVectors(e,t),ss.lengthSq()===0&&(ss.z=1),ss.normalize(),as.crossVectors(n,ss),as.lengthSq()===0&&(Math.abs(n.z)===1?ss.x+=1e-4:ss.z+=1e-4,ss.normalize(),as.crossVectors(n,ss)),as.normalize(),os.crossVectors(ss,as),r[0]=as.x,r[4]=os.x,r[8]=ss.x,r[1]=as.y,r[5]=os.y,r[9]=ss.y,r[2]=as.z,r[6]=os.z,r[10]=ss.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ts.set(r[0],r[1],r[2]).length(),o=ts.set(r[4],r[5],r[6]).length(),s=ts.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ns.copy(this);let c=1/a,l=1/o,u=1/s;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=l,ns.elements[5]*=l,ns.elements[6]*=l,ns.elements[8]*=u,ns.elements[9]*=u,ns.elements[10]*=u,t.setFromRotationMatrix(ns),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=oa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=oa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new U,ns=new es,rs=new U(0,0,0),is=new U(1,1,1),as=new U,os=new U,ss=new U,cs=new es,ls=new io,us=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ca(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ca(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ca(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ca(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ca(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ca(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ls.setFromEuler(this),this.setFromQuaternion(ls,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER=`XYZ`;var ds=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fs=0,ps=new U,ms=new io,hs=new es,gs=new U,_s=new U,vs=new U,ys=new io,bs=new U(1,0,0),xs=new U(0,1,0),Ss=new U(0,0,1),Cs={type:`added`},ws={type:`removed`},Ts={type:`childadded`,child:null},Es={type:`childremoved`,child:null},ec=!0,tc=!0,nc=class e extends _a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fs++}),this.uuid=Sa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new us,r=new io,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new es},normalMatrix:{value:new W}}),this.matrix=new es,this.matrixWorld=new es,this.matrixAutoUpdate=ec,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(bs,e)}rotateY(e){return this.rotateOnAxis(xs,e)}rotateZ(e){return this.rotateOnAxis(Ss,e)}translateOnAxis(e,t){return ps.copy(e).applyQuaternion(this.quaternion),this.position.add(ps.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bs,e)}translateY(e){return this.translateOnAxis(xs,e)}translateZ(e){return this.translateOnAxis(Ss,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gs.copy(e):gs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(_s,gs,this.up):hs.lookAt(gs,_s,this.up),this.quaternion.setFromRotationMatrix(hs),r&&(hs.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(hs),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cs),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ws),Es.child=e,this.dispatchEvent(Es),Es.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cs),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,vs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,ys,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ma(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ma(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ma(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ma(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tc=e}};nc.DEFAULT_UP=new U(0,1,0);var rc=class extends nc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ic={type:`move`},ac=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ic)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sc={h:0,s:0,l:0},cc={h:0,s:0,l:0};function lc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,uo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=uo.workingColorSpace){return this.r=e,this.g=t,this.b=n,uo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=uo.workingColorSpace){if(e=wa(e,1),t=Ca(t,0,1),n=Ca(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lc(i,r,e+1/3),this.g=lc(i,r,e),this.b=lc(i,r,e-1/3)}return uo.colorSpaceToWorking(this,r),this}setStyle(e,t=Ei){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ei){let n=oc[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return uo.workingToColorSpace(uc.copy(this),e),Math.round(Ca(uc.r*255,0,255))*65536+Math.round(Ca(uc.g*255,0,255))*256+Math.round(Ca(uc.b*255,0,255))}getHexString(e=Ei){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=uo.workingColorSpace){uo.workingToColorSpace(uc.copy(this),t);let n=uc.r,r=uc.g,i=uc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=uo.workingColorSpace){return uo.workingToColorSpace(uc.copy(this),t),e.r=uc.r,e.g=uc.g,e.b=uc.b,e}getStyle(e=Ei){uo.workingToColorSpace(uc.copy(this),e);let t=uc.r,n=uc.g,r=uc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sc),this.setHSL(sc.h+e,sc.s+t,sc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sc),e.getHSL(cc),sc.s===0&&(sc.h=cc.h),cc.s===0&&(cc.h=sc.h);let n=Ta(sc.h,cc.h,t),r=Ta(sc.s,cc.s,t),i=Ta(sc.l,cc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},uc=new G;G.NAMES=oc;var dc=class extends nc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fc=new U,pc=new U,mc=new U,hc=new U,gc=new U,_c=new U,vc=new U,yc=new U,bc=new U,xc=new U,Sc=new So,Cc=new So,wc=new So,Tc=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fc.subVectors(e,t),r.cross(fc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fc.subVectors(r,t),pc.subVectors(n,t),mc.subVectors(e,t);let a=fc.dot(fc),o=fc.dot(pc),s=fc.dot(mc),c=pc.dot(pc),l=pc.dot(mc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hc)!==null&&hc.x>=0&&hc.y>=0&&hc.x+hc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hc.x),s.addScaledVector(a,hc.y),s.addScaledVector(o,hc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Sc.setScalar(0),Cc.setScalar(0),wc.setScalar(0),Sc.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sc,i.x),a.addScaledVector(Cc,i.y),a.addScaledVector(wc,i.z),a}static isFrontFacing(e,t,n,r){return fc.subVectors(n,t),pc.subVectors(e,t),fc.cross(pc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fc.subVectors(this.c,this.b),pc.subVectors(this.a,this.b),fc.cross(pc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gc.subVectors(r,n),_c.subVectors(i,n),yc.subVectors(e,n);let s=gc.dot(yc),c=_c.dot(yc);if(s<=0&&c<=0)return t.copy(n);bc.subVectors(e,r);let l=gc.dot(bc),u=_c.dot(bc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gc,a);xc.subVectors(e,i);let f=gc.dot(xc),p=_c.dot(xc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_c,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gc,a).addScaledVector(_c,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ec=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tl):tl.fromBufferAttribute(r,t),tl.applyMatrix4(e.matrixWorld),this.expandByPoint(tl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tl),tl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ll),ul.subVectors(this.max,ll),rl.subVectors(e.a,ll),il.subVectors(e.b,ll),al.subVectors(e.c,ll),!ml(pl,rl,il,al,ul)))return!1;ol.subVectors(il,rl),sl.subVectors(al,il),cl.subVectors(rl,al);let t=[0,-ol.z,ol.y,0,-sl.z,sl.y,0,-cl.z,cl.y,ol.z,0,-ol.x,sl.z,0,-sl.x,cl.z,0,-cl.x,-ol.y,ol.x,0,-sl.y,sl.x,0,-cl.y,cl.x,0];return ml(t,rl,il,al,ul)?(dl.crossVectors(ol,sl),t=[dl.x,dl.y,dl.z],ml(t,rl,il,al,ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(el[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),el[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),el[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),el[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),el[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),el[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),el[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),el[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(el)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},el=[new U,new U,new U,new U,new U,new U,new U,new U],tl=new U,nl=new Ec,rl=new U,il=new U,al=new U,ol=new U,sl=new U,cl=new U,ll=new U,ul=new U,dl=new U,fl=new U,pl=[1,0,0,0,1,0,0,0,1];function ml(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fl.fromArray(e,a);let o=i.x*Math.abs(fl.x)+i.y*Math.abs(fl.y)+i.z*Math.abs(fl.z),s=t.dot(fl),c=n.dot(fl),l=r.dot(fl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hl=new U,gl=new H,_l=0,vl=class extends _a{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_l++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e===void 0?void 0:eo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix4(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyNormalMatrix(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.transformDirection(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?to(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?no(e,this.array):Math.round(e*t)}},yl=class extends vl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bl=class extends vl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xl=class extends vl{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sl=new Ec,Cl=new U,wl=new U,Tl=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cl.subVectors(e,this.center);let t=Cl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cl.copy(e.center).add(wl)),this.expandByPoint(Cl.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},El=0,eu=new es,tu=new nc,nu=new U,ru=new Ec,iu=new Ec,au=new U,ou=new U,su=new U,cu=class e extends _a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:El++}),this.uuid=Sa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(sa(e)?bl:yl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return eu.makeRotationFromQuaternion(e),this.applyMatrix4(eu),this}rotateX(e){return eu.makeRotationX(e),this.applyMatrix4(eu),this}rotateY(e){return eu.makeRotationY(e),this.applyMatrix4(eu),this}rotateZ(e){return eu.makeRotationZ(e),this.applyMatrix4(eu),this}translate(e,t,n){return eu.makeTranslation(e,t,n),this.applyMatrix4(eu),this}scale(e,t,n){return eu.makeScale(e,t,n),this.applyMatrix4(eu),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nu).negate(),this.translate(nu.x,nu.y,nu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ec);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ru.setFromBufferAttribute(n),this.morphTargetsRelative?(ou.addVectors(this.boundingBox.min,ru.min),su.addVectors(this.boundingBox.max,ru.max),this.boundingBox.expandByPoint(ou),this.boundingBox.expandByPoint(su)):(this.boundingBox.expandByPoint(ru.min),this.boundingBox.expandByPoint(ru.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ru.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];iu.setFromBufferAttribute(n),this.morphTargetsRelative?(ou.addVectors(ru.min,iu.min),su.addVectors(ru.max,iu.max),ru.expandByPoint(ou),ru.expandByPoint(su)):(ru.expandByPoint(iu.min),ru.expandByPoint(iu.max))}ru.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)au.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(au));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)au.fromBufferAttribute(a,t),o&&(nu.fromBufferAttribute(e,t),au.add(nu)),r=Math.max(r,n.distanceToSquared(au))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)au.fromBufferAttribute(e,t),au.normalize(),e.setXYZ(t,au.x,au.y,au.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vl(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},lu=new U,uu=new U,du=new W,fu=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lu.subVectors(n,t).cross(uu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(lu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||du.getNormalMatrix(e),r=this.coplanarPoint(lu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pu=0,mu=class extends _a{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Sa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hu=new U,gu=new U,_u=new U,vu=new U,yu=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hu.copy(this.origin).addScaledVector(this.direction,t),hu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gu.copy(e).add(t).multiplyScalar(.5),_u.copy(t).sub(e).normalize(),vu.copy(this.origin).sub(gu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_u),o=vu.dot(this.direction),s=-vu.dot(_u),c=vu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gu).addScaledVector(_u,d),f}intersectSphere(e,t){if(e.radius<0)return null;hu.subVectors(e.center,this.origin);let n=hu.dot(this.direction),r=hu.dot(hu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ee*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bu=class extends mu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xu=new es,Su=new yu,Cu=new Tl,wu=new U,Tu=new U,Eu=new U,ed=new U,td=new U,nd=new U,rd=new U,id=new H,ad=new H,od=new H,sd=new So,cd=new So,ld=new U,ud=new U,dd=class extends nc{constructor(e=new cu,t=new bu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sd.fromBufferAttribute(a[e],t),o?cd.addScaledVector(sd,r):cd.addScaledVector(sd.sub(n),r))}n.add(cd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cu.copy(n.boundingSphere),Cu.applyMatrix4(i),Su.copy(e.ray).recast(e.near),Cu.containsPoint(Su.origin)===!1&&(Su.intersectSphere(Cu,wu)===null||Su.origin.distanceToSquared(wu)>(e.far-e.near)**2)||(xu.copy(i).invert(),Su.copy(e.ray).applyMatrix4(xu),(n.boundingBox===null||Su.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Su)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ud.copy(s),ud.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ud);return c<n.near||c>n.far?null:{distance:c,point:ud.clone(),object:e}}function pd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Tu),e.getVertexAttribute(`position`,c,Eu),e.getVertexAttribute(`position`,l,ed);let u=fd(e,t,n,r,Tu,Eu,ed,ld);if(u){let t=new U;Tc.getBarycoord(ld,Tu,Eu,ed,t),i&&(e.getVertexAttribute(`uv`,s,id),e.getVertexAttribute(`uv`,c,ad),e.getVertexAttribute(`uv`,l,od),u.uv=new H().addScaledVector(id,t.x).addScaledVector(ad,t.y).addScaledVector(od,t.z)),a&&(e.getVertexAttribute(`uv1`,s,id),e.getVertexAttribute(`uv1`,c,ad),e.getVertexAttribute(`uv1`,l,od),u.uv1=new H().addScaledVector(id,t.x).addScaledVector(ad,t.y).addScaledVector(od,t.z)),o&&(e.getVertexAttribute(`normal`,s,td),e.getVertexAttribute(`normal`,c,nd),e.getVertexAttribute(`normal`,l,rd),u.normal=new U().addScaledVector(td,t.x).addScaledVector(nd,t.y).addScaledVector(rd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};Tc.getNormal(Tu,Eu,ed,n.normal),u.face=n,u.barycoord=t}return u}var md=class extends xo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=sn,l=sn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hd=class extends vl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gd=new es,_d=new es,vd=[],yd=new Ec,bd=new es,xd=new dd,Sd=new Tl,Cd=class extends dd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ec),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gd),yd.copy(e.boundingBox).applyMatrix4(gd),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gd),Sd.copy(e.boundingSphere).applyMatrix4(gd),this.boundingSphere.union(Sd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xd.geometry=this.geometry,xd.material=this.material,xd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(n),e.ray.intersectsSphere(Sd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gd),_d.multiplyMatrices(n,gd),xd.matrixWorld=_d,xd.raycast(e,vd);for(let e=0,n=vd.length;e<n;e++){let n=vd[e];n.instanceId=i,n.object=this,t.push(n)}vd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new md(new Float32Array(r*this.count),r,this.count,ir,yn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wd=new Tl,Td=new H(.5,.5),Ed=new U,ef=class{constructor(e=new fu,t=new fu,n=new fu,r=new fu,i=new fu,a=new fu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wd)}intersectsSprite(e){return wd.center.set(0,0,0),wd.radius=.7071067811865476+Td.distanceTo(e.center),wd.applyMatrix4(e.matrixWorld),this.intersectsSphere(wd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ed.x=r.normal.x>0?e.max.x:e.min.x,Ed.y=r.normal.y>0?e.max.y:e.min.y,Ed.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ed)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new es,nf=class e{constructor(){this.coordinateSystem=oa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ef),n[e].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ef),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rf=class extends xo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},af=class extends xo{constructor(e,t,n=vn,r,i,a,o=sn,s=sn,c,l=nr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},of=class extends af{constructor(e,t=vn,n=301,r,i,a=sn,o=sn,s,c=nr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sf=class extends xo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cf=class e extends cu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xl(c,3)),this.setAttribute(`normal`,new xl(l,3)),this.setAttribute(`uv`,new xl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lf=class e extends cu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new xl(a,3)),this.setAttribute(`normal`,new xl(o,3)),this.setAttribute(`uv`,new xl(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uf=class e extends cu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xl(u,3)),this.setAttribute(`normal`,new xl(d,3)),this.setAttribute(`uv`,new xl(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},df=class e extends uf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ff=class e extends cu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new xl(i,3)),this.setAttribute(`normal`,new xl(i.slice(),3)),this.setAttribute(`uv`,new xl(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new es;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ca(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ca(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function mf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hf=new U,gf=new U,_f=new mf,vf=new mf,yf=new mf,bf=class extends pf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(gf.subVectors(r[0],r[1]).add(r[0]),c=gf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(hf.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=hf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_f.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),vf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),yf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_f.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),vf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),yf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_f.calc(s),vf.calc(s),yf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Sf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=np(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wf(a,o,n,s,c,l,0),o}function Sf(e,t,n,r,i){let a;if(i===Ep(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cp(i/r|0,e[i],e[i+1],a);return a&&hp(a,a.next)&&(wp(a),a=a.next),a}function Cf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(hp(n,n.next)||mp(n.prev,n,n.next)===0)){if(wp(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&sp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ef(e,r,i,a):Tf(e))t.push(c.i,e.i,l.i),wp(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ep(Cf(e),t),wf(e,t,n,r,i,a,2)):o===2&&tp(e,t,n,r,i,a):wf(Cf(e),t,n,r,i,a,1);break}}}function Tf(e){let t=e.prev,n=e,r=e.next;if(mp(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&fp(i,s,a,c,o,l,m.x,m.y)&&mp(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ef(e,t,n,r){let i=e.prev,a=e,o=e.next;if(mp(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=lp(p,m,t,n,r),v=lp(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fp(s,u,c,d,l,f,y.x,y.y)&&mp(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fp(s,u,c,d,l,f,b.x,b.y)&&mp(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fp(s,u,c,d,l,f,y.x,y.y)&&mp(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fp(s,u,c,d,l,f,b.x,b.y)&&mp(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ep(e,t){let n=e;do{let r=n.prev,i=n.next.next;!hp(r,i)&&gp(r,n,n.next,i)&&bp(r,i)&&bp(i,r)&&(t.push(r.i,n.i,i.i),wp(n),wp(n.next),n=e=i),n=n.next}while(n!==e);return Cf(n)}function tp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&pp(o,e)){let s=Sp(o,e);o=Cf(o,o.next),s=Cf(s,s.next),wf(o,t,n,r,i,a,0),wf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function np(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Sf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(up(o))}i.sort(rp);for(let e=0;e<i.length;e++)n=ip(i[e],n);return n}function rp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ip(e,t){let n=ap(e,t);if(!n)return t;let r=Sp(n,e);return Cf(r,r.next),Cf(n,n.next)}function ap(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(hp(e,n))return n;do{if(hp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&dp(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&op(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function op(e,t){return mp(e.prev,e,t.prev)<0&&mp(t.next,e,e.next)<0}function sp(e,t,n,r){let i=e;do i.z===0&&(i.z=lp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,cp(i)}function cp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function lp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function up(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function dp(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fp(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&dp(e,t,n,r,i,a,o,s)}function pp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yp(e,t)&&(bp(e,t)&&bp(t,e)&&xp(e,t)&&(mp(e.prev,e,t.prev)||mp(e,t.prev,t))||hp(e,t)&&mp(e.prev,e,e.next)>0&&mp(t.prev,t,t.next)>0)}function mp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hp(e,t){return e.x===t.x&&e.y===t.y}function gp(e,t,n,r){let i=vp(mp(e,t,n)),a=vp(mp(e,t,r)),o=vp(mp(n,r,e)),s=vp(mp(n,r,t));return!!(i!==a&&o!==s||i===0&&_p(e,n,t)||a===0&&_p(e,r,t)||o===0&&_p(n,e,r)||s===0&&_p(n,t,r))}function _p(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vp(e){return e>0?1:e<0?-1:0}function yp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function bp(e,t){return mp(e.prev,e,e.next)<0?mp(e,t,e.next)>=0&&mp(e,e.prev,t)>=0:mp(e,t,e.prev)<0||mp(e,e.next,t)<0}function xp(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Sp(e,t){let n=Tp(e.i,e.x,e.y),r=Tp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cp(e,t,n,r){let i=Tp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wp(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Tp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var em=class{static triangulate(e,t,n=2){return xf(e,t,n)}},tm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];nm(e),rm(n,e);let a=e.length;t.forEach(nm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rm(n,t[e]);let o=em.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function nm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var im=class e extends ff{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},am=class e extends cu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xl(p,3)),this.setAttribute(`normal`,new xl(m,3)),this.setAttribute(`uv`,new xl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},om=class e extends cu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new xl(s,3)),this.setAttribute(`normal`,new xl(c,3)),this.setAttribute(`uv`,new xl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},sm=class e extends cu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xl(p,3)),this.setAttribute(`normal`,new xl(m,3)),this.setAttribute(`uv`,new xl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cm=class e extends cu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xl(c,3)),this.setAttribute(`normal`,new xl(l,3)),this.setAttribute(`uv`,new xl(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function lm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dm(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function um(e){let t={};for(let n=0;n<e.length;n++){let r=lm(e[n]);for(let e in r)t[e]=r[e]}return t}function dm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function pm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:uo.workingColorSpace}var mm={clone:lm,merge:um},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_m=class extends mu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lm(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new So().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new es().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vm=class extends _m{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ym=class extends mu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bm=class extends mu{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xm=class extends mu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ti,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sm=class extends mu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Tm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Em=class extends Tm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Si,endingEnd:Si}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ci:i=e,o=2*t-n;break;case wi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ci:a=e,s=2*n-t;break;case wi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eh=class extends Tm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},th=class extends Tm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nh=class extends Tm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ah(n,t,g,y,r);i[p]=rh(x,o,_,b,m)}return i}};function rh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ih(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ah(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ih(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var oh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cm(t,this.TimeBufferType),this.values=Cm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cm(e.times,Array),values:Cm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wm(e.settings)&&(n.settings={inTangents:Cm(e.settings.inTangents,Array),outTangents:Cm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vi:t=this.InterpolantFactoryMethodDiscrete;break;case yi:t=this.InterpolantFactoryMethodLinear;break;case bi:t=this.InterpolantFactoryMethodSmooth;break;case xi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vi;case this.InterpolantFactoryMethodLinear:return yi;case this.InterpolantFactoryMethodSmooth:return bi;case this.InterpolantFactoryMethodBezier:return xi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wm(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wm(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ca(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ch(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}oh.prototype.ValueTypeName=``,oh.prototype.TimeBufferType=Float32Array,oh.prototype.ValueBufferType=Float32Array,oh.prototype.DefaultInterpolation=yi;var lh=class extends oh{constructor(e,t,n){super(e,t,n)}};lh.prototype.ValueTypeName=`bool`,lh.prototype.ValueBufferType=Array,lh.prototype.DefaultInterpolation=vi,lh.prototype.InterpolantFactoryMethodLinear=void 0,lh.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}};uh.prototype.ValueTypeName=`color`;var dh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}};dh.prototype.ValueTypeName=`number`;var fh=class extends Tm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)io.slerpFlat(i,0,a,c-o,a,c,s);return i}},ph=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};ph.prototype.ValueTypeName=`quaternion`,ph.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends oh{constructor(e,t,n){super(e,t,n)}};mh.prototype.ValueTypeName=`string`,mh.prototype.ValueBufferType=Array,mh.prototype.DefaultInterpolation=vi,mh.prototype.InterpolantFactoryMethodLinear=void 0,mh.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}};hh.prototype.ValueTypeName=`vector`;var gh=class extends nc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_h=class extends gh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vh=new es,yh=new U,bh=new U,xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new es,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ef,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new So(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=new U,Ch=new io,wh=new U,Th=class extends nc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new es,this.projectionMatrix=new es,this.projectionMatrixInverse=new es,this.coordinateSystem=oa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sh,Ch,wh),wh.x===1&&wh.y===1&&wh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Ch,wh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sh,Ch,wh),wh.x===1&&wh.y===1&&wh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Ch,wh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Eh=new U,eg=new H,tg=new H,ng=class extends Th{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Eh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Eh.x,Eh.y).multiplyScalar(-e/Eh.z),Eh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Eh.x,Eh.y).multiplyScalar(-e/Eh.z)}getViewSize(e,t){return this.getViewBounds(e,eg,tg),t.subVectors(tg,eg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rg=class extends Th{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ig=class extends xh{constructor(){super(new rg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ag=class extends gh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.target=new nc,this.shadow=new ig}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},og=-90,sg=1,cg=class extends nc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ng(og,sg,e,t);r.layers=this.layers,this.add(r);let i=new ng(og,sg,e,t);i.layers=this.layers,this.add(i);let a=new ng(og,sg,e,t);a.layers=this.layers,this.add(a);let o=new ng(og,sg,e,t);o.layers=this.layers,this.add(o);let s=new ng(og,sg,e,t);s.layers=this.layers,this.add(s);let c=new ng(og,sg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lg=class extends ng{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ug=RegExp(`[\\[\\]\\.:\\/]`,`g`),dg=`[^\\[\\]\\.:\\/]`,fg=`((?:WC+[\\/:])*)`.replace(`WC`,dg),pg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dg),mg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dg),hg=RegExp(`^`+fg+`([^\\[\\]:\\/]+)?`+pg+mg+`$`),gg=[`material`,`materials`,`bones`,`map`],_g=[`__proto__`,`constructor`,`prototype`],vg=class{constructor(e,t,n){let r=n||yg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ug,``)}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_g.includes(r)||_g.includes(n.objectIndex)||_g.includes(i)||_g.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yg.Composite=vg,yg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yg.prototype.GetterByBindingType=[yg.prototype._getValue_direct,yg.prototype._getValue_array,yg.prototype._getValue_arrayElement,yg.prototype._getValue_toArray],yg.prototype.SetterByBindingTypeAndVersioning=[[yg.prototype._setValue_direct,yg.prototype._setValue_direct_setNeedsUpdate,yg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yg.prototype._setValue_array,yg.prototype._setValue_array_setNeedsUpdate,yg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yg.prototype._setValue_arrayElement,yg.prototype._setValue_arrayElement_setNeedsUpdate,yg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yg.prototype._setValue_fromArray,yg.prototype._setValue_fromArray_setNeedsUpdate,yg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bg=new es,xg=class{constructor(e,t,n=0,r=1/0){this.ray=new yu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bg),this}intersectObject(e,t=!0,n=[]){return Cg(e,this,n,t),n.sort(Sg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cg(e[r],this,n,t);return n.sort(Sg),n}};function Sg(e,t){return e.distance-t.distance}function Cg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var wg=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Tg(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=Ca(e,-65504,65504),wg.floatView[0]=e;let t=wg.uint32View[0],n=t>>23&511;return wg.baseTable[n]+((t&8388607)>>wg.shiftTable[n])}function Eg(e){let t=e>>10;return wg.uint32View[0]=wg.mantissaTable[wg.offsetTable[t]+(e&1023)]+wg.exponentTable[t],wg.floatView[0]}var e_=class{static toHalfFloat(e){return Tg(e)}static fromHalfFloat(e){return Eg(e)}};function t_(e,t,n,r){let i=n_(r);switch(n){case En:return e*t;case ir:case ar:return e*t/i.components*i.byteLength;case or:case sr:return e*t*2/i.components*i.byteLength;case er:return e*t*3/i.components*i.byteLength;case tr:case cr:return e*t*4/i.components*i.byteLength;case lr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mr:case gr:return Math.max(e,16)*Math.max(t,8)/4;case pr:case hr:return Math.max(e,8)*Math.max(t,8)/2;case _r:case vr:case br:case xr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Er:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ei:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ti:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ni:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ii:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ai:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case oi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case si:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ci:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case li:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ui:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case di:case fi:case pi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mi:case hi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gi:case _i:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function n_(e){switch(e){case pn:case mn:return{byteLength:1,components:1};case gn:case hn:case bn:return{byteLength:2,components:1};case xn:case Sn:return{byteLength:2,components:4};case vn:case _n:case yn:return{byteLength:4,components:1};case wn:case Tn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function r_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function i_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},a_=class extends wo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cf(5,5,5),i=new _m({name:`CubemapFromEquirect`,uniforms:lm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=un),new cg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},o_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cg(1,10,null),this._boxMesh=new dd(new cf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function s_(e,t,n){return new a_(e,{minFilter:fn,generateMipmaps:t,type:bn,colorSpace:ea,depthBuffer:n})}function c_(e,t,n){return new _m({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function l_(e){return c_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function u_(e){return c_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d_=256,f_=256,p_=512,m_=class{constructor(e){this._cubeMapGenerator=new o_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ea(6/i),16),d_),o=Math.min(2*a,f_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=s_(a,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ea(n),f_),p_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=s_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h_(){return c_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},g_={basic:{uniforms:um([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:um([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:um([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:um([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:um([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:um([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:um([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:um([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:um([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:um([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:um([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:um([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:um([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};g_.physical={uniforms:um([g_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var __={r:0,b:0,g:0},v_=new es,y_=new W;y_.set(-1,0,0,0,1,0,0,0,1);function b_(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new m_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(__,pm(e)),n.buffers.color.setClear(__.r,__.g,__.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new dd(new cf(1,1,1),new _m({name:`BackgroundCubeMaterial`,uniforms:lm(g_.backgroundCube.uniforms),vertexShader:g_.backgroundCube.vertexShader,fragmentShader:g_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(y_),l.material.toneMapped=uo.getTransfer(i.colorSpace)!==na,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dd(new am(2,2),new _m({name:`BackgroundMaterial`,uniforms:lm(g_.background.uniforms),vertexShader:g_.background.vertexShader,fragmentShader:g_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=uo.getTransfer(i.colorSpace)!==na,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function x_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function S_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function C_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function w_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fu,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var T_=256,E_=3,e1=20,t1=256,n1=16,r1=3,i1=new U,a1=new G,o1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new o_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=i1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(a1));let h=new cg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(T_,Ea(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?T_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=s_(e,!1,!1),n=Math.log2(e)-E_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s1(),this._integrationMaterial=c1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/n1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-r1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(t1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function s1(){return c_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t1}u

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
	`)}function c1(){return c_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n1}},`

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
	`)}function l1(){return c_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function u1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new a_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new o1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new o1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ma(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bl:yl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function h1(e,t,n){let r=new WeakMap,i=new So;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new To(h,p,m,u);g.type=yn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v1(e,t,n,r,i,a){let o=new wo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cu;u.setAttribute(`position`,new xl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xl([0,2,0,0,2,0],2));let d=new vm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dd(u,d),p=new rg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wo(t,n,{type:bn,depthBuffer:!1,stencilBuffer:!1}),c=new wo(t,n,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new af(t,n),a===!0&&(l.format=rr,l.type=Cn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},uo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var y1=new xo,b1=new af(1,1),x1=new of(1),S1=new To,C1=new Eo,w1=new rf,T1=[],E1=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function r0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T1[i];if(a===void 0&&(a=new Float32Array(i),T1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o0(e,t){let n=E1[t];n===void 0&&(n=new Int32Array(t),E1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i0(n,t))return;e.uniform2fv(this.addr,t),a0(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i0(n,t))return;e.uniform3fv(this.addr,t),a0(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i0(n,t))return;e.uniform4fv(this.addr,t),a0(n,t)}}function d0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a0(n,t)}else{if(i0(n,r))return;n0.set(r),e.uniformMatrix2fv(this.addr,!1,n0),a0(n,r)}}function f0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a0(n,t)}else{if(i0(n,r))return;t0.set(r),e.uniformMatrix3fv(this.addr,!1,t0),a0(n,r)}}function p0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a0(n,t)}else{if(i0(n,r))return;e0.set(r),e.uniformMatrix4fv(this.addr,!1,e0),a0(n,r)}}function m0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i0(n,t))return;e.uniform2iv(this.addr,t),a0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i0(n,t))return;e.uniform3iv(this.addr,t),a0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i0(n,t))return;e.uniform4iv(this.addr,t),a0(n,t)}}function v0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i0(n,t))return;e.uniform2uiv(this.addr,t),a0(n,t)}}function b0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i0(n,t))return;e.uniform3uiv(this.addr,t),a0(n,t)}}function x0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i0(n,t))return;e.uniform4uiv(this.addr,t),a0(n,t)}}function S0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S0(b1):y1,n.setTexture2D(t||a,i)}function w0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C1,i)}function T0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S0(x1):w1,n.setTextureCube(t||a,i)}function E0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S1,i)}function ev(e){switch(e){case 5126:return s0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return h0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return b0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return E0}}function tv(e,t){e.uniform1fv(this.addr,t)}function nv(e,t){let n=r0(t,this.size,2);e.uniform2fv(this.addr,n)}function rv(e,t){let n=r0(t,this.size,3);e.uniform3fv(this.addr,n)}function iv(e,t){let n=r0(t,this.size,4);e.uniform4fv(this.addr,n)}function av(e,t){let n=r0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ov(e,t){let n=r0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sv(e,t){let n=r0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cv(e,t){e.uniform1iv(this.addr,t)}function lv(e,t){e.uniform2iv(this.addr,t)}function uv(e,t){e.uniform3iv(this.addr,t)}function dv(e,t){e.uniform4iv(this.addr,t)}function fv(e,t){e.uniform1uiv(this.addr,t)}function pv(e,t){e.uniform2uiv(this.addr,t)}function mv(e,t){e.uniform3uiv(this.addr,t)}function hv(e,t){e.uniform4uiv(this.addr,t)}function gv(e,t,n){let r=this.cache,i=t.length,a=o0(n,i),o;i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S0(b1):y1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _v(e,t,n){let r=this.cache,i=t.length,a=o0(n,i);i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C1,a[e])}function vv(e,t,n){let r=this.cache,i=t.length,a=o0(n,i),o;i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S0(x1):w1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yv(e,t,n){let r=this.cache,i=t.length,a=o0(n,i);i0(r,a)||(e.uniform1iv(this.addr,a),a0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S1,a[e])}function bv(e){switch(e){case 5126:return tv;case 35664:return nv;case 35665:return rv;case 35666:return iv;case 35674:return av;case 35675:return ov;case 35676:return sv;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}var xv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ev(t.type)}},Sv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},Cv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wv=/(\w+)(\])?(\[|\.)?/g;function Tv(e,t){e.seq.push(t),e.map[t.id]=t}function Ev(e,t,n){let r=e.name,i=r.length;for(wv.lastIndex=0;;){let a=wv.exec(r),o=wv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tv(n,l===void 0?new xv(s,e,t):new Sv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cv(s),Tv(n,e)),n=e}}}var ey=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ev(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ty(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ny=37297,ry=0;function iy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ay=new W;function oy(e){uo._getMatrix(ay,uo.workingColorSpace,e);let t=`mat3( ${ay.elements.map(e=>e.toFixed(4))} )`;switch(uo.getTransfer(e)){case ta:return[t,`LinearTransferOETF`];case na:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function sy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+iy(e.getShaderSource(t),r)}return i}var cy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ly=new U;function uy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fy(e){return e!==``}function py(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function my(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gy(e){return e.replace(hy,_y)}function _y(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gy(n)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yy(e){return e.replace(vy,by)}function by(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xy(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Sy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Cy={302:`ENVMAP_MODE_REFRACTION`},wy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ty(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fy).join(`
`),p=uy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fy).join(`
`)).length>0&&(g+=`
`)):(h=[xy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fy).join(`
`),g=[xy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=cy[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=oy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(uo.getLuminanceCoefficients(ly),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ly.x.toFixed(4)}, ${ly.y.toFixed(4)}, ${ly.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fy).join(`
`)),o=gy(o),o=py(o,n),o=my(o,n),s=gy(s),s=py(s,n),s=my(s,n),o=yy(o),s=yy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ty(i,i.VERTEX_SHADER,v),x=ty(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=sy(i,b,`vertex`),n=sy(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ey(i,m),w=dy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ny)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ey=0,e2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t2(e),t.set(e,n)),n}},t2=class{constructor(e){this.id=Ey++,this.code=e,this.usedTimes=0}};function n2(e,t,n,r,i,a){let o=new ds,s=new e2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=g_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:uo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ve,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&uo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&uo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=g_[t];n=mm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Ty(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function r2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function i2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||i2),r.length>1&&r.sort(t||a2),i.length>1&&i.sort(t||a2)}}}function s2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new o2,e.set(t,[i])):n>=r.length?(i=new o2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function c2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function l2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var u2=0;function d2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function f2(e){let t=new c2,n=l2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new es,o=new es;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(d2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=u2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function p2(e){let t=new f2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function m2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new p2(e),t.set(n,[a])):r>=i.length?(a=new p2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g2=`uniform sampler2D shadow_pass;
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
}`,_2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],v2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],y2=new es,b2=new U,x2=new U;function S2(e,t,n){let r=new ef,i=new H,a=new H,o=new So,s=new xm,c=new Sm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _m({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:h2,fragmentShader:g2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cu;m.setAttribute(`position`,new vl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new dd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wo(i.x,i.y,{format:or,type:bn,minFilter:un,magFilter:un,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new af(i.x,i.y,yn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=sn,d.map.depthTexture.magFilter=sn}else l.isPointLight?(d.map=new a_(i.x),d.map.depthTexture=new of(i.x,vn)):(d.map=new wo(i.x,i.y),d.map.depthTexture=new af(i.x,i.y,vn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=un,d.map.depthTexture.magFilter=un):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=sn,d.map.depthTexture.magFilter=sn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),b2.setFromMatrixPosition(l.matrixWorld),e.position.copy(b2),x2.copy(e.position),x2.add(_2[t]),e.up.copy(v2[t]),e.lookAt(x2),e.updateMatrixWorld(),n.makeTranslation(-b2.x,-b2.y,-b2.z),y2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(y2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new wo(i.x,i.y,{format:or,type:bn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function C2(e,t){let n=new function(){let t=!1,n=new So,r=null,i=new So(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ga[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new So().fromArray(F),ne=new So().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function w2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):la(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ta:uo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[rn]:e.REPEAT,[an]:e.CLAMP_TO_EDGE,[on]:e.MIRRORED_REPEAT},re={[sn]:e.NEAREST,[cn]:e.NEAREST_MIPMAP_NEAREST,[ln]:e.NEAREST_MIPMAP_LINEAR,[un]:e.LINEAR,[dn]:e.LINEAR_MIPMAP_NEAREST,[fn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ma(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=sn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?cn:sn),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=uo.getPrimaries(uo.workingColorSpace),r=o.colorSpace===``?null:uo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ve(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===rr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ce(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=t_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=t_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=uo.getPrimaries(uo.workingColorSpace),r=o.colorSpace===``?null:uo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===rr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(uo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function T2(e,t){return{convert:function(n,r=``){let i,a=uo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var E2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e4=`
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

}`,t4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _m({vertexShader:E2,fragmentShader:e4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dd(new am(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n4=class extends _a{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new t4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new ng;T.viewport=new So;let E=new ng;E.viewport=new So;let D=[T,E],O=new lg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rr:nr,a=_.stencil?Cn:vn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wo(d.textureWidth,d.textureHeight,{format:tr,type:pn,depthTexture:new af(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wo(f.framebufferWidth,f.framebufferHeight,{format:tr,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new r_;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ng,o.layers.enable(n),o.viewport=new So,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},r4=new es,i4=new W;i4.set(-1,0,0,0,1,0,0,0,1);function a4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function o4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c4=null;function l4(){return c4===null&&(c4=new md(s4,16,16,or,bn),c4.name=`DFG_LUT`,c4.minFilter=un,c4.magFilter=un,c4.wrapS=an,c4.wrapT=an,c4.generateMipmaps=!1,c4.needsUpdate=!0),c4}var u4=class{constructor(e={}){let{canvas:t=ua(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([cr,sr,ar]),g=new Set([pn,vn,gn,Cn,xn,Sn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ei;let j=0,M=0,N=null,P=-1,F=null,ee=new So,te=new So,ne=null,re=new G(0),ie=0,ae=t.width,oe=t.height,se=1,ce=null,le=null,ue=new So(0,0,ae,oe),de=new So(0,0,ae,oe),fe=!1,pe=new ef,me=new nf,he=!1,ge=!1,_e=new es,ve=new U,ye=new So,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),V(`WebGLRenderer: `+e.message),e}function _t(){we=new d1(I),we.init(),mt=new T2(I,we),Te=new C_(I,we,e,mt),L=new C2(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new m1(I),R=new r2,z=new w2(I,we,L,R,Te,mt,Ee),et=new u1(T),tt=new i_(I),ht=new x_(I,tt),nt=new f1(I,tt,Ee,ht),rt=new g1(I,nt,tt,ht,Ee),dt=new h1(I,Te,z),ct=new w_(R),it=new n2(T,et,we,Te,ht,ct),at=new a4(T,R),ot=new s2,st=new m2(we),ut=new b_(T,et,L,rt,p,s),lt=new S2(T,rt,Te),gt=new o4(I,Ee,Te,L),ft=new S_(I,we,Ee),pt=new p1(I,we,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new v1(m,t.width,t.height,o,r,i));let vt=new n4(T,I);this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(ee.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(te.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()};function yt(e){e.preventDefault(),fa(`WebGLRenderer: Context Lost.`),E=!0}function bt(){fa(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mn(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new r_;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,oa,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),xe&&ut.render(e),nn(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ee.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new wo(1,1,{generateMipmaps:!0,type:e?bn:pn,minFilter:fn,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:uo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ey.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:uo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==F)){let t=e===F&&r.id===P;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ln(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=l4()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ey.upload(I,un(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ey.upload(I,un(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,L.viewport(ee),L.scissor(te),L.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(ue).multiplyScalar(se).round(),te.copy(de).multiplyScalar(se).round(),ne=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ee),L.scissor(te),L.setScissorTest(ne),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1};function _n(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=_n(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=_n(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ha(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=uo._getDrawingBufferColorSpace(e),t.unpackColorSpace=uo._getUnpackColorSpace()}},d4=e.oceanRadius-e.spotSpread,f4=e=>e.wide===e.deep?{thick:1.3,tuck:.6}:{thick:.8,tuck:.12};function p4({wide:t,deep:n},r){let[i,a]=[t*e.spotSpread,n*e.spotSpread],[o,s]=[Math.cos(r),Math.sin(r)],c=Math.hypot(i*o,a*s);return{x:i*i*o/c,z:a*a*s/c}}var m4=Array.from({length:72},(e,t)=>t/72*Math.PI*2);function h4(e,t,n=0){let{x:r,z:i}=p4(e,t),a=d4-n;return{x:r+Math.cos(t)*a,z:i+Math.sin(t)*a}}var g4=.01;function _4(e,{x:t,z:n},r){let{thick:i,tuck:a}=f4(e),o=1/0;for(let s of m4){let[c,l]=[Math.cos(s),Math.sin(s)],u=h4(e,s,g4),d=(u.x-t)*c+(u.z-n)*l;for(let e of r){let t=e.x*c+e.z*l;t>0&&(o=Math.min(o,(d+a*e.y/i)/t))}}return o}function v4(e,{x:t,z:n}){return Math.min(...m4.map(r=>{let i=h4(e,r);return(i.x-t)*Math.cos(r)+(i.z-n)*Math.sin(r)}))}function y4(t,n=1){let r=e.spotSpread/(e.oceanRadius*n);return{x:t.x*r,z:t.z*r}}var b4={room:(e,t)=>1-Math.hypot(e,t),share:(e,t)=>Math.hypot(e,t),inwards(e,t){let n=Math.hypot(e,t)||1;return{x:-e/n,z:-t/n}},within(e,t,n){let r=Math.min(1,(1-n)/(Math.hypot(e,t)||1));return{x:e*r,z:t*r}}},x4=(t,n)=>{let{x:r,z:i}=h4(t,n);return(r*Math.cos(n)+i*Math.sin(n))/e.oceanRadius};function S4(e){let t=m4.map(t=>({angle:t,x:Math.cos(t),z:Math.sin(t),edge:x4(e,t)})),n=(n,r,i)=>{let a=0,o=-1/0;for(let e of t){let t=i(n*e.x+r*e.z,e.edge);t>o&&([a,o]=[e.angle,t])}let s=t=>i(n*Math.cos(t)+r*Math.sin(t),x4(e,t));for(let e of[.08,.008,8e-4]){let[t,n]=[s(a-e),s(a+e)],r=t+n-2*o;if(r>-1e-14)break;let i=a+Math.max(-1,Math.min(1,(t-n)/(2*r)))*e,c=s(i);c>o&&([a,o]=[i,c])}return{angle:a,most:o}},r=(e,t)=>n(e,t,(e,t)=>e-t),i=e=>({x:-Math.cos(e),z:-Math.sin(e)});return{room:(e,t)=>-r(e,t).most,share:(e,t)=>n(e,t,(e,t)=>e/t).most,inwards:(e,t)=>i(r(e,t).angle),within(e,t,n){for(let a=0;a<4;a++){let{angle:a,most:o}=r(e,t),s=n+o;if(s<=1e-9)break;let c=i(a);[e,t]=[e+c.x*s,t+c.z*s]}return{x:e,z:t}}}}var C4=(t=e.seas.keyboard)=>t.wide===1&&t.deep===1?b4:S4(t),w4=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function T4(e){let t=[...e],n=[];for(;t.length;){let e=[t.pop()];for(let n of e)for(let r=t.length-1;r>=0;r--)w4(n,t[r])<=n.r+t[r].r&&e.push(...t.splice(r,1));n.push(e)}return n}var E4=.1,e3=.02,t3=.8,n3=.3,r3=.3,i3=.18,a3=.05,o3=.22,s3=.1,c3=.35,l3=.16,u3=.9,d3=1.5,f3=.04,p3=.3,m3=.9,h3=60;function g3({wide:t,deep:n}){let{round:r,upright:i,sideways:a}=e.clouds.skies;return t===n?r:t<n?i:a}function _3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new cu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=v3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=v3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function v3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?yn:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vl(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var y3=`#e2583f`,b3=`#f7b733`,x3=`#fff3df`,S3=`#fffaf0`,C3=`#3f8b88`,w3=`#2f75ab`,T3=`#8a5a3b`,E3=`#f28a35`,e6=`#ffffff`,J={ink:`#2b2b33`,plain:e6,light:{sun:`#ffe4bd`,sky:`#dbe8ff`,ground:`#dcc6ae`},sky:{top:`#c9e6e4`,bottom:`#f7ecd6`},sea:{still:`#46b7cb`,line:`#66c3d2`,dip:`#41b1c5`,below:`#227c93`,foam:`#f3fbf4`,splash:`#f1faf3`,ring:e6},weather:{cloud:{top:`#f8f4ec`,middle:`#ece9e4`,below:`#bdd2d6`,cheek:`#ffb0a6`,glow:`#9dbecb`,shade:`#e6e6e6`,wisp:`#f1ede4`},rain:{drop:`#60b8c6`,glow:`#6cc2ce`},wind:e6,rainbow:[`#f2806c`,`#f6b265`,`#fbdf85`,`#a5cf7a`,`#72bdc9`,`#b9a0cf`]},land:{sand:`#eed3a0`,bank:`#e6cf9e`,grass:`#9fc862`,meadows:[`#abcd67`,`#9fc862`,`#b6cf6c`],hills:[`#8abb58`,`#97c25e`,`#7fb464`],snow:e6},rock:[`#b59888`,`#bfa284`,`#a89996`],water:{deep:`#6cc8c6`,light:`#b8e5df`,foam:`#e9f6f0`,bed:`#7fd3ce`,pool:`#8ed6d1`,pond:`#6fcac6`},plants:{trunk:T3,leaves:[`#4f9f58`,`#6fb155`,`#43906a`,`#90bd4f`,`#e39a4c`],bushes:[`#6fb155`,`#4f9f58`,`#90bd4f`],fruitTrees:[`#4f9f58`,`#6fb155`],fruit:y3,petals:[`#f29a8c`,e6,`#fbd06a`,`#cdb3cf`],heart:b3},fields:{wheat:[`#f2cd72`,`#dfa948`],lavender:[`#cdb3cf`,`#a98ab8`],carrots:[`#c89468`,`#7bac54`]},houses:{roofs:[`#dc6845`,`#e8894f`,`#cb5840`,`#eca35c`,`#3f8f8b`],walls:[`#fff0d6`,`#fbe3c0`,`#fdebdc`],tower:`#fff8ea`,door:`#3c7f7b`,bell:b3},windows:{glass:`#ffd76a`,glow:`#ffb52e`},farms:{barns:[`#cf5a42`,`#bd4c3d`,C3],roof:`#94614a`,door:x3,fence:x3,silo:`#e9e4da`,silver:`#d98a62`},mills:{caps:[`#d9623f`,C3,`#e39a45`],walls:S3,sails:e6,wood:T3},city:{paving:`#e3cfae`,walls:[`#dd6b4c`,`#3d8b88`,`#efb05c`,`#bd523f`,`#e99468`,`#376f86`],trim:x3,beside:`#fff0d9`,slate:`#6e6a6a`,gold:b3,tank:`#c98a5a`,tip:y3,roofGarden:`#9fc862`,roofTrees:`#4f9f58`,awning:[y3,e6],crossing:x3},roads:{top:`#b8a48f`,line:`#fff6dc`},bridges:{rails:[`#e0704c`,x3,`#eaa552`],planks:[`#d9a066`,`#c58a50`]},carts:{sides:[y3,w3,C3],wheels:`#4a3b3f`,trim:[S3,b3]},people:{skins:[`#f6cfae`,`#e0a67c`,`#b87a50`,`#7d4e33`],hair:[`#3a2a25`,`#6b4329`,`#d9a441`,`#b5522f`,`#8d8d99`],coats:{coral:`#ea5a45`,blue:w3,yellow:`#fcc02c`,cream:`#fff2dc`,teal:`#358a86`},mouth:`#d9576b`},eyes:{white:e6,people:[`#94522a`,`#c08030`,`#3b8fdc`,`#3fa862`,`#a3924a`],sheep:`#8a5a34`,cow:`#8f5229`,goat:`#3a2a2a`,chick:`#4a3020`,rabbit:`#6b3b2e`,bear:`#3f8fd8`,bird:`#fff4dc`,duck:`#c9822c`,duckling:`#5a3216`,plane:`#2f9e77`,gull:`#f0b23f`,buoy:`#2f75ab`,fish:`#2f8f8a`,turtle:`#6b4a24`,seal:`#83595a`,whale:`#4a6fa5`},sheep:{wool:`#fffdf6`,curls:e6,face:`#4a4550`,nose:`#f2a3b3`},cows:{hide:`#fffaf2`,legs:`#fff8ee`,patches:`#5b3a29`,muzzle:`#f6b1b8`,nostrils:`#b8606e`,horns:`#f0dfb8`},goats:{hide:`#fbf7f0`,legs:`#8d7f78`,muzzle:`#e8d9cc`,beard:`#d8c6b6`},chicks:{down:`#ffd93b`,beak:E3},rabbits:{fur:`#fffaf2`,nose:`#e8718a`,ears:`#f7b8c6`},bears:{fur:`#a5673f`,muzzle:`#f0cfa0`,shirt:w3,cap:`#24608f`,brim:e6},birds:{plumage:[`#f58468`,`#fbd06a`,x3],tail:`#e6dfd6`,wing:`#f3ede4`,beak:E3},ducks:{mother:S3,young:`#fbd75c`},duckParts:{wing:`#f5f2ec`,bill:E3},boats:{hulls:[`#ec6a50`,`#f6c052`,`#f3a06a`],rim:x3,deck:`#c98a4b`,mast:T3,sail:x3},planes:[[`#fbd068`,`#ee7b6c`],[`#fff0d6`,`#e2705a`]],planeParts:{nose:x3,hub:`#f2934a`,blades:x3},toys:{ball:[`#ea5a45`,S3,b3,S3,w3,S3],ring:`#f2654a`,stripes:S3,bottle:{glass:`#3f9a78`,foot:`#2f7f63`,rim:`#a5d9c0`,label:x3,band:`#ea5a45`,cork:`#c98f55`},waterline:`#a5dfda`},seaThings:{pads:[`#8abb58`,`#6fb155`,`#a2c862`],petals:[`#f8b9aa`,`#fff0d6`,`#fbd3a0`],gull:{body:S3,wing:`#a5aeac`,tail:`#6e7775`,beak:E3},buoy:{body:`#ea5a45`,band:x3,top:b3}},seaAnimals:{fish:{body:`#f6944c`,belly:`#ffe2b8`,fin:y3},turtle:{shell:`#4f9f58`,plates:`#90bd4f`,rim:`#eed3a0`,skin:`#b6cf6c`,lid:`#9cb857`},seal:{body:`#b9a898`,muzzle:`#efe6e0`,nose:`#3b3436`},whale:{body:w3,belly:`#e6efe6`,fin:`#24608f`,spout:`#d6eeea`,cheek:`#f29a8c`}}},t6=new U(-9.5,9.8,5.4).normalize(),n6={x:-t6.x/t6.y,z:-t6.z/t6.y},r6=44,i6=4.5,a6=255/i6,o6=.034,s6=[-1,0,1].flatMap(e=>[-1,0,1].map(t=>({x:(t*.89-e*.45)*o6*r6,z:(t*.45+e*.89)*o6*r6,much:(2-Math.abs(t))*(2-Math.abs(e))/16}))),c6=1/t6.y,l6=.45,u6=16,d6=2,f6={x:0,z:0,wide:e.oceanRadius*2.1,deep:e.oceanRadius*2.1},p6=new md(new Uint8Array(4),1,1);p6.minFilter=p6.magFilter=un,p6.wrapS=p6.wrapT=rn;var m6=p6.image.data,h6={left:0,top:0,right:1,bottom:1},[g6,_6]=[1,1],v6={sunTops:{value:p6},sunFades:{value:new Float32Array(16).fill(1)},sunKnown:{value:new So(0,0,1,1)},sunFloaters:{value:Array.from({length:8},()=>new So)},sunShadows:{value:1}},y6=new Set,b6=[],x6=[],S6=0,C6=new WeakMap,w6=e=>C6.get(e);function T6(e,t,n=[]){e.updateMatrixWorld(!0);let r=e.parent?t.clone().multiply(e.parent.matrixWorld.clone().invert()):t;e.traverse(e=>{if(!(e instanceof dd))return;let n=new es().multiplyMatrices(r,e.matrixWorld);n.elements[13]+=(e.userData.sunk??0)*t.elements[5],C6.set(e,n),e.receiveShadow=!0});for(let e of n)e.traverse(e=>void(e.receiveShadow=!1))}var E6=(e,t)=>(e%t+t)%t,eb=(e,t)=>e.left<t.right&&t.left<e.right&&e.top<t.bottom&&t.top<e.bottom,tb=(e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)}),nb=(e,t)=>({left:Math.max(e.left,t.left),top:Math.max(e.top,t.top),right:Math.min(e.right,t.right),bottom:Math.min(e.bottom,t.bottom)});function rb(e){let t=[];e.traverseVisible(e=>void(e instanceof dd&&e.name!==`sails`&&t.push(e)));let n=({geometry:e})=>e.index?.count??e.attributes.position.count,r=new Float32Array(t.reduce((e,t)=>e+n(t),0)*3),i=0,[a,o,s,c]=[1/0,1/0,-1/0,-1/0];for(let e of t){let t=e.geometry.attributes.position.array,l=e.geometry.index?.array,u=(C6.get(e)??e.matrixWorld).elements,d=n(e);for(let e=0;e<d;e+=3){let n=0;for(let a=0;a<3;a++){let o=(l?l[e+a]:e+a)*3,[s,c,d]=[t[o],t[o+1],t[o+2]],f=u[1]*s+u[5]*c+u[9]*d+u[13];n=Math.max(n,f),r[i+a*3]=(u[0]*s+u[4]*c+u[8]*d+u[12]+f*n6.x)*r6-.5,r[i+a*3+1]=(u[2]*s+u[6]*c+u[10]*d+u[14]+f*n6.z)*r6-.5,r[i+a*3+2]=f}if(n)for(let e=i+9;i<e;i+=3)a=Math.min(a,r[i]),s=Math.max(s,r[i]),o=Math.min(o,r[i+1]),c=Math.max(c,r[i+1])}}if(!i)return{left:0,top:0,right:0,bottom:0,high:new Uint8Array};let l={left:Math.floor(a)-1,top:Math.floor(o)-1,right:Math.ceil(s)+2,bottom:Math.ceil(c)+2},u={...l,high:new Uint8Array((l.right-l.left)*(l.bottom-l.top))};for(let e=0;e<i;e+=9)ib(u,r,e);return u}function ib({left:e,top:t,right:n,high:r},i,a){let[o,s,c,l,u,d]=[i[a],i[a+1],i[a+2],i[a+3],i[a+4],i[a+5]],[f,p,m]=[i[a+6],i[a+7],i[a+8]],h=(l-o)*(p-s)-(f-o)*(u-s);if(h>-1e-6)return;let[g,_]=[Math.ceil(Math.min(o,l,f)),Math.floor(Math.max(o,l,f))],v=Math.max(s,u,p),[y,b]=[(p-s)/h,(s-u)/h],x=-y-b,S=(y*(d-c)+b*(m-c))*a6;for(let i=Math.ceil(Math.min(s,u,p));i<=v;i++){let a=((g-o)*(p-s)-(f-o)*(i-s))/h,v=((l-o)*(i-s)-(g-o)*(u-s))/h,[C,w]=[0,_-g];for(let e=0;e<3;e++){let t=(e===0?1-a-v:e===1?a:v)+1e-5,n=e===0?x:e===1?y:b;n>0?C=Math.max(C,Math.ceil(-t/n)):n<0?w=Math.min(w,Math.floor(-t/n)):t<0&&(w=-1)}let T=(c+a*(d-c)+v*(m-c))*a6+C*S,E=(i-t)*(n-e)+g-e;for(let e=E+C;e<=E+w;e++,T+=S)T>r[e]&&(r[e]=T>255?255:T)}}function ab(e){let{left:t,top:n,right:r,bottom:i}=nb(e,h6);if(t>=r||n>=i)return;let a=E6(t,g6),o=Math.min(r-t,g6-a);for(let e=n;e<i;e++){let n=E6(e,_6)*g6;p6.addUpdateRange((n+a)*4,o*4),o<r-t&&p6.addUpdateRange(n*4,(r-t-o)*4)}p6.needsUpdate=!0}var ob=new Uint8Array;function sb(e,t){S6++;let n=nb(e,h6),r=n.right-n.left;if(r<=0||n.bottom<=n.top)return!1;let i=r*(n.bottom-n.top);ob.length<i?ob=new Uint8Array(i):ob.fill(0,0,i);for(let e of y6){if(!eb(e,n))continue;let{left:t,top:i,right:a,bottom:o}=nb(e,n);for(let s=i;s<o;s++){let i=(s-e.top)*(e.right-e.left)-e.left,o=(s-n.top)*r-n.left,{high:c}=e;for(let e=t;e<a;e++)c[i+e]>ob[o+e]&&(ob[o+e]=c[i+e])}}let a=!1;for(let e=n.top,i=0;e<n.bottom;e++){let o=E6(e,_6)*g6;for(let e=E6(n.left,g6),s=i+r;i<s;i++,e=e+1===g6?0:e+1){let n=(o+e)*4;ob[i]!==m6[n]&&(a=!0),m6[n+1]=ob[i],m6[n+2]=t}}return a}function cb(e){let t=nb(e,h6);for(let e=t.top;e<t.bottom;e++){let n=E6(e,_6)*g6;for(let e=t.left,r=E6(e,g6);e<t.right;e++,r=r+1===g6?0:r+1)m6[(n+r)*4]=m6[(n+r)*4+1]}ab(t)}function lb(e,t=[]){for(let e of t)y6.delete(e);for(let t of e)y6.add(t);for(let{left:n,top:r,right:i,bottom:a,high:o}of[...e,...t]){if(!o.length)continue;let e={left:n,top:r,right:i,bottom:a};for(let t=b6.filter(t=>eb(t,e));t.length;t=b6.filter(t=>eb(t,e)))b6=b6.filter(e=>!t.includes(e)),e=t.reduce(tb,e);b6.push(e)}}function ub(e){let t=v6.sunFades.value;x6=x6.filter(({part:n,slot:r})=>(t[r]=Math.min(1,t[r]+e/l6),t[r]===1&&cb(n),t[r]<1)),b6=b6.filter(e=>{let n=t.findIndex((e,t)=>!x6.some(e=>e.slot===t));return n<0||x6.some(t=>eb(t.part,e))?!0:(sb(e,n)&&(t[n]=0,x6.push({part:e,slot:n}),ab(e)),!1)})}function db(e){let t=e=>Math.floor(e*r6/u6)*u6,n=t(e.wide+d6)+32,r=t(e.deep+d6*Math.abs(n6.z))+32,i=t(e.x-e.wide/2),a=t(e.z-e.deep/2-d6*Math.abs(n6.z)),o=h6;if((h6={left:i,top:a,right:i+n,bottom:a+r}).left===o.left&&h6.top===o.top&&n===g6&&r===_6)return;v6.sunKnown.value.set(i,a,n,r);let s=[];n!==g6||r!==_6?([g6,_6]=[n,r],m6=new Uint8Array(g6*_6*4),p6.dispose(),p6.image={data:m6,width:g6,height:_6},p6.clearUpdateRanges(),s.push(h6)):(h6.left<o.left&&s.push({...h6,right:Math.min(h6.right,o.left)}),h6.right>o.right&&s.push({...h6,left:Math.max(h6.left,o.right)}),h6.top<o.top&&s.push({...h6,bottom:Math.min(h6.bottom,o.top)}),h6.bottom>o.bottom&&s.push({...h6,top:Math.max(h6.top,o.bottom)}));for(let e of s)sb(e,0),cb(e)}db(f6);var{smoothstep:fb}=ro,pb=new H(n6.x,n6.z).normalize(),mb=e=>e.toFixed(4),hb=`vec3 sunRay(vec3 at) { return vec3((at.xz + at.y * vec2(${mb(n6.x)}, ${mb(n6.z)})) * ${mb(r6)}, at.y); }`,gb=`
uniform sampler2D sunTops;
uniform float sunFades[16];
uniform vec4 sunKnown;
uniform float sunShadows;
float sunBlockedAt(vec2 at, float up) {
  vec4 tops = textureLod(sunTops, at / sunKnown.zw, 0.0);
  vec2 blocked = smoothstep(${mb(.05)}, ${mb(.15000000000000002)}, tops.xy * ${mb(i6)} - up);
  return mix(blocked.x, blocked.y, sunFades[int(tops.z * 255.0 + 0.5)]);
}
float sunBlocked(vec3 ray) {
  vec2 inside = step(sunKnown.xy + ${mb(4)}, ray.xy) * step(ray.xy, sunKnown.xy + sunKnown.zw - ${mb(4)});
  if (inside.x * inside.y == 0.0) return 0.0;
  return ${s6.map(({x:e,z:t,much:n})=>`sunBlockedAt(ray.xy + vec2(${mb(e)}, ${mb(t)}), ray.z) * ${mb(n)}`).join(`
    + `)};
}`,_b=`
uniform vec4 sunFloaters[8];
float sunBlockedByFloaters(vec2 at) {
  float most = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 spot = sunFloaters[i];
    if (spot.z == 0.0) break;
    vec2 away = at - spot.xy;
    away -= vec2(${mb(pb.x)}, ${mb(pb.y)}) * dot(away, vec2(${mb(pb.x)}, ${mb(pb.y)})) * ${mb(1-1/c6)};
    most = max(most, 1.0 - smoothstep(${mb(.55)}, 1.0, length(away) / spot.z));
  }
  return most;
}`,vb=.52,yb=.75,bb=`0.7, 0.74, 0.84`,xb=`0.46, 0.55, 0.72`,Sb=160,Cb=e.oceanRadius*2.1,wb=[1,1],Tb=wb.reduce((e,t)=>e+t)+1,Eb=new md(new Uint8Array(25600),Sb,Sb,ir);Eb.minFilter=Eb.magFilter=un;var e8=Eb.image.data,t8=e=>(e/Cb+.5)*Sb-.5;function n8({left:e,top:t,wide:n,dark:r},i,a){let[o,s,c,l,u,d]=[i[a],i[a+1],i[a+2],i[a+3],i[a+4],i[a+5]],f=(c-o)*(d-s)-(u-o)*(l-s);if(Math.abs(f)<1e-6)return;let[p,m]=[Math.max(o,c,u),Math.max(s,l,d)];for(let i=Math.ceil(Math.min(s,l,d));i<=m;i++)for(let a=Math.ceil(Math.min(o,c,u));a<=p;a++){let p=((a-o)*(d-s)-(u-o)*(i-s))/f,m=((c-o)*(i-s)-(a-o)*(l-s))/f;p>=0&&m>=0&&p+m<=1&&(r[(i-t)*n+a-e]=1)}}function r8({dark:e},t,n,r,i,a){let o=new Float32Array(r);for(let s=0;s<n;s++){for(let t=0;t<r;t++)o[t]=e[s*i+t*a];for(let n=0;n<r;n++){let c=0;for(let e=Math.max(0,n-t);e<=Math.min(r-1,n+t);e++)c+=o[e];e[s*i+n*a]=c/(t*2+1)}}}function i8(e,t,n){let r=[];e.updateMatrixWorld(!0),e.traverseVisible(e=>void(e instanceof dd&&r.push(e)));let i=({geometry:e})=>e.index?.count??e.attributes.position.count,a=new Float32Array(r.reduce((e,t)=>e+i(t),0)*2),o=0,[s,c,l,u]=[1/0,1/0,-1/0,-1/0];for(let e of r){let r=e.geometry.attributes.position.array,d=e.geometry.index?.array,f=e.matrixWorld.elements,p=i(e);for(let e=0;e<p;e+=3){let i=-1/0;for(let s=0;s<3;s++){let c=(d?d[e+s]:e+s)*3,[l,u,p]=[r[c],r[c+1],r[c+2]];i=Math.max(i,f[1]*l+f[5]*u+f[9]*p+f[13]),a[o+s*2]=t8(t.x+(f[0]*l+f[4]*u+f[8]*p+f[12])*n),a[o+s*2+1]=t8(t.z+(f[2]*l+f[6]*u+f[10]*p+f[14])*n)}if(!(i<vb))for(let e=o+6;o<e;o+=2)s=Math.min(s,a[o]),l=Math.max(l,a[o]),c=Math.min(c,a[o+1]),u=Math.max(u,a[o+1])}}if(!o)return{left:0,top:0,wide:0,deep:0,dark:new Float32Array};[s,c]=[Math.floor(s)-Tb,Math.floor(c)-Tb];let[d,f]=[Math.ceil(l)+Tb+1-s,Math.ceil(u)+Tb+1-c],p={left:s,top:c,wide:d,deep:f,dark:new Float32Array(d*f)};for(let e=0;e<o;e+=6)n8(p,a,e);for(let e of wb)r8(p,e,f,d,d,1),r8(p,e,d,f,1,d);return p}var a8=new Map,o8=new Float32Array(25600);function s8(...e){for(let[t,n]of e)n>0?a8.set(t,n):a8.delete(t);let t=e.map(([e])=>e).filter(e=>e.wide);if(!t.length)return;let n=Math.max(0,Math.min(...t.map(e=>e.left))),r=Math.max(0,Math.min(...t.map(e=>e.top))),i=Math.min(Sb,Math.max(...t.map(e=>e.left+e.wide))),a=Math.min(Sb,Math.max(...t.map(e=>e.top+e.deep)));for(let e=r;e<a;e++)o8.fill(1,e*Sb+n,e*Sb+i);for(let[e,t]of a8){let[o,s]=[Math.max(n,e.left),Math.min(i,e.left+e.wide)];for(let n=Math.max(r,e.top);n<Math.min(a,e.top+e.deep);n++){let r=(n-e.top)*e.wide-e.left;for(let i=o;i<s;i++)o8[n*Sb+i]*=1-e.dark[r+i]*t}}for(let e=r;e<a;e++)for(let t=e*Sb+n;t<e*Sb+i;t++)e8[t]=Math.round((1-o8[t])*255);Eb.needsUpdate=!0}function c8(e){let[t,n]=[e.onBeforeCompile,e.clone];return Object.assign(e,{onBeforeCompile:(n,r)=>{t.call(e,n,r),n.uniforms.groundShade={value:Eb},n.uniforms.sunHere=v6.sunShadows,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vStands;`).replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 stands = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            stands = instanceMatrix * stands;
          #endif
          vStands = (modelMatrix * stands).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vStands;
uniform sampler2D groundShade;
uniform float sunHere;`).replace(`#include <opaque_fragment>`,`float up = dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
          float under = texture2D(groundShade, vStands.xz / ${Cb.toFixed(1)} + 0.5).r;
          under *= (1.0 - smoothstep(${vb}, ${yb}, vStands.y)) * smoothstep(0.5, 0.9, up);
          outgoingLight *= mix(vec3(1.0), mix(vec3(${xb}), vec3(${bb}), sunHere), under);
          #include <opaque_fragment>`)},clone:()=>c8(n.call(e))})}var l8=3,u8=`0.53, 0.67, 0.81`,d8={value:Array.from({length:l8},()=>new So(0,0,1,0))};function f8(e,t,n,r,i){d8.value[e].set(t,n,r,i)}function p8(e){let[t,n]=[e.onBeforeCompile,e.clone];return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.shadows=d8,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 ground = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ground = instanceMatrix * ground;
        #endif
        vGround = (modelMatrix * ground).xz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;
uniform vec4 shadows[${l8}];`).replace(`#include <opaque_fragment>`,`float shade = 0.0;
        for (int i = 0; i < ${l8}; i++) {
          float away = distance(vGround, shadows[i].xy) / shadows[i].z;
          shade = max(shade, shadows[i].w * smoothstep(1.0, 0.6, away));
        }
        outgoingLight *= mix(vec3(1.0), vec3(${u8}), shade);
        #include <opaque_fragment>`)},Object.assign(e,{customProgramCacheKey:()=>`under clouds ${t}`,clone:()=>p8(n.call(e))})}var m8=3.05,h8=1.5,g8=.84,_8=.55,v8=1.1,y8=2;function b8(e){e.add(new _h(J.light.sky,J.light.ground,h8));let t=new ag(J.light.sun,m8);t.position.copy(t6),e.add(t);let n=1;return{showShadows(e){n=+!!e},update(e){ub(e);let{sunShadows:t}=v6,r=e/y8;t.value+=Math.min(r,Math.max(-r,n-t.value))}}}var x8=null;function S8(e,t,n,r,i){let a=w6(i);a&&(x8=i.matrixWorld,i.matrixWorld=a,i.onAfterRender=C8)}function C8(){x8&&(this.matrixWorld=x8),x8=null}function w8(e,t=!1){let n=`varying vec3 vSun;${t?`
varying vec2 vWater;`:``}`,[r,i,a]=[e.onBeforeCompile,e.clone,e.customProgramCacheKey()];return Object.assign(e,{onBeforeCompile:(i,a)=>{r.call(e,i,a),Object.assign(i.uniforms,v6),i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
${n}
${hb}`).replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 still = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            still = instanceMatrix * still;
          #endif
          still = modelMatrix * still;
          ${t?`vWater = still.xz;
still.y = 0.0;`:``}
          vSun = sunRay(still.xyz);`);let o=K.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
        if (!receiveShadow) directLight.color *= ${v8.toFixed(2)};
        else if (sunShadows > 0.0) {
          float facing = smoothstep(-0.05, 0.28, dot(geometryNormal, directLight.direction));
          if (facing > 0.0) directLight.color *= 1.0 - ${(g8*(t?_8:1)).toFixed(3)} * sunShadows * facing * ${t?`max(sunBlocked(vSun), sunBlockedByFloaters(vWater))`:`sunBlocked(vSun)`};
        }`);i.fragmentShader=i.fragmentShader.replace(`#include <common>`,`#include <common>
${n}
${gb}
${t?_b:``}`).replace(`#include <lights_fragment_begin>`,o)},onBeforeRender:S8,customProgramCacheKey:()=>`in sunlight ${t} ${a}`,clone:()=>w8(i.call(e),t)})}var T8=.65,E8=e=>1-Math.exp(-((e/T8)**3)),ex=.1,tx=.35,nx=2,rx=.3,ix=.15,ax=.25,ox=6,sx=4.5,cx=2,lx=1.5,ux=.8,dx=.2,fx=.7,px=e=>Math.exp(-e*e),mx=(e,t,n)=>e.strength*px((t*e.direction.x+n*e.direction.z-e.along)/tx),hx=(t,n)=>{let{puffSeconds:r,puffSpeed:i}=e.wind,a=(n-t.age*i)/rx;return a>3||a<-3?0:Math.min(1,t.age/ax)*(1-(t.age/r)**3)*t.left*px(a)},gx=20,_x=e.oceanRadius*2.1,vx=.1,yx=25,bx=4,xx=1.6,Sx=.06,Cx=.5,wx=[{speed:2.6,x:1.1,z:1.7},{speed:1.9,x:-1.6,z:.9}],Tx=new md(new Uint16Array(800),gx,gx,or,bn);Tx.minFilter=Tx.magFilter=un;var Ex=Tx.image.data,e5=e=>((e+.5)/gx-.5)*_x,t5=e=>Math.min(18.999,Math.max(0,(e/_x+.5)*gx-.5)),n5=t=>e.wind.treeLean*E8(t);function r5(e){let[t,n]=[e.onBeforeCompile,e.clone];return Object.assign(e,{onBeforeCompile:(n,r)=>{t.call(e,n,r),n.uniforms.leaning={value:Tx},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 sway;
uniform sampler2D leaning;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          if (sway.x > 0.0) {
            vec2 at = (modelMatrix * vec4(transformed, 1.0)).xz;
            vec2 lean = texture2D(leaning, at / ${_x.toFixed(1)} + 0.5).xy;
            // A bent tree is no longer than a straight one.
            transformed += vec3(lean.x, -0.5 * dot(lean, lean), lean.y) * sway.x;
            transformed.y -= dot(lean, sway.yz);
          }`)},clone:()=>r5(n.call(e))})}var i5=.001,a5=ro.degToRad(12),o5=(e,t,n,r)=>{let[i,a,o]=[e[n]-e[t],e[n+1]-e[t+1],e[n+2]-e[t+2]],[s,c,l]=[e[r]-e[t],e[r+1]-e[t+1],e[r+2]-e[t+2]],[u,d,f]=[a*l-o*c,o*s-i*l,i*c-a*s],p=Math.sqrt(u*u+d*d+f*f);return p<1e-9?null:[u/p,d/p,f/p,(u*e[t]+d*e[t+1]+f*e[t+2])/p]},s5=(e,[t,n,r,i],a=i5)=>{for(let o=0;o<e.length;o+=3)if(e[o]*t+e[o+1]*n+e[o+2]*r>i+a)return!1;return!0};function c5(e){let t=[];for(let n=0;n<e.length;n+=9){let r=o5(e,n,n+3,n+6);if(r&&!t.some(e=>e[0]*r[0]+e[1]*r[1]+e[2]*r[2]>1-1e-6&&Math.abs(e[3]-r[3])<1e-5)){if(!s5(e,r))return null;t.push(r)}}if(t.length<3)return null;let n=new Map,r=Array.from({length:e.length/3},(t,r)=>{let i=[0,1,2].map(t=>Math.round(e[r*3+t]*4e3)).join();return n.has(i)||n.set(i,r),n.get(i)}),i=new Map,a=new Set(r.map((e,t)=>`${e} ${r[t%3==2?t-2:t+1]}`));for(let e of a){let[t,n]=e.split(` `).map(Number);t!==n&&!a.has(`${n} ${t}`)&&i.set(n,t)}let o=[];for(;i.size;){let[t]=i.keys(),n=[];for(let e=t;e!==void 0&&!n.includes(e);e=i.get(e))n.push(e);for(let e of n)i.delete(e);if(n.length<3)return null;let r=Math.floor(n.length/3),a=o5(e,n[0]*3,n[r]*3,n[r*2]*3);if(!a||!s5(e,a)||n.some(t=>e[t*3]*a[0]+e[t*3+1]*a[1]+e[t*3+2]*a[2]<a[3]-i5))return null;o.push(a)}return{sides:t,open:o}}var l5=new WeakMap;function u5(e){let t=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let n=0;n<e.length;n+=3)for(let r=0;r<3;r++){let i=e[n+r];i<t[r]&&(t[r]=i),i>t[r+3]&&(t[r+3]=i)}return t}var d5=(e,t)=>e[0]<t[3]&&t[0]<e[3]&&e[1]<t[4]&&t[1]<e[4]&&e[2]<t[5]&&t[2]<e[5];function f5({shape:e,place:t}){let n=l5.get(e);if(n===void 0&&l5.set(e,n=c5(e.at)),!n)return p5;let r=new W().getNormalMatrix(t).elements,i=t.elements,a=new Float64Array((n.sides.length+n.open.length)*4),o=0,s=([e,t,n,s])=>{let[c,l,u]=[r[0]*e+r[3]*t+r[6]*n,r[1]*e+r[4]*t+r[7]*n,r[2]*e+r[5]*t+r[8]*n],d=Math.sqrt(c*c+l*l+u*u),[f,p,m]=[i[0]*e*s+i[4]*t*s+i[8]*n*s+i[12],i[1]*e*s+i[5]*t*s+i[9]*n*s+i[13],i[2]*e*s+i[6]*t*s+i[10]*n*s+i[14]];a[o++]=c/d,a[o++]=l/d,a[o++]=u/d,a[o++]=(c*f+l*p+u*m)/d-i5};for(let e of n.open){s(e);let[t,n,r]=a.subarray(o-4);if(n*Math.sin(a5)+Math.hypot(t,r)*Math.cos(a5)>0)return p5}return n.sides.forEach(s),a}var p5=new Float64Array;function m5(e,t,n,r){for(let i=t;i<t+9;i+=3){let t=e[i],a=e[i+1],o=e[i+2];if(t<r[0]||t>r[3]||a<r[1]||a>r[4]||o<r[2]||o>r[5])return!1;for(let e=0;e<n.length;e+=4)if(t*n[e]+a*n[e+1]+o*n[e+2]>n[e+3])return!1}return!0}function h5(e){let t=e.map(({position:e})=>u5(e)),n=[];return e.map(({position:r,bends:i},a)=>{let o=[];for(let r=0;r<e.length;r++)r!==a&&e[r].bends===i&&d5(t[a],t[r])&&(n[r]??=f5(e[r]),n[r].length&&o.push(r));let s=[];for(let e=0;e<r.length;e+=9){let i=!1;for(let a=0;a<o.length&&!i;a++)i=m5(r,e,n[o[a]],t[o[a]]);i||s.push(e)}return s})}var g5=.2,_5=Math.cos(ro.degToRad(62)),v5=.7,y5=.2,b5=.5,x5=[1,.85,.55];function S5(e){let t=e.clone;return Object.assign(e,{onBeforeCompile:e=>{let t=K.lights_lambert_pars_fragment.replace(`saturate( dot( geometryNormal, directLight.direction ) )`,`saturate( ( dot( geometryNormal, directLight.direction ) + ${g5} ) / 1.2 )`);e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,t)},clone:()=>S5(t.call(e))})}var C5=w8(p8(r5(c8(S5(new bm({vertexColors:!0})))))),w5=w8(p8(new ym({name:`window`,color:J.windows.glass,emissive:J.windows.glow,emissiveIntensity:.35}))),T5=25e-5;function E5(e){let t=(e.index?e.toNonIndexed():e).getAttribute(`position`).array,n=t.length/3,r=new Float32Array(n),i=new Float32Array(n);for(let e=0,a=0;e<n;e+=3,a+=9){let n=t[a+3]-t[a],o=t[a+4]-t[a+1],s=t[a+5]-t[a+2],c=t[a+6]-t[a],l=t[a+7]-t[a+1],u=t[a+8]-t[a+2];r[e]=o*u-s*l,r[e+1]=s*c-n*u,r[e+2]=n*l-o*c;let d=Math.sqrt(r[e]**2+r[e+1]**2+r[e+2]**2)||1;for(let t=e;t<e+3;t++)i[t]=r[t]/d}let a=2**Math.ceil(Math.log2(n)),o=new Int32Array(a).fill(-1),s=new Int32Array(n),c=new Int32Array(n);for(let e=0;e<n;e++){let[n,r,i]=[Math.round(t[e*3]/T5),Math.round(t[e*3+1]/T5),Math.round(t[e*3+2]/T5)],l=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&a-1;c[e]=l,s[e]=o[l],o[l]=e}let l=new Float32Array(t.length),u=new Uint8Array(n),d=new Int32Array(n);for(let e=0;e<n;e++){if(u[e])continue;let[n,a,f,p]=[1,0,0,0];d[0]=e,u[e]=1;for(let l=0;l<n;l++){let m=d[l]-d[l]%3;a+=r[m],f+=r[m+1],p+=r[m+2];for(let r=o[c[e]];r>=0;r=s[r]){if(u[r])continue;let a=r-r%3;i[m]*i[a]+i[m+1]*i[a+1]+i[m+2]*i[a+2]<_5||Math.abs(t[r*3]-t[e*3])+Math.abs(t[r*3+1]-t[e*3+1])+Math.abs(t[r*3+2]-t[e*3+2])>T5*3||(u[r]=1,d[n++]=r)}}let m=Math.sqrt(a*a+f*f+p*p)||1;for(let e=0;e<n;e++){let t=d[e]*3;l[t]=a/m,l[t+1]=f/m,l[t+2]=p/m}}return{at:t,looks:l}}var e7=0,t7=()=>e7,n7=()=>e7>0,r7=(e,t)=>t;function i7(e){let t=0;for(let n=-40;n<=40;n+=10){let r=Array.from({length:e},(t,r)=>Math.sin(r/e*Math.PI*2+n/180*Math.PI));t+=Math.max(...r)-Math.min(...r)}return t}var a7=(e,t)=>e===t?1:i7(t)/i7(e),o7=500;function Y(e,t=e){let n=new Map;return(...t)=>{let r=`${e7} ${t.join()}`,i=n.get(r);return i||(n.size>=o7&&n.clear(),n.set(r,i=E5(e(...t)))),i}}var s7=[`position`,`normal`,`color`],c7=1.3;function l7(e,{foot:t,tall:n}){let r=new Float32Array(e.length);for(let i=0;i<r.length;i+=3){let a=Math.max(0,(e[i+1]-t[1])/n),o=c7*a**.30000000000000004;r[i]=n*a**c7,r[i+1]=(e[i]-t[0])*o,r[i+2]=(e[i+2]-t[2])*o}return r}var X=class{pieces=[];add(e,t,{at:n=[0,0,0],scale:r=1,turn:i=[0,0,0],facet:a=v5,bends:o,always:s}={}){let c=e instanceof cu?E5(e):e,{at:l,looks:u}=c,d=typeof r==`number`?[r,r,r]:r,f=new es().compose(new U(...n),new io().setFromEuler(new us(...i)),new U(...d)),p=f.elements,m=new Float32Array(l.length),h=1/0,g=-1/0;for(let e=0;e<l.length;e+=3){let t=l[e],n=l[e+1],r=l[e+2];m[e]=p[0]*t+p[4]*n+p[8]*r+p[12],m[e+1]=p[1]*t+p[5]*n+p[9]*r+p[13],m[e+2]=p[2]*t+p[6]*n+p[10]*r+p[14],h=Math.min(h,m[e+1]),g=Math.max(g,m[e+1])}let _=new W().getNormalMatrix(f).elements,v=new G(t),y=new Float32Array(l.length),b=new Float32Array(l.length),x=Math.max(1e-6,g-h),S=y5*Math.min(1,x/b5);for(let e=0;e<l.length;e+=3){let t=1-(m[e+1]-h)/x,n=S*t*Math.sqrt(t);b[e]=v.r*(1-n*x5[0]),b[e+1]=v.g*(1-n*x5[1]),b[e+2]=v.b*(1-n*x5[2])}for(let e=0;e<l.length;e+=9){let t=m[e+3]-m[e],n=m[e+4]-m[e+1],r=m[e+5]-m[e+2],i=m[e+6]-m[e],o=m[e+7]-m[e+1],s=m[e+8]-m[e+2],c=n*s-r*o,l=r*i-t*s,d=t*o-n*i,f=a/(Math.sqrt(c*c+l*l+d*d)||1);for(let t=e;t<e+9;t+=3){let e=_[0]*u[t]+_[3]*u[t+1]+_[6]*u[t+2],n=_[1]*u[t]+_[4]*u[t+1]+_[7]*u[t+2],r=_[2]*u[t]+_[5]*u[t+1]+_[8]*u[t+2],i=(1-a)/(Math.sqrt(e*e+n*n+r*r)||1),o=e*i+c*f,s=n*i+l*f,p=r*i+d*f,m=Math.sqrt(o*o+s*s+p*p)||1;y[t]=o/m,y[t+1]=s/m,y[t+2]=p/m}}return this.pieces.push({position:m,normal:y,color:b,sway:o&&l7(m,o),shape:c,place:f,bends:o}),this}build(e=C5,t=!1){let{pieces:n}=this,r=t?null:h5(n),i=n.reduce((e,t,n)=>e+(r?r[n].length*9:t.position.length),0),a=e=>{let t=new Float32Array(i),a=0;return n.forEach((n,i)=>{let o=n[e],s=r?.[i];if(!s)o&&t.set(o,a),a+=n.position.length;else for(let e of s){if(o)for(let n=0;n<9;n++)t[a+n]=o[e+n];a+=9}}),new vl(t,3)},o=new cu;for(let e of s7)o.setAttribute(e,a(e));return n.some(e=>e.sway)&&o.setAttribute(`sway`,a(`sway`)),this.pieces=[],new dd(o,e)}},u7=(e,t=1)=>new im(e,t),d7=(e,t=7,n=5)=>new sm(e,t,n),f7=(e,t=7)=>new df(e,e*.35,t,1,!0),p7=(e,t,n)=>new cf(e,t,n),m7=(e,t,n,r=8)=>{let i=r7(Math.max(e,t),r);return new uf(e*a7(i,r),t*a7(i,r),n,i)};function h7(e,t){let n=[],r=[],i=new U(1,0,0),a=[-1,0,1],o=a.length;e.forEach((s,c)=>{let l=e[Math.min(c+1,e.length-1)].clone().sub(e[Math.max(c-1,0)]);Math.hypot(l.x,l.z)>1e-4&&i.set(l.z,0,-l.x).normalize();let u=t(c/(e.length-1))/2;for(let e of a)n.push(s.x+i.x*u*e,s.y,s.z+i.z*u*e);if(c===0)return;let[d,f]=[c*o,c*o-o];for(let e=0;e<o-1;e++)r.push(f+e,d+e,f+e+1,d+e,d+e+1,f+e+1)});let s=new cu;return s.setAttribute(`position`,new xl(n,3)),s.setIndex(r),s.computeVertexNormals(),s}function g7(e){e.traverse(e=>{e instanceof dd&&e.geometry.dispose()})}function _7(e,t,n){let r=Math.sin((e+1)*(t*78.233+12.9898))*43758.5453;return n[Math.floor((r-Math.floor(r))*n.length)]}var v7=Math.PI*2,y7=1e-4,b7=(e,t=1)=>e.reduce((n,r,i)=>{let a=e[(i+1)%e.length];return n+r[0]*a[t]-a[0]*r[t]},0),x7=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);function S7(e,t,n){let r=x7(t,n);if(r<1e-9)return x7(e,t);let[i,a]=[t,n].map(t=>[0,1,2].map(n=>e[n]-t[n]));return Math.hypot(i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0])/r}var C7=.15;function w7(e,t){let n=[...e],r=e=>n[0].reduce((t,n,r)=>Math.max(t,e(r)),0),i=e=>e.reduce((t,n)=>t+x7(n,e[0]),0),a=(e,t)=>{n.length<3||i(n[e])<i(n[t])*.55||r(r=>x7(n[e][r],n[t][r]))>C7||(n[t]=n[t].map(([t,,r],i)=>[t,n[e][i][1],r]),n.splice(e,1))};for(a(n.length-1,n.length-2),a(0,1);n.length>2&&!t;){let e=n.slice(1,-1).map((e,t)=>r(r=>S7(e[r],n[t][r],n[t+2][r]))),t=Math.min(...e);if(t>t7())break;n.splice(e.indexOf(t)+1,1)}return n}function T7(e,t){let n=e.map((e,t)=>t),r=e.length,i=t=>{let[i,a]=[n[(t+n.length-1)%n.length],n[(t+1)%n.length]],o=0;for(let t=(i+1)%r;t!==a;t=(t+1)%r)o=Math.max(o,S7(e[t],e[i],e[a]));return o},a=n.map((e,t)=>i(t));for(;n.length>4;){let e=Math.min(...a);if(e>t)break;let r=a.indexOf(e);n.splice(r,1),a.splice(r,1);for(let e of[(r+n.length-1)%n.length,r%n.length])a[e]=i(e)}return e.map(t=>n.reduce((n,r)=>x7(t,e[r])<x7(t,n)?e[r]:n,e[n[0]]))}function E7(e,t,n){let r=w7(e,n);return t&&r.length===2&&r[0].every((e,t)=>Math.abs(e[1]-r[1][t][1])<t7()*1.2)&&(r=[r[0].map(([e,,t],n)=>[e,r[1][n][1],t])]),r.map(e=>T7(e,n?y7:t7()/2))}var e9=e=>{let t=(n7()?E7(e,!1,!1):e).at(-1);return n7()?t.filter((e,n)=>e!==t[(n+1)%t.length]):t};function t9(e,t=`closed`,n=!1){let r=n7()?E7(e,t!==`open`,n):e,i=r[0].length,a={closed:i-2,dented:i,open:0}[t],o=new Float32Array(((r.length-1)*i*2+a)*9),s=b7(r[0],2)>0,c=0,l=e=>{o[c++]=e[0],o[c++]=e[1],o[c++]=e[2]},u=(e,t,n)=>{e!==t&&t!==n&&e!==n&&(l(e),l(s?n:t),l(s?t:n))};for(let e=1;e<r.length;e++)for(let t=0;t<i;t++){let[n,a,o]=[r[e-1],r[e],(t+1)%i];u(n[t],n[o],a[o]),u(n[t],a[o],a[t])}let d=r[r.length-1];if(t===`closed`)for(let e=2;e<i;e++)u(d[0],d[e-1],d[e]);if(t===`dented`){let e=[0,1,2].map(e=>d.reduce((t,n)=>t+n[e],0)/i);d.forEach((t,n)=>u(e,t,d[(n+1)%i]))}return new cu().setAttribute(`position`,new vl(o.subarray(0,c),3))}var n9=(e,t)=>e.map(([e,n])=>[e,t,n]);function r9(e,t,n=1){return n7()&&(n=1),e.flatMap(([r,i],a)=>{let o=typeof t==`number`?t:t[a];if(!o)return[[r,i]];let s=t=>[e[(a+e.length-1)%e.length],e[(a+1)%e.length]].map(([e,n])=>{let a=Math.min(.5,t/Math.hypot(e-r,n-i));return[(e-r)*a,(n-i)*a]}),[c,l]=s(o);return n7()&&Math.hypot(c[0]+l[0],c[1]+l[1])/2<t7()*.7&&([c,l]=s(y7)),Array.from({length:n+1},(e,t)=>{let[a,o]=[(1-t/n)**2,(t/n)**2];return[r+c[0]*a+l[0]*o,i+c[1]*a+l[1]*o]})})}function i9(e,t){let n=Math.sign(b7(e)),r=(e,t)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1]);return[(e[1]-t[1])/r*n,(t[0]-e[0])/r*n]};return e.map((n,i)=>{let[a,o]=[r(e[(i+e.length-1)%e.length],n),r(n,e[(i+1)%e.length])],s=t/(1+a[0]*o[0]+a[1]*o[1]);return[n[0]+(a[0]+o[0])*s,n[1]+(a[1]+o[1])*s]})}function Z(e,t,n){let r=r7(Math.max(...e.map(([e])=>e)),t),i=a7(r,t);return t9(e.map(([e,t])=>Array.from({length:r},(n,a)=>{let o=a/r*v7;return[Math.sin(o)*e*i,t,Math.cos(o)*e*i]})),n)}function a9({at:e,looks:t},n){let r=[0,1,2].map(()=>new U),[i,a,o]=r,s=[];for(let t=0;t<e.length;t+=9)if(r.forEach((n,r)=>n.fromArray(e,t+r*3)),n(r,a.clone().sub(i).cross(o.clone().sub(i)).normalize()))for(let e=t;e<t+9;e++)s.push(e);return{at:s.map(t=>e[t]),looks:Float32Array.from(s,e=>t[e])}}var o9={heights:[-62,-22,18,54,90],sides:8,fuller:1.03,top:`open`},s9={heights:[-56,-6,44,90],sides:8,fuller:1.03,top:`open`},c9={heights:[-56,-10,36,90],sides:7,fuller:1.03,top:`open`},l9={heights:[-35,18,62],sides:6,fuller:1.08,top:`closed`},u9={heights:[-30,45],sides:5,fuller:1.15,top:`closed`},d9=[[0,-1.2],[1.2,0],[0,1.2],[-1.2,0]],f9=.27,Q=Y((e,t=1)=>{if(e>f9||t!==1)return u7(e,t);let[n,r]=[7,1.03],i=[-90,-34,12,57].map(ro.degToRad).map(t=>Array.from({length:n},(i,a)=>{let[o,s]=[(a+.5)/n*v7,Math.max(y7,Math.cos(t))*e*r];return[Math.sin(o)*s,Math.sin(t)*e*(t>.9?1.1:r),Math.cos(o)*s]}));return i[0].fill(i[0][0]),t9(i)},function(e,t=1){let n=e/t7();if(n<1){let[t,n,r,i]=d9.map(([t,n])=>[t*e,n*e,e*.6]),a=[t,n,r,t,r,i].flat();return new cu().setAttribute(`position`,new xl(a,3))}let{heights:r,sides:i,fuller:a,top:o}=!t||n<1.1?u9:n>6.3?o9:e>.35?s9:n>1.7?c9:l9;return t9(r.map(ro.degToRad).map(t=>Array.from({length:i},(n,r)=>{let o=(r+.5)/i*v7,s=Math.cos(t)*e*a;return[Math.sin(o)*s,Math.sin(t)*e*a,Math.cos(o)*s]})),o,!0)}),p9=Y(e=>new df(e,e*.8,6,1,!0).translate(0,e*.4,0).rotateX(1.15)),m9=Y(e=>Z([[e*.96,-e*.35],[e*.9,e*.42],[0,e*.98]],7,`open`)),h9=Y(p7,(e,t,n)=>{let r=[[t,n],[e,n],[e,t]].map(e=>Math.min(...e)),i=Math.min(t7()*2,Math.max(...r)-1e-9),a=p7(e,t,n),o=Array.from(a.index.array).filter((e,t)=>r[Math.floor(t/12)]>i);return a.setIndex(o),a}),g9=(e,t)=>[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],_9=(e,t)=>Math.min(.1,Math.min(e,t)*.14),v9=Y((e,t,n,r=_9(e,n))=>{let i=r?r9(g9(e,n),r):g9(e,n),a=Math.min(r||Math.min(e,n)*.16,t*.42);return t9([n9(i,-t/2),n9(i,t/2-a),n9(i9(i,a),t/2)])},(e,t,n,r=_9(e,n))=>{let i=r?r9(g9(e,n),r):g9(e,n);return t9([n9(i,-t/2),n9(i,t/2)])}),y9=(e,t,n,r)=>t9([n9(e,-r/2),n9(i9(e,Math.min(.03,r/2,t*.12,n*.12)),r/2)]).rotateX(Math.PI/2),b9=(e,t)=>t9([n9(e,t/2)]).rotateX(Math.PI/2),x9=Y((e,t,n)=>{let r=r9(g9(e,t),Math.min(e,t)*.26);return Math.max(e,t)<.4?b9(r,n):y9(r,e,t,n)}),S9=Y((e,t,n)=>{let r=Math.min(e*.46,t*.46);return y9(r9(g9(e,t),[r,r,0,0],2),e,t,n)}),C9=Y((e,t)=>Z([[e,-t/2],[e,t/2]],6,`open`)),w9=Y((e,t)=>t9([[.94,-.02],[1,.08],[.55,.55],[.17,.95]].map(([n,r])=>n9(r9(g9(e*n*2,e*n*2),e*n*.4),r*t)))),T9=Y((e,t,n)=>{let r=r9([[-e/2,0],[e/2,0],[0,-t]],[.08,.08,.2]);return t9([n9(r,-n/2),n9(r,n/2-.045),n9(i9(r,.045),n/2)]).rotateX(Math.PI/2)}),E9=Y((e,t,n,r=8)=>{let i=Math.min(.09,e*.42,n*.4);return Z([[t,-n/2],[e+(t-e)*i/n,n/2-i],[e-i,n/2]],r)}),eS=Y((e,t,n=8)=>Z([[.86,0],[1,.09],[.6,.52],[.26,.85],[.1,.96]].map(([n,r])=>[n*e,(r-.5)*t]),n)),tS=[[[0,-.03,.2,.37],[-.3,.09,-.08,.38],[.27,.04,-.1,.4],[-.62,-.04,.02,.3],[.64,-.05,.02,.29],[-.84,-.13,.08,.17],[0,.05,-.32,.27]],[[.12,-.04,.2,.37],[-.18,.1,-.1,.41],[.38,.03,-.12,.34],[-.54,-.02,.02,.32],[.62,-.06,.04,.27],[-.83,-.13,.08,.18],[.84,-.14,.02,.17]],[[-.05,-.03,.2,.37],[.3,.1,-.08,.39],[-.3,.05,-.12,.37],[.64,-.04,.03,.31],[-.63,-.05,.03,.28],[.85,-.14,.12,.15],[.02,.05,-.33,.26]]],nS=-.27,rS=.2,iS=.94,{cheek:aS,...oS}=J.weather.cloud,[sS,cS,lS]=[oS.top,oS.middle,oS.below].map(e=>new G(e)),{ink:uS}=J;function dS([e,t,n,r]){let i=new X,a=(i,a,o)=>({at:[e+Math.sin(i)*Math.cos(a)*r*o,t+Math.sin(a)*r*o,n+Math.cos(i)*Math.cos(a)*r*o],turn:[-a,i,0]}),o=e=>new cm(e,.017,4,8,Math.PI).rotateZ(Math.PI);for(let e of[-1,1])i.add(o(.062),uS,a(e*.42,.62,.99)),i.add(f7(.065,8).rotateX(Math.PI/2),aS,a(e*.74,.38,.97));return i.add(o(.05),uS,a(0,.45,.99)).build().geometry}var fS=[.3,.6,.87].flatMap(e=>[-.55,0,.55].map(t=>{let n=Math.sqrt(1-e**2);return new U(t*n,e,Math.sqrt(1-t**2)*n)})),pS=([e,t,n,r],i)=>{let a=u7(r,r<rS?1:2).rotateY(i*1.3).rotateX(i*.7).translate(e,t,n),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++)o.getY(e)<t&&o.setY(e,t+(o.getY(e)-t)*(t-nS)/r);return E5(a)};function mS([e,t,n,r],i,a){let o=new U(e,t,n).sub(i);return o.addScaledVector(a,-Math.max(0,o.dot(a))),o.y>0&&(o.y*=r/(t-nS)),o.length()<r*iS}function hS(e){let t=tS[e%tS.length],n=new X;t.forEach((e,r)=>{let i=t.filter(t=>t!==e&&t[3]>=rS);n.add(a9(pS(e,r),(e,t)=>fS.some(n=>t.dot(n)>0&&!i.some(t=>e.every(e=>mS(t,e,n))))),J.plain)});let r=n.build().geometry,[i,a]=[r.getAttribute(`position`),r.getAttribute(`color`)],o=new G;for(let e=0;e<i.count;e+=3){let t=(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3;t>.1?o.lerpColors(cS,sS,Math.min(1,(t-.1)/.2)):o.lerpColors(lS,cS,(t-nS)/.37);for(let t=0;t<3;t++)a.setXYZ(e+t,o.r,o.g,o.b)}return{whole:_3([dS(t[0]),r]),puffs:r}}var gS=[{aside:.62,up:.16,ahead:.05,size:.34,after:0},{aside:-.58,up:.3,ahead:.12,size:.27,after:.1},{aside:.1,up:.52,ahead:-.05,size:.22,after:.2}],_S=.35,vS=1.7,yS=.45,bS=.25,xS=gS.length*2,SS=e=>ro.smoothstep(e,0,1);function CS(e,t){let n=new Cd(new X().add(u7(1,1),J.weather.cloud.wisp).build().geometry,t,xS);n.name=`wisps`,n.count=0,n.frustumCulled=!1,e.add(n);let r=[],i=new nc;return{leave(e,t,n,i,a){let o=Math.hypot(i,a)||1,[s,c]=[i/o,a/o],l=gS.map(({aside:r,up:i,ahead:a,size:o,after:l})=>({x:e+s*a-c*r,y:t+i,z:n+c*a+s*r,dx:s,dz:c,size:o,age:-l}));r=[...r,...l].slice(-xS)},update(e){if(r.length||n.count){for(let t of r)t.age+=e;r=r.filter(e=>e.age<vS),n.count=0;for(let e of r){if(e.age<=0)continue;let t=1-(1-e.age/vS)**2;i.position.set(e.x+e.dx*yS*t,e.y+bS*t,e.z+e.dz*yS*t),i.scale.setScalar(e.size*SS(e.age/_S)*SS((vS-e.age)/1.35)),i.updateMatrix(),n.setMatrixAt(n.count++,i.matrix)}n.instanceMatrix.needsUpdate=!0}}}}var wS=.2,TS=.08,ES=2,eC=1.6,tC={left:wS,clear:.3,whole:.8},nC=.1,rC=1,iC=.96,aC=.18,oC=.7,sC=4,cC=.8,lC=1.6,uC=.6,dC=.5,fC=.55,pC=.12,mC=.8,hC=2.2,gC=.09,_C=.3,vC=.5,yC=.55,bC=.65,xC=.75,SC=.09,CC=.8,wC=.5,TC=10,EC=new bu({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function ew(e){let t=new ym({vertexColors:!0,color:J.weather.cloud.shade,roughness:1,transparent:!0,emissive:J.weather.cloud.glow,emissiveIntensity:.34});return t.userData.hole=e,t.onBeforeCompile=t=>{t.uniforms.hole=e,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 hole;`).replace(`#include <opaque_fragment>`,`float away = distance(-vViewPosition.xy / vViewPosition.z, hole.xy) * vViewPosition.z / hole.w;
      diffuseColor.a *= 1.0 - hole.z * ${1-tC.left} * (1.0 - smoothstep(${tC.clear.toFixed(2)}, ${tC.whole.toFixed(2)}, away));
      #include <opaque_fragment>`)},t}var tw=e.oceanRadius*1.05,nw=64;function rw(e){let t=e.getAttribute(`position`),n=e.getIndex().array,r=e=>Math.min(63,Math.max(0,Math.floor((e+tw)/(2*tw)*nw))),i=Array.from({length:4096},()=>[]);for(let e=0;e<n.length;e+=3){let a=[n[e],n[e+1],n[e+2]],[o,s]=[a.map(e=>t.getX(e)),a.map(e=>t.getZ(e))];for(let t=r(Math.min(...s));t<=r(Math.max(...s));t++)for(let n=r(Math.min(...o));n<=r(Math.max(...o));n++)i[t*nw+n].push(e)}let a=[0,0,0],o=(e,r,i)=>{let[o,s,c]=[n[e],n[e+1],n[e+2]],[l,u]=[t.getX(c),t.getZ(c)],[d,f,p,m]=[t.getX(o)-l,t.getZ(o)-u,t.getX(s)-l,t.getZ(s)-u],h=d*m-p*f;return a[0]=((r-l)*m-p*(i-u))/h,a[1]=(d*(i-u)-(r-l)*f)/h,a[2]=1-a[0]-a[1],Math.min(a[0],a[1],a[2])};return(e,t,s)=>{let c=-1,l=-1/0;for(let e of i[r(s)*nw+r(t)]){let n=o(e,t,s);if(n>l&&([c,l]=[e,n]),n>=0)break}if(c<0)return 0;o(c,t,s);let[u,d]=[0,0];for(let t=0;t<3;t++){let r=Math.max(0,a[t]);u+=e(n[c+t])*r,d+=r}return u/d}}var iw={wide:1,deep:1},aw=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function ow(e,t,n){let[r,i]=[n.x-t.x,n.z-t.z],a=((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i),o=Math.min(1,Math.max(0,a));return aw(e,{x:t.x+o*r,z:t.z+o*i})}function sw(e,t,n,r){if(e===n||e===r||t===n||t===r)return!1;let i=(e,t,n)=>(t.x-e.x)*(n.z-e.z)>(t.z-e.z)*(n.x-e.x);return i(e,t,n)!==i(e,t,r)&&i(n,r,e)!==i(n,r,t)}function cw({u:e,v:t},{wide:n,deep:r}=iw){let i=2*e-1,a=2*t-1;return{x:i*Math.sqrt(1-a*a/2)*n,z:a*Math.sqrt(1-i*i/2)*r}}function lw(e,{wide:t,deep:n}){if(Math.hypot(e.x/t,e.z/n)<=1)return e;let[r,i]=[Math.SQRT1_2,Math.SQRT1_2],[a,o]=[Math.abs(e.x),Math.abs(e.z)];for(let e=0;e<6;e++){let e={x:(t**2-n**2)*r**3/t,z:(n**2-t**2)*i**3/n},s=Math.hypot(t*r-e.x,n*i-e.z),c=Math.hypot(a-e.x,o-e.z);r=Math.max(0,(a-e.x)*s/c+e.x)/t,i=Math.max(0,(o-e.z)*s/c+e.z)/n;let l=Math.hypot(r,i);r/=l,i/=l}return{x:Math.sign(e.x)*t*r,z:Math.sign(e.z)*n*i}}function uw(e,t=iw){let n=lw(e,t),r=1/Math.max(1,Math.hypot(n.x/t.wide,n.z/t.deep)),i=n.x/t.wide*r,a=n.z/t.deep*r,o=e=>Math.sqrt(Math.max(0,e)),s=(e,t)=>{let n=2+e*e-t*t,r=2*Math.SQRT2*e;return(o(n+r)-o(n-r))/2};return{u:(s(i,a)+1)/2,v:(s(a,i)+1)/2}}var dw=3600;function fw(e,t){let n=t=>e[(t+1)%e.length],r=e.map((e,t)=>aw(e,n(t))),i=r.reduce((e,t)=>e+t)/t,a=[],o=0;return e.forEach((e,s)=>{for(;a.length<t&&a.length*i<=o+r[s];){let t=r[s]?(a.length*i-o)/r[s]:0;a.push({x:e.x+(n(s).x-e.x)*t,z:e.z+(n(s).z-e.z)*t})}o+=r[s]}),a}function pw(e,t){let n=new cu;return n.setAttribute(`position`,new xl(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function mw(e,{thick:t,tuck:n}){let r=[[-.055,.1],[n*.45,.74],[n*.45+.36,1]],i=e.flatMap(({x:e,z:t})=>[e,0,t]),a=e.length/2;for(let[n,o]of r)for(let r=0;r<a;r++){let[a,s,c]=[e.at(r*2-1),e[r*2],e[r*2+1]],l=aw(a,c)/n;i.push(s.x-(a.z-c.z)/l,-t*o,s.z-(c.x-a.x)/l)}let o=[];for(let e=0;e<a;e++){let t=(e+1)%a,[n,i,s]=[e*2,e*2+1,t*2],c=n=>[a*2+n*a+e,a*2+n*a+t],[l,u]=c(0);o.push(n,l,i,i,l,u,i,u,s);for(let e=1;e<r.length;e++){let[[t,n],[r,i]]=[c(e-1),c(e)];o.push(t,r,n,n,r,i)}}return pw(i,o)}function hw(t,n){let r=e.oceanRadius/n,i=n*6,a=t.deep>t.wide,o=a?{wide:t.deep,deep:t.wide}:t,[s,c]=[h4(o,0).x,h4(o,Math.PI/2).z],l=s-c,u=Math.round(c/r),d=Math.round(2*l/r),f=Array.from({length:d+1},(e,t)=>({x:d?l-2*l*t/d:0,z:0})),p=f.map(()=>0),m=[],h=e=>{let t=e%(2*d||1);return t<=d?t:2*d-t},g=[],_=Array.from({length:dw},(e,t)=>{let n=-t/dw*Math.PI*2;return{...h4(o,n),end:Math.sign(Math.cos(n))*l}});for(let e=1;e<=u;e++){let t=e/u,n=_.map(({x:e,z:n,end:r})=>({x:e*t+r*(1-t),z:n*t})),r=f.length,a=2*d+6*e,o=e===u?Math.ceil(i/a):1;g=fw(n,a*o),f.push(...g),p.push(...g.map(()=>t*t));let s=e=>r+e%(a*o),c=e=>s(e*o),[l,v]=[0,0];for(let t of[e,e+d,e,e,e+d,e])for(let e=0;e<t;e++,l++){for(let e=l*o;e<(l+1)*o;e++)m.push(s(e),s(e+1),h(v));e<t-1&&m.push(c(l+1),h(v+1),h(v++))}h=c}let v=({x:e,z:t})=>a?{x:t,z:-e}:{x:e,z:t};return{surface:pw(f.map(v).flatMap(({x:e,z:t})=>[e,0,t]),m),slab:mw(g.map(v),f4(t)),calm:p,rim:f.length-g.length}}var gw=[{x:1.1,z:0,speed:.9,high:.13},{x:.6,z:1.7,speed:-.7,high:.12},{x:2.3,z:-2.3,speed:1.1,high:.04}],_w=[{x:12.3,z:4.1,speed:4.6},{x:-5.7,z:13.9,speed:-3.7},{x:8.9,z:-9.7,speed:4.1}],vw=.03,yw=J.sea.still,bw=J.sea.line,xw=J.sea.dip,Sw=.12,Cw=1.6,ww=4,Tw=4,Ew=1.3,eT=.4,tT=.05,nT=.5,rT=.03,iT=.05,aT=3,oT=.05,sT=.6,cT=.05,lT=.22,uT=.07,dT=.45,fT=.04,pT=.2,mT=.35,hT=.06,gT=.06,_T=[.17,.29],vT=[.1,.6],yT=[.88,1],bT=.02,xT=.22/(2*Math.PI)/(2*bT),ST=.75,CT=.45,wT=e=>`vec3(${new G(e).toArray().map(e=>e.toFixed(4))})`;function TT(){let e=S5(new bm),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float foam;
attribute vec3 part;
varying float vFoam;
varying vec3 vPart;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFoam = foam;
vPart = part;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFoam;
varying vec3 vPart;`).replace(`#include <color_fragment>`,`float top = vPart.y / max(0.001, length(vPart));
        float pale = vFoam * smoothstep(${_T}, vFoam) * smoothstep(${yT.map(e=>e.toFixed(2))}, top);
        vec3 sea = mix(${wT(yw)}, ${wT(xw)}, smoothstep(${vT}, -vFoam));
        diffuseColor.rgb = mix(sea, ${wT(bw)}, pale);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        vec3 facet = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        normal = normalize(mix(normal, facet, ${ST}));
        normal = normalize(mix((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz, normal, ${CT}));`)},w8(p8(e),!0)}var ET=S5(new bm({vertexColors:!0})),eE=.2,tE=J.sea.below;function nE(e){let t=e.getAttribute(`position`),[n,r,i]=[new G(yw),new G(tE),new G],a=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)i.lerpColors(n,r,Math.min(1,-t.getY(e)/eE)).toArray(a,e*3);return new vl(a,3)}function rE(e){let t=e.getIndex().array,n=Array.from({length:e.getAttribute(`position`).count},()=>new Set);for(let e=0;e<t.length;e+=3)for(let[r,i]of[[0,1],[1,2],[2,0]])n[t[e+r]].add(t[e+i]),n[t[e+i]].add(t[e+r]);let r=new Uint32Array(n.length+1);return n.forEach((e,t)=>r[t+1]=r[t]+e.size),{list:Uint32Array.from(n.flatMap(e=>[...e])),from:r}}function iE(e,t,n){let{surface:r,slab:i,calm:a,rim:o}=hw(e,t);i.setAttribute(`color`,nE(i));let s=r.getAttribute(`position`),c=new vl(new Float32Array(s.count),1);s.setUsage(aa),c.setUsage(aa),r.setAttribute(`foam`,c);let l=new vl(new Float32Array(s.count*3),3).setUsage(aa);r.setAttribute(`part`,l);let u=new dd(r,n);u.name=`surface`,u.receiveShadow=!0;let d=new dd(i,ET);return d.name=`slab`,u.add(d),{mesh:u,side:i.getAttribute(`position`),below:i.getAttribute(`position`).getY(s.count-o),position:s,foam:c,part:l,calm:a,rim:o,read:rw(r),going:new Int8Array(s.count).fill(1),turned:new Float32Array(s.count).fill(-1),near:rE(r),ripple:new Float32Array(s.count),lifted:new Float32Array(s.count),slosh:new Float32Array(s.count),dip:new Float32Array(s.count),wake:new Float32Array(s.count),asideX:new Float32Array(s.count),asideZ:new Float32Array(s.count),rings:t}}var aE=()=>0,oE=.9,sE=9,cE=.35,lE=3,uE=.3;function dE(e,t){let{geometry:n,material:r}=new X().add(e,J.sea.splash,{facet:.3}).build();return new Cd(n,r,t)}var fE=.5,pE=.085,mE=9,hE=1.7,gE=3.4,_E=7,vE=2,yE=2.5,bE=.5,xE=1.2,SE=.045,CE=.012,wE=4,TE=.004,EE=.025,eD=[0,1.05,1.25,1.4,1.55],$=.42,{sand:tD,grass:nD}=J.land;function rD(e){return eD[e]}var iD=[[1,-.37],[.886,.2],[.79,.33]],aD=[[.82,.26],[.79,.365],[.69,$]],oD=.04,sD=.4,cD=e=>Y(t=>{let n=r9(Array.from({length:11},(e,n)=>{let r=n/11*Math.PI*2;return[Math.sin(r)*t,Math.cos(r)*t]}),t*oD);return t9(e.map(([e,t])=>n9(n.map(([t,n])=>[t*e,n*e]),t)))}),lD=cD(iD),uD=cD(aD);function dD(e,t,n=nD){let r=rD(e),i={turn:[0,t*Math.PI*2,0],facet:sD},a=new X().add(lD(r),tD,i);return e>1&&a.add(uD(r),n,i),new rc().add(a.build())}var fD=rD(4),pD=.22;function mD(e,t){return fD-.11*t*Math.cos(Math.min(1,Math.abs(e))*Math.PI/2)**2}function hD(e,t,n){let r=Math.hypot(e.x,e.z),i=Math.abs(t*e.x+n*e.z)/r,a=Math.abs(t*e.z-n*e.x)/r,o=i>r?Math.hypot(i-r,a):a;return mD(i/r,r)-pD-o}var gD={color:tD,edge:[[0,-.37],[.2,.2],[.33,.33]]},_D={color:nD,edge:[[.28,.26],[.33,.365],[.47,$]]};function vD({edge:e},t){let n=e.findIndex(([e])=>e>=t);if(n<0)return e[e.length-1][1];if(n===0)return-1/0;let[[r,i],[a,o]]=[e[n-1],e[n]];return i+(o-i)*(t-r)/(a-r)}var yD=e=>Math.max(gD.edge[0][1],vD(gD,e),vD(_D,e)),bD=(e,t,n)=>yD(hD(e,t,n)+pD);function xD(e,t,n=()=>[_D]){let r=Math.hypot(e.x,e.z),[i,a]=[e.x/r,e.z/r],o=r*.4,s=e=>1+.045*Math.sin(t*50+e*2.4),c=e=>[-1,1].flatMap(t=>[-1,0,1].map(n=>[n*t*-o,t*(mD(n*o/r,r)-e)])),l=(e,t)=>r9(e,e.map((e,n)=>t.includes(n)?0:.2)),u=e=>t=>{let n=mD(o/r,r)-t,i=Array.from({length:7},(n,i)=>{let a=(i/6-.5)*Math.PI,o=fD*(i===0||i===6?1:s(i+e*9))-t;return[e*(r+Math.cos(a)*o),Math.sin(a)*o]});return l([[e*o,-n],...i,[e*o,n]],[0,8])},d=(e,t,{edge:n},s)=>{let[c,l]=n[n.length-1],u=fD-c-.09;for(let n=o+.2;n<r+u-.12;n+=.3){let o=n<r?mD(n/r,r)-c-.09:Math.sqrt(u*u-(n-r)**2);e.add(p7(.13,.1,o*2),s,{at:[t*(n-r)*i,l,t*(n-r)*a],turn:[0,-Math.atan2(a,i),0]})}};return[[-1,u(-1)],[0,c],[1,u(1)]].map(([e,t])=>{let o=e*r,s=e=>t(e).map(([e,t])=>[(e-o)*i-t*a,(e-o)*a+t*i]),c=new X;for(let t of[gD,...n(e)])c.add(t9(t.edge.map(([e,t])=>n9(s(e),t)),`dented`),t.color,{facet:sD}),t.ridges&&d(c,e,t,t.ridges);let l=c.build();return l.position.set(o*i,0,o*a),l})}var SD=5,CD=4,wD=.2,TD=.3,ED=.8,eO=.12,tO=.13,nO=12,rO=.05,iO=.618,aO=.755;function oO(){let e=u7(1),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=Math.max(0,t.getY(e)),r=1-.55*n**2;t.setXYZ(e,t.getX(e)*r,t.getY(e)+.75*n**2,t.getZ(e)*r)}return e.computeVertexNormals(),e}var{rainbow:sO}=J.weather,cO=.053,lO=[[0,0],[.24,.2],[.76,.2],[1,0]],uO=26,dO=[1,1-sO.length*cO].map(e=>({x:e,y:-.4}));function fO(){let e=[{x:0,y:-.4,angle:Math.PI},...Array.from({length:27},(e,t)=>({x:0,y:0,angle:Math.PI*(1-t/uO)})),{x:0,y:-.4,angle:0}],t=sO.map((t,n)=>{let r=e.flatMap(({y:e,angle:t})=>lO.flatMap(([r,i])=>{let a=1-(n+r)*cO;return[Math.cos(t)*a,e+Math.sin(t)*a,i*cO]})),i=[];for(let t=0;t<e.length-1;t++)for(let e=0;e<lO.length-1;e++){let[n,r]=[t*lO.length+e,(t+1)*lO.length+e];i.push(n,n+1,r,r,n+1,r+1)}let a=new cu;a.setAttribute(`position`,new xl(r,3)),a.setIndex(i);let o=new G(t);return a.setAttribute(`color`,new xl(r.map((e,t)=>o.toArray()[t%3]),3)),a}),n=_3(t);return t.forEach(e=>e.dispose()),n.computeVertexNormals(),n}var pO=1,mO=2.6,hO=.88,gO=.12,_O=3,vO=.95,yO=.9,bO=2.6,xO=new yu,SO=new fu(new U(0,1,0),0),CO=8.6,wO=.456,TO=(e,t)=>(e-CO*t)/wO,EO=(e,t,n)=>Math.min(n,Math.max(t,e)),ek=e=>EO(e,0,1)**2*(3-2*EO(e,0,1)),tk=e=>Math.atan2(Math.sin(e),Math.cos(e));function nk(e,t,[n,r]=[.04,.88]){let i=t=>{let i=EO(t,n,r),[a,o]=[e(i-.012),e(i+.012)];return Math.atan2(o.x-a.x,o.z-a.z)};return n=>{let r=tk(i(n+.02)-i(n-.02))/.04;return{...e(n),turn:i(n),bank:EO(r/(Math.PI*2)*t,-.7,.7)}}}function rk(e,t){let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z));let r=n[e.length-1],i=Math.max(2,Math.round(r/t)),a=1;return Array.from({length:i+1},(t,o)=>{let s=o/i*r;for(;a<e.length-1&&n[a]<s;)a++;let c=EO((s-n[a-1])/Math.max(1e-9,n[a]-n[a-1]),0,1);return{x:e[a-1].x+(e[a].x-e[a-1].x)*c,z:e[a-1].z+(e[a].z-e[a-1].z)*c}})}function ik(e,t,n=.6){let r=e.length-1,i=[0],a=[0];for(let n=0;n<=r;n++){let[o,s]=[e[Math.max(0,n-1)],e[Math.min(r,n+1)]],c=Math.atan2(s.x-o.x,s.z-o.z);if(n===0){i[0]=c;continue}i.push(i[n-1]+tk(c-i[n-1]));let l=Math.hypot(e[n].x-e[n-1].x,e[n].z-e[n-1].z);a.push(a[n-1]+l+Math.abs(i[n]-i[n-1])/Math.PI*t)}let o=t=>{let o=EO(t,0,1),s=(o-n*Math.sin(o*Math.PI*2)/(Math.PI*2))*a[r],[c,l]=[0,r];for(;l-c>1;){let e=c+l>>1;a[e]<=s?c=e:l=e}let u=(s-a[c])/Math.max(1e-9,a[l]-a[c]),[d,f]=[e[c],e[l]];return{x:d.x+(f.x-d.x)*u,z:d.z+(f.z-d.z)*u,turn:i[c]+(i[l]-i[c])*u}};return e=>{let t=(o(e+.015).turn-o(e-.015).turn)/.03;return{...o(e),y:0,bank:EO(-t*.012,-.2,.2)}}}var ak=e=>e.x>0?1:-1;function ok(t,n,r,i=ak(t)){let[a,o]=[2.5*n,2.1*n],s=function(e,t){let n=Math.min(1,t/Math.max(1e-6,Math.hypot(e.x,e.z)));return{x:e.x*n,z:e.z*n}}(t,e.oceanRadius*r-a-1.8*n),c=3.95*n,l={x:s.x,z:Math.max(s.z,TO(c+1.75*n,r)+o)},u={x:t.x,y:1.5*n,z:t.z+.75*n},d=Math.atan2((u.z-l.z)/o,(u.x-l.x)/a);return nk(e=>{let t=ek(e/.3)*ek((1-e)/.3),r=(1-(1-EO(e/.16,0,1))**2)*ek((1-e)/.24),s=d+i*Math.PI*2*e;return{x:u.x+(l.x+Math.cos(s)*a-u.x)*t,y:u.y+(c+.18*n*Math.sin(e*Math.PI*6)-u.y)*r,z:u.z+(l.z+Math.sin(s)*o-u.z)*t}},.5)}function sk(e,t,n,r){let[i,a]=[1.12*t,4.05*t],o=Math.abs(e.x)<2.5*t,s=(e.x>0?-1:1)*(o&&r?-1:1),c={x:e.x-s*(.45+.5*r)*t,z:e.z},l=TO(a+1.1*t,n)+1.6*t,u=Math.max(l,e.z+EO(2.2*t-e.z,-5*t,6*t)),d=u-6.5*t>l,f=r&&!o?u+(d?-6.5:5)*t:u,p=r&&!o&&!d?-s:s,m={x:e.x+s*Math.sqrt(Math.max(25*t**2,60*t**2-(f-e.z)**2)),z:f},h=e=>{let[n,r,i]=[(1-e)**2,2*e*(1-e),e**2],a=c.x+s*3*t;return{x:n*c.x+r*a+i*m.x,z:(n+r)*c.z+i*m.z}};return nk(e=>{let n=EO(e,0,1)*Math.PI*2,r=(1-Math.cos(n))/2,o=3.2*t*Math.sin(n)*r,[s,c]=[h(r-.01),h(r+.01)],l=Math.hypot(c.x-s.x,c.z-s.z),{x:u,z:d}=h(r),f=ek((e-.045)/.17)*ek((1-e-.045)/.17);return{x:u+(c.z-s.z)/l*p*o,y:i+(a+.12*t*Math.sin(e*Math.PI*4)-i)*f,z:d-(c.x-s.x)/l*p*o}},.36)}function ck(e,t,n){let r=e-t;return e-(r<-n?0:r>n?r:(r+n)**2/(4*n))}function lk(e,t,n){let r=e.x>0?-1:1,[i,a,o]=[{x:e.x+r*2.5*t,z:Math.max(e.z+.5*t,-3*n)},{x:r*6*n,z:-1.5*n},{x:r*1.5*n,z:-14*n}],s=.25;return nk(r=>{let c=(r<s?r**2/(2*s):r-s/2)/(1-s/2),[l,u,d,f]=[(1-c)**3,3*c*(1-c)**2,3*c**2*(1-c),c**3],p=1-(1-EO(r/.22,0,1))**2,m=l*e.z+u*i.z+d*a.z+f*o.z,h=(.9+3*p)*t,g=CO*n+wO*m-1.05*t-.15*Math.max(0,-8.5*n-m);return{x:l*e.x+u*i.x+d*a.x+f*o.x,y:ck(h,g,.25*t),z:m}},.4,[.04,.985])}var uk=.06,dk=.16,fk=.55,pk=.2,mk=.22,hk=new U(0,1,0),gk=new U;function _k(){let t={lift:0,lean:new io,wind:{x:0,z:0}},n=null,[r,i,a,o,s]=[NaN,0,0,0,1/0];return{ride:t,shifted(e){o=o*(1-ek(s/mk))-e,s=0},update(c,{x:l,y:u,z:d,turn:f},p,m,h){let g=h(l/e.oceanRadius,d/e.oceanRadius),_=Math.hypot(g.x,g.z),v=E8(_)/(_||1);n||Object.assign(t.wind,n={x:g.x*v,z:g.z*v});let y=1-Math.exp(-c/fk);for(let e of[`x`,`z`])n[e]+=(g[e]*v-n[e])*y,t.wind[e]+=(n[e]-t.wind[e])*y;let[b,x]=[.65*p,.35*p],[S,C]=[Math.sin(f),Math.cos(f)],[w,T]=[m(l+S*b,d+C*b),m(l-S*b,d-C*b)],[E,D]=[m(l+C*x,d-S*x),m(l-C*x,d+S*x)],O=(2*m(l,d)+w+T+E+D)/6,[k,A]=[(w-T)/(2*b),(E-D)/(2*x)],j=u>.05?0:1,[M,N]=[(S*k+C*A)*j,(C*k-S*A)*j],P=Math.hypot(M,N),F=P>1e-6?pk*Math.tanh(P/pk)/P:1;Number.isNaN(r)&&([r,i,a]=[O,M*F,N*F]),r+=(O-r)*(1-Math.exp(-c/(uk*p))),r=EO(r,O-.15*p,O+.08*p);let ee=1-Math.exp(-c/dk);i+=(M*F-i)*ee,a+=(N*F-a)*ee,s+=c,t.lift=r+o*(1-ek(s/mk)),t.lean.setFromUnitVectors(hk,gk.set(-i,1,-a).normalize())}}}var{ink:vk}=J,{white:yk}=J.eyes,bk=8,xk=.58,Sk=.18,Ck=Math.PI/2,wk=e=>[Math.sin(e*Ck),Math.cos(e*Ck)];function Tk(e,t,n){let r=e.rotateX(Ck-xk).rotateY(-t*Sk).getAttribute(`position`);for(let e=0;n&&e<r.count;e++){let t=.55-r.getX(e)**2*.8;r.getY(e)<t&&r.setXYZ(e,r.getX(e),t+(r.getY(e)-t)*.12,r.getZ(e)*.6)}return e}var Ek=Y((e,t,...n)=>Tk(Z(n.map(wk),bk,`open`),e,t)),eA=Y((e,t,n)=>Tk(Z([wk(n)],bk),e,t)),tA=Y(()=>Z([wk(.13)],n7()?4:6).rotateX(Ck-xk-.18).rotateY(-.22)),nA=Y(e=>{let[t,n]=n7()?[3,3]:[3,6];return new sm(1.09,t,n,-.25*Ck,(1.25-e)*Ck).rotateZ(-Ck)}),rA=Y(()=>new df(.2,.8,3,1,!0).translate(0,.4,0),()=>new cu().setAttribute(`position`,new xl([-.18,0,0,.18,0,0,0,.8,0],3))),iA=6,aA=Y((e,t,n)=>{let[r,i]=wk(n);return Tk(new lf(r*a7(iA,bk),iA).rotateX(-Ck).translate(0,i,0),e,t)}),oA=Y((e,t,n,r)=>{let[i,a]=wk(n);return Tk(new lf(i*a7(r,bk),r).rotateX(-Ck).translate(0,.3+a*.7,0),e,t)}),sA=Y((e,t,n)=>{let[r,i]=wk(1.1),[a,o]=wk(n*.96);return Tk(Z([[r,i],[a,o]],iA,`open`),e,t)});function cA(e,t,{y:n,z:r,apart:i,scale:a=1}){let{iris:o,size:s,tall:c=1,colour:l,dark:u,lid:d,lidColor:f=vk,lashes:p,smile:m}=t,h=s*a,g=[h,h*c,h],_=Number(!!m);for(let t of[-1,1]){let m=[t*i,n,r+(.1-s)*a*.7],v={at:m,scale:g,facet:0,always:!0};if(t7()>.06){let r=d===void 0?1:Math.min(1,.55+d*.4);v.scale=[h,h*c*r,h],v.at=[m[0],n-h*c*(1-r)*.6,m[2]],l<1&&e.add(oA(t,_,.8,5),yk,v),e.add(oA(t,_,Math.min(.8,l),5),o,v),e.add(oA(t,_,u,4),vk,v)}else{if(n7())l<1&&e.add(sA(t,_,l),yk,v),e.add(aA(t,_,Math.min(.9,l)),o,v),e.add(aA(t,_,u),vk,v);else{l<1&&e.add(Ek(t,_,1.08,l),yk,v);let n=l>1&&s>.12?[l,(l+u)/2,u]:[l,u];e.add(Ek(t,_,...n),o,v),e.add(eA(t,_,u),vk,v)}if((d??1)>.5&&e.add(tA(),yk,{at:m,scale:g.map(e=>e*1.04),facet:0}),d!==void 0&&e.add(nA(d),f,{at:m,scale:g,turn:[0,0,-t*.05],facet:0}),p)for(let r of[.35,.85,1.35])e.add(rA(),vk,{at:[m[0]+t*Math.sin(r)*h*.9,n+Math.cos(r)*h*c*.9,m[2]+h*.35],turn:[.35,0,-t*r],scale:h})}}}var[lA,uA]=[7,4],dA=Y(e=>{let t=new cm(e,e*.24,uA,lA,Math.PI),n=t.getAttribute(`position`);for(let t=0;t<=uA;t++)for(let[r,i]of[[0,e],[lA,-e]])n.setXYZ(t*(lA+1)+r,i,0,0);return t.rotateZ(Math.PI)}),fA={sheep:{iris:J.eyes.sheep,size:.128,tall:1.25,colour:.54,dark:.4,smile:!0},cow:{iris:J.eyes.cow,size:.12,colour:.64,dark:.42,lashes:!0},goat:{iris:J.eyes.goat,size:.075,colour:1.2,dark:.7},chick:{iris:J.eyes.chick,size:.1,colour:.56,dark:.5},rabbit:{iris:J.eyes.rabbit,size:.08,tall:1.45,colour:1.2,dark:.6},bear:{iris:J.eyes.bear,size:.1,colour:.64,dark:.36,lid:.7},bird:{iris:J.eyes.bird,size:.14,colour:1.2,dark:.53},duck:{iris:J.eyes.duck,size:.09,tall:1.15,colour:1.2,dark:.55,lashes:!0},duckling:{iris:J.eyes.duckling,size:.11,colour:1.2,dark:.72},gull:{iris:J.eyes.gull,size:.085,colour:1.2,dark:.45},buoy:{iris:J.eyes.buoy,size:.105,tall:1.2,colour:.62,dark:.4},fish:{iris:J.eyes.fish,size:.13,colour:.56,dark:.32},turtle:{iris:J.eyes.turtle,size:.105,tall:1.1,colour:.7,dark:.45,lid:.72},seal:{iris:J.eyes.seal,size:.118,tall:1.1,colour:1.2,dark:.74},whale:{iris:J.eyes.whale,size:.12,tall:1.3,colour:.66,dark:.45},plane:{iris:J.eyes.plane,size:.115,tall:1.25,colour:.6,dark:.36}},{people:pA}=J.eyes,mA=[{size:.115,colour:.58,dark:.35},{size:.115,colour:.52,dark:.33,lid:.76},{size:.08,colour:.6,dark:.38},{size:.118,colour:.56,dark:.36,smile:!0},{size:.088,tall:1.4,colour:.62,dark:.38,lashes:!0}],hA=Y(e=>{let t=Array.from({length:13},(t,n)=>{let r=.24+n/12*(Math.PI*2-.48),i=n%12?e:e*.86;return[Math.sin(r)*i,Math.cos(r)*i]}),n=n=>[[0,.16*e],...t.map(([e,t])=>[e*n,t*n])];return t9([n9(n(.93),-.05),n9(n(1),.05),n9(n(.9),.035)],`dented`)}),gA=Y((e,t,n)=>{let r=(t,n,r)=>n9(Array.from({length:e*2},(r,i)=>{let[a,o]=[i/e*Math.PI,i%2?n:t];return[Math.sin(a)*o,Math.cos(a)*o]}),r);return t9([r(t*.3,t*.3,0),r(t,t*.66,n),r(t*.4,t*.34,n*.6)])});function _A(e,t,n,r){let i=new X().add(hA(n),_7(e,t,J.seaThings.pads),{at:[0,.05,0],turn:[0,t*2.1+e*6,0],facet:.5});if(r){let[t,a]=[-.22*n,-.2*n],o=_7(e,9,J.seaThings.petals);i.add(gA(7,r,r*.52),o,{at:[t,.08,a],facet:.5}),i.add(gA(6,r*.68,r*.72),o,{at:[t,.11,a],turn:[0,.4,0],facet:.5}),i.add(Q(r*.26),J.plants.heart,{at:[t,.11+r*.52,a],scale:[1,.7,1]})}return i.build()}var vA=(...e)=>{let t=new X;for(let[n,r,i,a]of e)t.add(new om(.72,1,18).rotateX(-Math.PI/2),J.toys.waterline,{at:[i,.03,a],scale:[n,1,r]});return{mesh:t.build(),x:0,y:0,z:0,within:e[0][0],rides:1,nods:0}},yA=Y(()=>Z([[.95,-.5],[1,.1],[.78,.6],[.36,.86]],8));function bA(e){let t=e<.5?1:-1,n=_7(e,3,J.rock);return new X().add(yA(),n,{at:[0,0,0],scale:[.47,.46,.45],turn:[0,e*5,0]}).add(yA(),n,{at:[.38*t,-.02,.2],scale:[.2,.2,.18],turn:[0,1+e*7,0]}).build()}var xA=Y(()=>Z([[.02,-.34],[.13,-.18],[.18,.06],[.11,.24],[.02,.3]],7).rotateX(Math.PI/2));function SA(){let{body:e,wing:t,tail:n,beak:r}=J.seaThings.gull,i=new X;for(let e of[-1,1])i.add(Q(.05,0),r,{at:[e*.1,.03,.08],scale:[1.2,.5,1.7]}),i.add(xA(),t,{at:[e*.24,.32,-.14],turn:[.08,e*.14,e*.24],scale:[.6,1,1.12],facet:.4});return i.add(Q(.29),e,{at:[0,.3,-.03],scale:[.94,.9,1.16],facet:.4}),i.add(Q(.13,0),n,{at:[0,.3,-.46],scale:[1,.36,1.6],turn:[-.1,0,0]}),i.add(Q(.245),e,{at:[0,.68,.12],scale:[1,.98,.98],facet:.4}),i.add(eS(.075,.24,6),r,{at:[0,.63,.42],turn:[Math.PI/2+.12,0,0],scale:[1,1,.86]}),cA(i,fA.gull,{y:.74,z:.31,apart:.098}),i.build()}var CA=Y(()=>Z([[.36,-.3],[.49,-.1],[.5,.06],[.38,.16]],12,`open`)),wA=Y(()=>Z([[.4,.15],[.37,.3],[.31,.5]],12,`open`)),TA=Y(()=>Z([[.31,.5],[.22,.72],[.12,.8],[.1,.92]],12,`open`)),EA=Y(()=>Z([[.11,.9],[.17,.96],[.17,1.05],[.08,1.14]],9)),ej={pads:function(e){let t=e<.5?1:-1;return[[-.16,-.12,.43,.27],[.36,.14,.27,0],[-.12,.42,.21,0]].map(([n,r,i,a],o)=>({mesh:_A(e,o+1,i,a),x:n*t,y:0,z:r,within:i,rides:1,nods:.25}))},gull:function(e){let t=SA(),n=(e<.5?1:-1)*.42;return t.rotation.y=n,[{mesh:bA(e),x:0,y:0,z:0,within:.5,rides:.2,nods:0},{mesh:new rc().add(t),x:0,y:.37,z:0,within:.5,rides:.2,nods:1},vA([.55,.53,0,0],[.24,.22,.38*(e<.5?1:-1),.2])]},buoy:function(e){let{body:t,band:n,top:r}=J.seaThings.buoy,i=new X;i.add(a9(CA(),(e,t)=>t.y>-.9),t,{facet:.35}),i.add(wA(),n,{facet:.35}),i.add(TA(),t,{facet:.35}),i.add(EA(),r,{facet:.45}),cA(i,fA.buoy,{y:.41,z:.29,apart:.135}),i.add(dA(.075),J.ink,{at:[0,.27,.385],turn:[-.2,0,0]});let a=i.build();return a.rotation.y=(e-.5)*.6,[{mesh:new rc().add(a),x:0,y:0,z:0,within:.45,rides:1,nods:1},vA([.55,.55,0,0])]}},tj=(e,t)=>ej[e](t),nj=e.spotSpread,rj=e.oceanRadius/nj,ij=1,aj=.7,oj=4.4,sj=.3,cj=1.5,lj=.42,uj=1.6,dj=.05,fj=.12,pj=()=>({x:0,z:0}),mj=new U(0,1,0);function hj(e){let t=null;return(...n)=>(t?.from.every((e,t)=>e===n[t])?t:t={from:n,made:e(...n)}).made}var gj=({x:e,z:t,r:n})=>({x:e/nj,z:t/nj,r:n/nj}),_j=({x:e,z:t,r:n})=>({x:e/rj,z:t/rj,r:n/rj}),vj=({x:e,z:t,r:n})=>({x:e*rj,z:t*rj,r:n*rj}),yj=15,bj=.5,{ink:xj}=J,{face:Sj}=J.sheep,Cj=Y((e,t)=>Z([[e,-t/2],[e*.64,0],[e*.24,t/2]],5)),wj=Y(e=>Z([[.053,0],[.088,.035],[.079,e]],6,`open`)),Tj=Y(()=>Z([[.058,0],[.09,.04],[.078,.24]],6,`open`)),Ej=Y(()=>Z([[.27,.19],[.34,.25],[.28,.52],[.17,.76]],9,`open`));function eM(e,t,n,r,i,a){for(let o of[-1,1])for(let s of[i,a])e.add(wj(n),t,{at:[o*r,0,s]})}function tM(e,t,n,r,i){let a=new rc;return a.add(e.build()),a.position.set(t,0,n),a.scale.setScalar(r),a.rotation.set(-.24,i,0,`YXZ`),a}var nM=(e,t,n,r)=>{let i=new X;eM(i,Sj,.45,.25,.16,-.3),i.add(Q(.5),J.sheep.wool,{at:[0,.62,-.08],scale:[1.08,.85,1]});for(let[e,t,n]of[[-.36,.8,-.05],[.36,.8,-.05],[0,.98,-.2]])i.add(Q(.24),J.sheep.curls,{at:[e,t,n]});i.add(Q(.31),Sj,{at:[0,.78,.42],scale:[.95,1.1,.9]}),i.add(Q(.21),J.sheep.curls,{at:[0,1.08,.36],scale:[1.3,.8,1]});for(let e of[-1,1])i.add(Q(.13,0),Sj,{at:[e*.38,.86,.36],scale:[1.4,.6,.7]});return cA(i,fA.sheep,{y:.82,z:.66,apart:.13}),i.add(p9(.05),J.sheep.nose,{at:[0,.66,.7],scale:[1.4,.8,.6]}),tM(i,e,t,n,r)},rM=(e,t,n,r)=>{let i=new X;eM(i,J.cows.legs,.58,.26,.2,-.32),i.add(Q(.52),J.cows.hide,{at:[0,.72,-.12],scale:[1,.85,1.15]}),i.add(Q(.27),J.cows.patches,{at:[-.32,.86,-.1],scale:[.9,1,1.2]}),i.add(Q(.24,0),J.cows.patches,{at:[.34,.74,-.35]}),i.add(Q(.34),J.cows.hide,{at:[0,.98,.42],scale:[.95,1,.85]}),i.add(Q(.17),J.cows.patches,{at:[.18,1.14,.5]}),i.add(Q(.24),J.cows.muzzle,{at:[0,.82,.62],scale:[1.15,.72,.8]});for(let e of[-1,1])i.add(p9(.045),J.cows.nostrils,{at:[e*.09,.85,.82]}),i.add(Q(.13,0),J.cows.patches,{at:[e*.4,1.06,.36],scale:[1.4,.6,.7]}),i.add(Cj(.07,.24),J.cows.horns,{at:[e*.2,1.36,.36],turn:[0,0,-e*.4]});return cA(i,fA.cow,{y:1.07,z:.67,apart:.15}),tM(i,e,t,n,r)},iM=(e,t,n,r)=>{let i=new X;eM(i,J.goats.legs,.6,.17,.16,-.32),i.add(Q(.42),J.goats.hide,{at:[0,.68,-.1],scale:[.85,.8,1.15]}),i.add(Q(.28),J.goats.hide,{at:[0,1,.38],scale:[.9,1.1,.95]}),i.add(Q(.15),J.goats.muzzle,{at:[0,.87,.6],scale:[1,.8,.9]}),i.add(Cj(.1,.3),J.goats.beard,{at:[0,.65,.55],turn:[Math.PI,0,0]});for(let e of[-1,1])i.add(Cj(.08,.42),J.goats.legs,{at:[e*.13,1.4,.26],turn:[-.35,0,-e*.2]}),i.add(Q(.11,0),J.goats.muzzle,{at:[e*.32,1.02,.32],scale:[1.5,.55,.7]});return cA(i,fA.goat,{y:1.07,z:.6,apart:.13}),tM(i,e,t,n,r)},aM=(e,t,n,r,{skin:i,hair:a,clothes:o,eyes:s})=>{let c=new X;for(let e of[-1,1])c.add(Tj(),xj,{at:[e*.12,0,.01]}),c.add(C9(.07,.4),o,{at:[e*.32,.55,.02],turn:[0,0,e*.7]}),c.add(Q(.09,0),i,{at:[e*.45,.4,.04]});return c.add(Ej(),o),c.add(Q(.34),i,{at:[0,1,0]}),c.add(Q(.36),a,{at:[0,1.09,-.09],scale:[1.03,.98,.95]}),cA(c,{...s,lidColor:i},{y:1,z:.3,apart:.13}),c.add(p9(.05),J.people.mouth,{at:[0,.85,.31],scale:[1.7,.8,.6]}),tM(c,e,t,n,r)},{barns:oM}=J.farms;function sM(e,t,n,r,i=$){e.add(v9(1,.8,.8),r,{at:[t,i+.4,n]}),e.add(T9(1.24,.74,.96),J.farms.roof,{at:[t,i+.74,n]}),e.add(S9(.44,.52,.06),J.farms.door,{at:[t,i+.27,n+.4]}),e.add(h9(.06,.52,.08),r,{at:[t,i+.27,n+.41]})}function cM(e,t,n){e.add(E9(.5,.5,.05,11),J.land.bank,{at:[t,$+.02,n],scale:[1.1,1,.75]}),e.add(E9(.42,.42,.05,11),J.water.pond,{at:[t,$+.05,n],scale:[1.1,1,.75]})}var lM=Y(()=>Z([[.055,-.21],[.05,.2]],5));function uM(e,t){for(let n=0;n<8;n++){let r=Math.PI*(1.08+.84*n/7),[i,a]=[Math.cos(r)*t,Math.sin(r)*t];if(e.add(lM(),J.farms.fence,{at:[i,$+.16,a]}),n===7)continue;let o=r+Math.PI*.84/7,[s,c]=[Math.cos(o)*t,Math.sin(o)*t];e.add(C9(.038,Math.hypot(s-i,c-a)),J.farms.fence,{at:[(i+s)/2,$+.24,(a+c)/2],turn:[0,-Math.atan2(c-a,s-i),Math.PI/2]})}}function dM(e){let t=e.z>=0?e:{x:-e.x,z:-e.z},n=Math.abs(e.z)/Math.hypot(e.x,e.z);return{front:t,deep:n,at:(e,n,r)=>({x:t.x*e+n,z:t.z*e+r}),blend:(e,t)=>e+(t-e)*n}}var fM=.15,pM=.6,mM=.3,hM=.65,gM=1e3,_M=.03;function vM(e,t,n,r){if(e.face===void 0)return 0;let i=r.z-n.deep/2-t.z;if(r.z<=t.z)return 0;let a=Math.abs(r.x-t.x)-n.wide/2-(e.shows??e.wide*hM)/2-mM*Math.max(0,i),o=n.tall-e.face-pM*Math.max(0,i);return a>=0||o<=0?0:Math.min(-a,o)}function yM(e,t,n,r){let i=(e.wide+n.wide)/2-Math.abs(t.x-r.x),a=(e.deep+n.deep)/2-Math.abs(t.z-r.z);return Math.max(0,Math.min(i,a))}function bM(e,{wide:t,deep:n},{x:r,z:i}){let a=0;for(let o of[-.5,.5])for(let s of[-.5,.5])a=Math.max(a,-hD(e,r+o*t,i+s*n));return a}function xM(e,t){let n=Math.abs(e.x)+rD(4),r=Math.abs(e.z)+rD(4),i=[];for(let a of t){if(a.fixed){i.push(a.wish);continue}let o={x:0,z:0},s=1/0,c=0,l=n=>{let r=(n.x-a.wish.x)**2+(n.z-a.wish.z)**2;if(r>=s)return;let l=bM(e,a,n);i.forEach((e,r)=>{if(!e)return;let i=t[r];l+=yM(a,n,i,e)+vM(a,n,i,e)+vM(i,e,a,n)});let u=r+gM*l;u<s&&([o,s,c]=[n,u,l])};l(a.wish);for(let e=-n;e<=n;e+=fM)for(let t=-r;t<=r;t+=fM)l({x:e,z:t});i.push(a.extra&&c>_M?null:o)}return i}var{cheerSeconds:SM,cheerHeight:CM,hopSeconds:wM}=e.bounce;function TM(e,t){return{y:.04*(1+Math.sin(e*2.1+t*2.4)),turn:.3*Math.sin(e*.6+t*1.7)}}var EM=e=>e>=0&&e<SM,eN=e=>e>=0&&e<wM,tN=t=>t>=0&&t<e.bounce.bobSeconds,nN=t=>tN(t)?1-e.bounce.bobGive*Math.sin(t/e.bounce.bobSeconds*Math.PI*2):1,rN={cheer:{pose:function(e){return EM(e)?{y:CM*Math.abs(Math.sin(e/SM*Math.PI*2)),turn:0}:{y:0,turn:0}},seconds:SM},hop:{pose:function(e){return eN(e)?{y:CM/2*Math.sin(e/wM*Math.PI),turn:0}:{y:0,turn:0}},seconds:wM},bob:{pose:function(t){return tN(t)?{y:e.bounce.bobHeight*Math.sin(t/e.bounce.bobSeconds*Math.PI),turn:0}:{y:0,turn:0}},seconds:e.bounce.bobSeconds}},iN=.3,aN=3;function oN(t,n=0){let r=t/iN,i=(aN-t)/2.7,a=Math.max(0,Math.min(1,r,i)),{breezeMost:o}=e.wind,s=Math.min(1,Math.max(0,(n-o)/(1-o))),c=e.windmillSpeed+(e.windmillWindSpeed-e.windmillSpeed)*s;return c+(e.windmillCheerSpeed-c)*a*a*(3-2*a)}var sN=([e,t])=>({color:e,ridges:t,edge:[[.56,$-.1],[.58,$],[.64,$+.03]]}),cN=sN(J.fields.wheat),lN=sN(J.fields.lavender),uN=sN(J.fields.carrots),dN=1.83,fN=1.08,pN=.64,mN=.4,{caps:hN}=J.mills;function gN(e){let t=new X().add(E9(.4,.66,1.95,8),J.mills.walls,{at:[0,.975,0],turn:[0,Math.PI/8,0]}).add(E9(.6,.68,.22,8),e,{at:[0,.11,0],turn:[0,Math.PI/8,0]}).add(E9(.48,.52,.12,8),e,{at:[0,1.42,0],turn:[0,Math.PI/8,0]}).add(eS(.54,.52,8),e,{at:[0,2.21,0],turn:[0,Math.PI/8,0]}).add(S9(.36,.5,.1),J.mills.wood,{at:[0,.27,.59]}).add(E9(.07,.07,.3,8),J.mills.wood,{at:[0,dN,.45],turn:[Math.PI/2,0,0]}),n=new X().add(x9(.2,.24,.06),J.plain,{at:[0,.96,.5],turn:[-.13,0,0]}),r=new X().add(Q(.14),J.mills.walls,{at:[0,0,.06]});for(let t=0;t<4;t++){let n=t*Math.PI/2,i=(e,t,r)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n),r];r.add(x9(.08,fN,.05),J.mills.walls,{at:i(0,fN/2,0),turn:[0,0,n]}),r.add(x9(.33,.8,.03),t%2?J.mills.sails:e,{at:i(.2,.6600000000000001,0),turn:[0,0,n]})}let i=r.build();return i.name=`sails`,i.position.set(0,dN,pN),i.rotation.z=Math.PI/5,{mill:new rc().add(t.build(),n.build(w5),i),sails:i}}var{roofs:_N,walls:vN}=J.houses,{skins:yN,hair:bN,coats:xN}=J.people,SN=new Map([[xN.coral,[yN[0],yN[1],yN[3]]],[xN.cream,[yN[2],yN[3]]]]),CN=(e,t,n=_7(e,60+t,Object.values(xN)))=>({skin:_7(e,40+t,SN.get(n)??yN),hair:_7(e,50+t,bN),clothes:n,eyes:function(e,t){let n=(t,n)=>n.indexOf(_7(e,t,n));return{...mA[(n(90,mA)+t)%mA.length],iris:pA[(n(91,pA)+t*2)%pA.length]}}(e,t)}),wN={color:J.city.paving,edge:[[.55,$-.1],[.58,$],[.64,$+.04]]},TN=$+.04,{walls:EN,trim:eP,slate:tP}=J.city,nP=Object.values(J.people.coats),rP=(e,t,n,r,i=.2,a=.24,o=0)=>e.add(x9(i,a,.06),J.plain,{at:[t,n,r],turn:[0,o,0]}),iP={tall:2.92,wide:1.02,deep:.86,build(e,t,n){e.add(v9(.96,1.3,.8),n,{at:[0,.65,0]}),e.add(v9(1.02,.08,.86),eP,{at:[0,1.32,0]}),e.add(v9(.72,.78,.6),n,{at:[0,1.73,0]}),e.add(v9(.78,.08,.66),eP,{at:[0,2.14,0]}),e.add(v9(.46,.3,.4),n,{at:[0,2.3,0]}),e.add(v9(.52,.07,.46),eP,{at:[0,2.46,0]}),e.add(eS(.12,.34,6),eP,{at:[0,2.64,0]}),e.add(Q(.09),J.city.gold,{at:[0,2.83,0]}),e.add(E9(.27,.27,.06,14),eP,{at:[0,1.75,.32],turn:[Math.PI/2,0,0]}),e.add(h9(.05,.19,.03),J.ink,{at:[0,1.82,.36]}),e.add(h9(.15,.05,.03),J.ink,{at:[.06,1.75,.36]});for(let e of[-.28,0,.28])for(let n of[.56,1])rP(t,e,n,.4,.2,.28);rP(t,0,2.31,.2,.24,.15),e.add(S9(.3,.32,.06),eP,{at:[0,.16,.4]})}},aP={tall:2.42,wide:.94,deep:.94,build(e,t,n){e.add(E9(.44,.46,2,12),n,{at:[0,1,0]}),e.add(E9(.5,.5,.1,12),eP,{at:[0,2.03,0]}),e.add(Q(.42),J.city.gold,{at:[0,2.07,0],scale:[1,.85,1]});for(let e of[.42,.86,1.3,1.74])for(let n of[-.72,0,.72])rP(t,Math.sin(n)*.455,e,Math.cos(n)*.455,.2,.24,n)}},oP={tall:2.62,wide:1.04,deep:.72,build(e,t,n){e.add(v9(.5,2.15,.62),n,{at:[-.26,1.075,0]}),e.add(v9(.56,.08,.68),eP,{at:[-.26,2.17,0]}),e.add(v9(.48,1.55,.56),J.city.beside,{at:[.25,.775,.02]}),e.add(v9(.54,.08,.62),n,{at:[.25,1.57,.02]}),e.add(C9(.03,.3),tP,{at:[-.26,2.35,0]}),e.add(Q(.08),J.city.tip,{at:[-.26,2.54,0]});for(let e of[.45,.85,1.25,1.65])for(let n of[-.37,-.15])rP(t,n,e+.2,.31,.15,.26);for(let e of[.62,1.02,1.38])rP(t,.25,e,.3,.3,.22);e.add(S9(.24,.32,.06),eP,{at:[-.26,.16,.31]})}},sP={tall:2.2,wide:.96,deep:.8,build(e,t,n){e.add(v9(.9,1.5,.74),n,{at:[0,.75,0]}),e.add(v9(.98,.1,.82),eP,{at:[0,1.53,0]});for(let t of[-.13,.13])for(let n of[-.13,.13])e.add(C9(.03,.2),tP,{at:[t,1.66,n]});e.add(E9(.22,.22,.28,9),J.city.tank,{at:[0,1.88,0]}),e.add(eS(.27,.2,9),J.city.tip,{at:[0,2.12,0]});for(let e of[-.27,0,.27])for(let n of[.58,.92,1.26])rP(t,e,n,.37);e.add(S9(.3,.34,.06),eP,{at:[0,.17,.37]})}},cP={tall:1.45,wide:1.1,deep:.86,build(e,t,n){e.add(v9(1.04,.9,.72),n,{at:[0,.45,-.04]}),e.add(v9(1.1,.1,.78),eP,{at:[0,.93,-.04]}),e.add(v9(.96,.06,.64),J.city.roofGarden,{at:[0,.97,-.04]});for(let[t,n]of[[-.24,.24],[.24,.19]])e.add(Q(n),J.city.roofTrees,{at:[t,1+n*.85,-.05],bends:{foot:[t,1,-.05],tall:n*1.85}});for(let t=0;t<6;t++)e.add(v9(.17,.05,.28,0),J.city.awning[t%2],{at:[(t-2.5)*.17,.48,.42],turn:[.5,0,0]});for(let e of[-.3,0,.3])rP(t,e,.72,.32,.22,.2);for(let e of[-.24,.24])rP(t,e,.2,.32,.34,.3)}},lP={wide:1.9,deep:.62};function uP(){let[e,t]=[lP.wide/2,lP.deep/2],n=r9([[-e,-t],[e,-t],[e,t],[-e,t]],.09),r=new X().add(t9([n9(n,-.04),n9(n,.04)]),tP);for(let e of[-.45,0,.45])r.add(h9(.28,.03,.09),J.city.crossing,{at:[e,.04,0]});for(let e of[-1,1])for(let t of[-.18,0,.18])r.add(h9(.16,.03,.08),J.city.crossing,{at:[e*.8,.04,t]});return r.build()}var dP=.75;function fP(e,t){let n=new X().add(v9(.86,.26,.5),_7(e,80,J.carts.sides),{at:[0,.32,0]}).add(v9(.96,.08,.6),t,{at:[0,.47,0]});for(let e of[-.27,.27])for(let t of[-.27,.27])n.add(E9(.18,.18,.1,9),J.carts.wheels,{at:[e,.18,t],turn:[Math.sign(t)*Math.PI/2,0,0]});return n.build()}var pP=Y(()=>Z([[.05,0],[.085,.2],[.075,.36],[.025,.47]],7));function mP(e){let t=e?J.chicks.down:J.rabbits.fur,n=new X().add(Q(.26,0),t,{at:[0,.6,0]}).add(Q(.29),t,{at:[0,.92,.04]});if(cA(n,e?fA.chick:fA.rabbit,{y:.96,z:.26,apart:.125}),e)n.add(Cj(.085,.2),J.chicks.beak,{at:[0,.83,.37],turn:[Math.PI/2,0,0]}),n.add(Cj(.075,.2),J.chicks.beak,{at:[0,1.25,0]});else{n.add(Cj(.055,.08),J.rabbits.nose,{at:[0,.85,.34],turn:[Math.PI,0,0]});for(let e of[-1,1])n.add(pP(),J.rabbits.ears,{at:[e*.085,1.1,-.02],scale:[1,1,.8],turn:[0,0,-e*.2]})}let r=n.build();return r.rotation.x=-.2,r}var hP=rD(4)-.11,gP=1.32,_P=1.42,vP=1.05,yP=.44,bP=.46;function xP(t){let n=t/e.crossSeconds;return n<0||n>=1?null:n-.5*Math.sin(n*Math.PI*2)/(Math.PI*2)}var SP=2.6,CP=1.2,wP=2,TP=.78,EP=()=>1/0;function eF(e,t,n,r){let i=Math.hypot(e.x,e.z),a={x:e.x/i,z:e.z/i},o=Math.min(1,Math.max(0,(i-vP)/gP)),s=[1,-1].flatMap(e=>(t?[1,.8,.6,.4,.2,0]:[0]).map(n=>{let r=n*o,s=t?i-gP*r:Math.max(i,1.2),c=e*(t?gP*Math.sqrt(1-r*r):_P);return{middle:{x:-a.z*c,z:a.x*c},half:{x:a.x*s,z:a.z*s}}})),c=[e,{x:-e.x,z:-e.z},...n],l=({middle:e,half:t})=>{let i=0;for(let a of[-1,-.6,-.2,.2,.6,1]){let[o,s]=[e.x+t.x*a,e.z+t.z*a],l=c.some(e=>e.z>s&&e.z<s+SP&&Math.abs(e.x-o)<CP),u=Math.min(wP,...n.map(e=>Math.hypot(e.x-o,e.z-s))),d=Math.max(0,TP-r({x:o,z:s}));i+=+!l-2.5*(wP-u)-1e3*d}return i};return s.reduce((e,t)=>l(t)>l(e)+.01?t:e)}function tF(e,t=[],n=EP){let r=Math.hypot(e.x,e.z)>hP;return{water:r,...eF(e,r,t,n)}}var nF=e=>Math.min(6,Math.max(4,Math.round(e/.6)));function rF(e,t,n){let r=_7(n,70,J.bridges.rails),i=nF(e),a=t=>t*e;return Array.from({length:i},(e,n)=>{let o=(n+.5)/i-.5,s=new X,c=(e,n,r,i)=>{let[s,c,l,u]=[a(e-o),a(n-o),t(e)-t(o)+r,t(n)-t(o)+r];return{long:Math.hypot(c-s,u-l),at:[(s+c)/2,(l+u)/2,i],lean:Math.atan2(u-l,c-s)}},l=1/i/2;for(let e of[-1,0]){let t=o+e*l,r=n7()?0:.06*l,i=c(t+r,t+l-r,-.05,0);s.add(v9(i.long,.1,.94,0),J.bridges.planks[(n*2+e)%2?0:1],{at:i.at,turn:[0,0,i.lean]})}for(let e of[-.45,.45]){let n=c(o-l,o+l,.3,e);s.add(C9(.045,n.long),r,{at:n.at,turn:[0,0,n.lean-Math.PI/2]});let i=t(o)+.35;s.add(E9(.05,.055,i+.36,6),r,{at:[0,.36-(i+.36)/2,e]})}let u=s.build();return u.position.y=t(o),{u:o,piece:u}})}function iF(e,t){let n=Math.max(4,Math.round(e/.56)),r=e/n,i=(e,r)=>(e===0||e===n?.4:.56)+.05*Math.sin(t*40+e*2.6+r);return Array.from({length:n},(e,t)=>{let a=(e,t)=>e===0?t-.2:e===n?.2-t:0,o=e=>{let o=(n,o)=>[(n-t-.5)*r+a(n,e),o*(i(n,o)-e)],[s,c]=[t===0?.2:0,t===n-1?.2:0];return r9([o(t,-1),o(t+1,-1),o(t+1,1),o(t,1)],[s,c,c,s])},s=new X().add(t9([n9(o(0),-.37),n9(o(.15),.2),n9(o(.2),.41000000000000003)]),tD).add(h9(r+.002,.08,.6),J.roads.top,{at:[0,.42000000000000004,0]}).add(h9(r*.5,.02,.08),J.roads.line,{at:[0,.465,0]});return{u:(t+.5)/n-.5,piece:s.build()}})}function aF(e,t,n=EP){let{middle:r,half:i}=tF(e,t,n);return[-1,-.6,-.2,.2,.6,1].map(e=>({x:r.x+i.x*e,z:r.z+i.z*e}))}var oF=9,sF=Math.PI/oF,cF=[[1,0],[.8,.24],[.63,.44],[.47,.64],[.28,.87],[.11,1]],lF=.05,uF=.07,dF=(e,t,n)=>e+(t-e)*n;function fF(e){let t=Math.max(1,cF.findIndex(([,t])=>t>=e)),[[n,r],[i,a]]=[cF[t-1],cF[t]];return dF(n,i,(e-r)/(a-r))}var pF=(e,t)=>e*fF(t)*Math.cos(sF);function mF(e,t,n){let r=ro.smoothstep(Math.abs(Math.atan2(Math.sin(e),Math.cos(e))),.4,1.4);return 1+.2*t**.5*(1-t)*r*(Math.sin(e*3+n)+.8*Math.sin(e*2+n*2.3+t*2))}function hF(e,{r:t,tall:n,seed:r},i,a,o=[0,0,0]){let s=(e,n)=>{let i=(e*2+1)*sF,a=t*fF(n)*mF(i,n,r);return[Math.sin(i)*a,Math.cos(i)*a]},c=a?cF.slice(0,5):cF;if(e.add(t9(c.map(([,e])=>Array.from({length:oF},(t,r)=>{let[i,a]=s(r,e);return[i,e*n,a]})),a?`open`:`closed`),i,{at:o}),!a)return e;let l=(e,t,r)=>{let[i,a]=[s(Math.floor(e/2),t),s(Math.ceil(e/2),t)],[o,c]=[(i[0]+a[0])/2,(i[1]+a[1])/2],l=1+r/Math.hypot(o,c);return[o*l,t*n,c*l]},u=e=>.73+uF*Math.cos(e*5*Math.PI/oF+r),d=lF*Math.sqrt(t),f=[[u,0,0],[e=>u(e)+.02,d,0],[()=>.87,d*.8,d*.7],[()=>1,d*.2,d*.5]],p=uF*n<t7()*1.5?2:1,m=t9(f.map(([e,t,n])=>Array.from({length:18/p},(r,i)=>{let[a,o,s]=l(i*p,e(i*p),t);return[a,o+n,s]})),`closed`,!0);return e.add(m,J.land.snow,{at:o})}var gF=new G(J.water.deep),_F=new G(J.water.light),{foam:vF}=J.water,yF=1.5,bF=.32,xF=.6,SF=1.75;function CF(e,t,n,r,{ran:i=0,wet:a=0}={}){let o=e.flatMap((t,n)=>!n7()||n%2==0||n===e.length-1?n:[]),s=o.map(t=>e[t]),c=h7(s,t),l=c.getAttribute(`position`).count/s.length,u=(l-1)*6,d=new xl(new Float32Array(s.length*l*3),3);c.setAttribute(`color`,d);let f=[0];for(let e=1;e<s.length;e++)f.push(f[e-1]+s[e].distanceTo(s[e-1]));let p=r.map(({mesh:e,at:t})=>(e.geometry.computeBoundingBox(),{tall:e.geometry.boundingBox.max.y,along:f[Math.round(t*(s.length-1))],sunk:0})),m=0,h=new G,g=e=>{m+=e;let t=a+Math.max(0,m-(i?0:xF))*SF,o=f.filter(e=>e<t).length;c.setDrawRange(0,Math.max(0,o-1)*u),r.forEach(({mesh:e},n)=>{let r=p[n],i=r.along<a?1:Math.min(1,Math.max(0,(t-r.along)/.8)),o=i?r.tall*(1-i):0;e.visible=i>0,e.scale.setScalar(1+.04*Math.sin(m*1.2+n*2)),e.position.y+=r.sunk-o,r.sunk=o,e.userData.sunk=o}),f.forEach((e,t)=>{let r=n(t/(s.length-1));for(let n=0;n<l;n++){let a=.5+.5*Math.cos((e-(l===2?.08:n===1?.16:0)-(i+m)*bF)/yF*Math.PI*2);h.lerpColors(gF,_F,r*a).toArray(d.array,(t*l+n)*3)}}),d.needsUpdate=!0};return g(0),{mesh:new dd(c,C5),update:g,ran:()=>i+m,moment:e=>(e&&g(e[0]-i-m),[i+m]),rows:o}}function wF(e,t,n,r){if(n7())return()=>{};let i=e.getAttribute(`position`).count-r*12,a=()=>{let a=t.geometry.drawRange.count/12-n;e.setDrawRange(0,i+Math.min(r,Math.max(0,a))*12)};return a(),a}var{leaves:TF}=J.plants,{rock:EF}=J,eI=Y(()=>Z([[.15,0],[.1,.6]],6,`open`)),tI=Y(()=>Z([[.84,0],[1,.1],[.56,.5],[.27,.82],[.09,1]],8));function nI(e,t,n,r,i,a,o){let s=_7(a,o,TF),c=[0,o*1.3,0],l={foot:[t,n,r],tall:1.6*i},u=(a,o,u,d)=>e.add(Q(a),s,{at:[t+o*i,n+u*i,r+d*i],scale:i,turn:c,bends:l});e.add(eI(),J.plants.trunk,{at:[t,n,r],scale:i,bends:l}),a<.5?(e.add(tI(),s,{at:[t,n+.42*i,r],scale:[.61*i,.88*i,.61*i],turn:c,bends:l}),e.add(tI(),s,{at:[t,n+.88*i,r],scale:[.47*i,.74*i,.47*i],turn:c,bends:l})):(u(.55,0,1,0),u(.33,.35,.8,.15),u(.26,-.36,1.08,.1))}function rI(e){return{x:(e<.5?-1:1)*.62,r:.62,tall:(2.75+e*.3)*.55}}function iI(e){let{x:t,r:n,tall:r}=rI(e),i=t+Math.sign(t)*.05;return[...Array.from({length:11},(e,t)=>{let a=.7*(1-t/10)+.04;return new U(i,$-.05+a*r,pF(n,a)+(a>.6?.07:.04))}),new U(i,$,pF(n,0)+.13)]}var aI=$-.05,oI=[[-.3,0,.14],[.02,.08,.16],[.32,0,.13]],sI=.32,cI=1.1;function lI(e,t,n,r,i){let a=[],o=e=>new U(t.x,aI+e*t.tall,t.z+pF(t.r,e)+(e>.6?.08:.04));for(let e=0;e<=14;e++)a.push(o(.72*(1-e/14)+.03));let s=new U(t.x,$,t.z+pF(t.r,0)+.15),c=t=>{let n=s.z;for(;hD(e,t,n)>-.1;)n+=.02;for(;hD(e,t,n)>-.2&&i({x:t,z:n})>sI;)n+=.02;return n},l=t=>[.25,.5,.75].every(n=>hD(e,s.x+(t-s.x)*n,s.z+(c(t)-s.z)*n)>.25),u=e=>Math.min(sI,i({x:e,z:c(e)})),d=[.7,.45,.2,0].map(e=>s.x+(n-s.x)*e).filter(e=>e===s.x||l(e)).reduce((e,t)=>u(t)>u(e)+.02?t:e),f=c(d),[p,m]=[d-s.x,f-s.z],h=Math.min(.32,m*.12)*r,g=new bf([s,new U(s.x+p*.3+h,0,s.z+m*.33),new U(s.x+p*.7-h,0,s.z+m*.66),new U(d,0,f)]),_=Math.max(8,Math.round(g.getLength()/.12));for(let t of g.getSpacedPoints(_)){let n=Math.max(-.06,bD(e,t.x,t.z+(t.z>f-.6?-.09:0)));a.push(new U(t.x,n+.035,t.z))}return{path:a,pool:s,fall:14/(a.length-1)}}var uI=(e,t,n)=>{let[r,i,a]=[e,t,n].map(ro.degToRad).map(e=>[Math.sin(e),Math.cos(e)]);return{lowest:r,highest:i,aside:a}},dI=uI(12,90,60),fI=uI(12,90,78);function pI(e,t,n,{lowest:r,highest:i,aside:a}){let o=Math.sqrt(e*e+n*n),s=n>=o*a[1]?o:n*a[1]+Math.abs(e)*a[0];return t*r[0]+s*r[1]>0||t*i[0]+s*i[1]>0}function mI({geometry:e,matrixWorld:t},n){if(e.index||e.drawRange.count!==1/0)return;let{array:r,count:i}=e.getAttribute(`position`),a=new W().getNormalMatrix(t).elements,o=new Uint32Array(i/3),s=0,c=o.length;for(let e=0;e<i*3;e+=9){let t=r[e],i=r[e+1],l=r[e+2],u=r[e+3]-t,d=r[e+4]-i,f=r[e+5]-l,p=r[e+6]-t,m=r[e+7]-i,h=r[e+8]-l,g=d*h-f*m,_=f*p-u*h,v=u*m-d*p,y=pI(a[0]*g+a[3]*_+a[6]*v,a[1]*g+a[4]*_+a[7]*v,a[2]*g+a[5]*_+a[8]*v,n);o[y?s++:--c]=e}if(s!==o.length){for(let{array:t}of Object.values(e.attributes)){let e=t.slice();for(let n=0;n<o.length;n++){let r=o[n];for(let i=0;i<9;i++)t[n*9+i]=e[r+i]}}e.setDrawRange(0,s*3)}}function hI({root:e,residents:t,moves:n=[],crosser:r}){e.updateMatrixWorld(!0);let i=(e,a)=>{if(e===r||n.includes(e))return;let o=t.includes(e)?fI:a;e instanceof dd&&mI(e,o);for(let t of e.children)i(t,o)};i(e,dI)}var gI={wild:function(e,t){let n=dD(e,t),r=new X;if(e===1&&nI(r,0,$-.1,0,1,t,1),e===2&&(r.add(Q(.95,2),_7(t,2,J.land.hills),{at:[0,$-.05,0],scale:[1,.85+t*.1,.9]}),nI(r,.05,$+.7,-.1,.85,t,1),nI(r,-.68,$,.42,.6,t,3),nI(r,.72,$,.35,.65,t,4)),e>=3){let n=(e===3?2.3:2.75)+t*.3,i=_7(t,5,EF),a=t<.5?-1:1,o=t*6,s=(t,n,a,s)=>hF(r,{r:a,tall:s,seed:o+t},i,e===4,[t,$-.05,n]);s(0,-.25,1.05,n),s(a*.62,0,.62,e===4?rI(t).tall:n*.55),nI(r,-a*.85,$-.05,.4,.5,t,6),e===3&&nI(r,a*.35,$-.05,.85,.5,t,7)}n.add(r.build());let i=e===4?[iM(.1,.85,.85,0)]:[];return i.forEach(e=>e.position.y=$),i.length&&n.add(...i),{root:n,residents:i,voice:e===4?`goat`:null}},farm:function(e,t){let n=dD(e,t,_7(t,1,J.land.meadows)),r=t<.5?nM:rM,i=_7(t,2,oM),a=_7(t,3,[!0,!1]),o=new X,s=!1;(e===4||e===3&&a)&&(sM(o,e===4?-.35:0,-.62,i),s=!0),e===4?(cM(o,.72,-.35),uM(o,1.28)):e===3&&!a&&(cM(o,0,-.55),s=!0),s&&n.add(o.build());let c={0:[],1:[[0,-.05,.95,0]],2:[[-.52,.1,.78,.25],[.55,.05,.78,-.25]],3:[[-.6,.45,.8,.2],[.55,.5,.8,-.2]],4:[[-.78,.45,.78,.25],[.02,.82,.78,0],[.8,.42,.78,-.25]]}[e].map(([e,t,n,i])=>r(e,t,n,i));return c.forEach(t=>t.position.y=$-(e===1?.1:0)),n.add(...c),{root:n,residents:c,voice:t<.5?`sheep`:`cow`}},home:function(e,t){let n=dD(e,t),r=new X,i=new X,a=t<.5?1:-1,o=({x:e,z:n,size:a,tall:o=1},s)=>{let c=.85*a,l=.68*a*o,u=_7(t,10+s,vN);r.add(v9(c,l,c),u,{at:[e,$+l/2-.05,n]}),r.add(w9(c*.62,.6*a),_7(t,20+s,_N),{at:[e,$+l-.05,n]}),r.add(S9(c*.28,.4*a,.06),J.houses.door,{at:[e-c*.22,$+.2*a-.05,n+c/2]});let d=Math.round(o);for(let t=0;t<d;t++){let r=$+.42*a+t*.55*a-.05;i.add(x9(c*.28,.22*a,.06),J.plain,{at:[e+c*.22,r,n+c/2]}),t>0&&i.add(x9(c*.28,.22*a,.06),J.plain,{at:[e-c*.22,r,n+c/2]})}};({0:[],1:[{x:-.28,z:-.15,size:1}],2:[{x:-.55,z:-.1,size:.92},{x:.48,z:-.4,size:.92}],3:[{x:-.72,z:.05,size:.85},{x:.02,z:-.65,size:.95,tall:1.6},{x:.76,z:0,size:.85}],4:[{x:-.9,z:.05,size:.8},{x:-.62,z:-.75,size:.8,tall:2},{x:.68,z:-.72,size:.8,tall:2.6},{x:.92,z:.08,size:.8}]})[e].forEach((e,t)=>o({...e,x:e.x*a},t)),e===4&&((e,n)=>{r.add(v9(.5,1.5,.5),J.houses.tower,{at:[e,$+.7,n]});for(let t of[-1,1])for(let i of[-1,1])r.add(C9(.05,.45),J.houses.tower,{at:[e+t*.18,$+1.65,n+i*.18]});r.add(Q(.16),J.houses.bell,{at:[e,$+1.64,n],scale:[1,1.15,1]}),r.add(w9(.335,.6),_7(t,30,_N),{at:[e,$+1.85,n]}),i.add(x9(.2,.3,.06),J.plain,{at:[e,$+1,-.09999999999999998]})})(0,-.35),n.add(r.build(),i.build(w5));let s={0:[],1:[[.5,.35,.85]],2:[[.1,.55,.85]],3:[[-.35,.8,.8],[.4,.8,.8]],4:[[-.62,.9,.75],[0,.95,.75],[.62,.9,.75]]}[e].map(([e,n,r],i)=>aM(e*a,n,r,0,CN(t,i)));return s.forEach(e=>e.position.y=$-.08),n.add(...s),{root:n,residents:s,voice:`person`}}};function _I(e){return n7()||hI(e),e}function vI({character:e,stage:t,variant:n}){return _I(gI[e??`wild`](t,n))}var yI={city:function(e,t){let n=new rc;n.add(...xD(t,e,()=>[_D,wN]));let r=e<.5?1:-1,{at:i,blend:a}=dM(t),o=[iP,..._7(e,1,[[aP,oP,cP,sP],[oP,aP,sP,cP],[sP,oP,cP,aP]]),oP,cP],s=[[0,0,.5],[1,0,-.5],[-1,1,-.5],[2,1,.5],[-2,2,.5],[3,2,-.5],[-3,3,-.5]],c=[[-.95,.35,-.75],[.95,.35,.75],[-.2,.5,0],[-1.45,.75,.8],[1.45,.75,-.8]],l=o.map(({wide:e,deep:t,tall:n},o)=>{let[c,l,u]=s[o];return{wide:e,deep:t,tall:n,wish:i(a(0,-1),r*a(c*1.05,u),a(-.65,-.45+l*.88)),extra:o>2}}),u=c.map(([e,t,n],r)=>({wide:.62,deep:.4,tall:1.1,face:.6,wish:i(a(e,t),a(0,n),r<3?.25:.6),extra:r>3})),d=[{...lP,tall:0,face:.1,wish:i(a(0,1),0,.72)},...l,...u],f=[...d.filter(e=>!e.extra),...d.filter(e=>e.extra)],p=xM(t,f),m=e=>p[f.indexOf(e)],h=uP(),g=m(d[0]);h.position.set(g.x,TN+.02,g.z),n.add(h);let _=Math.floor(e*97)%EN.length;o.forEach((e,t)=>{let r=m(l[t]);if(!r)return;let i=new X,a=new X;e.build(i,a,EN[(_+t)%EN.length]);let o=new rc().add(i.build(),a.build(w5));o.position.set(r.x,TN,r.z),n.add(o)});let v=u.flatMap((t,n)=>{let r=m(t),i=nP[(_+n)%nP.length];return r?aM(r.x,r.z,dP,0,CN(e,n,i)):[]});return v.forEach(e=>e.position.y=TN),n.add(...v),{root:n,residents:v,voice:`person`,replaces:!0,runway:{x:g.x,z:g.z}}},range:function(e,t,n=[],r=()=>1/0){let i=new rc;i.add(...xD(t,e));let{at:a,blend:o,deep:s,front:c}=dM(t),l=Math.hypot(t.x,t.z),u=e<.5?1:-1,d=[[0,0,-.1,1.14,2.86],[1.08,1.3,.52,1,2.2+e*.2],[-1.02,.95,-.62,.88,1.6+e*.15],[-1.85,2,-.68,.74,1.15],[2.05,2.85,-.72,.66,.85]],f={x:c.x/l,z:c.z/l},p=Math.abs(f.x)<.2?u:Math.sign(f.x),m=e=>{for(let n=0;n<40&&hD(t,e.x,e.z)<e.r*.65+.15;n++){let t=Math.min(l,Math.max(-l,e.x*f.x+e.z*f.z));e.x+=(t*f.x-e.x)*.1,e.z+=(t*f.z-e.z)*.1}return e},h=l<1.45?3:l<2?4:5,g=d.slice(0,h).map(([e,t,n,r,i],a)=>{let c=o(u*e,t-l-.1),d=o(0,p*n);return m({x:c*f.x-d*f.z,z:c*f.z+d*f.x-(a%2?.42:.28)*(1-s),r,tall:i})}),_=_7(e,5,EF);g.forEach((t,n)=>{let r=new G(_).offsetHSL(0,0,[0,-.05,.05,-.02,.03][n]),a=hF(new X,{...t,seed:e*9+n*2},`#${r.getHexString()}`,!0).build();a.name=`peak`,a.position.set(t.x,aI,t.z),i.add(a)});let v=e=>g.some(t=>t.z>e.z+.1&&Math.abs(t.x-e.x)<t.r*.7+.3),y=g.find(e=>!v(e))??g[1],{path:b,pool:x,fall:S}=lI(t,y,c.x,u,r),C=b[b.length-1].clone().setY(.03),w=e=>oI.every(([t,n,i])=>r({x:C.x+t*e,z:C.z+n*e})>i*e*cI),T=1;for(;T>.2&&!w(T);)T-=.05;let E=e=>e<S?.3+e/S*.26:.5*(1-(1-T)*ro.smoothstep(e,.7,1)),D=(e,t,n=new X)=>{for(let[e,r,i]of t)n.add(m9(i),vF,{at:[e,0,r],scale:[1,.8,1]});let r=n.build();return r.position.copy(e),r},O=new X().add(m7(.37,.37,.03,12),J.water.pool,{scale:[1.1,1,.75]}),k=D(x.clone().setY($+.05),[[-.3,-.08,.13],[.3,-.06,.12],[-.13,-.16,.11],[.15,-.16,.12]],O),A=D(C,oI.map(e=>e.map(e=>e*T))),j=[{at:S,mesh:k},{at:.97,mesh:A}],M=CF(b,E,e=>e<S?.9:.35,j);M.mesh.name=`waterfall`,A.scale.setScalar(cI);let N=Math.round(S*b.length)+2,P=b.slice(N,-3),F=new X().add(m7(.44,.44,.06,12),J.land.bank,{at:[x.x,$,x.z],scale:[1.1,1,.75]}).add(h7(P,()=>.72),J.land.bank,{at:[0,-.015,0]}).build(void 0,!0),ee=wF(F.geometry,M.mesh,N,P.length-1),te=new rc().add(F,M.mesh,...j.map(e=>e.mesh));for(let e of te.children)e.position.sub(x);te.position.copy(x),te.name=`river`,i.add(te);let ne=.5,re={wide:.66,deep:.8,tall:1.35,face:.62},ie=[...g.map(e=>({wide:e.r*1.7,deep:e.r*1.7,tall:e.tall*.5,wish:e,fixed:!0})),{wide:.6,deep:.1,tall:0,face:.25,wish:x,fixed:!0},...b.filter((e,t)=>t/b.length>S&&t%3==0).map(e=>({wide:.5,deep:.3,tall:0,face:.05,wish:e,fixed:!0}))],ae=[{wide:1,deep:.95,tall:1.85,face:1.12,wish:a(o(0,.4),o(y.x-u,-p*.75),.6)},{...re,wish:a(o(0,1),o(y.x+u*.95,-p*.55),.75)},{...re,extra:!0,wish:a(o(0,.95),-u*o(2.2,.8),.6)},...[[2.4,.2,.9],[-1.8,.9,-1],[-2.9,.4,1],[1.9,1,.9]].map(([e,t,n])=>({wide:.5,deep:.5,tall:.95,extra:!0,wish:a(o(0,t),u*o(e,n),.4)}))],[oe,se,ce,...le]=xM(t,[...ie,...ae]).slice(ie.length),ue=(e,{x:t,z:n},r)=>{let a=e.build();a.position.set(t,r,n),i.add(a)};ue(new X().add(E9(.46,.57,ne,8),_,{at:[0,ne/2-.01,0]}),oe,$),le.forEach((t,n)=>{if(!t)return;let r=new X;nI(r,0,0,0,.58,e,20+n),ue(r,t,$-.03)});let de=[oe,se,ce].flatMap((e,t)=>{if(!e)return[];let n=iM(e.x,e.z,.82,t===0?u*.15:-u*.2);return n.position.y=$+(t===0?.48:0),n});i.add(...de);let fe={path:b,halves:b.map((e,t)=>E(t/(b.length-1))/2),pool:Math.round(S*(b.length-1))+1,lake:0,ran:M.ran,drawn:te};return{root:i,residents:de,voice:`goat`,replaces:!0,update:e=>{M.update(e),ee()},moves:[M.mesh],moment:M.moment,streams:[fe]}},bigFarm:function(t,n){let r=new rc,[i,a]=_7(t,4,[[cN,lN],[lN,cN],[uN,cN],[cN,uN]]);r.add(...xD(n,t,e=>e===0?[_D]:[_D,e<0?i:a]));let{at:o,blend:s}=dM(n),c=_7(t,7,[1,-1]),l=[[-1.6,.35,.75],[-.6,.75,-.6],[.5,1,.45],[1.5,.15,-.8]],u=[[-2.6,-.4,1],[2.7,.6,1],[-3.2,1,-1]],d=Math.min(.78,.6+.11*Math.hypot(n.x,n.z)),f=([e,t,n],r)=>({wide:d*1.08,deep:d*1.02,tall:1.2,face:.45,wish:o(s(0,t),c*s(e,n),s(r%2?.8:.55,.3))}),p={wide:1.32,deep:1.3,tall:2.6,face:.62,shows:1.9,wish:o(s(0,-1),c*s(.35,.3),s(-.55,-.3))},m=xM(n,[p])[0],h={wide:fN*2,deep:.1,tall:2.6,wish:{x:m.x,z:m.z+pN},fixed:!0},[,,...g]=xM(n,[{...p,wish:m,fixed:!0},h,...l.map(f),{wide:1.12,deep:.85,tall:1.35,extra:!0,wish:o(s(0,-.5),-c*s(1.6,.6),s(-.6,.6))},{wide:.6,deep:.6,tall:1.7,extra:!0,wish:o(s(0,-.6),-c*s(2.4,.8),s(-.55,-.4))},{...f([2.5,1.15,-.5],4),extra:!0},...u.map(([e,t,n])=>({wide:.6,deep:.6,tall:1,extra:!0,wish:o(s(0,t),c*s(e,n),-.4)}))]),[_,v,y,...b]=g.splice(l.length),x=[...g,y],S=(e,t)=>{t&&(e.position.set(t.x,$,t.z),r.add(e))},{mill:C,sails:w}=gN(_7(t,3,hN));S(C,m);let T=new X;sM(T,0,0,_7(t,2,oM),0),S(T.build(),_),S(new X().add(E9(.28,.28,1.3,10),J.farms.silo,{at:[0,.65,0]}).add(E9(.3,.3,.1,10),J.farms.silver,{at:[0,.75,0]}).add(Q(.29),J.farms.silver,{at:[0,1.3,0]}).build(),v);let E={foot:[0,0,0],tall:.92};b.forEach((e,n)=>{let r=new X().add(E9(.07,.09,.4,6),J.plants.trunk,{at:[0,.2,0],bends:E}).add(Q(.32),_7(t,30+n,J.plants.fruitTrees),{at:[0,.6,0],bends:E});for(let[e,t]of[[-.14,.52],[.15,.6],[0,.74]])r.add(p9(.06),J.plants.fruit,{at:[e,t,.27],bends:E});S(r.build(),e)});let[D,O]=t<.5?[nM,rM]:[rM,nM],k=x.flatMap((e,t)=>{if(!e)return[];let n=(t%3==2?O:D)(e.x,e.z,d,0);return n.position.y=$,n});r.add(...k);let A=e.windmillSpeed,j=0;return{root:r,residents:k,sails:w,voice:t<.5?`sheep`:`cow`,replaces:!0,moves:[w],moment:e=>[w.rotation.z=e?.[0]??w.rotation.z],feel:e=>void(j=e),update(e,t=1/0){let n=oN(t,j),r=oN(t+e,j)>n;A=Math.max(n,r?A:A-e*mN),w.rotation.z-=e*A*Math.PI*2}}},link:function(e,t,n=[],r=EP){var i,a,o;let s=new rc,{water:c,middle:l,half:u}=tF(t,n,r),d=2*Math.hypot(u.x,u.z),f=c?d*.14:0,p=e=>(c?yP:bP)+f*Math.cos(e*Math.PI),m=-Math.atan2(u.z,u.x);if(c)for(let e of[-1,1]){let t=new X().add(E9(.52,.7,.7,7),tD,{at:[0,-.03,0]}).build();t.position.set(l.x+e*u.x*.94,0,l.z+e*u.z*.94),s.add(t)}for(let{u:t,piece:n}of c?rF(d,p,e):iF(d,e))n.position.x=l.x+u.x*t*2,n.position.z=l.z+u.z*t*2,n.rotation.y=m,s.add(n);let{crosser:h,cart:g}=(i=_7(e,81,[!0,!1]),a=fP(e,J.carts.trim[+!i]),o=new rc().add(a,mP(i)),o.name=`crosser`,{crosser:o,cart:a});return h.visible=!1,s.add(h),{root:s,residents:[],voice:null,replaces:!1,crosser:h,cross(e){if(h.visible=e!==null,e===null)return;let t=(e-.5)*.92;h.position.set(l.x+u.x*t*2,p(t),l.z+u.z*t*2),h.scale.setScalar(Math.max(.02,Math.min(1,e/.08,(1-e)/.08)));let n=-f*Math.PI*Math.sin(t*Math.PI);g.rotation.set(0,m,Math.atan2(n,d),`YZX`)}}}};function bI({kind:e,a:t,b:n},r,i=[],a){return _I(yI[e]((t.variant+n.variant)/2,r,i,a))}var xI=.08,SI=2.3,CI=.36,wI=40,TI=.4,EI=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function eL(e,t,n){let[r,i]=[n.x-t.x,n.z-t.z],a=Math.min(1,Math.max(0,((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i||1)));return{x:t.x+r*a,z:t.z+i*a}}function tL(e,t,n){let r=e.map(e=>({a:e,b:e,r:e.r}));return e.forEach((i,a)=>e.slice(a+1).forEach((e,o)=>{let s=n.some(([e,t])=>e===a&&t===a+1+o||t===a&&e===a+1+o),c=EI(i,e)<5&&t.every(t=>EI(t,eL(t,i,e))>SI);(s||c)&&r.push({a:i,b:e,r:Math.min(i.r,e.r)-.055*EI(i,e)})})),r}function nL(e,t){let n=-1/0,r=t;for(let{a:i,b:a,r:o}of e){let e=eL(t,i,a),s=o-EI(t,e);s>n&&([n,r]=[s,e])}let i=EI(t,r)||1;return{deep:n,out:{x:(t.x-r.x)/i,z:(t.z-r.z)/i}}}function rL(e){let t=(t,n)=>n*Math.max(...e.flatMap(({a:e,b:r,r:i})=>[e[t]*n+i,r[t]*n+i]))+n*TI,[n,r]=[t(`x`,-1),t(`z`,-1)],[i,a]=[Math.ceil((t(`x`,1)-n)/TI)+1,Math.ceil((t(`z`,1)-r)/TI)+1],o=(e,t)=>({x:n+e*TI,z:r+t*TI}),s=Array.from({length:i*a},(t,n)=>nL(e,o(n%i,Math.floor(n/i))).deep+xI),c=(e,t)=>e>=0&&t>=0&&e<i&&t<a&&s[t*i+e]>0,l=s.findIndex(e=>e>0),u=[],[d,f,p]=[l%i,Math.floor(l/i),0],m=[[0,-1],[1,0],[0,1],[-1,0]],h=`${d},${f},0`;do{let[e,t]=m[p],[n,r]=[d+e,f+t];if(c(n,r)){[d,f]=[n,r],p=(p+3)%4;continue}let[a,l]=[s[f*i+d],s[r*i+n]??-.4],[h,g]=[o(d,f),a/(a-l)];u.push({x:h.x+e*TI*g,z:h.z+t*TI*g}),p=(p+1)%4}while(`${d},${f},${p}`!==h);return u}function iL(e,t){let n=e.map((t,n)=>EI(t,e[(n+1)%e.length])),r=Math.max(8,Math.round(n.reduce((e,t)=>e+t)/t)),i=n.reduce((e,t)=>e+t)/r,a=[],[o,s]=[0,0];for(let t=0;t<r;t++){for(;s+n[o]<t*i;)s+=n[o++];let[r,c,l]=[e[o],e[(o+1)%e.length],(t*i-s)/n[o]];a.push({x:r.x+(c.x-r.x)*l,z:r.z+(c.z-r.z)*l})}return a}function aL(e){let t=iL(rL(e),CI);for(let n=0;n<wI;n++)t=t.map((n,r)=>{let[i,a]=[t[(r+t.length-1)%t.length],t[(r+1)%t.length]],o={x:(n.x*2+i.x+a.x)/4,z:(n.z*2+i.z+a.z)/4},{deep:s,out:c}=nL(e,o),l=Math.max(0,s+xI);return{x:o.x+c.x*l,z:o.z+c.z*l}}),n%10==9&&(t=iL(t,CI));return t}function oL(e,t){let{x:n,z:r}=t,i=1/0,a=!1,o=e[e.length-1];for(let t=0;t<e.length;t++){let s=e[t],c=o.x-s.x,l=o.z-s.z,u=Math.min(1,Math.max(0,((n-s.x)*c+(r-s.z)*l)/(c*c+l*l))),d=s.x+c*u-n,f=s.z+l*u-r;i=Math.min(i,d*d+f*f),s.z>r!=o.z>r&&n<c*(r-s.z)/l+s.x&&(a=!a),o=s}return Math.sqrt(i)*(a?1:-1)}var sL=[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]];function cL(e,t){let n=t.flatMap(({a:e,b:t,r:n})=>{let r=Math.ceil(EI(e,t)/.9);return Array.from({length:r+1},(i,a)=>({x:e.x+(t.x-e.x)*a/(r||1),z:e.z+(t.z-e.z)*a/(r||1),r:n+xI}))});e.forEach((t,r)=>{if(n.some(e=>EI(e,t)<e.r+.12))return;let[i,a]=[e[(r+e.length-1)%e.length],e[(r+1)%e.length]],o=EI(i,a),s={x:(i.z-a.z)/o,z:(a.x-i.x)/o},c=e=>({x:t.x+s.x*e,z:t.z+s.z*e,r:e}),l=[1.6,1.3,1,.8,.6,.4].find(t=>oL(e,c(t))>t-.06)??.25;n.push(c(l))});let r=[...e,...n.flatMap(({x:e,z:t,r:n})=>sL.map(([r,i])=>({x:e+r*n,z:t+i*n})))],i=[],a=e=>t=>EI(e,t)<e.r+.12;for(;r.length;){let e=n.reduce((e,t)=>r.filter(a(t)).length>r.filter(a(e)).length?t:e);i.push(e),r=r.filter(t=>!a(e)(t))}return i}function lL(e){let t=e.map(({x:e,z:t})=>[e,t]),n=new X;for(let{edge:e,color:r}of[gD,_D]){let i=e.map(([e,n])=>n9(e?i9(t,e):t,n));if(n.add(t9(i,`open`),r,{facet:.4}),r!==_D.color)continue;let a=e9(i),o=tm.triangulateShape(a.map(([e,,t])=>new H(e,t)),[]).flatMap(([e,t,n])=>{let[r,i,o]=[a[e],a[t],a[n]];return(i[2]-r[2])*(o[0]-r[0])-(i[0]-r[0])*(o[2]-r[2])>0?[r,i,o]:[r,o,i]});n.add(new cu().setAttribute(`position`,new xl(o.flat(),3)),r,{facet:.4})}let r=n.build();return r.name=`ground`,r}var uL=-.1,dL=.3,fL=4,pL=1.4,mL=(e,t)=>Math.max(0,EI(e,t)-pL)/fL,hL=(t,n)=>Math.max(...t.map(e=>mL(e,n)))+e.popSeconds;function gL(t,n){let r=t.geometry.getAttribute(`position`),i=Float32Array.from({length:r.count},(e,t)=>r.getY(t)),a=Float32Array.from({length:r.count},(e,t)=>mL({x:r.getX(t),z:r.getZ(t)},n)),o=a.map(e=>uL+-.30000000000000004*Math.min(1,e/dL));return t=>{for(let n=0;n<i.length;n++){let s=(1-Math.min(1,Math.max(0,(t-a[n])/e.popSeconds)))**3;r.setY(n,i[n]+(o[n]-i[n])*s)}r.needsUpdate=!0}}var _L=.15;function vL(e,t,n,r){if(e.index)return null;let i=e.getAttribute(`position`),a=new U,o=[],{count:s}=e.drawRange,c=1/0;for(let e=0;e<i.count;e+=3){e===s&&(c=o.length);let l=!0;for(let o=e;l&&o<e+3;o++)a.fromBufferAttribute(i,o).applyMatrix4(n),l=a.y<t(a)+_L&&a.y<r;l||o.push(e,e+1,e+2)}if(o.length===i.count)return null;let l=new cu;for(let[t,{array:n,itemSize:r}]of Object.entries(e.attributes)){let e=new Float32Array(o.length*r);o.forEach((t,i)=>{for(let a=0;a<r;a++)e[i*r+a]=n[t*r+a]}),l.setAttribute(t,new vl(e,r))}return l.setDrawRange(0,c),l}var yL=.15,bL=$+.022,xL=.42,SL=.27,CL=.14,wL=.62,TL=.1,EL=.34,eR=.12,tR=5.5,nR=.75,rR=[1,1.2,.8],iR=.62,aR=24;function oR(e){let[t,n]=[e.map(e=>e.x),e.map(e=>e.z)],[r,i]=[Math.min(...t)-.5,Math.min(...n)-.5],[a,o]=[Math.ceil((Math.max(...t)+.5-r)/yL)+1,Math.ceil((Math.max(...n)+.5-i)/yL)+1],s=new Float32Array(a*o);for(let t=0;t<s.length;t++)s[t]=oL(e,{x:r+t%a*yL,z:i+Math.floor(t/a)*yL});return{left:r,top:i,wide:a,deep:o,inside:s,high:new Float32Array(a*o),risky:new Uint8Array(a*o),space:new Float32Array(a*o).fill(1)}}function*sR({left:e,top:t,wide:n,inside:r,space:i},a){let o=0;for(let s=0;s<i.length;s++)r[s]>.5||r[s]<-.9||(i[s]=a({x:e+s%n*yL,z:t+Math.floor(s/n)*yL}),++o%200==0&&(yield))}function cR(e,t,n,r=1){let{left:i,top:a,wide:o,deep:s,high:c}=e;t.updateWorldMatrix(!0,!0);let l=t.matrixWorld.clone().invert(),u=new es,[d,f]=[[0,0,0],[0,0,0]],p=e=>{if(!e.visible||e.name===`river`||(e.children.forEach(p),!(e instanceof dd)))return;let t=e.geometry.attributes.position.array,m=e.geometry.index?.array,h=u.multiplyMatrices(l,e.matrixWorld).elements,g=m?.length??t.length/3,_=e=>(m?m[e]:e)*3,v=e=>h[1]*t[e]+h[5]*t[e+1]+h[9]*t[e+2]+h[13];for(let e=0;e<g;e+=3){let l=Math.max(v(_(e)),v(_(e+1)),v(_(e+2)));if(l<bL)continue;for(let o=0;o<3;o++){let s=_(e+o);d[o]=(n.x+(h[0]*t[s]+h[4]*t[s+1]+h[8]*t[s+2]+h[12])*r-i)/yL,f[o]=(n.z+(h[2]*t[s]+h[6]*t[s+1]+h[10]*t[s+2]+h[14])*r-a)/yL}let[u,p]=[Math.max(0,Math.round(Math.min(...d))),Math.min(o-1,Math.round(Math.max(...d)))],[m,g]=[Math.max(0,Math.round(Math.min(...f))),Math.min(s-1,Math.round(Math.max(...f)))],y=p-u<2&&g-m<2,b=Math.sign((d[1]-d[0])*(f[2]-f[0])-(d[2]-d[0])*(f[1]-f[0]))||1;for(let e=m;e<=g;e++)for(let t=u;t<=p;t++){let n=e*o+t;c[n]<l&&(y||lR(d,f,b,t,e))&&(c[n]=l)}}};t.children.forEach(p)}function lR(e,t,n,r,i){for(let a=0;a<3;a++){let o=(a+1)%3,[s,c]=[e[o]-e[a],t[o]-t[a]];if((s*(i-t[a])-c*(r-e[a]))*n<-.55*Math.hypot(s,c))return!1}return!0}var uR=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function dR({wide:e,deep:t},n,r){let i=new Float32Array(e*t).fill(1/0),a=new Float32Array(e*t),o=new Int32Array(e*t).fill(-1),s=[],c=(e,t)=>void(s[Math.floor(t*8)]??=[]).push(e);for(let[e,t]of n)t>=i[e]||(i[e]=t,c(e,t));for(let n=0;n<s.length;n++)for(let l=0;l<(s[n]?.length??0);l++){let u=s[n][l];if(Math.floor(i[u]*8)<n)continue;let[d,f]=[u%e,Math.floor(u/e)];for(let[n,s,l]of uR){if(d+n<0||f+s<0||d+n>=e||f+s>=t)continue;let p=u+s*e+n,m=i[u]+r[p]*l*yL;m<i[p]-1e-6&&(i[p]=m,a[p]=a[u]+l*yL,o[p]=u,c(p,m))}}return{cost:i,far:a,before:o}}function fR({middle:e,half:t},n){let r=Math.hypot(t.x,t.z),[i,a]=[n.x-e.x,n.z-e.z];return Math.abs((a*t.x-i*t.z)/r)<iR&&Math.abs((i*t.x+a*t.z)/r)<r+.4}function pR({wide:e,deep:t},n){let r=new Float32Array(e*t);for(let e=0;e<r.length;e++)r[e]=n(e)?0:99;let i=(n,i,a,o)=>{i>=0&&i<e&&a>=0&&a<t&&(r[n]=Math.min(r[n],r[a*e+i]+o*yL))};for(let t of[-1,1])for(let n=0;n<r.length;n++){let a=t<0?n:r.length-1-n,[o,s]=[a%e,Math.floor(a/e)];i(a,o+t,s,1),i(a,o,s+t,1),i(a,o+t,s+t,Math.SQRT2),i(a,o-t,s+t,Math.SQRT2)}return r}function*mR(e,t,n,r){let{left:i,top:a,wide:o,deep:s,inside:c,high:l,risky:u,space:d}=e,f=e=>({x:i+e%o*yL,z:a+Math.floor(e/o)*yL}),p=e=>Math.round((e.z-a)/yL)*o+Math.round((e.x-i)/yL),m=new Set(t.kind===`end`?t.path.slice(0,-5).map(p):[]),h=pR(e,e=>l[e]>0),g=new Float32Array(l.length);for(let e=0;e<l.length;e++)if(!(c[e]<-.4))for(let t=1;t*yL<3.4&&e+t*o<l.length;t++)l[e+t*o]-.42>t*yL*nR+.1&&(g[e]=1);let _=new Float32Array(l.length);for(let e=0;e<l.length;e++){let{x:t,z:n}=f(e);if(h[e]<CL||c[e]<-.24-.1||d[e]<eR||m.has(e)){_[e]=1/0;continue}let i=.7+.7*Math.sin(t*2.1+r*9)*Math.sin(n*2.4+r*23),a=c[e]<-.05?40:c[e]<.65?13:c[e]<.9?4:0,o=d[e]<.45?12:0;_[e]=1+i+a+o+g[e]*9+u[e]*6+Math.max(0,.7-h[e])*2.5+(h[e]<.2?30:h[e]<SL?14:h[e]<xL?3:0)}yield;let v=a+s*yL,y=e=>!(c[e]<=-.09)||h[e]<CL||d[e]<eR||c[e]>-.18&&d[e]>2*eR?1/0:Math.max(0,EL-d[e])*40+g[e]*12+u[e]*14+(v-f(e).z)*1.1,b=[];for(let e=0;e<l.length;e++)c[e]<=-.09&&Number.isFinite(_[e])&&Number.isFinite(y(e))&&b.push([e,y(e)]);let x=new Map(b),S=e=>Math.min(wL,h[e]-.12,c[e]-.5),C=[];if(t.kind===`lake`)for(let e=0;e<l.length;e++){let t=S(e);t>=TL&&C.push({n:e,worth:t*14-g[e]*8,from:0})}else t.kind===`pool`?t.at.forEach((e,t)=>{for(let[n,r]of[[0,.32],[.24,.26],[-.24,.26],[.36,.1],[-.36,.1]])C.push({n:p({x:e.x+n,z:e.z+r}),worth:-g[p(e)]*6-(r<.2),from:t})}):t.path.forEach((e,t)=>C.push({n:p(e),worth:t*4,from:t}));let w=({before:e},t)=>{let n=[];for(let r=t;r>=0;r=e[r])n.push(f(r));return n},T=[],E=-1/0,D=(e,n,r,i,a)=>{if(!Number.isFinite(r)||!Number.isFinite(_[e.n]))return;let o=Math.min(tR,n)*(t.kind===`end`?0:8)-r+e.worth+(i?aR:0);o<=E||(E=o,T.push({path:a,n:e.n,from:e.from,under:i,good:o}))};if(t.kind===`pool`)t.at.forEach((t,n)=>{let r=C.filter(e=>e.from===n&&Number.isFinite(_[e.n]));if(!r.length)return;let i=dR(e,r.map(e=>[e.n,0]),_);for(let[e,t]of b)D(r[0],i.far[e],i.cost[e]+t,!1,()=>w(i,e).reverse())});else{let t=dR(e,b,_);for(let e of C)D(e,t.far[e.n],t.cost[e.n],!1,()=>w(t,e.n))}for(let{middle:t,half:r}of n){yield;let n=Math.hypot(r.x,r.z),i={x:-r.z/n,z:r.x/n},a=_.slice();for(let e=0;e<a.length;e++)fR({middle:t,half:r},f(e))&&(a[e]=1/0);let o=dR(e,b,a);for(let n of[1,-1]){let r=e=>({x:t.x-i.x*n*e,z:t.z-i.z*n*e}),s=e=>rR.map(t=>p(r(t*e))).find(e=>Number.isFinite(a[e]??NaN)),[l,u]=[s(-1),s(1)];if(l===void 0||c[l]<.5)continue;let d=.3;for(;d<1&&!Number.isFinite(y(p(r(d))));)d+=.1;let f=y(p(r(d))),m=Number.isFinite(f)?f:void 0;if(m===void 0&&u===void 0)continue;let[h,g]=m===void 0?[1+o.far[u],1+o.cost[u]]:[d,d+m];if(!Number.isFinite(g))continue;let _=dR(e,[[l,0]],a),v=()=>m===void 0?w(o,u):[r(d)];for(let e of C)D(e,_.far[e.n]+1+h,_.cost[e.n]+1+g,!0,()=>[...w(_,e.n),t,...v()])}}let O=T.at(-1);if(!O)return null;let k=O.path(),A=k.findIndex(e=>x.has(p(e))),j=A<0?k:k.slice(0,A+1),M=t.kind===`pool`?t.at[O.from]:null,N=e=>M!==null&&Math.hypot(e.x-M.x,e.z-M.z)<.35,P=Math.min(...j.filter(e=>!N(e)).map(e=>h[p(e)])),F=e=>O.under&&n.some(({middle:t})=>Math.hypot(e.x-t.x,e.z-t.z)<rR[0]),ee=O.under?pR(e,e=>l[e]>0&&!n.some(t=>fR(t,f(e)))):h,te=e=>{let[t,n]=[(e.x-i)/yL,(e.z-a)/yL],[r,s]=[Math.floor(t),Math.floor(n)],c=e=>h[e*o+r]*(1-t+r)+h[e*o+r+1]*(t-r);return c(s)*(1-n+s)+c(s+1)*(n-s)};for(let e of[16,10,6,3,1]){let n=M?hR([M,...j],e,.14).slice(1):hR(j,e,.14);for(let e=0;e<5;e++)for(let e=1;e<n.length-1;e++){let[t,r,i]=[n[e],n[e-1],n[e+1]];if(te(t)>.36||c[p(t)]<.3||N(t)||F(t))continue;let a=Math.hypot(i.x-r.x,i.z-r.z)||1;for(let o of[-.025,.025]){let s={x:t.x+(i.z-r.z)/a*o,z:t.z-(i.x-r.x)/a*o};te(s)>te(n[e])+.001&&(n[e]=s)}}let r=n.map(e=>F(e)?Math.min(xL,ee[p(e)]):te(e));if(!(e>1&&r.some((e,t)=>e<Math.min(.23,P)&&!N(n[t]))))return{kind:t.kind,path:n,room:r,lake:t.kind===`lake`?S(O.n):0,from:O.from,under:O.under}}return null}function hR(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<t;e++)r=r.map((e,t)=>t===0||t===r.length-1?e:{x:(r[t-1].x+e.x*2+r[t+1].x)/4,z:(r[t-1].z+e.z*2+r[t+1].z)/4});let i=[r[0]],a=n;for(let e=1;e<r.length;e++){let t=r[e-1],o=r[e],s=Math.hypot(o.x-t.x,o.z-t.z);for(;s>=a;)t={x:t.x+(o.x-t.x)*a/s,z:t.z+(o.z-t.z)*a/s},i.push(t),s-=a,a=n;a-=s}return a<n-.04&&i.push(r[r.length-1]),i}var{bank:gR}=J.land,{bed:_R,pool:vR}=J.water,yR=1.15,bR=[.22,.3],xR=.1,SR=.03,CR=.025,wR=.1,TR=(e,t)=>e.reduce((e,n,r)=>t(n)?r:e,-1),ER=e=>e.reduce((t,n,r)=>t+(r?n.distanceTo(e[r-1]):0),0),ez=({left:e,top:t,wide:n},r)=>Math.round((r.z-t)/.15)*n+Math.round((r.x-e)/.15);function tz(e,t){let{high:n}=e;for(let r of t){let t=ez(e,r);t>=0&&t<n.length&&(n[t]=Math.max(n[t],$+.03))}}function nz({left:e,top:t,wide:n,deep:r,high:i},a,o){for(let{x:s,z:c,r:l}of a){let[a,u,d]=[(s-e)/.15,(c-t)/.15,(l+o)/.15];for(let e=Math.max(0,Math.ceil(u-d));e<=Math.min(r-1,u+d);e++)for(let t=Math.max(0,Math.ceil(a-d));t<=Math.min(n-1,a+d);t++)Math.hypot(t-a,e-u)<=d&&(i[e*n+t]=Math.max(i[e*n+t],$+.03))}}function rz({left:e,top:t,wide:n,deep:r,risky:i},a){a.forEach((o,s)=>{for(let c of a.slice(s+1)){let[a,s,l]=[c.x-o.x,c.z-o.z,Math.min(o.r,c.r)],u=Math.hypot(a,s);if(u>5.2)continue;let d=(e,t,n,r)=>[Math.max(0,Math.ceil((Math.min(t,n)-l-e)/.15)),Math.min(r-1,Math.floor((Math.max(t,n)+l-e)/.15))],[[f,p],[m,h]]=[d(e,o.x,c.x,n),d(t,o.z,c.z,r)];for(let r=m;r<=h;r++)for(let c=f;c<=p;c++){let d=e+c*.15-o.x,f=t+r*.15-o.z,p=Math.min(1,Math.max(0,(d*a+f*s)/(u*u)));(d-a*p)**2+(f-s*p)**2<l*l&&(i[r*n+c]=1)}}})}var iz=({shore:e,old:t})=>n=>{let r=yD(oL(e,n));return r<.3?r:r+Math.max(0,...t.map(e=>Math.hypot(n.x-e.x,n.z-e.z)<e.r-.1?e.lift:0))};function*az(e){let{shore:t,standing:n,arches:r,springs:i,streams:a,places:o,others:s,room:c,seed:l}=e,u=oR(t);yield,yield*sR(u,c);let d=i;for(let[e,{model:t,size:r,x:i,z:a}]of n.entries()){yield;let n=u.high.slice();cR(u,t,{x:i,z:a},r);let o=e=>[-.13,0,.13].map(t=>ez(u,{x:e.x+t,z:e.z})).some(t=>u.high[t]>n[t]&&u.high[t]>e.y);d=d.filter(({on:t,path:n})=>t===e||!n.some(o))}yield;let f=[-.1,-3*wR].map(e=>{let t={...u,high:u.high.slice()};return nz(t,s,e),t});nz(u,s,wR),yield,rz(u,o),yield;let p=[],m=a.map(({path:e,halves:t,pool:n})=>{let r=e.findIndex((r,i)=>{if(i<=n||i===e.length-1)return!1;let[a,o]=[e[i+1].x-e[i-1].x,e[i+1].z-e[i-1].z],s=Math.hypot(a,o)||1;return[-1.15,0,1.15].some(e=>u.high[ez(u,{x:r.x+o/s*t[i]*e,z:r.z-a/s*t[i]*e})]>0)});return r<0?e.length:r});for(let[e,n]of a.entries()){let{path:r,pool:i,lake:a}=n,o=Math.max(i+1,TR(r,e=>e.y>$)),c=r[r.length-1];if(m[e]===r.length&&oL(t,c)<=-.1&&s.every(e=>Math.hypot(e.x-c.x,e.z-c.z)>e.r)){let e=r.slice(o+1);p.push({course:{kind:`end`,path:e,room:e.map(()=>1),lake:a,from:0,under:!1},head:r.slice(0,o+1),pool:i,lake:a,old:n}),tz(u,r)}}for(let[e,t]of a.entries()){if(p.some(e=>e.old===t))continue;let{path:n,pool:i,lake:a}=t,o=Math.min(m[e]-1,Math.max(i+1,TR(n,e=>e.y>$))),s=(yield*mR(u,{kind:`end`,path:n.slice(i+1,o+1)},r,l))??(yield*mR(u,{kind:`pool`,at:[n[i]]},r,l));p.push({course:s,head:n.slice(0,s?.kind===`end`?i+1+s.from:Math.max(s?1:2,i+1)),pool:i,lake:a,old:t}),s&&tz(u,s.path)}if(p.some(e=>e.course))return{chart:u,plans:p};let h=d.map(({path:e})=>e[e.length-1]),g=null,_=null;for(let e of[u,...f]){if(_)break;h.length&&(g=yield*mR(e,{kind:`pool`,at:h},r,l)),_=g??(yield*mR(e,{kind:`lake`},r,l))}let v=g?d[g.from].path:[];return _&&p.push({course:_,head:v,pool:Math.max(0,v.length-1),lake:_.lake}),{chart:u,plans:p}}function oz(e,{x:t,y:n,z:r},i,a,o,s){let c=Array.from({length:16},(e,n)=>{let a=n/16*Math.PI*2,o=i*(1+.08*Math.sin(a*3+s*20)+.05*Math.sin(a*2+s*50));return[t+Math.sin(a)*o*1.1,r+Math.cos(a)*o*.9]});e.add(t9([n9(c,n+a-.03),n9(c,n+a)]),o)}var sz=(e,t)=>t?sz(e.map((t,n)=>(e[Math.max(0,n-1)]+t+e[Math.min(e.length-1,n+1)])/3),t-1):[...e];function cz(e,{course:t,head:n,pool:r,lake:i,old:a}){let o=iz(e),s=[...n.slice(r+1),...t?.path??[]],c=(e,t,n)=>{let[r,i]=[e[Math.max(0,t-1)],e[Math.min(e.length-1,t+1)]],a=Math.hypot(i.x-r.x,i.z-r.z)||1;return o({x:e[t].x+(i.z-r.z)/a*n,z:e[t].z-(i.x-r.x)/a*n})},l=s.map(e=>o(e)),u=l.map((e,t)=>e<0?e:Math.max(...l.slice(Math.max(0,t-2),t+2),c(s,t,.3),c(s,t,-.3))).map(e=>Math.max(CR,e+SR));for(let e=u.length-2;e>=0;e--)u[e]=Math.max(u[e],u[e+1]);let d=s.map((e,t)=>new U(e.x,u[t],e.z)),f=n.slice(0,r+1),p=Math.max(f[r]?Math.max(a?f[r].y:0,o(f[r])+SR):0,d[0]?.y??0),m=[...f.map((e,t)=>e.clone().setY(t<r?Math.max(e.y,p):p)),...d],h=[...n.map((e,t)=>a?.halves[t]??.14),...sz((t?.room??[]).map((e,t,{length:n})=>{let r=bR[0]+(bR[1]-bR[0])*t/n;return Math.max(.12,Math.min(r,e-xR-.02))}),2).map((e,n)=>Math.min(e,Math.max(.11,t.room[n]-.05)))];if(a&&n.length>r+1)for(let e=0;e<6&&n.length+e<h.length;e++)h[n.length+e]+=(a.halves[n.length-1]-h[n.length+e])*(6-e)/7;let g=(t,n,r)=>{let[i,a,o]=[m[t],m[Math.max(f.length,t-1)],m[Math.min(m.length-1,t+1)]],s=Math.hypot(o.x-a.x,o.z-a.z)||1,[c,l]=[(o.z-a.z)/s,(a.x-o.x)/s],u=n;for(;u>r&&[-1,1].some(t=>e.room({x:i.x+c*u*t,z:i.z+l*u*t})<.05);)u-=.03;return u};s.forEach((e,t)=>h[t+f.length]=g(t+f.length,h[t+f.length],.1));let _=e=>t=>e[Math.round(t*(e.length-1))]*2,v=(e,t,n,r)=>{let i=e.getAttribute(`position`),a=t-1,s=i.count/t;for(let e=a;e>=n;e--)for(let t of[e*s,(e+1)*s-1]){let[n,c]=[i.getX(t),i.getZ(t)],l=o({x:n,z:c})+.02;e<a&&(l=Math.max(l,2*(o({x:(n+i.getX(t+s))/2,z:(c+i.getZ(t+s))/2})+.02)-i.getY(t+s))),i.setY(t,r(i.getY(t),l))}e.computeVertexNormals()},y=[],b=new X,x=TR(m,e=>e.y>$),S=m.flatMap((e,t)=>t>=r&&t<=x&&(!n7()||(t-r)%2==0||t===x)?t:[]),C=S.map(e=>e>r?g(e,h[e]+xR,h[e]):h[e]+xR),w=h7(S.map(e=>m[e]),_(C));v(w,S.length,0,(e,t)=>Math.min(e,Math.max(-.1,t)));let T=(e,t)=>{let n=new X;for(let[e,r,i]of t)n.add(m9(i),vF,{at:[e,0,r],scale:[1,.55,1]});let r=n.build();return r.position.copy(e),r};if(r){let t=h[r-1]/.14*.25;oz(b,m[r],t+.08,-.012,gR,e.seed),oz(b,m[r],t,.002,vR,e.seed);let n=[[-.8,-.24,.36],[.8,-.2,.32],[0,-.52,.36]].map(e=>e.map(e=>e*t));y.push({at:r/(m.length-1),mesh:T(m[r],n)})}if(i&&(oz(b,m[0],i+.1,-.012,gR,e.seed),oz(b,m[0],i,.004,_R,e.seed)),t){let t=m[m.length-1].clone().setY(.03),[n,r]=[t.clone().sub(m[m.length-4]),h[h.length-1]*.8],[i,a]=[n.x,n.z].map(e=>e/Math.hypot(n.x,n.z)),o=[[-r,-.05,.14],[0,.03,.17],[r,-.05,.13]].map(([e,t,n])=>[e*a+t*i,t*a-e*i,n]),s=1;for(;s>.2&&o.some(([n,r,i])=>e.room({x:t.x+n*s,z:t.z+r*s})<i*s*yR);)s-=.05;y.push({at:.98,mesh:T(t,o.map(e=>e.map(e=>e*s)))})}b.add(w,gR,{at:[0,-.012,0]});let E=CF(m,_(h),e=>e*(m.length-1)<r?.9:.35,y,a?{ran:a.ran(),wet:ER(m.slice(0,n.length))}:{wet:i&&i*1.25+.35});v(E.mesh.geometry,E.rows.length,E.rows.filter(e=>e<f.length).length,Math.max);let D=b.build(void 0,!0),O=wF(D.geometry,E.mesh,r,S.length-1),k=new rc().add(D,E.mesh,...y.map(e=>e.mesh));k.name=`river`;let A=0,j=e=>{A+=e,D.position.y=a?0:-.12*Math.max(0,1-A/.6)**2,i&&(E.mesh.position.y=D.position.y),D.userData.sunk=-D.position.y,E.mesh.userData.sunk=-E.mesh.position.y,E.update(e),O()};return j(0),{update:j,stream:{path:m,halves:h,pool:r,lake:i,ran:E.ran,drawn:k},water:E.mesh,moment:E.moment}}var lz=.55,uz=7,dz=2,{petals:fz,bushes:pz,heart:mz}=J.plants;function hz(e,t,n){let r=iz(e),{seed:i}=e,{left:a,top:o,wide:s,high:c,inside:l}=t,u=n.flatMap(({path:e,lake:t})=>[...e.filter(e=>e.y>0).map(e=>({x:e.x,z:e.z,r:.4})),...t?[{x:e[0].x,z:e[0].z,r:t+.25}]:[]]),d=[];for(let e=0;e<c.length;e++){if(l[e]<.85||c[e])continue;let[t,n]=[e%s,Math.floor(e/s)];if(t%2||n%2)continue;let r=9;for(let t=-10;t<=10;t++)for(let n=-10;n<=10;n++)c[e+t*s+n]>.47&&(r=Math.min(r,Math.hypot(n,t)*.15));r>=lz&&d.push({x:a+t*.15,z:o+n*.15,open:r})}let f=[],p=0;for(;f.length<uz;){let e=null;for(let t of d){let n=Math.min(t.open,1.5,...u.map(e=>Math.hypot(e.x-t.x,e.z-t.z)-e.r+.2));n>=lz&&n>(e?.open??0)+.01&&(e={...t,open:n})}if(!e)break;let{x:t,z:n,open:a}=e,o=r(e)-.01,s=f.length,c=u.some(e=>e.r===.4&&Math.abs(e.x-t)<.5&&e.z<n&&n-e.z<1.5);if(p<dz&&a>.95&&!c)f.push(e=>nI(e,t,o-.02,n,.6,i,40+s)),p++;else if(s%2){let e=_7(i,50+s,pz);f.push(r=>r.add(Q(.2),e,{at:[t,o+.11,n],scale:[1.1,.85,1]}).add(Q(.14),e,{at:[t+.2,o+.07,n+.05],scale:[1.1,.85,1]}))}else{let e=_7(i,60+s,fz);f.push(r=>{for(let[i,a]of[[0,0],[.19,.08],[-.17,.1],[.05,-.17],[-.06,.23]])r.add(Q(.105,0),e,{at:[t+i*1.3,o+.09,n+a*1.3],scale:[1,.7,1]}).add(p9(.045),mz,{at:[t+i*1.3,o+.17,n+a*1.3+.03]})})}u.push({x:t,z:n,r:.6})}return f.length?()=>{let e=new X;for(let t of f)t(e);let t=e.build();return t.name=`lawn`,t}:null}uI(12,45,42),[16,38].flatMap(e=>[-36,0,36].map(t=>[e,t].map(ro.degToRad)));var gz=e=>t=>{let n=0;return e.flatMap(({moment:e})=>{if(!e)return[];let r=e().length;return e(t?.slice(n,n+=r))})},_z=.62,vz=t=>({x:t.x*e.spotSpread,z:t.z*e.spotSpread,r:rD(t.stage)*t.size});function yz({a:t,b:n},r,i=e.seas.keyboard){let a=Math.max(t.size,n.size),o={x:(t.x+n.x)/2,z:(t.z+n.z)/2},s=({x:t,z:n})=>({x:(t-o.x)*e.spotSpread/a,z:(n-o.z)*e.spotSpread/a});return{size:a,middle:o,span:s(n),others:r.filter(e=>e.id!==t.id&&e.id!==n.id).map(s),room:({x:t,z:n})=>v4(i,{x:o.x*e.spotSpread+t*a,z:o.z*e.spotSpread+n*a})/a}}function bz(t,n,r){let{size:i,middle:a,room:o}=yz(t,n,r),s=[...t.before??[],t],c=[...new Map(s.flatMap(e=>[e.a,e.b]).map(e=>[e.id,e])).values()],l=({x:t,z:n})=>({x:(t-a.x)*e.spotSpread/i,z:(n-a.z)*e.spotSpread/i}),u=c.map(e=>({...l(e),r:rD(4)*e.size/i})),d=n.filter(e=>!c.some(t=>t.id===e.id)).map(l),f=e=>c.findIndex(t=>t.id===e.id);return{size:i,middle:a,room:o,stands:u,others:d,ties:s.map(({a:e,b:t})=>[f(e),f(t)]),joins:s,from:l}}var xz=new WeakMap;function Sz(e,t,n){let r=xz.get(e);if(r&&r.sea===n)return r;let{stands:i,others:a,ties:o}=bz(e,t,n),s=tL(i,a,o),c=aL(s),l={sea:n,shore:c,circles:cL(c,s)};return xz.set(e,l),l}function Cz(t,n,r){let{size:i,middle:a,span:o,others:s,room:c}=yz(t,n,r),l=(t,n)=>({x:a.x*e.spotSpread+t.x*i,z:a.z*e.spotSpread+t.z*i,r:n*i});if(t.kind===`island`)return Sz(t,n,r).circles.map(e=>l(e,e.r));if(t.kind===`link`)return aF(o,s,c).map(e=>l(e,_z));let u=Math.ceil(2*Math.hypot(o.x,o.z)/.9);return Array.from({length:u+1},(e,t)=>{let n=2*t/u-1;return l({x:o.x*n,z:o.z*n},rD(4))})}var wz=e.popOver;function Tz(t,n=wz){let r=Math.max(0,t/e.popSeconds);return r>=1?1:Math.max(.02,Math.sqrt(r*(1.5-r**2/2))+n*r**3*(1-r))}var Ez=.12,eB=25,tB=e.bounce.perk*e.bounce.perkMost,nB=.6,rB=.2,iB=.55,aB=.12,oB=e.joinSpreadSeconds+aB+e.popSeconds,sB=.5,cB=.003,lB=e=>({tall:e,wide:1+(1-e)*.25}),uB={tall:0,wide:0},dB=lB(e.squash),fB=(e,t,n=wz)=>{let r=Tz(t,n);return{tall:e.tall+(1-e.tall)*r,wide:e.wide+(1-e.wide)*r}},pB=(e,t,{tall:n,wide:r})=>e.scale.set(t*r,t*n,t*r),mB=e=>{let t=new Ec().setFromObject(e.root);return{tall:t.max.y,wide:t.max.x-t.min.x}};function hB(e){let t=[];e.updateWorldMatrix(!0,!0);let n=e.getWorldPosition(new U);return e.traverse(e=>{if(!(e instanceof dd))return;let r=e.geometry.getAttribute(`position`);for(let i=0;i<r.count;i++){let a=new U().fromBufferAttribute(r,i).applyMatrix4(e.matrixWorld);a.y<0&&t.push(a.sub(n))}}),t}var gB=({holder:e,size:t})=>new es().makeScale(t,t,t).setPosition(e.position);function _B(e,t,n=[]){let r=t.map(e=>[e,rb(e)]);lb(r.map(([,e])=>e),n.flatMap(t=>e.casts.get(t)??[]));for(let t of n)e.casts.delete(t);for(let[t,n]of r)e.casts.set(t,n)}var vB=e=>e.residents.map(e=>({body:e,y:e.position.y,turn:e.rotation.y,size:e.scale.x,late:0})),yB=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),bB=.98,xB=30;function SB(e,t,n,r){let[i,a]=[Math.sin(r),Math.cos(r)],o=e.map(({x:e,y:t,z:n})=>({side:Math.abs(e),up:t*a-n*i,ahead:-t*i-n*a})),s=Math.tan(t/2),c=e=>{let t=Math.max(...o.map(t=>t.up-s*e*t.ahead)),n=Math.min(...o.map(t=>t.up+s*e*t.ahead));return{back:(t-n)/(2*s*e),up:(t+n)/2}},l=c(bB),u=Math.max(...o.map(e=>e.side/(s*n*bB)-e.ahead));if(l.back<u){let[e,t]=[0,bB];for(let n=0;n<xB;n++){let n=(e+t)/2;(l=c(n)).back<u?t=n:e=n}}return{tilt:r,distance:l.back+l.up*a/i,aimZ:-l.up/i}}var CB=new xg,wB=new fu(new U(0,1,0),0),TB=new fu,EB=new U,eV=new U;function tV(t,n,r,i=e.seas.keyboard,a=!1){let o=e.oceanRadius;CB.setFromCamera(new H(n,r),t);let s=CB.ray.intersectPlane(wB,new U);if(!a&&s&&v4(i,s)>=0)return{x:s.x/o,z:s.z/o,over:`sea`};t.matrixWorld.extractBasis(EB,eV,TB.normal),TB.constant=0;let c=CB.ray.intersectPlane(TB,new U);return{x:c.dot(EB)/o,z:-c.dot(eV)/o,over:`sky`}}var nV=32,rV=ro.degToRad(40),iV=3.4,aV=.7,oV=3.5,sV=.1;function cV(){let t=[];for(let n=0;n<24;n++){let r=n/24*Math.PI*2,i=Math.cos(r)*e.oceanRadius,a=Math.sin(r)*e.oceanRadius;t.push(new U(i,0,a)),a<0&&t.push(new U(i*.85,iV,a*.85))}return t}function lV(e){let{thick:t,tuck:n}=f4(e);return m4.flatMap(r=>{let[i,a,o]=[h4(e,r),h4(e,r,n),p4(e,r)];return[new U(i.x,0,i.z),new U(a.x,-t,a.z),new U(o.x,oV,o.z)]})}function uV(e,t,{tilt:n,distance:r,aimZ:i}){e.fov=nV,e.aspect=t,e.position.set(0,Math.sin(n)*r,Math.cos(n)*r+i),e.lookAt(0,0,i),e.updateProjectionMatrix(),e.updateMatrixWorld()}function dV(e){let t=new ng,n=cV(),r=new U;for(let i=15;i<200;i+=.5)if(uV(t,e,{tilt:rV,distance:i,aimZ:aV}),n.every(e=>(r.copy(e).project(t),Math.abs(r.x)<.95&&Math.abs(r.y)<.95)))return i;return 200}function fV(t,n,r=e.seas.keyboard){if(r.wide===r.deep){uV(t,n,{tilt:rV,distance:dV(n),aimZ:aV});return}let{upright:i,sideways:a}=e.phoneTilt,o=ro.degToRad(n<1?i:a);uV(t,n,SB(lV(r),ro.degToRad(nV),n,o))}var pV=32;function mV(){let[e,t,n]=[new G(J.sky.top),new G(J.sky.bottom),new G],r=new Uint8Array(128).fill(255);for(let i=0;i<pV;i++){let{r:a,g:o,b:s}=n.lerpColors(t,e,i/31).convertLinearToSRGB();r.set([a,o,s].map(e=>Math.round(e*255)),i*4)}let i=new md(r,1,pV);return i.colorSpace=Ei,i.minFilter=i.magFilter=un,i.needsUpdate=!0,i}var hV=3,gV=.8,_V=12,vV=.3,yV=1.2,bV=.3,xV=.6,SV=.75,CV=.11,wV=2.6,TV=3.2,EV=.16,eH=3.4,tH=16,nH=9,rH=Math.PI*2,{stripes:iH,bottle:aH}=J.toys;function oH(e){let{position:t,normal:n}=e.toNonIndexed().attributes;return{at:t.array,looks:n.array}}var sH=e=>a9(e,(e,t)=>t.y>-.9);function cH(e){let t=J.toys.ball,n=[.5,0,-.45];t.forEach((r,i)=>{let a=new sm(.64,3,8,i/t.length*rH,rH/t.length);e.add(oH(a),r,{turn:n})});for(let t of[0,Math.PI]){let r=Z([[.16,.6],[.11,.665]],7).rotateX(t);e.add(r,iH,{turn:n})}}function lH(e){for(let t=0;t<4;t++){let n=new cm(.46,.22,8,5,rH/4);n.rotateZ(t/4*rH),n.rotateX(-Math.PI/2),e.add(sH(oH(n)),t%2?iH:J.toys.ring,{at:[0,.1,0]})}}function uH(e){let t=(t,n)=>e.add(sH(E5(n.rotateZ(.26-Math.PI/2))),t,{at:[0,.1,0]}),n=(e,n,r=9)=>t(e,Z(n,r,`open`));t(aH.foot,Z([[.37,.5],[.32,.61],[.2,.68]],9).rotateZ(Math.PI)),n(aH.glass,[[.37,-.5],[.37,-.42]]),n(aH.label,[[.37,-.42],[.37,-.02]]),n(aH.band,[[.37,-.3],[.405,-.26],[.405,-.18],[.37,-.14]]),n(aH.glass,[[.37,-.02],[.35,.12],[.25,.27],[.15,.36],[.15,.54]]),n(aH.rim,[[.15,.52],[.2,.545],[.2,.605],[.12,.63]],8),t(aH.cork,Z([[.11,.6],[.13,.76],[.1,.8]],7))}var dH={ball:[.7,.7],ring:[.76,.76],bottle:[.84,.46]},fH=1.1,pH=.26,mH=70,hH=6,gH=.25,_H={ball:{r:.6,up:.34},ring:{r:.62,up:.22},bottle:{r:.46,up:.24}},vH=.12,yH=C5.clone();function bH(e,t){let n=new Cd(e.geometry,yH,t);return n.setColorAt(0,SH),n.count=0,n.frustumCulled=!1,n}function xH(e){for(let[t,n]of Object.entries(e))n.name=t;return Object.values(e)}var SH=new G(J.plain);function CH(e,t,n=SH){e.setMatrixAt(e.count,t),e.setColorAt(e.count,n),e.count++}function wH(t,n){if(t<0||t>=n)return 0;let r=Math.min(0,t/e.visitorPopSeconds-1);return Math.max(.02,1+3.2*r**3+2.2*r**2)*Math.min(1,(n-t)/.4)}function TH(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))];return Math.atan2(r.y-n.y,Math.hypot(r.x-n.x,r.z-n.z))}function EH(e,t,n,r=0,i){e.position.set(t.x,t.y+(i?.lift??0),t.z),e.rotation.set(-r,t.turn,-t.bank,`YXZ`),i&&e.quaternion.premultiply(i.lean),e.scale.setScalar(n),e.updateMatrix()}var eU=e=>Math.max(-1.35,Math.min(1.35,tk(-e)));function tU(e,t){return e.updateMatrix(),e.matrix.premultiply(t.matrix)}var{ink:nU}=J,rU=J.boats.hulls.map(e=>new G(e)),iU=1.2,[aU,oU]=[.6,1.25],sU=.2,cU=.08,lU=new U(0,1,0),uU=[[-.06,.97],[-.16,.85],[-.29,.56],[-.38,.2],[-.4,-.18],[-.35,-.54],[-.17,-.76]],dU=e=>[...uU,...uU.map(([e,t])=>[-e,t]).reverse()].map(([t,n])=>[t*(1+e),n*(1+e*.5)]),fU=[[.87,.22],[.5,.42],[.06,.47],[-.4,.5]],pU={behind:0,within:1.1,covers:({x:e,z:t,turn:n},r)=>fU.map(([i,a])=>({x:e+Math.sin(n)*i*r,z:t+Math.cos(n)*i*r,r:a*r}))},mU=()=>new X().add(t9([n9(dU(-.35),-.3),n9(dU(-.06),.08),n9(dU(.05),.46)],`open`),J.plain).build(),hU=.5,gU=()=>new X().add(t9([n9(dU(.15),.47),n9(dU(.08),.58),n9(dU(-.08),.58),n9(dU(-.13),.49)],`open`),J.boats.rim).add(t9([n9(dU(-.12),hU)]),J.boats.deck).build(),_U=-.28,vU=[0,2.62,-.73],yU=()=>{let{fur:e,muzzle:t}=J.bears,n=new X().add(Z([[.06,-1.1],[.05,1.1]],6),J.boats.mast,{at:[0,1.56,-.42],turn:[_U,0,0]}).add(Z([[.27,.48],[.29,.66],[.17,.92]],8,`open`),J.bears.shirt,{at:[0,0,.04]}).add(Q(.35),e,{at:[0,1.12,.12],scale:[1.08,.96,.95]}).add(d7(.18,8,4),t,{at:[0,1.03,.4],scale:[1.15,.85,.85]}).add(Q(.06,0),nU,{at:[0,1.12,.52],scale:[1.35,.9,.7]}).add(Z([[.27,0],[.285,.08]],9,`open`),J.bears.cap,{at:[0,1.35,.08],turn:[-.2,0,0]}).add(Z([[.29,.07],[.32,.14],[.2,.23]],9),J.bears.brim,{at:[0,1.35,.08],turn:[-.2,0,0]});for(let t of[-1,1])n.add(Q(.12,0),e,{at:[t*.32,1.33,.04]});return cA(n,{...fA.bear,lidColor:e},{y:1.18,z:.4,apart:.145}),n.build()},bU=4;function xU(e,t,n,r){let i=(r,i)=>{let a=e*(1-i)**.86,o=Math.sin(Math.PI*Math.min(1,i*.8+.16))*Math.sin(Math.PI*r*.82);return[.05*Math.sign(e)+a*r,n+(t-n)*i-.05*Math.sin(Math.PI*r)*(1-i),.3*Math.abs(e)*o]},a=[],o=Math.abs(e)>1?3:2;for(let e=0;e<bU;e++)if(r(e))for(let t=0;t<o;t++){let[n,r,s,c]=[[t,e],[t+1,e],[t+1,e+1],[t,e+1]].map(([e,t])=>i(e/o,t/bU));for(let e of[[n,r,s],[n,s,c],[s,r,n],[c,s,n]])a.push(...e.flat())}return new cu().setAttribute(`position`,new xl(a,3))}var SU=[0,.95,-.27],CU=e=>{let t=t=>t%2==0===e,n=e?J.plain:J.boats.sail;return new X().add(xU(1.15,1.65,.1,t),n,{facet:.3}).add(xU(-.72,1.4,.1,t),n,{facet:.3}).build()};function wU(){let e=[.13,.11,.075,.02],t=[],n=(t,n)=>[t*.15,e[t]*n-t*.012,.05*Math.sin(t*1.9)];for(let r=0;r<e.length-1;r++){let[e,i,a,o]=[n(r,-1),n(r+1,-1),n(r+1,1),n(r,1)];for(let n of[[e,i,a],[e,a,o],[a,i,e],[o,a,e]])t.push(...n.flat())}return new X().add(new cu().setAttribute(`position`,new xl(t,3)),J.plain).build()}function TU(e){let t={hull:bH(mU(),e),deck:bH(gU(),e),captain:bH(yU(),e),stripes:bH(CU(!0),e),cloth:bH(CU(!1),e),pennant:bH(wU(),e)},[n,r,i]=[new nc,new nc,new nc],[a,o]=[new io,new U];return{parts:xH(t),behind:[0],draw({route:e,look:s,age:c,clock:l,seconds:u,size:d,sinceAnswer:f,rides:[p]}){let m=wH(c,u)*d,h=rU[s%rU.length];if(!m)return;let g=e(c/u),_=Math.min(1,f/iU),v=Math.sin(_*Math.PI),y=.05*Math.sin(l*1.7)+.2*v*Math.sin(_*Math.PI*2),b=.04*Math.sin(l*2.3)+.2*v,x=p?.wind??{x:0,z:0},S=x.x*Math.cos(g.turn)-x.z*Math.sin(g.turn);EH(n,{...g,y:g.y+b*d,bank:g.bank+y+cU*S},m,.04*Math.sin(l*1.3),p),CH(t.hull,n.matrix,h),CH(t.deck,n.matrix);let C=.35*Math.sin(g.turn);EH(r,{...g,y:g.y+b*d,turn:C,bank:(g.bank+y)*.8},m,0,p),a.setFromUnitVectors(lU,o.set(x.x*sU,1,x.z*sU).normalize());let w=o.set(0,hU*m,0).applyQuaternion(r.quaternion);r.position.add(w).sub(w.applyQuaternion(a)),r.quaternion.premultiply(a),r.updateMatrix(),CH(t.captain,r.matrix),i.scale.set(1,1,aU+(oU-aU)*Math.hypot(x.x,x.z)),i.rotation.set(_U,0,0),i.position.set(...SU);let T=tU(i,r);CH(t.stripes,T,h),CH(t.cloth,T),i.scale.setScalar(1),i.rotation.set(0,0,0),i.position.set(...vU),CH(t.pennant,tU(i,r),h)}}}var[EU,eW]=[J.ducks.mother,J.ducks.young].map(e=>new G(e)),tW=1.1,nW=[{size:1.15,behind:0,colour:EU},{size:.62,behind:1.42/tW,colour:eW},{size:.62,behind:2.49/tW,colour:eW},{size:.62,behind:3.56/tW,colour:eW}],rW=1.1,iW=1.3,aW=[.26,.16],oW=nW.map(({size:e,behind:t},n)=>{let[r,i]=n?[iW,aW[1]]:[1,aW[0]];return{behind:t,within:.95*e,covers({x:t,z:n,turn:a},o){let s=e*o,c=a+eU(a),l={x:t+Math.sin(a)*i*s,z:n+Math.cos(a)*i*s},u=(e,t,n,r)=>({x:e.x+Math.sin(t)*n*s,z:e.z+Math.cos(t)*n*s,r:r*s});return[u({x:t,z:n},a,-.47,.17),u({x:t,z:n},a,-.2,.36),u({x:t,z:n},a,.06,.42),u(l,c,.1*r,.28*r),u(l,c,.43*r,.15*r)]}}}),sW=.4,cW=e=>a9(E5(e),(e,t)=>t.y>-.72),lW=()=>{let e=d7(.42,8,4).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getZ(e);n<0&&t.setY(e,t.getY(e)+n*n*1.6),t.setZ(e,n*(n<0?1.5:1.1))}return new X().add(cW(e),J.plain,{at:[0,.2,0],scale:[.96,.85,1],facet:sW}).build()},uW=()=>new X().add(d7(.3,5,2).rotateZ(Math.PI/2),J.duckParts.wing,{at:[.03,-.13,-.1],turn:[.1,.25,.12],scale:[.24,.62,1.15],facet:sW}).build(),dW=()=>new X().add(cW(d7(.27,8,4)),J.plain,{at:[0,.3,.1],scale:[1,1.08,1],facet:sW}).build(),fW=(e,t)=>{let n=Z(t,6).rotateY(Math.PI/6),r=new X().add(n,J.duckParts.bill,{at:[0,.27,.28],turn:[Math.PI/2+.15,0,0],scale:[1.15,1,.5],facet:sW});return cA(r,e,{y:.41,z:.29,apart:.13}),r.build()};function pW(e){let t=e*nW.length,n={duck:bH(lW(),t),head:bH(dW(),t),wing:bH(uW(),t*2),face:bH(fW(fA.duck,[[.14,0],[.16,.18],[.1,.28]]),e),ducklingFace:bH(fW(fA.duckling,[[.17,0],[.13,.27]]),t-e)},[r,i]=[new nc,new nc],a=({route:e,age:t,clock:a,seconds:o,size:s,sinceAnswer:c,rides:l},u)=>{let{size:d,behind:f,colour:p}=nW[u],m=t-f,h=wH(m,o)*d*s;if(!h)return;let g=e(m/o),_=Math.max(0,Math.min(1,(c-u*.09)/rW)),v=Math.sin(_*Math.PI),y=(a-f)*(u?6:4.5),b=g.y+s*d*(.03*Math.sin(y*.5)+.35*v);EH(r,{...g,y:b,turn:g.turn+.1*Math.sin(y),bank:.06*Math.sin(y)},h,.35*v,l[u]),CH(n.duck,r.matrix,p),i.scale.setScalar(u?iW:1),i.position.set(0,.34,aW[+!!u]+.03*Math.sin(y)),i.rotation.set(0,eU(g.turn),0);let x=tU(i,r);CH(n.head,x,p),CH(u?n.ducklingFace:n.face,x);for(let e of[-1,1])i.scale.set(e,1,1),i.position.set(e*.34,.42,0),i.rotation.set(0,0,e*v*(1.5+.9*Math.sin(_*Math.PI*3))),CH(n.wing,tU(i,r),p)};return{parts:xH(n),behind:nW.map(e=>e.behind),draw:e=>nW.forEach((t,n)=>a(e,n))}}var{visitorSeconds:mW}=e,hW={boat:{bodies:[pU],beach:.4,rim:.73,lanes:1,length:14,shortest:5,along(e,t,n){let r=Math.min(1.3,Math.max(.6,t/(14*n)));return{route:ik(e,1.6*n),seconds:mW.boat*r}}},ducks:{bodies:oW,beach:.42,rim:.79,lanes:1.2,length:tW*mW.ducks,shortest:5,along:(e,t,n)=>({route:ik(e,0,0),seconds:t/(tW*n)})}},gW=J.birds.plumage.map(e=>new G(e)),_W=[{behind:0,aside:0,up:0},{behind:1.2,aside:.45,up:.15},{behind:2.4,aside:-.35,up:-.1}],vW=.9,yW=1.5,bW=.5,xW=.12,SW=()=>new X().add(d7(.44,8,6),J.plain,{scale:[1,.94,1.08],facet:.5}).add(d7(1,6,2).rotateY(Math.PI/6),J.birds.tail,{at:[0,.13,-.58],scale:[.21,.06,.3],turn:[.35,0,0]}).build(),CW=()=>{let e=Z([[.13,0],[.04,.24]],6),t=new X().add(e,J.birds.beak,{at:[0,.03,.4],turn:[Math.PI/2,0,0],scale:[1,1,.85]});return cA(t,fA.bird,{y:.21,z:.33,apart:.175,scale:1.25}),t.build()},wW=()=>new X().add(d7(1,8,2).rotateY(Math.PI/8),J.birds.wing,{at:[.42,0,0],scale:[.5,.08,.27],facet:.4}).build();function TW(e){let t={bird:bH(SW(),e),birdFace:bH(CW(),e),birdWing:bH(wW(),e*2)},[n,r]=[new nc,new nc];return{parts:xH(t),draw(e,i,a,o,s){EH(n,e,a,i),CH(t.bird,n.matrix,s),EH(r,{...e,turn:e.turn+eU(e.turn),bank:e.bank*.4},a,.35),CH(t.birdFace,r.matrix),r.scale.setScalar(1);for(let e of[0,1])r.position.set(e?-.32:.32,.02,-.16),r.rotation.set(0,e*Math.PI,o,`YXZ`),CH(t.birdWing,tU(r,n),s)}}}function EW(e,t){return .15+(.75-.6*(Math.max(0,Math.sin(e*1.9))*(1-t)))*Math.sin(e*vW*Math.PI*2)}var eG=(e,t,n)=>({...e,x:e.x+Math.cos(e.turn)*t,y:e.y+n,z:e.z-Math.sin(e.turn)*t}),tG=e=>e>=0&&e<yW?Math.sin(e/yW*Math.PI)**2:0;function nG(e){let t=TW(e*_W.length),n=({route:e,look:n,age:r,seconds:i,size:a,sinceAnswer:o},s)=>{let{behind:c,aside:l,up:u}=_W[s],d=r-c,f=wH(d,i);if(!f)return;let p=d/i,m=Math.min(1,p*5,(1-p)*5)*a,h=tG(o-s*xW),g=eG(e(p),l*m,(u-h*bW)*m),_=TH(e,p)*.7,v=h>.05?.9*h:EW(d+s*.37,Math.max(0,_));t.draw(g,_,a*f*(1+.15*h),v,gW[(s+n)%gW.length])};return{parts:t.parts,behind:_W.map(e=>e.behind),draw:e=>_W.forEach((t,r)=>n(e,r))}}var rG=6,iG=.9,aG=Array.from({length:rG},(e,t)=>({behind:t*.8,aside:t?iG*(t%2?1:-1)*(t%3?1:.7):0,up:.1*Math.sin(t*2.4)}));function oG(e=rG){let t=aG.slice(0,e),n=TW(e);return{parts:n.parts,behind:t.map(e=>e.behind),draw({route:e,age:r,seconds:i,size:a,sinceAnswer:o}){t.forEach(({behind:t,aside:s,up:c},l)=>{let u=r-t,d=wH(u,i);if(!d)return;let f=u/i,p=Math.min(1,.5+f*2)*a,m=1-.7*Math.max(0,(f-.68)/.32),h=TH(e,f)*.6,g=tG(o-l*xW),_=eG(e(f),s*p,(c-g*bW)*p);n.draw(_,h,.9*a*d*m,EW(u+l*.29,Math.max(0,h)),gW[l%gW.length])})}}}var{ink:sG}=J,cG=J.planes.map(e=>e.map(e=>new G(e))),lG=1.2,uG=.6,[dG,fG,pG]=[.54,.675,.18],mG=()=>{let e=d7(dG,12,8).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getZ(e);n<0&&t.setY(e,t.getY(e)+n*n*.7),t.setZ(e,pG+n*(n<0?2.5:fG/dG))}return new X().add(e,J.plain,{facet:.5}).build()},hG=(e,t,n)=>[[.78,0],[-.78,0],[-.945,.2],[-1,.5],[-.945,.8],[-.78,1],[.78,1],[.945,.8],[1,.5],[.945,.2]].map(([r,i])=>[r*e,t+(n-t)*i]);function gG(e,t,n,r){for(let i of[0,Math.PI])e.add(t9([n9(t,0),n9(i9(t,.045),r/2)]),J.plain,{at:[0,n,0],turn:[0,0,i]})}var _G=()=>{let e=new X;gG(e,hG(1.12,.37,-.27),-.17,.17),gG(e,hG(.52,-.74,-1.13),.23,.12);let t=Z([[.24,0],[.22,.32],[.11,.5]],8);return e.add(t,J.plain,{at:[0,.26,-.92],turn:[-.35,0,0],scale:[.28,1,1]}).build()},vG=()=>{let e=new X().add(Z([[.23,-.1],[.23,.02],[.15,.1]],9),J.planeParts.nose,{at:[0,0,.86],turn:[Math.PI/2,0,0]});for(let t of[-1,1]){let n=[0,0,-t*Math.PI/2];e.add(E9(.17,.17,.15),sG,{at:[t*.34,-.52,.3],turn:n}),e.add(new lf(.17,8),sG,{at:[t*.265,-.52,.3],turn:[0,-t*Math.PI/2,0]}),e.add(Z([[.08,0],[.05,.03]],7),J.plain,{at:[t*.41,-.52,.3],turn:n})}return e.build()};function yG(){let[e,t,n]=[.19,Math.PI*.8,7],r=new cm(e,.03,3,n,t),i=r.getAttribute(`position`);for(let r=0;r<i.count;r++){let a=r%(n+1);(a===0||a===n)&&i.setXYZ(r,Math.cos(a/n*t)*e,Math.sin(a/n*t)*e,0)}return r.rotateZ(Math.PI*1.1)}var bG=()=>{let e=new X().add(yG(),sG,{at:[0,.2,.5],turn:[-.15,0,0]});return cA(e,fA.plane,{y:.4,z:.36,apart:.2,scale:1.65}),e.build()},xG=()=>{let e=new X().add(Z([[.12,0],[.1,.1],[.04,.16]],7),J.planeParts.hub,{turn:[Math.PI/2,0,0]});for(let t of[0,1,2]){let n=t/3*Math.PI*2;e.add(d7(1,6,2),J.planeParts.blades,{at:[Math.sin(n)*.25,Math.cos(n)*.25,0],turn:[Math.PI/2,-n,0],scale:[.08,.03,.19]})}return e.build()};function SG(e){let t={plane:bH(mG(),e),wings:bH(_G(),e),wheels:bH(vG(),e),face:bH(bG(),e),propeller:bH(xG(),e)},[n,r]=[new nc,new nc];return{parts:xH(t),behind:[0],draw({route:e,look:i,age:a,seconds:o,size:s,sinceAnswer:c}){let l=wH(a,o)*s;if(!l)return;let u=a/o,d=e(u),f=Math.min(1,c/lG),p=.4*Math.sin(f*Math.PI)*Math.sin(f*Math.PI*2),m=Math.max(-.45,Math.min(.6,TH(e,u)));EH(n,{...d,bank:d.bank+p},l,m);let[h,g]=cG[i%cG.length];CH(t.plane,n.matrix,h),CH(t.wings,n.matrix,g),CH(t.wheels,n.matrix);let _=eU(d.turn),v=1/Math.hypot(Math.sin(_)/dG,Math.cos(_)/fG)-dG;r.rotation.set(0,_,0),r.position.set(Math.sin(_)*v,0,pG+Math.cos(_)*v),CH(t.face,tU(r,n)),r.rotation.set(0,0,a*uG*Math.PI*2),r.position.set(0,0,.94),CH(t.propeller,tU(r,n))}}}var CG=Math.PI/2,wG=(e,t=9)=>Z([[.01,e[0][1]],...e],t).rotateX(CG),TG=Y((e,t=0)=>{let n=t=>[[0,-.16],[.35,-.5],[.8,-.44],[1,-.12],[.72,.28],[0,.22]].map(([n,r])=>[n*t*e,r*t]);return t9([...t?[n9(n(.02),-.09)]:[],n9(n(.94),-.09),n9(n(1),0),n9(n(.8),.09)])});function EG(e,t,[n,r],i,a){let o=E5(t),s=new U,c=([e,t,n])=>i(s.copy(e).add(t).add(n).divideScalar(3));e.add(a9(o,e=>!c(e)),n,a),e.add(a9(o,c),r,a)}var eK=()=>{let{body:e,belly:t,fin:n}=J.seaAnimals.fish,r=new X;EG(r,wG([[.06,-.44],[.17,-.26],[.28,-.02],[.29,.16],[.21,.33],[.07,.42]],12),[e,t],e=>e.y<-.09&&e.z>-.3,{scale:[.86,1.04,1],facet:.35});for(let e of[-1,1])r.add(TG(1,1),n,{at:[0,e*.03,-.38],turn:[e*-.95,0,e*CG],scale:[.36,.5,.34]}),r.add(TG(e,1),n,{at:[e*.21,-.06,.02],turn:[.3,e*.75,0],scale:[.27,.45,.26]});return r.add(TG(1,1),n,{at:[0,.23,.08],turn:[-.55,0,CG],scale:[.24,.4,.42]}),cA(r,fA.fish,{y:.1,z:.27,apart:.15}),r.add(dA(.055),J.ink,{at:[0,-.05,.41]}),r.build()},tK=Y(()=>Z([[1,0],[.98,.16],[.78,.46],[.42,.68],[.14,.74]],10)),nK=Y(()=>Z([[1.05,-.3],[.72,.28]],6)),rK=()=>{let{shell:e,plates:t,rim:n,skin:r}=J.seaAnimals.turtle,i=new X;i.add(Z([[.48,-.08],[.57,.04],[.5,.13]],11,`open`),n,{scale:[.94,1,1.06],facet:.4}),i.add(tK(),e,{at:[0,.1,0],scale:[.48,.6,.54],facet:.6}),i.add(nK(),t,{at:[0,.53,0],scale:.2,facet:.5});for(let e=0;e<5;e++){let n=(e+.5)/5*Math.PI*2;i.add(nK(),t,{at:[Math.sin(n)*.325,.385,Math.cos(n)*.365],scale:.145,turn:[Math.cos(n)*.8,0,-Math.sin(n)*.8],facet:.5})}for(let e of[-1,1])i.add(TG(e),r,{at:[e*.32,.06,-.38],turn:[0,e*.9,0],scale:[.3,.6,.32]});return i.build()},iK=()=>{let{skin:e,lid:t}=J.seaAnimals.turtle,n=new X;return n.add(wG([[.14,-.24],[.13,.1]],7),e,{at:[0,.05,0],turn:[-.5,0,0],facet:.35}),n.add(Q(.235),e,{at:[0,.24,.2],scale:[1.04,.92,1.04],facet:.35}),cA(n,{...fA.turtle,lidColor:t},{y:.31,z:.39,apart:.12}),n.add(dA(.065),J.ink,{at:[0,.19,.44],turn:[.15,0,0]}),n.build()},aK=e=>new X().add(TG(e),J.seaAnimals.turtle.skin,{turn:[0,e*-.35,0],scale:[.5,.6,.42]}).build(),oK=()=>{let{body:e,muzzle:t}=J.seaAnimals.seal,n=new X;return EG(n,Z([[.45,-.3],[.44,0],[.38,.24],[.29,.46],[.2,.6]],14),[e,t],({x:e,y:t,z:n})=>n>.2&&Math.abs(e)<.24&&t<.4,{scale:[1,1,.92],facet:.35}),n.build()},sK=()=>{let{body:e,muzzle:t,nose:n}=J.seaAnimals.seal,r=new X;r.add(Q(.3),e,{at:[0,.12,.04],scale:[1.04,.95,1],facet:.35});for(let e of[-1,1])r.add(Q(.125),t,{at:[e*.075,.03,.29],scale:[1,.82,.9],facet:.3});return r.add(Q(.055,0),n,{at:[0,.105,.385],scale:[1.3,.9,.8]}),cA(r,fA.seal,{y:.205,z:.335,apart:.13}),r.build()},cK=e=>new X().add(TG(e),J.seaAnimals.seal.body,{turn:[.5,e*-.3,0],scale:[.42,.7,.4]}).build(),lK=()=>{let{body:e,belly:t,fin:n}=J.seaAnimals.whale,r=new X;EG(r,wG([[.12,-1.18],[.34,-.82],[.66,-.2],[.8,.3],[.74,.72],[.5,1],[.18,1.14]],14),[e,t],e=>e.y<-.12&&e.z>-.6,{scale:[1,.92,1],facet:.3});for(let e of[-1,1])r.add(TG(e),n,{at:[e*.66,-.06,.2],turn:[0,e*.55,e*-.1],scale:[.62,.8,.6]}),r.add(Q(.1,0),J.seaAnimals.whale.cheek,{at:[e*.45,.07,.96],scale:[.9,.62,.4],turn:[0,e*.5,0]});return cA(r,fA.whale,{y:.33,z:.975,apart:.3,scale:1.35}),r.add(dA(.13),J.ink,{at:[0,.12,1.125],turn:[-.35,0,0]}),r.build()},uK=()=>{let e=new X;e.add(wG([[.13,-.4],[.17,.1]],8),J.seaAnimals.whale.body,{at:[0,0,0],facet:.35});for(let t of[-1,1])e.add(TG(t),J.seaAnimals.whale.fin,{at:[t*.03,0,-.36],turn:[0,t*.35,0],scale:[.72,.9,.62]});return e.build()},dK=()=>{let e=new X;e.add(Z([[.05,0],[.07,.42]],6,`open`),J.seaAnimals.whale.spout,{facet:.2});for(let t of[-1,1])e.add(d7(.13,7,4),J.seaAnimals.whale.spout,{at:[t*.14,.48,0],scale:[1.15,.9,.95],facet:.2});return e.build()},fK=1.3,pK=e=>e<fK?Math.sin(e/fK*Math.PI)**2:0,mK=.3;function hK(e,t){let[n,r]=[new nc,new nc];return{parts:xH(Object.fromEntries(Object.entries(e).map(([e,[t]])=>[e,t]))),behind:[0],draw(i){let{route:a,age:o,seconds:s,size:c,rides:l}=i,u=a(o/s);EH(n,u,c*(1-mK*Math.max(0,-u.y)),t(i),l[0]);for(let[t,a]of Object.values(e))r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.setScalar(1),a?.(r,i),CH(t,tU(r,n))}}}var gK=e=>Math.sin(e*3.4),_K=({age:e,seconds:t})=>e/t,vK=e=>Math.sin(_K(e)*Math.PI*2),yK=e=>hK({fish:[bH(eK(),e)]},({route:e,age:t,seconds:n})=>{let[r,i]=[e(Math.max(0,t/n-.02)),e(Math.min(1,t/n+.02))];return .8*Math.atan2(i.y-r.y,Math.hypot(i.x-r.x,i.z-r.z))}),bK=e=>{let t=e=>(t,{clock:n})=>{t.position.set(e*.38,.1,.26),t.rotation.set(0,e*.3*gK(n),e*-.14)};return hK({turtle:[bH(rK(),e)],turtleHead:[bH(iK(),e),(e,t)=>{e.position.set(0,.1,.42),e.rotation.set(-.15+.34*pK(t.sinceAnswer),.22*vK(t),0)}],leftFlipper:[bH(aK(-1),e),t(-1)],rightFlipper:[bH(aK(1),e),t(1)]},({sinceAnswer:e})=>.1-.08*pK(e))},xK=e=>{let t=e=>(t,{clock:n})=>{t.position.set(e*.34,.2,.1),t.rotation.set(0,e*.2*gK(n),e*-.5)};return hK({seal:[bH(oK(),e)],sealHead:[bH(sK(),e),(e,t)=>{e.position.set(0,.6,.04),e.rotation.set(-.2+.42*pK(t.sinceAnswer),.3*vK(t),.1*vK(t))}],leftSealFin:[bH(cK(-1),e),t(-1)],rightSealFin:[bH(cK(1),e),t(1)]},()=>-.06)},SK={from:.3,to:.58},CK={fish:yK,turtle:bK,seal:xK,whale:e=>hK({whale:[bH(lK(),e)],whaleTail:[bH(uK(),e),(e,{clock:t,sinceAnswer:n})=>{e.position.set(0,.34,-1.02),e.rotation.set(.6+.16*gK(t*.6)+.3*pK(n),0,0)}],whaleSpout:[bH(dK(),e),(e,t)=>{let n=Math.max(0,Math.min(1,(_K(t)-SK.from)/(SK.to-SK.from))),r=Math.max(.001,Math.sin(n*Math.PI)**.7);e.position.set(0,.68,.1),e.rotation.set(.36,0,0),e.scale.set(r,r,r)}]},({sinceAnswer:e})=>.36-.2*pK(e))},wK=.75,[TK,EK]=[Math.sin(wK),Math.cos(wK)],eq=2.7,tq=.25,nq=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*EK-(e.z-t.z)*TK),rq=({route:e,seconds:t,age:n,behind:r},i)=>r.map(e=>(n+i-e)/t).filter(e=>e>=0&&e<1).map(e);function iq(e,t){let n=({seconds:e,age:t,behind:n})=>e+Math.max(...n)-t;return t.every(t=>{let r=eq*(e.size+t.size)/2;for(let i=0;i<Math.min(n(e),n(t));i+=tq){let n=rq(t,i);if(n.length&&rq(e,i).some(e=>n.some(t=>nq(e,t)<r)))return!1}return!0})}var aq=e=>e/180*Math.PI,oq=aq(16),sq=3.5;function cq(t,n){let[r,i]=[h4(t,0).x*n,h4(t,Math.PI/2).z*n],{thick:a,tuck:o}=f4(t),s=e.oceanRadius-e.spotSpread-i,c=Object.values(e.phoneTilt).map(aq).map(e=>{let[t,n]=[Math.tan(e-oq),Math.tan(e+oq)],r=i-o,c=(sq+a-t*s+n*r)/(n-t),l=sq+t*(c-s);return{top:t,down:Math.sin(e),along:Math.cos(e),distance:l*Math.sin(e)+c*Math.cos(e)}});return{wide:r,deep:i,ceiling:e=>Math.min(...c.map(({top:t})=>sq+t*(e-s))),furthestBack:e=>Math.max(...c.map(({top:t})=>s+(e-sq)/t)),side:(e,t)=>Math.min(...c.map(({down:n,along:i,distance:a})=>r*(1-Math.max(0,e*n+t*i)/a)))}}var lq=3.95,uq=7.7;function dq(e,t){let n=cq(e,t),r=e.deep>e.wide,i=({x:e,y:t,z:r},i,a)=>{let o=ck(t,n.ceiling(r)-i,.3);return{x:Math.sign(e)*ck(Math.abs(e),n.side(o,r)-a,.3),y:o,z:r}};return{birds(e,t,a=ak(e)){let o=(r?2.6:2)*Math.sqrt(t),s=n.furthestBack(lq+1.8*t)+o,c=Math.max(s,Math.min(e.z,n.deep-o-1)),l=n.side(lq+t,c+o)-1.8*t,u=Math.min(2.5*Math.sqrt(t),l),d={x:EO(e.x,u-l,l-u),z:c},f={x:e.x,y:1.5,z:e.z+.75},p=Math.atan2((f.z-d.z)/o,(f.x-d.x)/u);return nk(e=>{let n=ek(e/.3)*ek((1-e)/.3),r=(1-(1-EO(e/.16,0,1))**2)*ek((1-e)/.24),s=p+a*Math.PI*2*e;return i({x:f.x+(d.x+Math.cos(s)*u-f.x)*n,y:f.y+(lq+.18*t*Math.sin(e*Math.PI*6)-f.y)*r,z:f.z+(d.z+Math.sin(s)*o-f.z)*n},1.7*t,t*(.6+1.5*ek(e/.12)*ek((1-e)/.12)))},.5)},plane(e,t){let[a,o]=[.52+.6*t,4.05],s=e.x>0?-1:1,c=n.side(o,e.z)-1.8*t,l={x:EO(e.x-s*.45*t,-c,c),z:e.z},[u,d]=[n.furthestBack(o+1.25*t)+(r?0:2*t),n.deep-1],f=r?{x:0,z:d-e.z>e.z-u?d:u}:{x:s*(n.side(o+t,u+2*t)-1.4*t),z:u},p=Math.min(1,uq/Math.hypot(f.x-e.x,f.z-e.z)),m={x:e.x+(f.x-e.x)*p,z:Math.max(u,e.z+(f.z-e.z)*p)},h=e=>{let[n,r,i]=[(1-e)**2,2*e*(1-e),e**2];return{x:n*l.x+r*(l.x+s*2*t)+i*m.x,z:(n+r)*l.z+i*m.z}};return nk(e=>{let n=EO(e,0,1)*Math.PI*2,r=(1-Math.cos(n))/2,c=3.2*t*Math.sin(n)*r,[l,u]=[h(r-.01),h(r+.01)],d=Math.hypot(u.x-l.x,u.z-l.z),{x:f,z:p}=h(r),m=ek((e-.045)/.17)*ek((1-e-.045)/.17);return i({x:f+(u.z-l.z)/d*s*c,y:a+(o+.12*t*Math.sin(e*Math.PI*4)-a)*m,z:p-(u.x-l.x)/d*s*c},1.1*t,1.5*t)},.36)},flock(e,t){let a=e.x>0?-1:1,o=.9*t,s=iG*t,c=n.furthestBack(lq+o),l=Math.max(e.z+.3,c+s),u=n.side(lq,l)-s-1.2*o,d={x:EO(e.x,-u,u),z:e.z},f={x:EO(d.x+a*1.5,-u,u),z:l},p={x:a*u,z:r?c:c+s/2},m={x:a*n.wide*.68,z:-1.25*n.deep},h=.25;return nk(e=>{let t=(e<h?e**2/(2*h):e-h/2)/(1-h/2),[r,a,c,l]=[(1-t)**3,3*t*(1-t)**2,3*t**2*(1-t),t**3],u=e=>r*d[e]+a*f[e]+c*p[e]+l*m[e],g=e=>(1-t)**2*(f[e]-d[e])+2*t*(1-t)*(p[e]-f[e])+t**2*(m[e]-p[e]),_=1-(1-EO(e/.22,0,1))**2,[v,y]=[u(`x`),u(`z`)],b=s*Math.abs(g(`x`))/Math.max(1e-6,Math.hypot(g(`x`),g(`z`))),x=n.ceiling(y)-n.ceiling(y-b);return i({x:v,y:.9+3.0500000000000003*_,z:y},1.5*o+x,1.2*o+s)},.4,[.04,.985])}}}var fq={fish:{seconds:2.4,comes:0,goes:0,deep:.8,aside:.85},turtle:{seconds:6,comes:1.4,goes:1.2,deep:.8,aside:.35},seal:{seconds:5.5,comes:1.4,goes:1.2,deep:.95,aside:.25},whale:{seconds:8,comes:2.2,goes:2,deep:1,aside:.55}},pq={far:1.5,high:1.15};function mq(e,{x:t,z:n}){let{seconds:r,comes:i,goes:a,deep:o,aside:s}=fq[e],c=(t>0?-1:1)*s;return e===`fish`?e=>{let r=(e-.5)*pq.far;return{x:t+Math.sin(c)*r,y:4*e*(1-e)*(pq.high+o)-o,z:n+Math.cos(c)*r,turn:c,bank:0}}:e=>({x:t,y:(Math.min(ek(e*r/i),ek((1-e)*r/a))-1)*o,z:n,turn:c,bank:0})}function hq(e,t){let{seconds:n,comes:r,goes:i}=fq[e];return i?Math.max(t,n-i*EO(t/r,0,1)):t}var gq=.2,_q=30,vq=4,yq=.16,bq=.05;function xq({age:e,timetable:t},n){if(!t)return e+n;let r=n/gq,i=t.length-1;if(r>=i)return t[i]+(r-i)*gq;let a=Math.floor(r);return t[a]+(t[a+1]-t[a])*(r-a)}var Sq=(e,t)=>e.map((n,r)=>xq({age:0,timetable:e},r*gq+t)),Cq=e=>Math.max(...e.map(e=>e.behind)),wq=t=>t<e.visitorPopSeconds?1.14:1;function Tq({route:e,seconds:t,size:n,bodies:r},i){return r.flatMap(({behind:r,covers:a})=>{let o=i-r;return o<0||o>=t?[]:a(e(o/t),n*wq(o))})}var Eq=(e,t,n)=>e.some(e=>t.some(t=>(e.x-t.x)**2+(e.z-t.z)**2<(e.r+t.r+n)**2)),eJ=({route:e,seconds:t,size:n,bodies:r},i)=>r.flatMap(({behind:r,within:a,covers:o})=>{let s=i-r;if(s<0||s>=t)return[];let c=e(s/t),l=n*wq(s),u;return[{x:c.x,z:c.z,r:a*l,parts:()=>u??=o(c,l)}]}),tJ=(e,t,n)=>e.some(e=>t.some(t=>(e.x-t.x)**2+(e.z-t.z)**2<(e.r+t.r+n)**2&&Eq(e.parts(),t.parts(),n)));function nJ({route:e,seconds:t,size:n,bodies:r},i=0){if(r.length<2)return!1;for(let a=i;a<t+Cq(r);a+=gq){let i=r.map(r=>Tq({route:e,seconds:t,size:n,bodies:[r]},a));if(i.some((e,t)=>i.slice(0,t).some(t=>Eq(e,t,bq))))return!0}return!1}function rJ(e,t){let n=Math.ceil((e.seconds+Cq(e.bodies)-e.age)/gq),r=n+_q,i=[],a=[],o=e=>a[e]??=t.flatMap(t=>eJ(t,xq(t,e*gq/2))),s=new Int8Array((n+1)*(r+1)),c=(t,r)=>{let a=r*(n+1)+t;return s[a]||(i[t]??=eJ(e,e.age+t*gq),s[a]=tJ(i[t],o(r*2),yq)?2:1),s[a]===2};if(c(0,0))return!1;let l=0;for(;l<=n&&!c(l,l);)l++;if(l>n)return null;let u=Array.from({length:n+1},(t,n)=>e.bodies.some(({behind:t})=>[-2,0,2].some(r=>{let i=(e.age+(n+r)*gq-t)/e.seconds;return i>0&&i<1&&e.route(i).y>.05}))),d=[new Uint8Array(31)];d[0][0]=1;let f=-1,p=0;for(;p<r&&f<0;p++){let t=new Uint8Array(31),r=!1;for(let i=0;i<=_q;i++){let a=p-i;!d[p][i]||a<0||(c(Math.min(n,a+1),p+1)||(t[i]|=1),i<_q&&(p>=vq||e.age>0)&&!u[a]&&!c(a,p+1)&&(t[i+1]|=2),r=!0)}if(!r)return!1;d.push(t),f=t.findIndex((e,t)=>e>0&&p+1-t>=n)}if(f<0)return!1;if(f===0)return null;let m=new Float32Array(p+1),h=!1;for(let t=p,n=f;t>=0;t--)m[t]=e.age+(t-n)*gq,(h=d[t][n]===3?h:d[t][n]===2)&&n--;let g=e=>e<0?m[0]+e*gq:e>p?m[p]+(e-p)*gq:m[e],_=m.map((e,t)=>t===0?m[0]:(g(t-2)+g(t-1)+g(t)+g(t+1)+g(t+2))/5),v={...e,timetable:_};for(let t=0;t<=p*2;t++)if(tJ(eJ(e,xq(v,t*gq/2)),o(t),bq))return!1;return _}var iJ=1584,aJ=.948,oJ=.0425;function sJ(e){let[t,n,r]=[new Float64Array(iJ),new Float64Array(iJ),new Float64Array(iJ)];for(let i=0;i<iJ;i++){let a=e(Math.floor(i/72),i%72/72*Math.PI*2);[t[i],n[i],r[i]]=[a.x,a.z,a.inward]}return{x:t,z:n,inward:r}}function cJ(t){let n=e.oceanRadius*t;return{scale:t,small:!1,...sJ((e,t)=>{let r=n*(aJ-oJ*e);return{x:Math.cos(t)*r,z:Math.sin(t)*r,inward:(.052000000000000046+e*oJ)*n}}),room:(e,t)=>n-Math.hypot(e,t),bringIn(e,t){let r=(n-t)/Math.max(n-t,Math.hypot(e.x,e.z));e.x*=r,e.z*=r}}}var lJ=60;function uJ(t,n){let[r,i,a]=[new Float64Array(61),new Float64Array(61),new Float64Array(61)];for(let e=0;e<=lJ;e++){let o=e/lJ*(Math.PI/2),s=h4(t,o);[r[e],i[e]]=[Math.cos(o),Math.sin(o)],a[e]=(s.x*r[e]+s.z*i[e])*n}let o=0,s=(e,t)=>{let[n,s]=[Math.abs(e),Math.abs(t)],c=1/0;for(let e=0;e<=lJ;e++){let t=a[e]-n*r[e]-s*i[e];t<c&&([c,o]=[t,e])}return c},c=.052000000000000046*e.oceanRadius;return{scale:1,small:!0,...sJ((e,r)=>{let i=h4(t,Math.atan2(Math.sin(r)*t.wide,Math.cos(r)*t.deep),c/n),a=n*(1-e/22.3);return{x:i.x*a,z:i.z*a,inward:s(i.x*a,i.z*a)}}),room:s,bringIn(e,t){for(let n=0;n<3;n++){let n=t-s(e.x,e.z);if(n<=1e-9)return;e.x-=Math.sign(e.x)*r[o]*n,e.z-=Math.sign(e.z)*i[o]*n}}}}var dJ=new Map;function fJ(t=e.seas.keyboard,n=1){let r=[t.wide,t.deep,n].join();return dJ.has(r)||dJ.set(r,t.wide===t.deep?cJ(n):uJ(t,n)),dJ.get(r)}var pJ=null;function mJ(e,t){if(pJ?.land===e&&pJ.waters===t)return pJ.chart;let n={x:Float32Array.from(t.x),z:Float32Array.from(t.z),room:new Float32Array(iJ),hidden:new Uint8Array(iJ)};for(let r=0;r<iJ;r++){let[i,a]=[t.x[r],t.z[r]],o=3*t.scale;for(let t of e){let e=t.x-i,s=t.z-a,c=e*e+s*s;c<(o+t.r)*(o+t.r)&&(o=Math.sqrt(c)-t.r),s>0&&s<t.r*2.4&&Math.abs(e)<t.r*.8&&(n.hidden[r]=1)}n.room[r]=o}return pJ={land:e,waters:t,chart:n},n}function*hJ(e){let t=Math.floor(e/72);for(let n=Math.max(0,t-1);n<=Math.min(21,t+1);n++)for(let r of[-1,0,1])(n!==t||r)&&(yield n*72+(e+r+72)%72)}var gJ=Array.from({length:iJ},(e,t)=>[...hJ(t)]);function _J({x:e,z:t},n,r){let i=new Float32Array(iJ).fill(1/0),a=new Float32Array(iJ),o=new Int16Array(iJ).fill(-1),s=new Uint8Array(iJ),c=[n];i[n]=0;for(let n=0;n<c.length;n++){let l=c[n];s[l]=0;for(let n of gJ[l]){if(r[n]===1/0)continue;let[u,d]=[e[n]-e[l],t[n]-t[l]],f=Math.sqrt(u*u+d*d),p=i[l]+f*r[n];p>=i[n]-1e-4||(i[n]=p,a[n]=a[l]+f,o[n]=l,s[n]||c.push(n),s[n]=1)}}return{cost:i,length:a,wayTo:e=>{let t=[e];for(;o[t[0]]>=0;)t.unshift(o[t[0]]);return t}}}var vJ=(e,t)=>Math.sqrt((e.x-t.x)**2+(e.z-t.z)**2),yJ=({x:e,z:t},n)=>({x:e[n],z:t[n]}),bJ=1e-5;function xJ(e,t,n){let[r,i]=[-1,1/0];for(let a=0;a<iJ;a++){let o=vJ(yJ(e,a),t);o<i-bJ&&n(a)&&([r,i]=[a,o])}return r}var SJ=(e,t)=>t.reduce((t,n)=>Math.min(t,vJ(n,e)-n.r),1/0);function CJ(e,t,n,r,i){for(let r of n){let[n,i]=[e.x-r.x,e.z-r.z],a=n*n+i*i,o=r.r+t;if(a>=o*o)continue;let s=o/Math.max(1e-6,Math.sqrt(a));e.x=r.x+n*s,e.z=r.z+i*s}i.bringIn(e,r)}var wJ=(e,t,n)=>t.filter(t=>e.some(e=>(e.x-t.x)**2+(e.z-t.z)**2<(t.r+n)**2)),TJ=.1,EJ=.3;function eY(e,{within:t,covers:n},r,i,a,o){let s=e.length,[c,l]=[new Float32Array(s),new Float32Array(s)];e.forEach((a,o)=>{let u=r.filter(e=>(a.x-e.x)**2+(a.z-e.z)**2<(e.r+t*i)**2);if(!u.length)return;let[d,f]=[e[(o+s-1)%s],e[(o+1)%s]],p=0;for(let e of n({...a,y:0,turn:Math.atan2(f.x-d.x,f.z-d.z),bank:0},i))for(let t of u){let n=Math.max(1e-6,vJ(e,t)),r=t.r+e.r-TJ/2-n;r<=p||(p=r,c[o]=(e.x-t.x)/n*r,l[o]=(e.z-t.z)/n*r)}}),e.forEach((e,t)=>{let[n,r]=[(t+s-1)%s,(t+1)%s];(c[t]||l[t]||c[n]||l[n]||c[r]||l[r])&&(e.x+=(c[n]+2*c[t]+c[r])/4,e.z+=(l[n]+2*l[t]+l[r])/4,a.bringIn(e,o))})}function*tY(e,t,n,r,i,a){let[o,s,c]=[n.beach*i,n.lanes*i,n.rim*i],l={...e[0]},u=e,d=r;for(let e=0;e<30;e++){e%6==0&&(yield,u=rk([...u,u[0]],Math.min(EJ*i,vY(u)/20)).slice(0,-1),d=wJ(u,r,o+i));let f=u.length,p=Math.min(Math.ceil(s*1.45/Math.max(1e-6,vJ(u[0],u[1]))),Math.max(1,Math.floor(f/2)-1));for(let e of[.6,-.62]){let t=u.map(e=>({...e}));u.forEach((n,r)=>{let[i,a]=[t[(r+f-1)%f],t[(r+1)%f]];n.x+=((i.x+a.x)/2-n.x)*e,n.z+=((i.z+a.z)/2-n.z)*e})}for(let e=0;e<f;e++){let t=u[e];for(let n=e+p;n<Math.min(f,e+f-p+1);n++){let e=u[n],[r,i]=[t.x-e.x,t.z-e.z],a=r*r+i*i;if(a>=s*s||a<1e-9)continue;let o=(s/Math.sqrt(a)-1)*.3;t.x+=r*o,t.z+=i*o,e.x-=r*o,e.z-=i*o}}for(let e of u)CJ(e,o,d,c,a);a.small&&e%2&&eY(u,n.bodies[0],d,i,a,c),t&&Object.assign(u[0],l)}return u}function nY(e,t){let n=n=>e.map((r,i)=>{let[a,o]=[e[Math.max(0,i-1)],e[Math.min(e.length-1,i+1)]],s=Math.max(1e-6,vJ(a,o));return{x:r.x-n*t*(o.z-a.z)/s,z:r.z+n*t*(o.x-a.x)/s}});return[...n(1),...n(-1).reverse()]}var rY=(e,t)=>Array.from({length:24},(n,r)=>({x:e.x+t*Math.cos(r/24*Math.PI*2),z:e.z+t*Math.sin(r/24*Math.PI*2)}));function iY(e,t,n,r,i,a=0,o=e.seconds){let s={...e,size:r,bodies:[{...t.bodies[0],behind:0}]};for(let c=a;c<=o;c+=i.small?.05:.12){let a=e.route(c/e.seconds);if(a.y<.05&&SJ(a,n)<.6*t.beach*r)return!1;let o=Tq(s,c);if(o.some(e=>i.room(e.x,e.z)<e.r+.09*r)||i.small&&a.y<.05&&o.some(e=>SJ(e,n)<e.r-.8*TJ))return!1}return!0}var aY=.19,oY=300;function sY(e){let t=e(0).turn;for(let n=1;n<=oY;n++){let{turn:r}=e(n/oY);if(Math.abs(tk(r-t))>aY)return!0;t=r}return!1}var cY=(e,t,n,r,{inward:i,scale:a})=>e.room.map((o,s)=>{let c=Math.min(o-t.beach*r,i[s]-t.rim*r)-n;return c<0?1/0:1+Math.max(0,1-c/(.6*a))+2.5*e.hidden[s]});function lY(e,t){let n=new Uint8Array(iJ),r=[],i=e=>{n[e]||t[e]===1/0||(n[e]=1,r.push(e))};e.forEach((e,t)=>e<1/0&&i(t));for(let e=0;e<r.length;e++)gJ[r[e]].forEach(i);return n}var uY=10,dY=2.5,fY=4.5,pY=[[1,fY],[.8,fY],[.65,fY],[1,1/0],[.65,1/0]],mY=[[1,fY],[.8,fY],[.65,fY]];function*hY(e,t,n,r,i,a,o){let s=fJ(o,r);for(let[r,o]of s.small?mY:pY){let c=yield*_Y(e,t,n*r,s,i,a,o*s.scale);if(c)return c}return null}function gY(e,t,n,r,i,a=[],o){let s=hY(e,t,n,r,i,()=>a,o);for(;;){let{done:e,value:t}=s.next();if(e)return t}}function*_Y(e,t,n,r,i,a,o){let{chart:s,narrow:c,wide:l,open:u}=function(e,t,n,r){let i=mJ(r,n),a=cY(i,e,0,t,n),o=cY(i,e,e.lanes*t/2,t,n);return{chart:i,narrow:a,wide:o,open:lY(o,a)}}(e,n,r,i),{scale:d,inward:f}=r;yield;let[p,m,h]=[e.beach*n,e.lanes*n/2,e.length*n],g=a().flatMap(e=>[0,1,2].flatMap(t=>Tq(e,e.age+t))),_=a().map(e=>e.route(.5)),v=e.shortest*n,y=function*(s,c=!1){let l=yield*tY(s,c,e,i,n,r);yield;let u=function(e,t){let n=e.reduce((n,r,i)=>vJ(r,t)<vJ(e[n],t)?i:n,0);return rk([...e.slice(n),...e.slice(0,n+1)],vY(e)/e.length)}(l,c?l[0]:t),d=vY(u);if(d<v||d>1.5*h||r.small&&vJ(u[0],t)>o)return null;let f=!c&&d<.55*h?[...u,...u.slice(1)]:u,p=e.along(f,vY(f),n);if(sY(p.route))return null;let m={...p,size:n,bodies:e.bodies,age:0},g=r.small?4:1;for(let t=0;t<g;t++)if(t&&(yield),!iY(p,e,i,n,r,t/g*p.seconds,(t+1)/g*p.seconds))return null;if(nJ(m))return null;yield;let _=rJ(m,a());return _===!1?null:{...p,timetable:_,size:n}},b=(e,t,n)=>{let[r,i]=[-1,-1/0];for(let a=0;a<iJ;a++){if(e.cost[a]===1/0||l[a]===1/0)continue;let o=yJ(s,a),c=Math.min(4,..._.map(e=>vJ(e,o)/d)),u=-3*Math.abs(e.length[a]-n)/n+Math.min(1.2,s.room[a]/d)+.15*o.z/d+.4*vJ(o,t)/n+.4*c-2*s.hidden[a];u>i+bJ&&([r,i]=[a,u])}return r},x=[],S=function*(){let e=x;x=[];for(let{middle:t,r:n}of e){let e=yield*y(rY(t,n));if(e)return e}return null};for(let a=0;a<uY;a++){let a=xJ(s,t,e=>{if(!u[e]||f[e]<n)return!1;let t=yJ(s,e);return g.every(e=>vJ(e,t)>e.r+.9*n)});if(a<0)break;let _=yJ(s,a);if(vJ(_,t)>o)break;if(x.length&&vJ(_,t)>x[0].near+dY*n){let e=yield*S();if(e)return e}let v=_J(s,a,c),C=b(v,_,h/2),w=v.wayTo(C).map(e=>yJ(s,e));if(v.length[C]>.2*h){let e=w.slice(4,-4),t=_J(s,C,c.map((t,n)=>t<1/0&&e.some(e=>vJ(e,yJ(s,n))<1.4*d)?t*3:t)).wayTo(a).map(e=>yJ(s,e));yield;let n=yield*y([...w,...t.slice(1,-1)],!r.small);if(n)return n}let T=_J(s,xJ(s,_,e=>l[e]<1/0&&v.cost[e]<1/0),l),E=T.wayTo(b(T,_,Math.max(1,h/2-3*m))).map(e=>yJ(s,e));if(E.length>1){yield;let e=yield*y(nY(TY(rk(E,EJ*n),p+m,i,r,m),m));if(e)return e}let D=t=>Math.min(s.room[t]-p,f[t]-e.rim*n),O=xJ(s,_,e=>v.cost[e]<1/0&&D(e)>1.35*m);O>=0&&x.push({near:vJ(_,t),middle:yJ(s,O),r:Math.min(1.4*n,D(O))}),v.length.forEach((e,t)=>e<5*n&&v.cost[t]<1/0&&(u[t]=0))}return yield*S()}var vY=e=>e.reduce((t,n,r)=>t+(r?vJ(n,e[r-1]):0),0);function yY({route:e,seconds:t,bodies:n,age:r,size:i},a){let o=Math.max(...n.map(e=>e.behind));for(let n=Math.max(0,r-o);n<=t;n+=.1){let r=e(n/t);if(r.y<.05&&SJ(r,a)<.1*i)return!0}return!1}var bY=.7,xY=2.2,SY=.4;function CY(e,t,[n,r],i,a){let[o,s]=[1/0,-1/0];for(let c=Math.max(0,n);c<=r;c+=.05){let n=e(c/t);n.y>.05||SJ(n,i)>.1*a||([o,s]=[Math.min(o,c),Math.max(s,c)])}if(o>s)return e;let[c,l]=[o-.25,s>t-.25?t+.3:s+.25];return n=>{let r=e(n),i=(n*t-c)/(l-c);return i<=0||i>=1?r:{...r,y:Math.max(r.y,1.2*a*Math.sin(i*Math.PI)**.7)}}}function wY(e,t,n,r,i,a){let o=fJ(a,n),{route:s,seconds:c,age:l,size:u,bodies:d}=t,f=Math.max(...d.map(e=>e.behind)),p=e=>{let t={route:CY(t=>s(t*e/c),e,[l-f,e],r,u),seconds:e,size:u};return{...t,timetable:rJ({...t,bodies:d,age:l},i)||null}},m=s(Math.min(1,l/c)),h=l;for(;h<c&&SJ(s(h/c),r)>.1*u;)h+=.05;if(l>=c||h>=c)return p(c);let g=mJ(r,o),_=e.beach*u,v=cY(g,e,0,u,o),y=SJ(m,r)<.6*_,b=xJ(g,m,e=>v[e]<1/0);if(b>=0&&vJ(m,yJ(g,b))<xY*o.scale){let t=_J(g,b,v),n=xJ(g,s(1),e=>t.cost[e]<1/0),a=t.wayTo(n).map(e=>yJ(g,e)),p=TY(rk([y?yJ(g,b):m,...a],EJ*u),_,r,o),{route:h,seconds:x}=e.along(p,Math.max(1.5*u,vY(p)),u),S=l+x,C={route:CY(e=>{let t=e*S-l;if(t<=0)return s(e*S/c);let n=h(t/x),r=Math.min(1,t/bY);if(r===1)return n;let i=r*r*(3-2*r);return{x:m.x+(n.x-m.x)*i,y:y?1.3*u*Math.sin(r*Math.PI):0,z:m.z+(n.z-m.z)*i,turn:m.turn+tk(n.turn-m.turn)*i,bank:n.bank}},S,[l-f,l],r,u),seconds:S,size:u,bodies:d,age:l};if(iY(C,e,r,u,o,l)&&!nJ(C,l)){let e=rJ(C,i);if(e!==!1)return{route:C.route,seconds:S,timetable:e,size:u}}}return p(Math.min(c,Math.max(l+SY,h-.3)))}function TY(e,t,n,r,i=0){let a=r.inward[0]+i,o=wJ(e,n,t+r.scale);for(let n=0;n<24;n++)for(let n=1;n<e.length-1;n++){let i=e[n];i.x+=((e[n-1].x+e[n+1].x)/2-i.x)*.6,i.z+=((e[n-1].z+e[n+1].z)/2-i.z)*.6,CJ(i,t,o,a,r)}return e}function EY(e,t){return e.character===`wild`?`birds`:e.character===`farm`?`ducks`:t?.joins.some(({kind:t,a:n,b:r})=>t===`city`&&(n.id===e.id||r.id===e.id))?`plane`:`boat`}var eX=2.5,tX=e.palmSeconds+.05,nX={birds:gW.length,boat:rU.length,plane:cG.length,ducks:1,flock:1,fish:1,turtle:1,seal:1,whale:1},rX=e=>e in hW,iX=e=>rX(e.kind),aX=e=>e in fq,oX=e=>aX(e.kind),sX=3,cX=({kind:e,route:t,seconds:n,size:r,age:i,timetable:a,sincePlanned:o})=>({route:t,seconds:n,size:r,age:i,bodies:hW[e].bodies,timetable:a&&Sq(a,o)}),lX=.55,uX=.35,dX=.5,fX=({kind:t,route:n,seconds:r,size:i,age:a,timetable:o,sincePlanned:s},c)=>hW[t].bodies.flatMap(({behind:t,covers:l})=>{let u=e=>(o?xq({age:a,timetable:o},s+e):a+e)-t,d=u(c),f=wH(d,r)*i,p=n(EO(d/r,0,1));if(!f||p.y>.05)return[];let m=n(EO(u(c+dX)/r,0,1)),h=e.oceanRadius,[g,_]=[(m.x-p.x)/dX/h,(m.z-p.z)/dX/h];return l(p,f).map(({x:e,z:t,r:n})=>({x:e/h,z:t/h,r:n/h,dx:g,dz:_}))}),pX=.5,mX=({kind:t,route:n,seconds:r,size:i,age:a},o)=>{let s=(a+o)/r;if(s>=1||n(s).y<-.5)return[];let{x:c,z:l}=n(.5),u=e.oceanRadius;return[{x:c/u,z:l/u,r:hX(t)*i/u,dx:0,dz:0}]},hX=t=>e.seaLife.animals[t]*e.spotSpread,gX=.8,_X=[1,-1],vX={instead:!1,many:6,birds:(e,t,n)=>_X.map(r=>({size:t,route:ok(e,t,n,r*ak(e))})),plane:(e,t,n)=>[0,1].map(r=>({size:t,route:sk(e,t,n,r)})),flock:(e,t,n)=>[{size:n,route:lk(e,n,n)}]};function yX(t){let{flock:n,birdSize:r,planeSize:i,flockSize:a}=e.phoneVisitors;return{instead:!0,many:n,birds:(e,n,i)=>_X.map(n=>({size:r,route:dq(t,i).birds(e,r,n*ak(e))})),plane:(e,n,r)=>[{size:i,route:dq(t,r).plane(e,i)}],flock:(e,n,r)=>[{size:a,route:dq(t,r).flock(e,a)}]}}var bX=4;async function xX(e){try{await e.requestFullscreen(),await navigator.keyboard?.lock()}catch{}}function SX(e,t){let n=()=>{document.visibilityState===`visible`&&t()};return document.addEventListener(`visibilitychange`,n),e.addEventListener(`pointerup`,t),()=>{document.removeEventListener(`visibilitychange`,n),e.removeEventListener(`pointerup`,t)}}var CX=1500;function wX(e,t){let n,r=()=>{clearTimeout(n),n=void 0},i=e=>{e.code===`Escape`&&n===void 0&&(n=setTimeout(()=>{document.fullscreenElement||t()},CX))},a=e=>{e.code===`Escape`&&r()};return e.addEventListener(`keydown`,i),e.addEventListener(`keyup`,a),e.addEventListener(`blur`,r),()=>{r(),e.removeEventListener(`keydown`,i),e.removeEventListener(`keyup`,a),e.removeEventListener(`blur`,r)}}var TX=()=>window.DeviceOrientationEvent,EX=()=>!!TX()&&navigator.maxTouchPoints>0;function eZ(e,t){let n=({beta:e,gamma:n})=>{e!==null&&n!==null&&t(function(e,t,n){let[r,i,a]=[e*en,t*en,n*en],o=Math.cos(r)*Math.sin(i),s=-Math.sin(r);return{dx:o*Math.cos(a)-s*Math.sin(a),dz:-(o*Math.sin(a)+s*Math.cos(a))}}(e,n,screen.orientation?.angle??0))};return e.addEventListener(`deviceorientation`,n),()=>e.removeEventListener(`deviceorientation`,n)}var tZ=.5,nZ=.36,rZ=40,iZ=200;function aZ(e,{wide:t,deep:n},r){let i=()=>Array.from({length:e},()=>{let e=r()*Math.PI*2,i=Math.sqrt(r());return{x:Math.cos(e)*i*t,z:Math.sin(e)*i*n}}),a=e=>{for(let r=0;r<iZ;r++){let r=!1;if(e.forEach((t,n)=>{for(let i of e.slice(n+1)){let e=Math.max(aw(t,i),.001);if(e>=.36)continue;r=!0;let n=(nZ*1.01-e)/2/e,[a,o]=[(i.x-t.x)*n,(i.z-t.z)*n];t.x-=a,t.z-=o,i.x+=a,i.z+=o}}),!r)break;for(let r of e){let e=Math.max(1,Math.hypot(r.x/t,r.z/n));r.x/=e,r.z/=e}}return e},o=e=>Math.min(...e.flatMap((t,n)=>e.slice(n+1).map(e=>aw(t,e)))),s=a(i());for(let e=1;e<rZ&&o(s)<.36;e++){let e=a(i());o(e)>o(s)&&(s=e)}return s}function oZ(t){let n=t.map(e=>e.stage),r=n.sort((e,t)=>t-e).slice(0,Math.ceil(n.length*e.fullShare));return r.reduce((e,t)=>e+t,0)/(r.length*4)}function sZ(e,t,n){let r=e.flatMap(e=>t.map(t=>({a:e,b:t}))).sort((e,t)=>aw(e.a,e.b)-aw(t.a,t.b)),i=r.find(({a:e,b:t})=>n.clearBetween(e,t)),a=i??r[0];return a?{...a,clear:!!i}:null}function cZ(e,t){let{spots:n,lands:r}=e,i=[],a=n.filter(e=>e.stage===0);n.splice(0,n.length,...n.filter(e=>e.stage>0));let o=n.filter(e=>e.stage<4);for(let e of o)e.stage=4;for(let t of n){let n=t.land===null&&e.partnerFor(t);n&&i.push(e.tie(t,n).join)}for(;;){let t=sZ(n.filter(e=>e.land===null),n.filter(e=>e.land!==null),e);if(!t)break;i.push(e.tie(t.a,t.b,`link`).join)}if(t){let t=new Set(r.filter(e=>e.spots.some(e=>e.size===1)));for(let n of t){let a=(t=>sZ(n.spots,t.flatMap(e=>e.spots),e))([...t].filter(e=>e!==n));t.delete(n),a?.clear&&(t.delete(r.find(e=>e.id===a.b.land)),i.push(e.tie(a.a,a.b,`link`).join))}}return{sank:a,finished:o,joins:i.map(e=>({land:r.find(t=>t.id===e.a.land),join:e}))}}var lZ=(e.oceanRadius-e.spotSpread)/e.spotSpread,uZ=.38,dZ=.37,fZ=.04,pZ=30;function mZ(t,n,r,i,a,o){let s=n.flatMap(e=>e.joins),c=n.map(e=>e.spots).filter(e=>e.length>2),l=c.flatMap(t=>t.flatMap((n,r)=>t.slice(r+1).filter(t=>aw(n,t)<e.neighbourReach).map(e=>[n,e]))),u=e=>Math.min(...t.map(t=>aw(t,e)-nZ),...s.map(t=>ow(e,t.a,t.b)-(t.kind===`link`?uZ:nZ)),...c.flat().map(t=>aw(t,e)-dZ),...l.map(([t,n])=>ow(e,t,n)-dZ)),[d,f]=[r.wide,r.deep].map(e=>(e+lZ)*i-lZ),p=[];for(let e=-d+a()*fZ;e<=d;e+=fZ)for(let t=-f+a()*fZ;t<=f;t+=fZ){if(Math.hypot(e/d,t/f)>1)continue;let n=u({x:e,z:t});n>=0&&p.push({x:e,z:t,spare:n})}let m=[];for(let t=0;t<pZ&&m.length<e.phoneNewSpots;t++){let t=[],n=p,r=n[Math.floor(a()*n.length)];for(;r&&t.length<e.phoneNewSpots;){let e=r;t.push(e),n=n.filter(t=>aw(t,e)>=nZ),r=n.length?n.reduce((t,n)=>aw(n,e)<aw(t,e)?n:t):void 0}t.length>m.length&&(m=t)}for(let e=0;e<3;e++)m.forEach((e,t)=>{let n=m.filter((e,n)=>n!==t),r=e=>Math.min(e.spare,...n.map(t=>aw(t,e)-nZ));m[t]=p.reduce((e,t)=>r(t)>r(e)?t:e)});return m.map(({x:e,z:t},n)=>({id:o+n,x:e,z:t,character:null,stage:0,variant:a(),size:1,land:null}))}function hZ(t,n,r,i,a){let o=e.newSpots,s=Math.PI*2/o,c=i.map(e=>cw(e)).map(({x:e,z:t})=>({x:e*n,z:t*n})),l=Array.from({length:o},()=>(r()-.5)*s*.15),u=l.map(()=>r()),d=r()*s,f=t=>l.map((r,i)=>{let o=d+t+i*s+r,[c,l]=[Math.cos(o),Math.sin(o)].map(t=>t*e.newSpotsAt*n);return{id:a+i,x:c,z:l,character:null,stage:0,variant:u[i],size:n,land:null}}),p=e=>{let n=[...t,...e],r=new Set(c.map(e=>n.reduce((t,n)=>aw(n,e)<aw(t,e)?n:t)));return e.filter(e=>!r.has(e)).length},m=f(0);if(!c.length)return m;let h=p(m);for(let t=1;t<e.ringTries&&h>0;t++){let n=f(t/e.ringTries*s),r=p(n);r<h&&([m,h]=[n,r])}return m}var gZ=[`wild`,`farm`,`home`],_Z={wild:`range`,farm:`bigFarm`,home:`city`},vZ=.9,yZ=.82,bZ=.04;function xZ(e){let t=Math.max(1,Math.round(Math.sqrt(e))),n=Array.from({length:t},(e,n)=>{let r=t===1?0:(n/(t-1)-.5)*2*yZ;return{z:r,half:Math.sqrt(vZ*vZ-r*r),n:0}});for(let t=0;t<e;t++){let e=n.reduce((e,t)=>t.half/(t.n+1)>e.half/(e.n+1)?t:e);e.n++}return n.flatMap(({z:e,half:t,n})=>Array.from({length:n},(r,i)=>({x:n===1?0:(i/(n-1)-.5)*2*t,z:e})))}var SZ=.16,CZ=1e-4,wZ=e=>e>=1?1:(15*e-10*e**3+3*e**5)/8,TZ=e=>{let t=wZ(Math.max(1e-6,e)/SZ);return(1-t)/t};function EZ(t=C4()){let n=[],r=(e,n)=>1-t.share(e,n)**2,i=(e,t,n,r)=>(n.x*t-n.z*e)*r,a=(e,a,o)=>{let s=i(e,a,o,r(e,a)),c=1+TZ(t.room(e,a));for(let t of n){let n=TZ(w4(t,{x:e,z:a})-t.r);n&&(s+=n*i(t.middle.x,t.middle.z,o,t.deep),c+=n)}return s/c};return{setLand(e){n=T4(e).flatMap(e=>{let t=t=>e.reduce((e,n)=>e+t(n),0)/e.length,n={x:t(e=>e.x),z:t(e=>e.z)},i=r(n.x,n.z);return e.map(e=>({...e,middle:n,deep:i}))})},at(t,r,i){if(n.some(e=>w4(e,{x:t,z:r})<=e.r))return{x:0,z:0};let o=(a(t,r+CZ,i)-a(t,r-CZ,i))/(2*CZ),s=-(a(t+CZ,r,i)-a(t-CZ,r,i))/(2*CZ),c=Math.hypot(i.x,i.z)*3,l=e.wind.current*Math.min(1,c/Math.max(1e-9,Math.hypot(o,s)));return{x:o*l,z:s*l}}}}var eQ=.8,tQ=.55,nQ=.62,rQ=.12,iQ=.45;function aQ(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/n));return Array.from({length:i+1},(n,a)=>{let o=a/i;return{x:e.x+(t.x-e.x)*o,z:e.z+(t.z-e.z)*o,r:r(o)}})}function oQ(e,t,n,r){let i={x:-t.x,z:-t.z};if(e!==`link`)return aQ(i,t,eQ,e=>mD(e*2-1,Math.hypot(t.x,t.z)));let{water:a,middle:o,half:s}=tF(t,n,r),c=(e,t=0)=>{let n=Math.hypot(s.x,s.z);return{x:o.x+s.x*e-s.z/n*t,z:o.z+s.z*e+s.x/n*t}};if(!a)return aQ(c(-1),c(1),tQ,()=>tQ);let l=nF(2*Math.hypot(s.x,s.z)),u=Array.from({length:l},(e,t)=>(t+.5)/l*2-1).flatMap(e=>[-.45,iQ].map(t=>({...c(e,t),r:rQ})));return[{...c(-.94),r:nQ},...u,{...c(.94),r:nQ}]}var sQ=new WeakMap;function cQ(t,n,r,i){let a=sQ.get(t);if(a?.reach===r&&a.sea===i)return a.circles;if(t.kind===`island`){let a=1/(e.oceanRadius*r),o=Cz(t,n,i).map(e=>({x:e.x*a,z:e.z*a,r:e.r*a}));return sQ.set(t,{reach:r,sea:i,circles:o}),o}let{size:o,middle:s,span:c,others:l,room:u}=yz(t,n,i),d=o/(e.oceanRadius*r),f=y4(s,r),p=oQ(t.kind,c,l,u).map(e=>({x:f.x+e.x*d,z:f.z+e.z*d,r:e.r*d}));return sQ.set(t,{reach:r,sea:i,circles:p}),p}function lQ(t,n,r,i){let a=1/(e.oceanRadius*r),o=t.filter(e=>e.stage>0).map(e=>({...y4(e,r),r:rD(e.stage)*e.size*a}));for(let e of n)for(let n of e.joins)o.push(...cQ(n,t,r,i));return o}var uQ=1/120,dQ=.1,fQ=.1,pQ=2.7,mQ=2.5,hQ=2,gQ=.2,_Q=1.4,vQ=2,yQ=6;function bQ(e,t,n,r){let i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*t+i;return(e[c]*(1-o)+e[c+1]*o)*(1-s)+(e[c+t]*(1-o)+e[c+t+1]*o)*s}function xQ(t,n=C4()){let{speed:r,fadeSeconds:i,maxHeight:a}=e.ripples,o=2*Math.log(20)/i,s=Math.exp(-o*uQ),c=Math.exp(-(o+yQ)*uQ),l=vQ*uQ*uQ,u=t+2,d=2/t,f=new Float32Array(u*u),p=new Float32Array(u*u),m=new Float32Array(u*u),h=new Uint8Array(u*u),g=new Float32Array(u*u),_=0,v=new Uint32Array(u*u),y=new Float32Array(u*u),b=new Float32Array(u*u),x=new Float32Array(u*u),S=e=>(e-.5)*d-1,C=(e,t)=>Math.max(1,Math.floor((e-t+1)/d+.5)),w=(e,n)=>Math.min(t,Math.ceil((e+n+1)/d+.5)),T=[],E=()=>{let e=new Uint8Array(u*u);for(let r=1;r<=t;r++)for(let i=1;i<=t;i++)n.room(S(i),S(r))>0&&(e[r*u+i]=1);return e},D=E(),O=e=>{T=e,h.set(D);for(let t of e)for(let e=C(t.z,t.r);e<=w(t.z,t.r);e++)for(let n=C(t.x,t.r);n<=w(t.x,t.r);n++)(S(n)-t.x)**2+(S(e)-t.z)**2<=t.r**2&&(h[e*u+n]=0);for(let e=u;e<u*u-u;e++){h[e]||(f[e]=p[e]=m[e]=0);let t=!(h[e-1]&&h[e+1]&&h[e-u]&&h[e+u]);g[e]=t?c:s}};O([]);let k=e=>{if(e===t)return;let[n,r,i,a]=[f,p,u,d];t=e,u=t+2,d=2/t,[f,p,m,g,y,b,x]=Array.from({length:7},()=>new Float32Array(u*u)),h=new Uint8Array(u*u),v=new Uint32Array(u*u),D=E();for(let e=1;e<=t;e++)for(let o=1;o<=t;o++){let t=(S(o)+1)/a+.5,s=(S(e)+1)/a+.5;f[e*u+o]=bQ(n,i,t,s),p[e*u+o]=bQ(r,i,t,s)}O(T)},A=()=>{let e=(r*uQ/d)**2;for(let n=1;n<=t;n++)for(let r=n*u+1,i=n*u+t;r<=i;r++){if(!h[r])continue;let t=f[r],n=(h[r-1]?f[r-1]:t)+(h[r+1]?f[r+1]:t)+(h[r-u]?f[r-u]:t)+(h[r+u]?f[r+u]:t);m[r]=t+(t-p[r])*g[r]+e*(n-4*t)-l*t}let n=p;p=f,f=m,m=n},j=e=>a*Math.tanh(e/a),M=(e,t)=>{let n=Math.min(u-1.001,Math.max(0,(e+1)/d+.5)),r=Math.min(u-1.001,Math.max(0,(t+1)/d+.5));return h[Math.round(r)*u+Math.round(n)]?j(bQ(f,u,n,r)):0};return{setLand:O,setCells:k,push(e,t,n=1){let r=T.find(n=>Math.hypot(e-n.x,t-n.z)<=n.r)??{x:e,z:t,r:0},i=r.r+fQ*pQ,o=0,s=0,c=0,l=0;for(let e=C(r.z,i);e<=w(r.z,i);e++)for(let t=C(r.x,i);t<=w(r.x,i);t++){let n=e*u+t;if(!h[n])continue;let i=Math.sqrt((S(t)-r.x)**2+(S(e)-r.z)**2)-r.r,d=(Math.max(0,i)/fQ)**2;if(d>pQ**2)continue;let p=Math.exp(-d);v[o]=n,y[o]=p,b[o++]=p*(1-d),s+=p,c+=p*(1-d),l+=p*Math.abs(f[n])/a}if(!o)return;let d=-n*mQ*a/(1+l/s*hQ),m=c/s;for(let e=0;e<o;e++){let t=d*(b[e]-m*y[e]);f[v[e]]+=t,p[v[e]]+=t}},sweep(e,t,n,i,o=1){let s=Math.hypot(n,i);if(!s)return;let[c,l]=[n/s,i/s],d=(n,r)=>((n-e)*c+(r-t)*l)/fQ,m=(n,r)=>((n-e)*l-(r-t)*c)/gQ,g=Math.max(gQ,fQ)*2.5,_=0,[T,E,D,O]=[0,0,0,0];for(let n=C(t,g);n<=w(t,g);n++)for(let t=C(e,g);t<=w(e,g);t++){let e=n*u+t;if(!h[e])continue;let i=d(S(t),S(n)),o=Math.exp(-(m(S(t),S(n))**2)),s=Math.exp(-i*i)*o;if(s<.002)continue;let c=i+r*uQ/fQ;v[_]=e,y[_]=s,b[_]=i*s,x[_]=c*Math.exp(-c*c)*o,T+=s,E+=b[_],D+=x[_++],O+=s*Math.abs(f[e])/a}if(!_)return;let k=o*_Q*a/(1+O/T*hQ);for(let e=0;e<_;e++)f[v[e]]+=k*(b[e]-E/T*y[e]),p[v[e]]+=k*(x[e]-D/T*y[e])},update(e){for(_+=Math.min(e,dQ);_>=.008333332333333334;)A(),_-=uQ},heightAt:M,roughness(){let e=0,t=0;for(let n=0;n<h.length;n++)t+=h[n],e+=Math.min(a,Math.abs(f[n]));return t?e/t/a:0},slopeAt(e,t){return{x:(M(e+d,t)-M(e-d,t))/(2*d),z:(M(e,t+d)-M(e,t-d))/(2*d)}}}}var SQ=3,CQ=10,wQ=.3,TQ=.5,EQ=.15,e$=250;function t$(t,n,r){let[i,a,o]=[0,0,0];for(let s of r){let r=s.r+e.toys.radius,[c,l]=[t-s.x,n-s.z];if(c*c+l*l>=r*r)continue;let u=Math.hypot(c,l);r-u>i&&([i,a,o]=[r-u,c/(u||1),l/(u||1)])}return{deep:i,nx:a,nz:o}}function n$({x:t,z:n,hop:r},i,a,o,s){let c=e.toys.hopSeconds*(1-r),l=Array.from({length:Math.ceil((c+SQ)/EQ)},(t,n)=>{let r=a(n*EQ);return{all:r,...function(t){let n=t.reduce((e,t)=>e+t.x,0)/(t.length||1),r=t.reduce((e,t)=>e+t.z,0)/(t.length||1);return{x:n,z:r,r:t.reduce((t,i)=>Math.max(t,Math.hypot(i.x-n,i.z-r)+i.r+e.toys.radius),0)}}(r)}}),u=t$(t,n,l[0].all).deep,d=(e,r)=>{let[i,a]=[u,0];for(let o=1;o<l.length&&a<r;o++){let r=Math.min(1,o*EQ/c),[s,u,d]=[t+(e.x-t)*r,n+(e.z-n)*r,l[o]],f=(s-d.x)**2+(u-d.z)**2<d.r*d.r?t$(s,u,d.all).deep:0;(f>i||f&&(r===1||o*EQ>TQ))&&(a+=o*EQ<c+wQ?CQ:1),i=Math.min(i,f)}return Math.min(a,r)},[f,p]=[null,d(i,1/0)];if(!p)return null;let m=e=>(e.x-t)**2+(e.z-n)**2,h=o.filter(s).map(e=>({to:e,far:m(e)})).sort((e,t)=>e.far-t.far);for(let{to:e}of h.slice(0,e$)){let t=d(e,p);if(t<p&&([f,p]=[e,t]),!p)break}return f&&{to:f,meets:p>0}}var r$=.5,i$=9,a$=1.8,o$=1.4,s$=.02,c$=.025,l$=.16,u$=1.2,d$=.6,f$=.012,p$=.1,m$=.25,h$=.03,g$=.25,_$=.3,v$=2,y$=.1,b$=.3,x$=.7,S$=.5;function C$(e){let t=new Map;return n=>t.get(n)??t.set(n,e(n)).get(n)}function w$(t,n=C4()){let{radius:r,fromRim:i,reach:a,glide:o,glideSeconds:s,fastest:c,carried:l,hopSeconds:u}=e.toys,d=g(t),f=d()*Math.PI*2,p=[`ball`,`ring`,`bottle`].map((e,t)=>{let r=f+t/3*Math.PI*2+(d()-.5)*.8,i=.35+d()*.3,a=1/n.share(Math.cos(r),Math.sin(r)),o={x:Math.cos(r)*i*a,z:Math.sin(r)*i*a};return{toy:{kind:e,...o,turn:d()*Math.PI*2,hop:0},vx:0,vz:0,spin:0,way:d()<.5?-1:1,from:o,to:o,looks:0,least:1/0,stuck:0,washes:null}}),m=[],h=Array.from({length:Math.ceil(1/h$)},(e,t)=>(t+.5)*h$),_=h.flatMap(e=>h.map(t=>({x:e,z:t}))).filter(({x:e,z:t})=>n.room(e,t)>=i).flatMap(({x:e,z:t})=>[{x:e,z:t},{x:-e,z:t},{x:e,z:-t},{x:-e,z:-t}]),v=_,y=e=>e.toy.hop>0?e.to:e.toy,b=(e,t,n,r)=>(e-n.x)**2+(t-n.z)**2>=(r-1e-9)**2,x=(e,t)=>m.every(n=>b(e,t,n,n.r+r)),S=(e,t)=>x(e,t)&&n.room(e,t)>=i-2e-9,C=(e,t,n)=>p.every(i=>i===e||b(t,n,y(i),r*2)),w=(e,t,n)=>S(t,n)&&C(e,t,n),T=e=>{let{x:t,z:r}=e.toy;for(let n=0;n<2;n+=c$){let i=Math.max(1,Math.ceil(n*Math.PI*2/c$));for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s={x:t+Math.cos(o)*n,z:r+Math.sin(o)*n};if(w(e,s.x,s.z))return s}}let a=Math.hypot(t,r),[o,s]=a>1e-6?[t/a,r/a]:[0,1];return n.within(t+o*2,r+s*2,i)},E=(e,t=T(e))=>{e.vx=e.vz=0,Math.hypot(t.x-e.toy.x,t.z-e.toy.z)<1e-6||(e.from={x:e.toy.x,z:e.toy.z},e.to=t,e.toy.hop=1e-6,D(e,1))},D=(e,t)=>{e.spin=Math.max(-1.8,Math.min(a$,e.spin+a$*t*e.way))},O=(e,t,n,r)=>{let i=-(e.vx*t+e.vz*n);return i<=0?0:(e.vx+=t*i*(1+r),e.vz+=n*i*(1+r),i)},k=(e,t,a)=>{let[o,s]=[e.toy.x+t,e.toy.z+a];for(let t=0;t<4&&!w(e,o,s);t++){for(let t of m){let n=Math.hypot(o-t.x,s-t.z);if(n>=t.r+r)continue;let[i,a]=n>1e-6?[(o-t.x)/n,(s-t.z)/n]:[1,0];[o,s]=[t.x+i*(t.r+r),t.z+a*(t.r+r)],O(e,i,a,r$)}for(let t of p){if(t===e)continue;let n=y(t),i=Math.hypot(o-n.x,s-n.z);if(i>=r*2)continue;let[a,c]=i>1e-6?[(o-n.x)/i,(s-n.z)/i]:[1,0];[o,s]=[n.x+a*r*2,n.z+c*r*2];let l=O(e,a,c,0);t.toy.hop||(t.vx-=a*l,t.vz-=c*l)}if(n.room(o,s)<i){let t=n.inwards(o,s);O(e,t.x,t.z,r$),{x:o,z:s}=n.within(o,s,i)}}w(e,o,s)&&([e.toy.x,e.toy.z]=[o,s])},A=(e,t)=>{let{toy:n}=e,i=T(e),a=Math.hypot(i.x-n.x,i.z-n.z),o=[0,.5,1].every(e=>m.every(t=>b(n.x+(i.x-n.x)*e,n.z+(i.z-n.z)*e,t,t.r)));!n.hop&&a<r*1.5&&o&&w(e,i.x,i.z)?e.washes=i:E(e,t?.(0).length&&N(e,t,i)?.to||i)},j=(e,t)=>{let{toy:n,washes:r}=e;if(!r)return;let[i,a]=[r.x-n.x,r.z-n.z],o=m$*t/Math.hypot(i,a);o<1?(n.x+=i*o,n.z+=a*o):(Object.assign(n,r),[e.vx,e.vz]=[0,0],e.washes=null)},M=(e,t,{ripples:n,hulls:r})=>{let{toy:i,from:a,to:o}=e,s=i.hop+t/u;if(e.looks-=t,r&&e.looks<=0&&s<x$){e.looks=g$;let a=r(0).length&&N(e,r,o)?.to;if(a)return e.from={x:(i.x-a.x*i.hop)/(1-i.hop),z:(i.z-a.z*i.hop)/(1-i.hop)},e.to=a,M(e,t,{ripples:n,hulls:r,land:m})}s<1?(i.hop=s,i.x=a.x+(o.x-a.x)*s,i.z=a.z+(o.z-a.z)*s):(Object.assign(i,{x:o.x,z:o.z,hop:0}),n.push(i.x,i.z,S$),S(i.x,i.z)||A(e,r))},N=(e,t,n=e.toy)=>n$(e.toy,n,t,v,t=>C(e,t.x,t.z)),P=({toy:e},t)=>{let{x:a,z:o}=e,s=0;for(let e=y$;e<v$;e+=y$){let{deep:c,nx:l,nz:u}=t$(a,o,t(e)),d=Math.min(c,d$*y$);[a,o]=[a+l*d,o+u*d];for(let e of m){let t=Math.hypot(a-e.x,o-e.z)||1;t<e.r+r&&([a,o]=[e.x+(a-e.x)/t*(e.r+r),e.z+(o-e.z)/t*(e.r+r)])}if(n.room(a,o)<i&&({x:a,z:o}=n.within(a,o,i)),(s=t$(a,o,t(e)).deep>f$?s+y$:0)>p$*2)return!0}return!1},F=(e,t)=>{for(let n of t){let[t,i]=[e.toy.x-n.x,e.toy.z-n.z],a=Math.hypot(t,i)||1e-6,o=Math.hypot(n.dx,n.dz),s=Math.max(0,a-n.r-r),l=(t*n.dx+i*n.dz)/(a*o||1);if(s>=l$||l<=0)continue;let[u,d]=[n.dx/o,n.dz/o],f=n.r+r*1.5,p=Math.sign(u*i-d*t)||1,m=[p,-p].find(t=>S(e.toy.x-d*t*f,e.toy.z+u*t*f))??p,[h,g]=[t/a*(1-l)-d*m*l,i/a*(1-l)+u*m*l],_=Math.hypot(h,g)||1;[h,g]=[h/_,g/_];let v=Math.min(c,o*u$)*(1-s/l$)-(e.vx*h+e.vz*g);v<=0||(e.vx+=h*v,e.vz+=g*v)}},ee=(e,t,n,i)=>{let{deep:a,nx:o,nz:s}=t$(e.toy.x,e.toy.z,n);if(e.looks-=t,a<f$&&([e.least,e.stuck]=[1/0,0],i&&e.looks<=0&&n.some(t=>!b(e.toy.x,e.toy.z,t,t.r+r+_$)))){e.looks=g$;let t=P(e,i)&&N(e,i);if(t&&!t.meets)return E(e,t.to)}if(!a)return;let c=Math.min(a,d$*t);k(e,o*c,s*c);let l=t$(e.toy.x,e.toy.z,n).deep;if(e.stuck=l<e.least-c/4?0:e.stuck+t,e.least=Math.min(e.least,l),!i||e.looks>0||l<f$||e.stuck<p$)return;e.looks=g$;let u=N(e,i);u&&E(e,u.to)},te=(e,t,n,r)=>{let{toy:i}=e,a=n.ripples.slopeAt(i.x,i.z),o=n.flowAt?.(i.x,i.z),l=1-Math.exp(-t/s);e.vx+=((o?.x??0)-e.vx)*l-a.x*i$*t,e.vz+=((o?.z??0)-e.vz)*l-a.z*i$*t,F(e,r);let u=Math.hypot(e.vx,e.vz);u>c&&(e.vx*=c/u,e.vz*=c/u);let d=Math.ceil(Math.min(u,c)*t/s$);for(let n=0;n<d;n++)k(e,e.vx*t/d,e.vz*t/d);ee(e,t,r,n.hulls)};return{toys:p.map(e=>e.toy),canGiveWay(e,t){let n=C$(e);return p.every(e=>{let r=y(e),i=0;for(;i*b$<t&&t$(r.x,r.z,n(i*b$)).deep<f$;)i++;if(i*b$>=t)return!0;let a=Math.max(0,i-Math.round(u/b$))*b$,o=n$({x:r.x,z:r.z,hop:0},r,e=>n(a+e),v,t=>C(e,t.x,t.z));return!!o&&!o.meets})},pushFrom(e,t,n=1){for(let r of p){let i=Math.hypot(r.toy.x-e,r.toy.z-t);if(i>=a||r.toy.hop>0)continue;let c=(1-(i/a)**2)*n,[l,u]=i>.001?[(r.toy.x-e)/i,(r.toy.z-t)/i]:[Math.cos(r.toy.turn),Math.sin(r.toy.turn)];r.vx+=l*c*o/s,r.vz+=u*c*o/s,D(r,c)}},carry(t,n,r,i,o=1){let s=Math.hypot(r,i);if(!s)return;let[u,d]=[r/s,i/s];for(let r of p){if(r.toy.hop>0)continue;let i=Math.min(s,Math.max(0,(t-r.toy.x)*u+(n-r.toy.z)*d)),f=Math.hypot(t-u*i-r.toy.x,n-d*i-r.toy.z);if(f>=a)continue;let p=Math.min(l,o*e.swipe.fullSpeed)*(1-(f/a)**2)-(r.vx*u+r.vz*d);p<=0||(r.vx+=u*p,r.vz+=d*p,D(r,p/c))}},update(e,t){let n=t.land!==m;m=t.land,n&&(v=_.filter(e=>x(e.x,e.z))),t.hulls&&(t={...t,hulls:C$(t.hulls)});let r=t.hulls?.(0)??[];for(let i of p)i.toy.hop>0?M(i,e,t):(n&&!S(i.toy.x,i.toy.z)&&A(i,t.hulls),i.washes?j(i,e):S(i.toy.x,i.toy.z)&&te(i,e,t,r)),i.spin*=Math.exp(-e/o$),i.toy.turn+=i.spin*e}}}var T$=.06,E$=.3,De=[-.25,0,.25],Oe=()=>({x:0,z:0}),{offshore:ke,things:Ae,animals:je,aside:Me,near:Ne,further:Pe,whaleEvery:Fe,lane:Ie,riseSeconds:Le,sinkSeconds:Re}=e.seaLife,ze=Object.keys(Ae),Be=Object.keys(je).filter(e=>e!==`whale`),Ve=.05,He=.015,Ue=.035,We=16,Ge=16,Ke=.1,qe=Array.from({length:Ge},(e,t)=>({x:Math.cos(t/Ge*Math.PI*2),z:Math.sin(t/Ge*Math.PI*2)})),Je=(e,t,n)=>({x:e.x+t.x*n,z:e.z+t.z*n});function*Ye(e,t){yield{x:e.x,z:e.z};for(let n=Ue;n<=t+1e-9;n+=Ue)for(let t=0;t<We;t++){let r=Math.PI/2+(t%2?1:-1)*Math.ceil(t/2)*Math.PI*2/We;yield{x:e.x+Math.cos(r)*n,z:e.z+Math.sin(r)*n}}}var Xe=document.querySelector(`#sea`),Ze=function(t,n,r){return r?n>t?e.seas.upright:e.seas.sideways:e.seas.keyboard}(window.innerWidth,window.innerHeight,window.matchMedia(`(pointer: coarse)`).matches),Qe=function(t,n){let r=new u4({canvas:t,antialias:!0}),i=t=>r.setPixelRatio(Math.min(window.devicePixelRatio,e.maxPixelRatio)*t);i(1);let a=new dc;a.background=mV();let o=b8(a);db(function(e){let t=m4.map(t=>h4(e,t));return{x:0,z:0,wide:2*Math.max(...t.map(e=>e.x)),deep:2*Math.max(...t.map(e=>e.z))}}(n??e.seas.keyboard));let s=new ng,c=()=>{let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);r.setSize(e,t,!1),fV(s,e/t,n)};c(),window.addEventListener(`resize`,c);let l=[],u=0,d=null,f=e=>{let t=d===null?0:(e-d)/1e3,n=Math.min(t,sV);d=e,u+=n;for(let e of l)e(n,u,t);o.update(n),r.render(a,s)},p=(e,t)=>[e/window.innerWidth*2-1,1-t/window.innerHeight*2];return{scene:a,renderer:r,camera:s,sunlight:o,onScreen:p,pointedAt:(t,n,r)=>function(t,n,r,i){CB.setFromCamera(new H(n,r),t);let a=CB.intersectObjects(i)[0]?.point??CB.ray.intersectPlane(wB,new U);return a?{x:a.x/e.spotSpread,z:a.z/e.spotSpread}:{x:n,z:-1}}(s,...p(t,n),r),swipedAt:(e,t,r)=>tV(s,...p(e,t),n,r),onFrame:e=>void l.push(e),setSharpness:i,start(){d=null,r.setAnimationLoop(f)},stop:()=>void r.setAnimationLoop(null)}}(Xe,Ze),$e=function(t=e.placesASecond){let n=[];return{start(e){return n=n.filter(t=>t>e-1),n.length>=t?!1:(n.push(e),!0)}}}(),Dt=()=>$e.start(performance.now()/1e3),Ot=function(t,n,{bowls:r=1,places:i=[],sea:a=e.seas.keyboard,mayGrow:o=()=>!0}={}){let s=g(t),c=()=>(s()*2-1)*bZ,l=e=>e[Math.floor(s()*e.length)],u=a.wide===a.deep,d=e=>u?xZ(e):aZ(e,a,s),f=()=>u?c():0,p=typeof n==`number`?d(n).map(({x:e,z:t},n)=>({id:n,x:e+f(),z:t+f(),character:null,stage:0,variant:s(),size:1,land:null})):n.map(e=>({...e})),m=Math.min(r,u?3:2)-1,h=[...p],_=[],v=e=>_.find(t=>t.id===e.land)??null,y=0,b=0,x=1,S=!1,C=!0,w=(t,n=e.neighbourReach)=>p.filter(e=>e!==t&&aw(e,t)<n*Math.max(e.size,t.size)),T=t=>{let n=w(t).flatMap(e=>e.character??[]);return n.length&&s()<e.takesAfter?l(n):l(gZ)},E=(t,n)=>p.every(r=>r===t||r===n||ow(r,t,n)>=e.joinClearance*Math.max(t.size,n.size))&&_.every(e=>e.joins.every(e=>!sw(t,n,e.a,e.b))),D=e=>{let t=t=>(t.character===e.character?0:100)+aw(t,e);return w(e).filter(t=>t.stage===4&&t.land===null&&E(e,t)).sort((e,n)=>t(e)-t(n))[0]},O=t=>{if(!h.includes(t))return;let n=v(t)?.spots??[t],r=e.islandMost-n.length;return n.flatMap(e=>w(e).map(t=>({a:e,b:t}))).filter(({a:e,b:t})=>t.stage===4&&!n.includes(t)&&(v(t)?.spots.length??1)<=r&&E(e,t)).sort((e,t)=>aw(e.a,e.b)-aw(t.a,t.b))[0]},k=e=>v(e)?.spots??[e],A=t=>t.every(n=>w(n).every(r=>t.includes(r)||k(r).length>e.islandMost-t.length||!E(n,r))),j=t=>{if(!h.includes(t))return;let n=k(t);if(A(n))return n.flatMap(t=>w(t,e.leftoverReach).map(e=>({a:t,b:e,theirs:k(e)}))).filter(({a:e,b:t,theirs:r})=>{let i=n.length===1||r.length===1;return t.stage===4&&!n.includes(t)&&i&&E(e,t)&&A(r)}).sort((e,t)=>aw(e.a,e.b)-aw(t.a,t.b))[0]},M=(e,t,n)=>{let r=n??(e.character===t.character?_Z[e.character]:`link`),[i,a]=[v(e),v(t)],o={kind:r,a:e,b:t};r===`island`&&(o.before=[...i?.joins??[],...a?.joins??[]]);let s=a??i;s||_.push(s={id:y++,spots:[],joins:[]}),i&&a&&i!==a&&(a.joins.push(...i.joins),a.spots.push(...i.spots),_.splice(_.indexOf(i),1)),s.joins.push(o);for(let n of[e,t])s.spots.includes(n)||s.spots.push(n);for(let e of s.spots)e.land=s.id;return{land:s,join:o}},N=t=>{let n=t.land===null&&D(t);if(n)return{a:t,b:n};let r=O(t);if(r)return{...r,as:`island`};let i=j(t);if(!i)return;let a=k(i.a).length+k(i.b).length;return{...i,as:a>2&&a<=e.islandMost?`island`:`link`}},P=e=>{if(e.stage<4)return e.character??=T(e),e.stage+=1,{kind:`grew`,spot:e};let t=N(e);if(t&&o())return{kind:`joined`,spot:e,...M(t.a,t.b,t.as)};let n=w(e).filter(t=>t.stage===4&&(t.land===null||t.land!==e.land));return{kind:`cheered`,spot:e,land:v(e),beside:n}},F=t=>{let n=x,r=Math.max(...p.map(e=>e.id))+1,o=cZ({spots:p,lands:_,partnerFor:D,clearBetween:E,tie:M},b===1);return b=b===0?1:2,x*=u?e.reachStep:e.phoneReachStep,h=u?hZ(p,x,s,i,r):mZ(p,_,a,x,s,r),p.push(...h),C=!1,{kind:`overflowed`,spot:t,from:n,reach:x,...o}};return{spots:p,lands:_,get bowl(){return b},get reach(){return x},get fill(){return oZ(h)},get full(){return S},poke(t,n=x){let r=cw(t,a),i={x:r.x*n,z:r.z*n},s=e=>e.reduce((e,t)=>aw(t,i)<aw(e,i)?t:e),c=s(p),l=e=>e.stage<4&&C;if(c.stage<4&&!(C&&o()))return[{kind:`splashed`,spot:c,...i}];let u=c.stage===4,d=[P(c)],f=u?p.filter(l):[];if(f.length){let t=s(f);aw(t,i)<=aw(c,i)+e.nearbyReach*n&&o()&&d.push(P(t))}let g=d.filter(e=>e.kind===`grew`).at(-1);return g&&!S&&oZ(h)===1&&(b<m?d.push(F(g.spot)):S=!0),d},settle(){C=!0}}}(Math.floor(Math.random()*2**32),Ze.places,{sea:Ze,mayGrow:Dt}),kt=function(t){let n=e.wind,r=g(t),i=Array.from({length:4},()=>r()*Math.PI*2),a=r()*Math.PI*2,o=(e,t)=>e+r()*(t-e),s=0,c=0,l={x:1,z:0},u=[],d=o(n.gustEveryLeast,n.gustEveryMost)/2,f=[],p=0,m=0,h=ox,_=sx,v=0,y=0,b=0,x=0,S=()=>{v=a+p+1.2*Math.sin(s*.041+i[0])+.6*Math.sin(s*.023+i[1]),l.x=Math.cos(v),l.z=Math.sin(v);let e=.6*Math.sin(s*.31+i[2])+.4*Math.sin(s*.17+i[3]);c=n.breezeLeast+(e+1)/2*(n.breezeMost-n.breezeLeast)};S();let C=(e,t,r)=>{let i=Math.atan2(t,e)-v;m=p+Math.atan2(Math.sin(i),Math.cos(i)),b=r,x=n.swipeSeconds};return{direction:l,at(e,t){let r=l.x*(c+y),i=l.z*(c+y);for(let n of u){let a=mx(n,e,t);r+=l.x*a,i+=l.z*a}for(let a of f){let[o,s]=[e-a.x,t-a.z],c=Math.hypot(o,s),l=n.puff*hx(a,c)/Math.max(c,ix);r+=o*l,i+=s*l}let a=Math.hypot(r,i);if(a<=fx)return{x:r,z:i};let o=fx+.30000000000000004*Math.tanh((a-fx)/.30000000000000004);return{x:r/a*o,z:i/a*o}},gustAt(e,t){let r=0;for(let n of u)r+=mx(n,e,t);return Math.min(1,r/n.gust)},puffAt(e,t){let n=0;for(let r of f){let i=Math.sqrt((e-r.x)**2+(t-r.z)**2);n+=hx(r,i)*Math.min(1,i/ix)}return Math.min(1,n)},puff(e,t){f.push({x:e,z:t,age:0,left:1})},follow(e,t,r=1){(e||t)&&([h,_]=[ox,sx],C(e,t,n.swipe*r))},drift(e,t,r){(e||t)&&([h,_]=[cx,lx*Math.sqrt(r)],C(e,t,n.tilt*r))},update(e){let t=Math.min(e,ex);s+=t;let r=(m-p)*(1-Math.exp(-h*t));p+=Math.max(-_*t,Math.min(_*t,r)),x-=t;let i=x>0?b:0;y=i>y?Math.min(i,y+ux*t):Math.max(i,y-dx*t),S(),(d-=t)<=0&&(d+=o(n.gustEveryLeast,n.gustEveryMost),u.push({direction:{...l},along:-2,strength:n.gust*o(.7,1)}));for(let e of u)e.along+=n.gustSpeed*t;u=u.filter(e=>e.along<nx),f.forEach((e,n)=>{e.age+=t,n<f.length-1&&(e.left-=t/ax)}),f=f.filter(e=>e.age<n.puffSeconds&&e.left>0)}}}(Math.floor(Math.random()*2**32)),At=function(t,n=1,r=1,i=e.seas.keyboard,a=Oe){let o=C4(i),s=xQ(e.ripples.cells,o),c=w$(n,o),l=EZ(o),u=[],d=[],f=[],p=!1,m=[],h=[],g=(e,t)=>l.at(e,t,a(e,t)),_=(e,t,n)=>u.every(r=>Math.hypot(e-r.x,t-r.z)>=r.r+n)&&o.room(e,t)>=n;return{ripples:s,toys:c.toys,toysGiveWay:c.canGiveWay,flowAt:g,isOpen:_,setThings(e){e!==d&&(d=e,f=[...u,...d])},press(n,a){let{x:s,z:l}=y4(n.at??cw(n,i),r),d=o.within(s,l,T$);m.push({...d,strength:1}),c.pushFrom(d.x,d.z);for(let t of a){if(t.kind===`cheered`||t.kind===`splashed`)continue;let[n,i]=t.kind===`joined`?[t.join.a,t.join.b]:[t.spot,t.spot];m.push({...y4({x:(n.x+i.x)/2,z:(n.z+i.z)/2},r),strength:e.ripples.landRising}),p=!0}return p&&(u=lQ(t.spots,t.lands,r,i)),u.find(e=>Math.hypot(d.x-e.x,d.z-e.z)<=e.r)??{...d,r:.03}},drip(t,n){return _(t,n,0)?(m.push({x:t,z:n,strength:e.ripples.raindrop}),!0):!1},swipe({x:t,z:n,dx:r,dz:i,speed:a,over:o}){if(o===`sky`)return 0;let s=Math.min(1,a/e.swipe.fullSpeed),l=Math.hypot(r,i)||1,[u,d]=[r/l,i/l];if(o===`sea`)h.push({x:t,z:n,dx:r,dz:i,strength:s});else for(let e of De)h.push({x:t+u*E$-d*e,z:n+d*E$+u*e,dx:r,dz:i,strength:s});return c.carry(t,n,r,i,s),s},update(e,t){p&&(s.setLand(u),l.setLand(u),f=[...u,...d]);for(let{x:e,z:t,strength:n}of m)s.push(e,t,n);for(let{x:e,z:t,dx:n,dz:r,strength:i}of h)s.sweep(e,t,n,r,i);p=!1,m.length&&(m=[]),h.length&&(h=[]),s.update(e),c.update(e,{ripples:s,land:f,flowAt:g,hulls:t})}}}(Ot,Math.floor(Math.random()*2**32),1,Ze,kt.at),jt=function(t,n=e.seas.keyboard,r=aE,i=aE){let a=e.oceanRadius,{maxHeight:o}=e.ripples,s=new rc,c=o*tT,l=TT(),u=iE(n,e.sea.rings,l);s.add(u.mesh);let d=0,f=0,p=(e,t)=>{let n=0;for(let r of gw)n+=Math.sin(e*r.x+t*r.z+d*r.speed)*r.high;return n},m=(e,t)=>{let n=0;for(let r of _w)n+=Math.sin(e*r.x+t*r.z+d*r.speed)*vw;return n},h=.975/a,g=(e,n)=>t.heightAt(e*h,n*h),_=(e,t,n,r,i)=>{let{part:o,wake:s,asideX:c,asideZ:l}=u,d=Math.min(1,s[e]/_T[1]),[f,p,m]=[c[e]*d,d,l[e]*d];if(d<1&&i){let e=(g(n+bT*a,r)-g(n-bT*a,r))*xT,i=(g(n,r+bT*a)-g(n,r-bT*a))*xT,o=(1-d)/Math.sqrt(e*e+t*t+i*i);f+=e*o,p+=t*o,m+=i*o}else p-=1-d;o.setXYZ(e,f,p,m)},v=(e,t,n,r,i,o)=>{let s=u.position.array,c=n*n+r*r||1,l=(i*a)**2;for(let i=0,a=0;a<s.length;i++,a+=3){let[u,d]=[s[a]-e,s[a+2]-t],f=Math.min(1,Math.max(0,-(u*n+d*r)/c)),[p,m]=[u+n*f,d+r*f],h=p*p+m*m;h<l&&o(i,Math.sqrt(h/l),p,m)}},y=e=>{let{position:n,side:s,below:l,foam:h,part:v,calm:y,rim:b,near:x,ripple:S,going:C,turned:w,lifted:T,slosh:E,dip:D,wake:O}=u,k=n.array,A=h.array,j=1-Math.exp(-e/oT),M=1-Math.exp(-e/cT),N=1-Math.exp(-e/lT),P=Math.exp(-e/dT),F=1-Math.exp(-e/Tw),ee=Math.exp(-e/eT),te=o*(Sw+Math.max(0,f-rT)*Cw),ne=ro.mapLinear(Math.min(Math.max(f,rT),hT),rT,hT,pT,mT);for(let e=0,t=0;e<A.length;e++,t+=3)S[e]=g(k[t],k[t+2]);for(let e=0,t=0;e<A.length;e++,t+=3){let n=0;for(let t=x.from[e];t<x.from[e+1];t++)n+=S[x.list[t]];let o=S[e]+(n/(x.from[e+1]-x.from[e])-S[e])*sT;T[e]+=(o*a-T[e])*j;let s=i(k[t]/a,k[t+2]/a),l=Math.min(1,r(k[t]/a,k[t+2]/a)+s),u=p(k[t],k[t+2])+(l>.01?l*m(k[t],k[t+2]):0);k[t+1]=u*(1-y[e])+T[e];let f=o/(te+E[e]*ww+(o>0?Math.max(0,D[e]-c)*Ew:0));D[e]=Math.max(-o,D[e]*ee),E[e]+=(Math.abs(o)-E[e])*F;let h=f/(1+Math.abs(f));_(e,o,k[t],k[t+2],h>_T[0]);let g=Math.max(O[e],h)-A[e];if(O[e]*=P,g*C[e]<0){if(Math.abs(g)<gT||d-w[e]<ne)continue;C[e]=-C[e],w[e]=d}A[e]+=g*(g>0?M:N)}let re=A.length-b;for(let e=0;e<re;e++)s.setY(e,k[(b+e)*3+1]);for(let e=0;e<re/2;e++)s.setY(re+e,l+k[(b+e*2)*3+1]);let ie=t.roughness()-f;f+=ie*(1-Math.exp(-e/(ie>0?iT:aT)));for(let e of[n,s,h,v])e.needsUpdate=!0};return y(1),{mesh:s,heightAt:(e,t)=>u.read(e=>u.position.getY(e),e,t),wake(e,t,n,r,i){let{wake:o,asideX:s,asideZ:c}=u,l=.4+.6*i;v(e,t,n,r,uT*2,(e,t,n,r)=>{let i=l*Math.min(1,2-2*t);i<o[e]||(o[e]=i,s[e]=n/(fT*a),c[e]=r/(fT*a))}),this.pressed(e,t,n,r)},pressed(e,t,n=0,r=0){let{slosh:i,dip:a}=u;v(e,t,n,r,nT,(e,t)=>{i[e]*=t*t,a[e]*=t*t})},setCoarse(t){let r=t?e.sea.fewRings:e.sea.rings;if(r===u.rings)return;let i=iE(n,r,l);for(let e=0;e<i.lifted.length;e++){let[t,n]=[i.position.getX(e),i.position.getZ(e)];for(let r of[`lifted`,`slosh`,`dip`,`wake`,`asideX`,`asideZ`])i[r][e]=u.read(e=>u[r][e],t,n);i.foam.setX(e,u.read(e=>u.foam.getX(e),t,n))}s.remove(u.mesh),g7(u.mesh),u=i,s.add(u.mesh),y(0)},update(e,t){d=t,y(e)}}}(At.ripples,Ze,kt.gustAt,kt.puffAt);Qe.scene.add(jt.mesh);var Mt=function(t,n,{heightAt:r,flowAt:i,isOpen:a},o=1){let s=e.oceanRadius,c=g(o),[l,u]=[h4(n,0).x,h4(n,Math.PI/2).z],d=Math.round(e.foam.streaks*l*u/s**2),f=Array.from({length:d},()=>({x:0,z:0,vx:0,vz:0,path:new Float32Array(28),step:1,gone:0,age:0,stays:0,left:0,over:!0})),p=d*14*2,m=new cu,h=new vl(new Float32Array(p*3),3).setUsage(aa),_=new vl(new Float32Array(p*4).fill(1),4).setUsage(aa);m.setAttribute(`position`,h),m.setAttribute(`color`,_),m.setIndex(f.flatMap((e,t)=>Array.from({length:13},(e,n)=>(t*14+n)*2).flatMap(e=>[e,e+1,e+2,e+2,e+1,e+3])));let v=new dd(m,p8(new bu({color:J.sea.foam,vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));v.name=`foam`,v.frustumCulled=!1,t.add(v);let y=0,b=1,x=0,S=_.array;for(let e=3;e<S.length;e+=4)S[e]=0;let C=e=>{let[t,n]=[(c()*2-1)*l,(c()*2-1)*u];if(!a(t/s,n/s,SE))return!1;let r=i(t/s,n/s),o=Math.hypot(r.x,r.z);if(o<TE)return!1;Object.assign(e,{x:t,z:n,vx:r.x*s,vz:r.z*s,gone:0,age:0,left:1,over:!1}),e.stays=_E+c()*6,e.step=Math.min(gE,Math.max(hE,o*s*mE))/13;for(let r=0;r<14;r++){e.path[r*2]=t,e.path[r*2+1]=n;let{x:o,z:c}=i(t/s,n/s),l=Math.hypot(o,c);if(!l||!a(t/s,n/s,CE))return e.left=0,e.over=!0,!1;t-=o/l*e.step,n-=c/l*e.step}return!0},w=e=>{let t=i(e.x/s,e.z/s),[n,r]=[t.x*s,t.z*s];(!(n*(e.path[0]-e.path[4])+r*(e.path[1]-e.path[5])>0)||Math.hypot(t.x,t.z)<TE||!a(e.x/s,e.z/s,CE))&&(e.over=!0);for(let t=2;t<14&&!e.over;t+=2)e.over=!a(e.path[t*2]/s,e.path[t*2+1]/s,CE);e.vx=n,e.vz=r},T=(e,t)=>{let{path:n}=e;e.x+=e.vx*t,e.z+=e.vz*t,e.gone=Math.hypot(e.x-n[0],e.z-n[1]),e.gone<e.step||(n.copyWithin(2,0,n.length-2),n[0]=e.x,n[1]=e.z,e.gone=0)},E=h.array,D=(e,t)=>{let n=fE*y*e.left*Math.min(1,e.age/vE,Math.max(0,(e.stays-e.age)/yE)),{path:i}=e,a=1-e.gone/e.step,[o,s]=[e.x,e.z];for(let c=0;c<14;c++){let[l,u]=[Math.max(0,c-1)*2,c*2],[d,f]=c?[i[l]+(i[u]-i[l])*a,i[l+1]+(i[u+1]-i[l+1])*a]:[e.x,e.z],[p,m]=c?[o-d,s-f]:[e.vx,e.vz],h=Math.hypot(p,m)||1,g=Math.sin(Math.PI*c/13),[_,v]=[-m/h*pE*g,p/h*pE*g],y=r(d,f)+EE,b=(t+c)*2;E[b*3]=d+_,E[b*3+1]=y,E[b*3+2]=f+v,E[b*3+3]=d-_,E[b*3+4]=y,E[b*3+5]=f-v,S[b*4+3]=S[b*4+7]=n*Math.min(1,g*1.5),[o,s]=[d,f]}};for(let e of f)C(e)&&(e.age=c()*e.stays);return{show(e){b=+!!e},update(e){if(y=b>y?Math.min(1,y+e/xE):Math.max(b,y-e/xE),v.visible=y>0,!v.visible){for(let e of f)e.left=0;return}x++;let t=!1;f.forEach((n,r)=>{n.age+=e,n.left>0&&(r+x)%wE===0&&w(n),n.over&&(n.left=Math.max(0,n.left-e/bE)),(!n.left||n.age>=n.stays)&&!t&&(t=!0,C(n)),n.left>0&&T(n,e),D(n,r*14)}),h.needsUpdate=!0,_.needsUpdate=!0}}}(Qe.scene,Ze,{heightAt:jt.heightAt,flowAt:At.flowAt,isOpen:At.isOpen}),Nt=function(t,n,r){let i=e.oceanRadius,a=e.toys.radius*i,o=n.map(e=>{let n=new rc;n.name=e.kind;let r=function(e){let t=new X;return e===`ball`?cH(t):e===`ring`?lH(t):uH(t),t.build()}(e.kind);e.kind===`ball`&&(r.position.y=pH);let a=function(e){let[t,n]=dH[e],r=new om(.4,1,18);return r.rotateX(-Math.PI/2),new X().add(r,J.toys.waterline,{at:[0,.05,0],scale:[t,1,n]}).build()}(e.kind);return n.add(r,a),t.add(n),{toy:e,body:n,model:r,waterline:a,x:e.x*i,z:e.z*i,y:0,vy:0,up:new U(0,1,0)}}),s=new U(0,1,0),c=new U,l=new U,u=new io,d=new io;return{floating:()=>o.map(({toy:e,body:t})=>{let{r:n,up:i}=_H[e.kind],{x:a,y:o,z:s}=t.position;return{x:a,z:s,r:n,up:i+Math.max(0,o-r(a,s))}}),update(e){for(let t of o){let{toy:n,body:o,model:f}=t,[p,m]=[n.x*i,n.z*i],h=r(p,m);if(n.hop>0)t.y=h+Math.sin(n.hop*Math.PI)*fH,t.vy=-3.2,c.copy(s);else{t.vy+=((h-t.y)*mH-t.vy*hH)*e,t.y+=t.vy*e;let n=r(p+a,m)-r(p-a,m),i=r(p,m+a)-r(p,m-a);c.set(-n,2*a,-i).normalize()}if(t.waterline.visible=n.hop===0,t.up.lerp(c,1-Math.exp(-e/vH)).normalize(),o.position.set(p,t.y,m),u.setFromUnitVectors(s,t.up),n.kind===`ball`){let e=Math.hypot(p-t.x,m-t.z);e>1e-6&&(l.set((m-t.z)/e,0,(t.x-p)/e),f.quaternion.premultiply(d.setFromAxisAngle(l,e/a*gH))),o.quaternion.copy(u)}else o.quaternion.copy(u).multiply(d.setFromAxisAngle(s,n.turn));[t.x,t.z]=[p,m]}}}}(Qe.scene,At.toys,jt.heightAt),Pt=function(t,n=e.seas.keyboard){let r=e.clouds,{count:i,widthLeast:a,widthMost:o,fromRim:s,side:c,back:l,fading:u}=g3(n),d=C4(n),f=g(t),p=(e,t)=>e+f()*(t-e),m=new Map,h=new Map,_=new Map,v=new Map,y={x:0,z:0,sinceTurn:1/0,shaking:0},b=[],[x,S]=[1/d.share(1,0),1/d.share(0,1)],C=S-s,w=e=>Math.max(0,s-d.room(e.x,e.z),Math.abs(e.x)-c,l-e.z),T=e=>{for(let t=0;t<4&&w(e)>0;t++)e=d.within(Math.max(-c,Math.min(c,e.x)),Math.max(l,e.z),s);return{x:e.x,z:e.z}},E=(e,t,n)=>b.every(r=>r===n||w4(r,e)>=r.r+t+e3*2),D=()=>{let e={x:0,z:0};do e={x:p(-c,c),z:p(l,C)};while(w(e)>0);return e};for(;b.length<i;){let t=p(a,o)/2/e.oceanRadius,n=D(),r=0;for(;!E(n,t)&&++r<h3;)n=D();r<h3?b.push({...n,r:t,water:1,raining:!1,wobble:0,fade:1}):b.length=0}for(let e of b)v.set(e,{x:0,z:0,byX:0,byZ:0,toX:0,toZ:0,left:0,held:0});let O=(e,t)=>{let n=Math.hypot(t.x,t.z);if(!n)return;let[r,i]=[t.x/n,t.z/n],a=D();for(;w(a)<u;)a.x-=r*x*.01,a.z-=i*S*.01;E(a,e.r,e)&&Object.assign(e,a)},k=()=>{for(let e=0;e<8;e++){for(let e=0;e<b.length;e++)for(let t=e+1;t<b.length;t++){let[n,r]=[b[e],b[t]];if(!n.fade||!r.fade)continue;let i=w4(n,r),a=n.r+r.r+e3-i;if(a<=0)continue;let[o,s]=i?[(r.x-n.x)/i,(r.z-n.z)/i]:[1,0];n.x-=o*a/2,n.z-=s*a/2,r.x+=o*a/2,r.z+=s*a/2}for(let e of b)e.fade>m3&&v.get(e).held>0&&Object.assign(e,T(e))}};return{clouds:b,update(e,t){let n=Math.min(e,E4);y.sinceTurn+=n,y.shaking=Math.max(0,y.shaking-n/d3);for(let e of b){let i=t(e.x,e.z),a=w(e),o=e.raining||e.wobble>0,s=h.get(e)??1,c=o?Math.max(0,s-n/n3):Math.min(1,s+n/n3);h.set(e,c);let l=i.x*r.speed*e.r*x*c,d=i.z*r.speed*e.r*S*c,f=v.get(e);f.left-=n,f.held-=n,f.left<=0&&(f.toX*=Math.exp(-n/c3),f.toZ*=Math.exp(-n/c3));let p=1-Math.exp(-n/l3);f.byX+=(f.toX-f.byX)*p,f.byZ+=(f.toZ-f.byZ)*p;let g=f.left>0||Math.hypot(f.byX,f.byZ)>f3;if(f.held>0&&e.fade>0&&(g||!o)){l+=f.byX,d+=f.byZ;let t=T({x:e.x+l*o3,z:e.z+d*o3});l=(t.x-e.x)/o3,d=(t.z-e.z)/o3;let n=e.fade<1?u/p3/(Math.hypot(l,d)||1):1;l*=Math.min(1,n),d*=Math.min(1,n),_.delete(e)}else if(o){let t=_.get(e)??T(e);_.set(e,t);let n=w4(e,t),r=Math.min(n/i3,r3)*(1-c);n&&(l+=(t.x-e.x)/n*r,d+=(t.z-e.z)/n*r)}else _.delete(e);f.x+=(l-f.x)*(1-Math.exp(-n/a3)),f.z+=(d-f.z)*(1-Math.exp(-n/a3)),e.x+=f.x*n,e.z+=f.z*n;let y=w(e);e.fade===0&&y>=u&&y>=a&&O(e,t(0,0));let b=m.get(e);b?(b.left-=n,e.water-=b.rate*n,e.raining=b.left>0,e.raining||m.delete(e)):e.water=Math.min(1,e.water+(1-r.leftAfterRain)/r.refillSeconds*n),e.wobble=Math.max(0,e.wobble-n/t3)}k();for(let e of b)e.fade=Math.max(0,1-w(e)/u)},slide(t,n,i=1,a=null){let o=Math.hypot(t,n);if(!o)return;y.x*t+y.z*n<=0&&(y.shaking=Math.min(1,y.shaking+Math.max(0,1-y.sinceTurn/u3)),y.sinceTurn=0),Object.assign(y,{x:t,z:n});let s=1-.9*y.shaking;for(let c of b){let l=s*Math.min(r.slideMost,i*e.swipe.fullSpeed)*(c===a?1:a?r.slideAlong:r.slideAll),u=v.get(c);u.toX=t/o*l,u.toZ=n/o*l,u.left=s3,u.held=r.slideHeld}},rain(e,t=null){let n=t=>Math.min(...e.map(e=>w4(t,e))),i=b.filter(e=>e.fade>.2&&n(e)<=e.r*r.generous),a=t??i.sort((e,t)=>n(e)-n(t))[0];return a?a.raining||a.water<r.enoughToRain?(a.wobble=1,{cloud:a,answer:`wobbled`}):(a.raining=!0,t||_.set(a,T(e.reduce((e,t)=>w4(a,t)<w4(a,e)?t:e))),m.set(a,{left:r.rainSeconds,rate:(a.water-r.leftAfterRain)/r.rainSeconds}),{cloud:a,answer:`rained`}):null}}}(Math.floor(Math.random()*2**32),Ze),Ft=function(t,n,r,i){let a=e.oceanRadius,{up:o}=g3(i),s=n.map((e,n)=>{let r=new rc;r.name=`cloud`;let i=hS(n),a=new dd(i.puffs,EC);a.name=`outline`;let o=new So(0,0,0,1),s=ew({value:o}),c=new dd(i.whole,s);return c.name=`puffs`,r.add(a,c),t.add(r),{cloud:e,number:n,body:r,outline:a,puffs:c,paint:s,hole:o,clear:1,stays:0,wobble:0,squeeze:0,answers:!1,covers:new So,next:new So,holds:0,lift:0,rained:1/0,through:[],left:1/0}}),c=CS(t,ew({value:new So(0,0,0,1)})),l=0,[u,d,f,p]=Array.from({length:4},()=>new U),m=new xg,h=new H,g=(e,t,n,i)=>{p.copy(e.position).sub(r.position);let a=p.dot(f);return a>i?!1:(p.addScaledVector(f,-a),u.setFromMatrixColumn(r.matrixWorld,0),d.setFromMatrixColumn(r.matrixWorld,1),Math.hypot(p.dot(u)/(t+n),p.dot(d)/(t*uC+n))<1)},_=(e,t)=>{let{hole:n,covers:i,next:a,body:o}=e;e.holds-=t,(!n.z||e.holds<=0&&!i.equals(a))&&(i.copy(a),e.holds=cC);let s=i.w*o.scale.x;p.set(i.x,i.y,i.z).applyMatrix4(r.matrixWorldInverse);let[c,l]=[p.x/-p.z,p.y/-p.z];if(n.z){let[e,i]=[c-n.x,l-n.y],a=Math.min(1,sC*t/o.position.distanceTo(r.position)/(Math.hypot(e,i)||1));n.x+=e*a,n.y+=i*a,n.w+=(s-n.w)*(1-Math.exp(-t/aC))}else n.set(c,l,0,s);n.z=Math.min(1,n.z+t/nC)},v=(e,t)=>{let{x:n,y:r,z:i}=e.body.position,a=e.body.scale.x;e.through=t.map((t,o)=>{let s=e.through[o];return Math.hypot((t.x-n)/a,(t.y-r)/(a*bC),(t.z-i)/(a*yC))<(s?1:xC)?{x:t.x,y:t.y,z:t.z}:(s&&e.paint.opacity>wC&&(c.leave(s.x,s.y,s.z,t.x-s.x,t.z-s.z),e.left=0),null)})},y=(e,t,n)=>{let[i,a]=[0,rC].map(i=>p.set(e,o+i+n*dC,t).project(r).y);return rC*Math.min(1,Math.max(0,(iC-i)/(a-i)))};return{reveal(e,t,n,i=1){f.set(e,t,n).sub(r.position);let o=f.length();f.divideScalar(o);for(let r of s)g(r.body,r.cloud.r*a,lC,o)&&(r.stays=ES,r.next.set(e,t,n,i))},touched(e,t){return m.setFromCamera(h.set(e,t),r),f.copy(m.ray.direction),s.find(e=>e.cloud.fade>.2&&g(e.body,e.body.scale.x,0,1/0))?.cloud??null},heightOf:e=>s[e].body.position.y,update(e,t=[]){l+=e;let n=1-Math.exp(-e/gC);for(let r of s){let{cloud:i,body:c,paint:u}=r,d=r.stays>0;i.raining||i.wobble>0?r.answers=!0:!d&&!r.hole.z&&(r.answers=!1);let[f,p]=[.8*e/TS,.8*e/(r.answers?TS*2:eC)];r.clear=d&&!r.answers?Math.max(wS,r.clear-f):Math.min(1,r.clear+p),d&&r.answers?_(r,e):r.hole.z=Math.max(0,r.hole.z-e/eC),r.stays-=e,u.opacity=i.fade*r.clear,c.visible=u.opacity>0,r.wobble+=(i.wobble-r.wobble)*n,r.squeeze+=(Number(i.raining)-r.squeeze)*n,r.rained=i.raining?Number.isFinite(r.rained)?r.rained+e:0:1/0;let m=r.rained<vC?Math.sin(r.rained/vC*Math.PI)**2*_C:0;r.left+=e;let h=r.left<CC?Math.sin(r.left/CC*Math.PI)**2*SC:0,g=Math.sin(l*Math.PI*2*hC)*r.wobble,b=Math.sin(l*mC+r.number*2),x=i.r*a*(fC+.44999999999999996*i.water),S=d&&r.answers?y(i.x*a,i.z*a,x):0;r.lift+=(S-r.lift)*(1-Math.exp(-e/(S>r.lift?aC:oC))),c.position.set(i.x*a,o+b*pC+r.lift,i.z*a),c.rotation.z=g*.05,c.scale.set(x*(1+.06*g+.05*r.squeeze+.3*m+.4*h),x*(1-.1*g-.14*r.squeeze-m-h+.02*b),x*(1+.06*g));let C=TC;for(let e of s)e.cloud.z<i.z&&(C+=2);r.outline.renderOrder=C,r.puffs.renderOrder=C+1,f8(r.number,c.position.x,c.position.z,x,i.fade),v(r,t)}c.update(e)}}}(Qe.scene,Pt.clouds,Qe.camera,Ze),It=function(t,n,{heightAt:r,heightOf:i,drip:a}){let o=e.oceanRadius,s=new ym({color:J.weather.rain.drop,emissive:J.weather.rain.glow,emissiveIntensity:.6,flatShading:!0,roughness:1}),c=new Cd(oO(),s,n.length*nO);c.name=`rain`,c.frustumCulled=!1,c.visible=!1,t.add(c);let l=[],u=n.map(({x:e,z:t})=>({due:TD,count:0,x:e,z:t,dx:0,dz:0})),d=new nc,f=(e,t)=>{let r=n[e],a=t*iO%1*2-1,s=(t*aO%1*2-1)*Math.sqrt(1-a**2),[c,u]=[r.x+a*r.r*ED,r.z+s*r.r*ED];l.push({from:e,x:c*o,z:u*o,up:i(e),size:r.r*o*tO,age:0,landed:!1,onLand:!1})};return{update(e){n.forEach((t,n)=>{let r=u[n],i=Math.hypot(t.x-r.x,t.z-r.z)<rO;if(r.dx=i?(t.x-r.x)*o:0,r.dz=i?(t.z-r.z)*o:0,r.x=t.x,r.z=t.z,!t.raining)r.due=TD;else for(r.due-=e;r.due<=0;)r.due+=1/SD,f(n,r.count++)}),l.length?(l=l.filter(t=>(t.age+=e,!t.landed||t.age<wD)),l.forEach((e,t)=>{e.landed||(e.x+=u[e.from].dx,e.z+=u[e.from].dz);let n=e.onLand?$:r(e.x,e.z),i=e.up-eO-e.age*CD;if(!e.landed&&i<=n+e.size&&(e.landed=!0,e.onLand=!a(e.x/o,e.z/o),e.age=0),e.landed){let t=e.age/wD;d.position.set(e.x,n+.05,e.z),d.scale.set(e.size*(1+t),e.size*(1-t)*.6,e.size*(1+t))}else d.position.set(e.x,i,e.z),d.scale.setScalar(e.size*Math.min(1,.3+e.age*6));d.updateMatrix(),c.setMatrixAt(t,d.matrix)}),c.count=l.length,c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0):c.visible=!1}}}(Qe.scene,Pt.clouds,{heightAt:jt.heightAt,heightOf:Ft.heightOf,drip:At.drip}),Lt=function(t,n,r){let{stays:i,every:a}=e.rainbow,o=new ym({vertexColors:!0,flatShading:!0,roughness:1,transparent:!0,depthWrite:!1}),s=new dd(fO(),o);s.name=`rainbow`,s.visible=!1,t.add(s);let c=h4(r,-Math.PI/2),[l,u]=[new U,new U],d=1/0,f=!1,p=0,[m,h,g]=[0,0,1],_=e=>dO.every(({x:t,y:i})=>(l.set(t*g,h+(i-e)*g,-m).applyMatrix4(n.matrixWorld),xO.origin.copy(n.position),xO.direction.copy(l).sub(n.position).normalize(),xO.intersectPlane(SO,u)!==null&&v4(r,u)>0)),v=()=>{p=n.aspect,l.set(0,0,c.z).applyMatrix4(n.matrixWorldInverse),m=_O-l.z;let e=Math.tan(ro.degToRad(n.fov/2))*m,t=l.y/-l.z*m,r=e*vO;g=Math.min((r-t)*bO,e*n.aspect*yO)/.97;do g*=.97,h=Math.min(r-g,t);while(g>e*.1&&!(_(0)&&_(gO)))};return{update(e,t){d+=e,f&&!t&&d>=a&&(d=0),f=t;let r=pO+i+mO-d;if(s.visible=r>0,!s.visible)return;let c=Math.min(1,d/pO);o.opacity=hO*Math.min(c,r/mO,1),p!==n.aspect&&v(),s.position.set(0,h-g*gO*(1-c)**2,-m).applyMatrix4(n.matrixWorld),s.quaternion.setFromRotationMatrix(n.matrixWorld),s.scale.setScalar(g)}}}(Qe.scene,Qe.camera,Ze),Rt=function(t,n,r){let i=e.oceanRadius,{up:a}=g3(r),o=Array.from({length:_V},()=>({x:0,z:0,dx:1,dz:0,strength:0,bend:0,age:1/0})),s=new cu,c=new vl(new Float32Array(1152).fill(a),3).setUsage(aa),l=new vl(new Float32Array(1536).fill(1),4).setUsage(aa);s.setAttribute(`position`,c),s.setAttribute(`color`,l),s.setIndex(o.flatMap((e,t)=>Array.from({length:15},(e,n)=>(t*tH+n)*2).flatMap(e=>[e,e+1,e+2,e+2,e+1,e+3])));let u=new dd(s,new bu({color:J.weather.wind,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));u.name=`streaks`,u.frustumCulled=!1,u.visible=!1,u.renderOrder=nH,t.add(u);let d=c.array,f=l.array;for(let e=3;e<f.length;e+=4)f[e]=0;let p=1/0,m=0,h=new fu(new U(0,1,0),-a),[g,_,v]=Array.from({length:3},()=>new U),y=new yu,b=(e,t)=>{let n=SV*e.strength*Math.max(0,Math.min(1,e.age/bV,(yV-e.age)/xV)),r=TV*(1-(1-Math.min(1,Math.max(0,e.age/yV)))**2-.5);for(let i=0;i<tH;i++){let a=i/15,o=r+(.5-a)*wV,s=o/eH*Math.PI*2+e.bend,c=Math.sin(s)*EV,l=Math.sin(Math.PI*a),u=(t+i)*2;for(let t of[0,1]){let r=c+(t?-.11:CV)*l;d[(u+t)*3]=e.x+e.dx*o-e.dz*r,d[(u+t)*3+2]=e.z+e.dz*o+e.dx*r,f[(u+t)*4+3]=n*l}}};return{blow(e,t,r,a,s,c){let l=Math.hypot(r,a);if(!(!l||p<vV)&&(c===`sky`?(g.setFromMatrixColumn(n.matrixWorld,0),_.setFromMatrixColumn(n.matrixWorld,1),v.copy(g).multiplyScalar(e*i).addScaledVector(_,-t*i)):v.set(e*i,0,t*i),y.origin.copy(n.position),y.direction.copy(v).sub(n.position).normalize(),y.intersectPlane(h,v))){p=0;for(let e=0;e<hV;e++){let t=o.find(e=>e.age>=yV);if(!t)return;let n=(e-1)*gV,[i,c]=[r/l,a/l],u=e===1?.5:-.3;Object.assign(t,{x:v.x-c*n+i*u,z:v.z+i*n+c*u,dx:i,dz:c,strength:.4+.6*Math.min(1,s),bend:m++*2.4,age:-.09*e})}}},update(e){p+=e;let t=u.visible;u.visible=o.some(e=>e.age<yV),(u.visible||t)&&(o.forEach((t,n)=>{t.age>=yV||(t.age+=e,b(t,n*tH))}),c.needsUpdate=!0,l.needsUpdate=!0)}}}(Qe.scene,Qe.camera,Ze),zt=function(t,n=[],r=e.seas.keyboard){let i=new Map,a=new Map,o=new Map,s=e=>e?.joins.flatMap(e=>a.get(e)??[])??[],c=e=>s(o.get(e.land??-1)).filter(({join:t})=>t?.a.id===e.id||t?.b.id===e.id),l=null,u=(e,t,n,i)=>Math.max(1,_4(r,e,i.map(e=>({x:e.x*n,y:t+e.y*n,z:e.z*n})))),d=(n,r,i,a,o,s)=>{let c=r(),[l,d]=[mB(c),hB(c.root)],f=new rc;f.name=n,f.position.set(i.x*e.spotSpread,a,i.z*e.spotSpread),f.add(c.root),t.add(f);let p={holder:f,model:c,again:r,covered:[],size:o,box:l,widest:u(f.position,a,o,d),shade:i8(c.root,f.position,o),sinceShade:-e.popSeconds,oldShade:[],casts:new Map,phase:s,move:{since:0,from:uB,overshoot:wz,beat:null,sinceBeat:1/0,again:!1,hit:null,idle:1,sinceCheer:1/0},perk:0,perked:0,share:1,joining:null,spot:null,onIsland:!1,work:null,residents:vB(c),sinceRise:0,rising:[],before:null,sinceCross:1/0,back:!1,join:null,shores:[]};return T6(c.root,gB(p),c.residents),p},f=e=>{t.remove(e.holder),g7(e.model.root),_B(e,[],[...e.casts.keys()])},p=({sinceShade:e})=>Math.min(1,Math.max(0,e/sB)),m=e=>[[e.shade,p(e)],...e.oldShade.map(([t,n])=>[t,n*(1-p(e))])],h=(e,t)=>{e.sinceShade>=sB||(e.sinceShade+=t,e.sinceShade<=0||(s8(...m(e)),e.sinceShade>=sB&&(e.oldShade=[])))},g=e=>{let t=i.get(e.id),n=t??d(`spot-${e.id}`,()=>vI(e),e,e.id*cB,e.size,e.id);if(n.shores=[vz(e)],n.spot=e,i.set(e.id,n),!t){_B(n,[n.model.root]),x(n.move,uB);return}let r=vI(e),a=mB(r);n.widest=u(n.holder.position,n.holder.position.y,n.size,hB(r.root)),x(n.move,S(n,a)),n.holder.remove(n.model.root),g7(n.model.root),n.oldShade=m(n),n.shade=i8(r.root,n.holder.position,n.size),n.sinceShade=0,T6(r.root,gB(n),r.residents),_B(n,[r.root],[n.model.root]),n.model=r,n.box=a,n.holder.add(r.root),n.residents=vB(r)},_=()=>[...i.values(),...a.values()],v=()=>_().flatMap(e=>e.before?[e,e.before.view]:[e]),y=t=>t.since<e.popSeconds,b=e=>!y(e)&&e.beat!==`bob`,x=(e,t,n=O(e))=>{e.overshoot=n||t!==uB&&!b(e)?0:wz,e.since=0,e.from=t},S=(e,t=e?.box)=>{if(!e||!t||b(e.move))return dB;let{holder:n,size:r,box:i}=e,{x:a,y:o}=n.scale;return{tall:o/r*(i.tall/t.tall),wide:a/r*(i.wide/t.wide)}},C=({spot:e,join:t},{id:n})=>e?e.id===n:t?.a.id===n||t?.b.id===n,w=e=>v().filter(t=>t.move===e),T=e=>!e.onIsland||!e.move.hit||C(e,e.move.hit)?1:nB,E=(e,t,n=0)=>{e.beat=t,e.sinceBeat=-n,e.again=!1;for(let t of w(e)){for(let e of t.residents)e.late=0;t.share=T(t)}},D=e=>_().filter(({move:t})=>!e.includes(t)&&(t.beat&&t.beat!==`hop`||y(t))).length,O=(...t)=>D(t)>=e.bounce.crowd,k=(t,n=[t])=>D(n)>=e.bounce.cheers||t.since>0&&y(t)?`bob`:`cheer`,A=(t,n,r=0)=>{let i=[...new Set(t.map(e=>e.joining??e.move))],a=[...i,...t.map(e=>e.move)],o=O(...a),s=t.some(e=>e.rising.length||e.work);for(let c of i)if(c.sinceCheer=-r,c.hit=n,!r&&!o&&!s&&b(c)&&c.beat!==`cheer`&&x(c,dB,!1),c.beat){c.again=!0;for(let r of t)(r.joining??r.move)===c&&(!r.onIsland||C(r,n))&&(r.perk=Math.min(tB,r.perk+e.bounce.perk))}else E(c,k(c,a),r)},j=(e,t)=>{if(e.sinceBeat+=t,!e.beat)return;let n=e.sinceBeat-rN[e.beat].seconds-Math.max(0,...w(e).flatMap(e=>e.residents.map(e=>e.late)));n<0||E(e,e.again?e.beat===`hop`?k(e):`bob`:null,-n)},M=e=>{let{joining:t,move:n}=e;!t||n.beat||y(n)||y(t)||t.beat&&t.sinceBeat>.034||(t.idle=Math.min(t.idle,n.idle),e.move=t,e.joining=null,e.onIsland=!0,e.share=T(e))},N=t=>{for(let n of[i.get(t.id)??c(t)].flat()){let t=n.joining??n.move;n.model.cross||t.beat||t.sinceBeat<e.bounce.neighbourRest||O(t)||(t.hit=null,E(t,`hop`))}},P=(e,t,n=0)=>{let r=s(e).filter(e=>e.model.cross&&e.join);if(!r.length)return;let i=({join:e})=>Math.min(yB(t,e.a),yB(t,e.b)),a=r.reduce((e,t)=>i(t)<i(e)?t:e);a.sinceCross<0||xP(a.sinceCross)!==null||(a.sinceCross=-n,a.back=yB(t,a.join.b)<yB(t,a.join.a))},F=e=>[...e.spots.flatMap(e=>i.get(e.id)??[]),...s(e)],ee=(e,{holder:t,size:n},r)=>{e.root.updateMatrixWorld(!0);let i=new es().makeScale(n,n,n).setPosition(t.position),a=new Set(e.residents),o=s=>{if(!(a.has(s)||s===e.crosser)){if(s instanceof dd){let a=new es().copy(e.root.matrixWorld).invert().multiply(s.matrixWorld),o=vL(s.geometry,r,i.clone().multiply(a),t.position.y+($-.01)*n);o&&(s.geometry.dispose(),s.geometry=o)}s.children.forEach(o)}};o(e.root)},te=(t,i,s)=>{let{size:c,middle:l,from:u,joins:f,room:p}=bz(i,n,r),m=({x:t,z:n})=>u({x:t/e.spotSpread,z:n/e.spotSpread}),h=F(t),{shore:g}=Sz(i,n,r),v=lL(g),y={root:new rc().add(v),residents:[],voice:null,replaces:!1},x=d(`join-${a.size}`,()=>y,l,-.02-a.size*cB,c,s.id);Object.assign(x,{join:i,onIsland:!0,shores:Cz(i,n,r)}),x.move.since=1/0,a.set(i,x),o.set(t.id,t);let S=u(s),{move:C}=x;C.hit=s,E(C,O(C,...h.map(e=>e.move))||h.some(e=>!b(e.move))?`bob`:`cheer`),C.sinceCheer=0;for(let e of h){if(e.work=null,e.model.cross||(e.joining=C,M(e),e.move!==C))continue;let t=m(e.holder.position);for(let n of e.residents){let{x:r,z:i}=n.body.position;n.late=mL({x:t.x+r*e.size/c,z:t.z+i*e.size/c},S)}}P(t,s,oB);let w=({holder:e})=>e.position.y-x.holder.position.y,T=(e,t)=>{let n=m(e.holder.position),r=e.size/c;return t.map(t=>new U(n.x+t.x*r,t.y*r+w(e),n.z+t.z*r))},D=gL(v,S),k=hL(g,S);D(0),x.model.update=e=>{x.sinceRise>=k||(x.sinceRise+=e,D(x.sinceRise),x.sinceRise>=k&&_B(x,[v]))},x.work=(function*(){let a=h.flatMap(e=>(e.model.streams??[]).map(t=>({v:e,own:t,now:{...t,path:T(e,t.path),halves:t.halves.map(t=>t*e.size/c),lake:t.lake*e.size/c}}))),o=n.filter(e=>!t.spots.includes(e)).map(e=>({...u(e),r:rD(4)*e.size/c})),s={shore:g,standing:h.map(e=>({...m(e.holder.position),model:e.model.root,size:e.size/c})),old:h.filter(e=>!e.model.cross).flatMap(e=>e.shores.map(t=>({...m(t),r:t.r/c,lift:e.join?.kind===`island`?0:w(e)}))),arches:f.filter(e=>e.kind===`link`).flatMap(e=>{let t=yz(e,n,r),{water:i,middle:a,half:o}=tF(t.span,t.others,t.room),[s,l]=[t.size/c,u(t.middle)];return i?[{middle:{x:l.x+a.x*s,z:l.z+a.z*s},half:{x:o.x*s,z:o.z*s}}]:[]}),springs:h.flatMap((e,t)=>e.spot?.character===`wild`?[{on:t,path:T(e,iI(e.spot.variant))}]:[]),streams:a.map(({now:e})=>e),places:o,others:[...o,..._().filter(e=>e!==x&&!h.includes(e)).flatMap(e=>e.shores.map(e=>({...m(e),r:e.r/c})))],room:p,seed:i.a.variant};do yield;while(x.sinceRise<k||h.some(e=>e.rising.length));let{chart:l,plans:d}=yield*az(s);yield;for(let e of h){let t=e.join?.kind===`island`&&e.model.root.getObjectByName(`ground`);t&&(_B(e,[],[t]),g7(t.removeFromParent()));let n=e=>yD(oL(g,m(e)))*c+x.holder.position.y;ee(e.model,e,n),e.covered.push(n),yield}let b=d.map(({old:e})=>e?.ran()??0),S=d.map(e=>cz(s,e));for(let{v:e,own:t,now:n}of a)d.some(({old:e})=>e===n)&&(e.model.streams=e.model.streams?.filter(e=>e!==t),g7(t.drawn.removeFromParent()));for(let{stream:e}of S)T6(e.drawn,gB(x)),y.root.add(e.drawn);y.streams=S.filter((e,t)=>d[t].course).map(e=>e.stream),y.update=e=>S.forEach(t=>t.update(e)),y.moment=()=>S.flatMap(e=>e.moment()),yield;let C=hz(s,l,[...s.streams,...S.map(e=>e.stream)]),E=C?.();if(x.again=()=>{let e=new rc;v.parent&&e.add(lL(g));let t=d.map((e,t)=>cz(s,e.old?{...e,old:{...e.old,ran:()=>b[t]}}:e));return t.forEach(({stream:t},n)=>S[n].stream.drawn.parent&&e.add(t.drawn)),C&&e.add(C()),{root:e,residents:[],voice:null,moves:t.map(e=>e.water),update:e=>t.forEach(t=>t.update(e)),moment:gz(t)}},hI(y),!E)return;hI({root:E,residents:[]}),x.shade=i8(E,x.holder.position,c),x.sinceShade=-e.popSeconds,T6(E,gB(x)),_B(x,[E]),y.root.add(E);let D=0,O=t=>{D+=t,E.scale.y=Tz(Math.min(D,e.popSeconds),0)};O(0),y.update=t=>{S.forEach(e=>e.update(t)),D<e.popSeconds&&O(t)}})()},ne=(t,s,l)=>{let{a:p,b:h}=s,{size:g,middle:_,span:v,others:y,room:x}=yz(s,n,r),C=d(`join-${a.size}`,()=>bI(s,v,y,x),_,-.02-a.size*cB,g,p.id),w=C.model,{streams:T=[]}=w;C.again=()=>{let e=bI(s,v,y,x);return e.streams?.forEach(({drawn:e},t)=>T[t].drawn.parent||e.removeFromParent()),e},C.move.since=1/0,C.join=s,C.shores=Cz(s,n,r),a.set(s,C),o.set(t.id,t);let D=({x:e,z:t})=>{let n=(e*v.x+t*v.z)/(v.x**2+v.z**2);return Math.min(1,Math.max(-1,l===h?-n:n))},k=t=>Math.max(0,(D(t.position)+iB)/1.55)*e.joinSpreadSeconds,j=[l,l===p?h:p].map(e=>i.get(e.id)),[M,N]=j.map(e=>S(e));C.rising=w.root.children.filter(e=>e!==w.crosser).map(e=>{let t=D(e.position),n=!w.replaces||Math.abs(t)<=iB?uB:t<0?M:N,r=e.position.y>0,{x:i,y:a,z:o}=e.position,s=C.holder.position,c=u({x:s.x+i*g,z:s.z+o*g},s.y+a*g,g,hB(e));return{piece:e,size:e.scale.x,from:n,widest:c,stands:r,far:n!==uB&&t>0,late:k(e)+(r&&n===uB?aB:0)}});let ee=Math.min(...C.rising.flatMap(e=>e.far?e.late:[])),te=!O(C.move)&&j.every(e=>!e||b(e.move));E(C.move,te?`cheer`:`bob`,rB),C.move.sinceCheer=-.2;for(let e of C.residents)e.late=k(e.body);for(let e of[p,h]){let t=i.get(e.id);t&&w.replaces&&(C.oldShade.push(...m(t)),t.sinceShade=1/0,e!==l&&ee<1/0?C.before={view:t,until:ee}:f(t),i.delete(e.id))}let ne=i.get(l.id)??c(l).find(e=>e!==C&&!e.model.cross);ne&&A([ne],l);for(let n of F(t))n!==C&&n!==ne&&!n.model.cross&&A([n],l,e.joinSpreadSeconds);re(C),P(t,l,oB)},re=e=>{e.before&&e.sinceRise>=e.before.until&&(f(e.before.view),e.before=null);for(let{piece:t,size:n,from:r,widest:i,late:a,far:o,stands:s}of e.rising){let c=e.sinceRise-a;if(t.visible=c>=0||r!==uB&&!(o&&e.before),t.visible&&!e.casts.has(t)&&_B(e,[t]),s&&r===uB)t.scale.setScalar(n*Tz(c));else{let{tall:e,wide:a}=fB(r,c);pB(t,n,{tall:e,wide:Math.min(i,Math.max(1,a))})}}e.sinceRise>oB&&(e.rising=[])};return{standing:()=>v().map(e=>e.holder),partsOf(e){let t=o.get(e.land??-1),n=t?F(t):[i.get(e.id)??[]].flat();return!n.length||n.some(e=>e.work||e.joining||e.before||e.rising.length||y(e.move))?null:n.map(e=>({holder:e.holder,full:e.model,again:()=>{let t=e.again();for(let n of e.covered)ee(t,e,n);return t},letShade:t=>T6(t,gB(e)),places:e.spot?[e.spot]:e.join&&e.join.kind!==`island`?[e.join.a,e.join.b]:t.spots}))},shores:()=>l??=_().flatMap(e=>e.shores),leavingFrom(t){let n=c(t).find(e=>e.model.runway);if(!n)return{x:t.x*e.spotSpread,z:t.z*e.spotSpread};let{x:r,z:i}=n.model.runway;return{x:n.holder.position.x+r*n.size,z:n.holder.position.z+i*n.size}},react(e){let{spot:t}=e;if(e.kind!==`cheered`&&(l=null),e.kind===`grew`&&g(t),e.kind===`joined`&&(e.join.kind===`island`?te:ne)(e.land,e.join,t),e.kind===`cheered`){let n=i.get(t.id),r=e.land?F(e.land):n?[n]:[];A(r.filter(e=>!e.model.cross),t),e.land&&P(e.land,t),e.beside.forEach(N)}return(i.get(t.id)??c(t)[0])?.model.voice??null},update(t,n,r){let i=v();for(let e of new Set(i.map(e=>e.move))){e.since+=t,e.sinceCheer+=t,j(e,t);let n=e.beat!==null&&e.sinceBeat>=0;e.idle=Math.min(1,Math.max(0,e.idle+(n?-1:1)*t/Ez))}for(let a of i){a.joining&&M(a);let{move:i}=a,o=fB(i.from,i.since,i.overshoot),s=lB(i.beat===`bob`?nN(i.sinceBeat):1),c=a.rising.length?1:a.widest;if(pB(a.holder,a.size,{tall:o.tall*s.tall,wide:a.onIsland?1:Math.min(c,o.wide*s.wide)}),r&&a.model.feel){let{x:t,z:n}=r(a.holder.position.x/e.oceanRadius,a.holder.position.z/e.oceanRadius);a.model.feel(Math.hypot(t,n))}a.model.update?.(t,i.sinceCheer),h(a,t),a.sinceCross+=t;let l=xP(a.sinceCross);a.model.cross?.(l!==null&&a.back?1-l:l),a.rising.length&&(a.sinceRise+=t,re(a));for(let e=0;a.work&&e<Math.ceil(t*60-.01);e++)a.work.next().done&&(a.work=null);let u=!a.rising.length;a.perk=u?Math.max(0,a.perk-tB*t/e.bounce.perkSeconds):0,a.perked+=(a.perk-a.perked)*(1-Math.exp(-t*eB)),a.residents.forEach(({body:e,y:t,turn:r,size:o,late:s},c)=>{let l=TM(n,a.phase+c*.7),d=i.beat&&rN[i.beat].pose(i.sinceBeat-s);e.position.y=t+l.y*i.idle+(d?.y??0)*a.share,e.rotation.y=r+l.turn*i.idle,u&&e.scale.setScalar(o*(1+a.perked))})}}}}(Qe.scene,Ot.spots,Ze),Bt=function(t){let n=new Float32Array(800),r=new Float32Array(800),i=0,a=(e,t,i,a)=>{r[e]+=((t-n[e])*yx-r[e]*bx)*a,r[e+1]+=((i-n[e+1])*yx-r[e+1]*bx)*a;let o=Math.min(1,xx/(Math.sqrt(r[e]*r[e]+r[e+1]*r[e+1])||1));for(let t=e;t<e+2;t++)r[t]*=o,n[t]+=r[t]*a,Ex[t]=e_.toHalfFloat(n[t])};return{leanAt(e,t){let[r,i]=[t5(e),t5(t)],[a,o]=[Math.floor(r),Math.floor(i)],s=e=>{let t=t=>n[(t*gx+a)*2+e]*(a+1-r)+n[(t*gx+a+1)*2+e]*(r-a);return t(o)*(o+1-i)+t(o+1)*(i-o)};return{x:s(0),z:s(1)}},update(r){let o=Math.min(r,vx);i+=o;for(let r=0;r<n.length;r+=2){let n=e5(r/2%gx),s=e5(Math.floor(r/2/gx)),c=t(n/e.oceanRadius,s/e.oceanRadius),l=Sx*Math.sin(i*wx[0].speed+n*wx[0].x+s*wx[0].z),u=Sx*Math.sin(i*wx[1].speed+n*wx[1].x+s*wx[1].z),d=Math.sqrt(c.x*c.x+c.z*c.z),f=n5(d)/(d||1)+l+u,p=(l-u)*Cx;a(r,c.x*f-c.z*p,c.z*f+c.x*p,o)}Tx.needsUpdate=!0}}}(kt.at),Vt=function(t,n){let{dropsEvery:r,ringRoom:i,ringEvery:a,drops:o,fewDrops:s,dabSpeed:c}=e.splashes,l=dE(new cm(1,.055,6,36).rotateX(Math.PI/2),n),u=dE(d7(.16),n*o);for(let e of[l,u])e.count=0,e.frustumCulled=!1,t.add(e);let d=[],f=[],p=[],m=0,h=new nc,[g,_,v]=[new G(J.sea.ring),new G(bw),new G];l.setColorAt(0,g);let y=()=>{f.forEach((e,t)=>{let n=1-(e.age/cE)**3,r=e.r+e.age*lE;h.position.set(e.x,uE*n,e.z),h.scale.set(r,n,r),h.updateMatrix(),l.setMatrixAt(t,h.matrix),l.setColorAt(t,v.lerpColors(g,_,e.age/cE))}),l.count=f.length,l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0},b=()=>{let e=0;for(let t of d){let n=1-t.age/oE;for(let r=0;r<t.drops;r++){let i=t.turn+r/t.drops*t.arc,a=t.from+t.age*(1.5+r%3*.5)*t.speed,o=(4.2+r%4*.7)*t.speed;h.position.set(t.x+Math.cos(i)*a,.2+o*t.age-sE*t.age**2/2,t.z+Math.sin(i)*a),h.scale.setScalar(n),h.updateMatrix(),u.setMatrixAt(e++,h.matrix)}}u.count=e,u.instanceMatrix.needsUpdate=!0},x=e=>{d.length>=n&&d.shift(),d.push({...e,age:0})},S=(e,t,n=.3)=>x({x:e,z:t,turn:.9+.4*Math.sin(m++*2.4),drops:s,arc:2.8,from:n,speed:c});return{splash(e,t){d.some(n=>n.x===e&&n.z===t&&n.age>0&&n.age<r)||x({x:e,z:t,turn:e+t,drops:d.length?s:o,arc:Math.PI*2,from:.9,speed:1})},dab:S,ring(e,t,r=.3,a=!1){if(p.some(n=>Math.hypot(n.x-e,n.z-t)<i)){a&&S(e,t,r);return}f.length>=n&&f.shift();let o={x:e,z:t,r,age:0};f.push(o),p.push(o)},update(e){if(p.length||l.count){for(let t of p)t.age+=e;p=p.filter(e=>e.age<a),f=f.filter(e=>e.age<cE),y()}if(d.length||u.count){for(let t of d)t.age+=e;d=d.filter(e=>e.age<oE),b()}},activeCount:()=>d.length+f.length}}(Qe.scene,e.maxEffects),Ht=function(t,{sea:n,heightAt:r=()=>0,windAt:i=()=>({x:0,z:0}),clock:a=()=>performance.now(),toysGiveWay:o=()=>!0,heard:s=()=>{},limit:c=e.visitors}={}){let l=n&&n.wide!==n.deep?yX(n):vX,u={birds:e.visitorSeconds.birds,plane:e.visitorSeconds.plane,flock:e.flockSeconds},d={birds:nG(c.most),boat:TU(c.most),plane:SG(c.most),ducks:pW(c.most),flock:oG(l.many),fish:CK.fish(c.most),turtle:CK.turtle(c.most),seal:CK.seal(c.most),whale:CK.whale(c.most)},f=Object.values(d).flatMap(e=>e.parts);t.add(...f);let p=[],m=1/0,h=!1,g=[],_=[],v={land:[],reach:1},y=1/0,b=null;for(let e of Object.values(hW))gY(e,{x:0,z:0},1,1,[{x:0,z:0,r:1.5}]);let x=Object.fromEntries(Object.keys(nX).map(e=>[e,-1])),S=e=>e.route(Math.min(1,e.age/e.seconds)),C=e=>hW[e.kind].bodies.map(({behind:t})=>e.route(EO((e.age-t)/e.seconds,0,1))),w=e=>[...p,...g].filter(t=>t.kind===e).length,T=()=>m<c.restSeconds,E=()=>T()||p.length+g.length+ +!!b>=c.most,D=e=>p.filter(iX).filter(t=>t!==e).map(cX),O=(e,t)=>{let n=e=>{let{x:n,z:r}=S(e);return Math.hypot(n-t.x,r-t.z)},r=p.filter(t=>t.kind===e),i=r.length?r:p.filter(t=>iX(t)===rX(e)),a=(i.length?i:p).filter(e=>e.sinceAnswer>eX);if(!a.length)return;let o=a.reduce((e,t)=>n(t)<n(e)?t:e);o.sinceAnswer=0,s(o.kind===`flock`?`birds`:o.kind)},k=e=>{let t=p.filter(t=>t.kind===e).map(e=>e.look),n=Array.from({length:nX[e]},(t,n)=>(x[e]+1+n)%nX[e]);return x[e]=n.find(e=>!t.includes(e))??n[0]},A=(e,t)=>{let n=rX(e)?hW[e].bodies.map(_k):aX(e)?[_k()]:[];p.push({kind:e,...t,sincePlanned:0,look:k(e),age:0,clock:0,sinceAnswer:1/0,floats:n,rides:n.map(e=>e.ride)}),s(e)},j=(e,t,n,r)=>{if(b&&e!==`flock`)return!1;let i=p.filter(e=>!iX(e)).map(e=>({...e,behind:d[e.kind].behind})),a=u[e],o=l[e](t,n,r).find(t=>iq({...t,seconds:a,age:0,behind:d[e].behind},i));return o&&A(e,{...o,seconds:a,timetable:null}),!!o},M=(e,t,n,r)=>b||N(e,t,n,r)?!1:(A(e,{route:mq(e,t),seconds:fq[e].seconds,size:n,timetable:null}),!0),N=(e,t,n,r)=>r.some(r=>Math.hypot(r.x-t.x,r.z-t.z)<r.r+hX(e)*n*.8),P=t=>y<e.visitorWaits.calm&&t<e.visitorWaits.most,F=()=>{let[e]=g;if(!e||P(e.since))return;let{kind:t,from:r,size:i,reach:o,land:s}=e;if(!rX(t)){g.shift(),(aX(t)?M(t,r,i,s):j(t,r,i,o))||O(t,r);return}e.search??=hY(hW[t],r,i,o,s,D,n);let c=a()+sX;do{let{done:n,value:a}=e.search.next();if(n){g.shift(),a&&te(t,a)?A(t,a):l.instead&&j(`birds`,r,i,o)||O(t,r);return}}while(a()<c)},ee=(e=0)=>p.flatMap(t=>iX(t)?fX(t,e):oX(t)?mX(t,e):[]),te=(e,t)=>!l.instead||o(n=>[...ee(n),...fX({kind:e,...t,age:0,sincePlanned:0},n)],t.seconds),ne=()=>{for(;_.length;){let e=_.shift(),t=cX(e);if(!p.includes(e)||!yY(t,v.land))continue;let r=C(e);return Object.assign(e,wY(hW[e.kind],t,v.reach,v.land,D(e),n),{sincePlanned:0}),C(e).forEach((t,n)=>e.floats[n].shifted(t.y-r[n].y)),!0}return!1},re=t=>{if(!b)return!1;b.left-=t;let n=!T()&&p.length<c.most&&y>=e.flockWaits.calm&&j(`flock`,b.from,b.reach,b.reach);return(n||b.left<=0)&&(b=null),n},ie=(e,t)=>{for(let t of g)Object.assign(t,{land:e,search:null});v={land:e,reach:t},_=p.filter(iX)};return{count:w,where:e=>p.filter(t=>t.kind===e).map(S),hulls:ee,floating:()=>p.flatMap(e=>{if(oX(e)){let{x:t,y:n,z:r}=S(e),i=hX(e.kind)*e.size*gX*ek(EO(1+n/pX,0,1));return i?{x:t,z:r,r:i,up:i*uX+Math.max(0,n)}:[]}if(!iX(e))return[];let{bodies:t}=hW[e.kind];return C(e).flatMap(({x:n,y:r,z:i},a)=>{let o=wH(e.age-t[a].behind,e.seconds)*e.size*t[a].within;return o?{x:n,z:i,r:o*lX,up:o*uX+Math.max(0,r)}:[]})}),free:()=>!E(),answer:e=>O(`fish`,e),send(e,t,n,r,i=[]){if(!E()){if(rX(e)||P(0))return g.push({kind:e,since:0,from:t,size:n,reach:r,land:i,search:null}),`sent`;if(aX(e)?M(e,t,n,i):j(e,t,n,r))return`sent`}return O(e,t),`answered`},flock(t,n){g.length=0,p=p.filter(e=>e.age>tX),b={from:t,reach:n,left:e.flockWaits.most},re(0)||O(`flock`,t)},landRose(e,t){ie(e,t);for(let t of p.filter(oX))N(t.kind,t.route(.5),t.size,e)&&(t.age=hq(t.kind,t.age));y=0},goRound:ie,update(e){y+=e,m+=e;for(let t of g)t.since+=e;ne()||F(),re(e);let t=p.length>0;for(let t of p)t.clock+=e,t.sincePlanned+=e,t.age=t.timetable?xq(t,t.sincePlanned):t.age+e,t.sinceAnswer+=e,oX(t)&&t.floats[0].update(e,S(t),hX(t.kind)*t.size,r,i),iX(t)&&C(t).forEach((n,a)=>t.floats[a].update(e,n,hW[t.kind].bodies[a].within*t.size,r,i));if(p=p.filter(e=>e.age<e.seconds+Math.max(...d[e.kind].behind)),t&&!p.length&&(m=0),p.length||h){h=p.length>0;for(let e of f)e.count=0;for(let e of p)d[e.kind].draw(e);for(let e of f)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}}}(Qe.scene,{sea:Ze,heightAt:jt.heightAt,windAt:kt.at,toysGiveWay:At.toysGiveWay,heard:e=>e===`flock`?qt.flock():qt.visit(e)}),Ut=function({seed:e,most:t,mayRise:n,mayCome:r}){let i=g(e),a=[],o=[],s=0,c=0,l=e=>{let t=[],n;return{order(){return t.length||(t=e.map(e=>({kind:e,by:i()})).sort((e,t)=>e.by-t.by).map(({kind:e})=>e),t[0]===n&&t.length>1&&t.push(t.shift())),[...t,...e.filter(e=>!t.includes(e)&&e!==n)]},took(e){t=t.filter(t=>t!==e),n=e}}},[u,d]=[l(ze),l(Be)],f=()=>o=a.filter(e=>!e.sinks),p=(e,t,n)=>e.filter(e=>aw(e,t)<e.r+n),m=(e,t,n)=>n.every(n=>aw(n,e)>=n.r+t),h=(e,t,{seen:n})=>n.has(e)&&qe.every(r=>n.has(Je(e,r,t))),_=(e,t,n,{seen:r})=>{let i=qe.map(n=>Je(e,n,t+Ie)).map(e=>({...e,seen:r.has(e)})),a=e=>i.map(t=>t.seen&&m(t,e,n)),o=e=>e.filter((t,n)=>t!==e[(n+1)%Ge]).length<=2,s=a(Ie);return s.some(e=>e)&&o(s)&&o(a(Ve))},v=(e,t,n,r,i)=>{let o=n+t+3*Ie,s=p(r.land,e,o),c=[...s,...p(r.busy??[],e,o),...p(a,e,o)];for(let a of Ye(e,n))if(m(a,t+He,c)&&h(a,t,r)&&(!i||_(a,t,s,r)))return a;return null},y=(e,t)=>v(e,Math.min(...Object.values(Ae)),Me,t,!0),b=(e,t)=>{if(!y(e,t))return null;for(let r of u.order()){let o=Ae[r],c=v(e,o,Me,t,!0);if(!c)continue;if(!n())return null;u.took(r);let l={id:s++,kind:r,...c,r:o,variant:i(),up:0,sinks:!1};return a=[...a.filter(e=>t.seen.has(e)),l],f(),l}return null},x=(e,t)=>{let{x:n,z:r,wide:i,deep:o}=t.seen.area,s=[...t.land,...t.busy??[],...a],[c,l]=[null,je.whale+He];for(let a=r-o;a<=r+o;a+=Ke)for(let r=n-i;r<=n+i;r+=Ke){let n={x:r,z:a};if(aw(n,e)<Pe)continue;let i=s.reduce((e,t)=>Math.min(e,aw(t,n)-t.r),1/0);i>=l&&h(n,je.whale,t)&&([c,l]=[n,i+1e-9])}return c},S=(e,t,n)=>{if(n&&c>=Fe-1){let r=x(e,t);if(r)return c=0,{kind:`comes`,animal:`whale`,at:{...r,r:je.whale},thing:n}}for(let r of d.order()){let i=je[r],a=v(e,i,Ne,t,!1);if(a)return c++,d.took(r),{kind:`comes`,animal:r,at:{...a,r:i},thing:n}}return null};return{get things(){return a},get standing(){return o},press(e,n){if(!m(e,ke,n.land)&&!o.some(t=>aw(t,e)<=t.r))return null;let i=o.filter(e=>n.seen.has(e)),s=i.length?i.reduce((t,n)=>aw(n,e)-n.r<aw(t,e)-t.r?n:t):null;if(s&&aw(s,e)<=Ne)return s.up===1&&r()&&S(e,n,s)||{kind:`nodded`,thing:s};if(s&&i.length>=t)return{kind:`nodded`,thing:s};if(a.some(e=>e.up<1||e.sinks))return{kind:`nothing`};let c=b(e,n);return c?{kind:`rose`,thing:c}:y(e,{...n,busy:[]})?{kind:`nothing`}:r()?S(e,n,null):null},landRose(e){let t=o.filter(t=>!m(t,t.r,e));for(let e of t)e.sinks=!0;t.length&&f()},update(e){for(let t of a)t.up=t.sinks?Math.max(0,t.up-e/Re):Math.min(1,t.up+e/Le);a.some(e=>e.sinks&&!e.up)&&(a=a.filter(e=>!e.sinks||e.up))}}}({seed:Math.floor(Math.random()*2**32),most:e.seaLife.most[Ze.wide===Ze.deep?`keyboard`:`phone`],mayRise:Dt,mayCome:Ht.free}),Wt=function(t,n,{heightAt:r,toys:i}){let a=[],[o,s,c,l]=[new U,new io,new io,new io],u=e=>{let n=new rc;n.name=e.kind,n.position.set(e.x*nj,0,e.z*nj);let r=tj(e.kind,e.variant).map(e=>(n.add(e.mesh),e.mesh.position.set(e.x,e.y,e.z),{...e,float:_k(),tip:{x:0,z:0},speed:{x:0,z:0}}));return n.updateMatrixWorld(!0),t.add(n),{thing:e,root:n,parts:r,cast:rb(n),casts:!1}},d=(e,t)=>{t!==e.casts&&lb(t?[e.cast]:[],t?[]:[e.cast]),e.casts=t},f=t=>{let n={x:0,z:0};for(let r of i){let[i,a]=[t.x-r.x*rj,t.z-r.z*rj],o=Math.hypot(i,a)||1;o>t.r+e.toys.radius*rj+dj||(n.x+=i/o*fj,n.z+=a/o*fj)}return n},p=(e,t,n)=>{o.copy(mj).applyQuaternion(e.float.ride.lean);for(let r of[`x`,`z`]){let i=(o[r]*uj+n[r])*e.nods;e.speed[r]+=((i-e.tip[r])*oj**2-e.speed[r]*2*sj*oj)*t,e.tip[r]+=e.speed[r]*t}let r=Math.hypot(e.tip.x,e.tip.z),i=r>1e-6?lj*Math.tanh(r/lj)/r:1;return c.setFromUnitVectors(mj,o.set(e.tip.x*i,1,e.tip.z*i).normalize())};return{standing:()=>a.filter(e=>!e.thing.sinks).map(e=>e.root),nod(e){let t=a.find(t=>t.thing===e);for(let e of t?.parts??[])e.speed.z>=-.05&&e.tip.z<.1&&(e.speed.z=Math.max(e.speed.z,cj*e.nods))},update(e){if(a.length||n.things.length){for(let e of a)n.things.includes(e.thing)||(d(e,!1),t.remove(e.root),g7(e.root));a=[...a.filter(e=>n.things.includes(e.thing)),...n.things.filter(e=>!a.some(t=>t.thing===e)).map(u)]}for(let t of a){let{thing:n,root:i,parts:a}=t,o=ek(n.up);d(t,o>.5),i.position.y=(o-1)*ij,i.scale.setScalar(aj+.30000000000000004*o);let c=f(n);for(let t of a){let[n,a]=[i.position.x+t.x,i.position.z+t.z];t.float.update(e,{x:n,y:0,z:a,turn:0,bank:0},t.within,r,pj),t.mesh.position.set(t.x,t.y+t.float.ride.lift*t.rides,t.z),s.slerpQuaternions(l,t.float.ride.lean,t.rides),t.mesh.quaternion.copy(p(t,e,c)).multiply(s)}}}}}(Qe.scene,Ut,{heightAt:jt.heightAt,toys:At.toys}),Gt=function(t){let n=C4(t),r={area:{x:0,z:0,wide:t.wide+rj-1,deep:t.deep+rj-1},has:({x:e,z:t})=>n.room(e/rj,t/rj)>=0},i=hj(e=>e.map(gj));return{inWay:hj((e,t)=>t.length?[...e,...t.map(({x:e,z:t,r:n})=>({x:e*nj,z:t*nj,r:n*nj}))]:e),land:i,forToys:hj(e=>e.map(_j)),around(t,n,a,o){let s=o(0).length?Array.from({length:yj/bj},(e,t)=>o(t*bj)).flat():[];return{land:[...i(t),...n.filter(e=>e.stage<4).map(e=>({x:e.x,z:e.z,r:rD(4)*e.size/nj}))],busy:[...a.map(({x:t,z:n})=>({x:t,z:n,r:e.toys.radius})),...s].map(vj),seen:r}}}}(Ze),Kt=function(){let t=[],n=-1/0;return{press(r,i){if(t=[...t.filter(t=>i-t.at<=e.palmSeconds),{place:r,at:i}],t.length<e.palmKeys||i-n<e.palmGapSeconds)return null;n=i;let a=e=>t.reduce((t,n)=>t+e(n.place),0)/t.length;return{u:a(e=>e.u),v:a(e=>e.v)}}}}(),qt=function(t=()=>new AudioContext,n=Math.floor(Math.random()*2**32),r=h){let i=null,a,o,s=!1,c=fe(n),l=null,u=!1,d=[],f=new Map,p=[],m,g,y=null,b=()=>s?0:e.masterVolume,x=()=>{let n=t();a=n.createGain(),a.gain.value=b(),a.connect(n.destination),o=n.createDynamicsCompressor(),o.threshold.value=-20,o.knee.value=12,o.ratio.value=16,o.attack.value=.003,o.release.value=.2,o.connect(a);let r=e=>{let t=n.createBuffer(1,e.length,n.sampleRate);return t.getChannelData(0).set(e),t};m=r(_e(ut*n.sampleRate)),g=r(ve(e.clouds.rainSeconds*n.sampleRate,n.sampleRate)),i=n},S=async e=>{l||u||(u=!0,l=await r(e).catch(()=>null),u=!1)},C=async e=>{e.state!==`running`&&await e.resume()},w=e=>(p=p.filter(t=>t>e.currentTime-1)).length,T=e=>d=d.filter(t=>t.ends>e.currentTime),E=e=>T(e).filter(t=>t.kind===`note`&&t.matters>e.currentTime).length,D=(t,n,r=e.callGapSeconds)=>t.currentTime-(f.get(n)??-1/0)<r||E(t)>=e.maxVoices||w(t)>e.calmNotes&&t.currentTime-Math.max(-1/0,...f.values())<e.mashingCallGapSeconds?!1:(f.set(n,t.currentTime),!0),O=e=>d.filter(t=>t.starts<=e&&t.ends>e),k=(e,t)=>{e.out.gain.setTargetAtTime(0,t,L),e.ends=t},A=e=>{for(let t of e)t.out.disconnect();d=d.filter(t=>!e.includes(t))},j=(t,n,r,{after:i=0,matters:a=r,midi:s}={})=>{T(t);let c=t.currentTime+i,l=e=>e.matters<=c?-1:ye.indexOf(e.kind),u=O(c).sort((e,t)=>l(e)-l(t)),f=u.length+1-e.maxVoices;u.forEach((e,t)=>{(t<f||s!==void 0&&e.midi!==void 0&&v(e.midi,s))&&k(e,c)});let p=t.createGain();p.connect(o),d.push({kind:n,out:p,starts:c,matters:c+a,ends:c+r,midi:s});for(let n of d.filter(e=>e.starts>t.currentTime))O(n.starts).length>e.maxVoices&&A([n]);return p},M=(e,t,n,r,i,a)=>{let o=e.createOscillator();return t.length>1&&o.setPeriodicWave(e.createPeriodicWave(new Float32Array(t.length+1),Float32Array.of(0,...t))),o.frequency.setValueAtTime(n,i),o.connect(r),o.start(i),o.stop(i+a),o},N=(e,t,n,r,i,{after:a=0,starts:o=Ce[n],rings:s=_[n]}={})=>{let{recorded:c,madeUp:u,overtones:d,left:f}=Se[n],p=e.currentTime+a,m=p+s*.75,h=s*1.25,g=e.createGain(),v=i*(l?c:u);if(g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(v,p+o),l||g.gain.exponentialRampToValueAtTime(v*f,m),g.gain.setTargetAtTime(0,m,s*.1),g.connect(t),!l)return void M(e,d,_t(r),g,p,h);let y=l[n].reduce((e,t)=>Math.abs(t.midi-r)<Math.abs(e.midi-r)?t:e),b=e.createBufferSource();b.buffer=y.buffer,b.playbackRate.value=2**((r-y.midi)/12),b.connect(g),b.start(p,y.from),b.stop(p+h)},P=(e,{from:t,sings:n,overtones:r,mouth:i,wobble:a,volume:o},s=0)=>{let l=e.currentTime+s,u=n.at(-1)[0],d=j(e,`extra`,s+u+.1),f=e.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(o,l+dt),f.gain.setValueAtTime(o,l+u*.6),f.gain.linearRampToValueAtTime(1e-4,l+u),f.connect(d);let p=e.createBiquadFilter();p.type=`lowpass`,p.Q.value=2,p.frequency.setValueAtTime(i[0],l),p.frequency.linearRampToValueAtTime(i[1],l+u*.35),p.frequency.linearRampToValueAtTime(i[0],l+u);let m=e.createGain();if(m.connect(p),p.connect(f),a){let t=e.createGain();t.gain.value=a[1]/2,m.gain.value=1-a[1]/2,M(e,[1],a[0],t,l,u),t.connect(m.gain)}let h=c.climb(t,3,e.currentTime),[g,..._]=n.map(([e,t,n])=>({at:e,hz:_t(h[t]+n)})),v=M(e,r,g.hz,m,l,u);for(let{at:e,hz:t}of _)v.frequency.linearRampToValueAtTime(t,l+e)},F=(e,{from:t,apart:n,swell:r,ring:i,volume:a})=>{let o=c.climb(t,4,e.currentTime,!0),s=j(e,`extra`,o.length*n+i);o.forEach((t,o)=>N(e,s,`vibraphone`,t,a,{after:o*n,starts:r,rings:i}))},ee=(e,t,n,r=0)=>{let i=e.createBufferSource();return i.buffer=t,i.connect(n),i.start(e.currentTime+r),i},te=(e,t)=>{let n=e.createBiquadFilter();return n.type=`lowpass`,n.Q.value=.5,n.frequency.setValueAtTime(t,e.currentTime),n},ne=(e,{seconds:t,rise:n,fall:r,mouth:i,volume:a},o=0)=>{let s=e.currentTime+o,c=e.createGain();c.gain.setValueAtTime(1e-4,e.currentTime),c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(a,s+n),c.gain.setValueAtTime(a,s+t-r),c.gain.linearRampToValueAtTime(1e-4,s+t),c.connect(j(e,`extra`,o+t));let l=te(e,i[0]);l.frequency.setValueAtTime(i[0],s),l.frequency.linearRampToValueAtTime(i[1],s+t*.4),l.frequency.linearRampToValueAtTime(i[0],s+t),l.connect(c),ee(e,m,l,o).stop(s+t)},re=e=>{let t=e.createGain();t.gain.setValueAtTime(0,e.currentTime),t.connect(o);let n=te(e,lt);return n.connect(t),ee(e,m,n).loop=!0,{out:t,filter:n,listens:0,volume:0}};return{async unlock(){try{i||x(),S(i),await C(i)}catch{}},wake:()=>void(i&&C(i).catch(()=>{})),pause:()=>void i?.suspend(),setMuted(e){s=e,i&&(a.gain.value=b())},poke(t,n,r=!1){if(!i)return;p.push(i.currentTime);let a=Math.min(1,e.calmNotes/w(i))*(r?e.gentleNote:1),o=i.currentTime;A(d.filter(e=>e.starts>o));for(let{instrument:r,midi:s,after:l,share:u}of c.press(t,o)){let t=r===`vibraphone`;if(!t&&O(o+l).filter(e=>e.kind!==`along`&&e.matters>o+l).length>=e.maxVoices)continue;let c=we+(Ce[r]-we)*a,d=j(i,t?`note`:`along`,_[r],{after:l,matters:t?xe:void 0,midi:s}),f=be*u*a**Te;N(i,d,r,s,f,{after:l,starts:c}),t&&n>1&&N(i,d,r,s+12,f*I*(n-1),{after:l,starts:c})}},call(e){i&&D(i,e)&&P(i,ft[e])},visit(e){let t=ht[e];i&&t&&D(i,e)&&P(i,t,pt)},flock(){i&&D(i,`flock`)&&P(i,gt,pt)},comesUp(){i&&D(i,`up`)&&P(i,mt,pt)},bell(){if(!i||!D(i,`bell`))return;let{from:e,volume:t,below:n,ring:r}=z,[a]=c.climb(e,1,i.currentTime),o=j(i,`extra`,r);N(i,o,`vibraphone`,a,t,{rings:r}),N(i,o,`vibraphone`,a-12,t*n,{rings:r})},join(){i&&D(i,`join`)&&F(i,Ee)},weather(e){if(!i)return;y??=re(i);let t=i.currentTime;if(t<y.listens)return;y.listens=t+ot;let n=Math.min(1,Math.max(0,e)),r=it*(.6+.4*n)*(1-Math.min(1,w(i)/at));y.out.gain.setTargetAtTime(r,t,r<y.volume?st:ct),y.filter.frequency.setTargetAtTime(lt+200*n,t,ct),y.volume=r},rain(){let t=e.clouds.rainSeconds;if(!i||!D(i,`rain`,t))return;let n=j(i,`extra`,t),r=i.createGain();r.gain.value=rt,r.connect(n),ee(i,g,r).playbackRate.value=2**(c.key/12)},puff(){i&&D(i,`puff`,et.seconds)&&ne(i,et)},overflow(){i&&D(i,`overflow`,nt+tt.seconds)&&(F(i,R),ne(i,tt,nt))},activeVoices:()=>i?O(i.currentTime).length:0}}(),Jt=function(t){let n=e.detail,r=0,i=0,a=n.slowest,o=0,s=!1,c=n.settleSeconds,l=0,u=0,d=0,f=e=>{r=e,c=n.settleSeconds,l=0,t(r)};return{get level(){return r},frame(e){if(e>n.pauseSeconds)return;if(c>0){c-=e;return}if(u+=e,d++,u<n.judgeSeconds)return;let t=d/u;t>=n.slowest&&(a=n.slowest),r===0&&(o=t);let p=t<a;l=p?0:l+u,u=0,d=0,p?(s&&(i=r+1),s=!1,r<bX?f(r+1):t<o*n.helps&&(a=t*n.nearly,i=0,f(0))):(s=!1,r>i&&l>=n.tryAfterSeconds&&(f(r-1),s=!0))}}}(t=>{Qe.sunlight.showShadows(t<1),Qe.setSharpness(t>1?e.detail.sharpness:1),Mt.show(t<3),At.ripples.setCells(t>3?e.ripples.fewCells:e.ripples.cells),jt.setCoarse(t>3)}),Yt=function(e,t){if(!new URLSearchParams(t).has(`speed`))return()=>{};let n=document.createElement(`div`);n.style.cssText=`position:fixed;left:max(8px,env(safe-area-inset-left));bottom:8px;z-index:5;pointer-events:none;font:14px system-ui,sans-serif;color:#1d4a63`,e.append(n);let r=0,i=0;return(e,t)=>{r+=e,i++,r<tZ||(n.textContent=`${Math.round(i/r)} fps, detail ${t}`,r=0,i=0)}}(document.body,location.search),Xt=()=>Gt.inWay(zt.shores(),Ut.standing),Zt=1.2,Qt=.5;function $t(t){if(t.kind!==`poke`)return;let n=Ot.poke(t.place),r=t.place.at??cw(t.place,Ze),i=Gt.forToys(Ut.standing.filter(e=>aw(e,r)<=e.r))[0],a=n.length===1&&n[0].kind===`cheered`?Ut.press(r,Gt.around(zt.shores(),Ot.spots,At.toys,Ht.hulls)):null,{x:o,z:s,r:c}={...At.press(t.place,n),...i};jt.pressed(o*e.oceanRadius,s*e.oceanRadius);let l=n[0].kind===`splashed`;Vt.ring(o*e.oceanRadius,s*e.oceanRadius,c*e.oceanRadius,!l&&At.isOpen(o,s,0)),Ft.reveal(o*e.oceanRadius,0,s*e.oceanRadius,Qt),qt.poke(t.place,a?0:n[0].spot.stage,l||a?.kind===`nothing`),a?Dn(a,r):On(n,{x:o,z:s,r:c});let{seen:u}=t.place;Pt.rain([{x:o,z:s},...a?[]:n.map(e=>y4(e.spot))],u&&Ft.touched(...Qe.onScreen(u.x,u.y)))?.answer===`rained`&&qt.rain();let d=Kt.press(t.place,performance.now()/1e3);if(d){let{x:t,z:n}=cw(d,Ze);Ht.flock({x:t*e.spotSpread,z:n*e.spotSpread},1);let r=y4({x:t,z:n});kt.puff(r.x,r.z),qt.puff()}}function Dn(t,n){let r=e.spotSpread;if(t.kind===`nothing`)return;let{thing:i}=t;if(i&&Ft.reveal(i.x*r,Qt,i.z*r),t.kind===`rose`)return Ht.goRound(Xt(),1),qt.comesUp();if(i&&Wt.nod(i),t.kind===`comes`){let[e,n]=[t.at.x*r,t.at.z*r];Ft.reveal(e,Zt,n),Ht.send(t.animal,{x:e,z:n},1,1,Xt())}else Ht.answer({x:n.x*r,z:n.z*r})}function On(t,{x:n,z:r,r:i}){for(let a of t){if(a.kind===`splashed`){Vt.dab(n*e.oceanRadius,r*e.oceanRadius,i*e.oceanRadius);continue}for(let{x:t,z:n}of a.kind===`joined`?[a.join.a,a.join.b]:[a.spot])Ft.reveal(t*e.spotSpread,Zt,n*e.spotSpread);let t=zt.react(a);if(Vt.splash(a.spot.x*e.spotSpread,a.spot.z*e.spotSpread),a.kind===`joined`){let{a:t,b:n}=a.join;Vt.splash((t.x+n.x)/2*e.spotSpread,(t.z+n.z)/2*e.spotSpread),qt.join()}if(a.kind===`cheered`){let e=EY(a.spot,a.land),t=zt.leavingFrom(a.spot);Ft.reveal(t.x,Zt,t.z),Ht.send(e,t,a.spot.size,1,Xt())}else Ut.landRose(Gt.land(zt.shores())),Ht.landRose(Xt(),1);t&&qt.call(t),a.kind!==`grew`&&a.spot.character===`home`&&qt.bell()}}var kn=(e,t)=>{let n=Qe.pointedAt(e,t,[...zt.standing(),...Wt.standing()]);return{...uw(n,Ze),at:n,seen:{x:e,y:t}}},An=new Map;function jn(t,n=``){let r=At.swipe(t),i=e.oceanRadius;if(r&&jt.wake(t.x*i,t.z*i,t.dx*i,t.dz*i,r),t.over===`sea`)return;let a=Math.min(1,t.speed/e.swipe.fullSpeed);kt.follow(t.dx,t.dz,a),In.swiped(),Pt.slide(t.dx,t.dz,a,An.get(n)),Rt.blow(t.x,t.z,t.dx,t.dz,a,t.over)}var Mn=function(t){let n=new Map;return{start(e,t,r,i,a){n.set(e,{x:t,z:r,over:i,seconds:a})},move(r,i,a,o,s){let c=n.get(r);if(!c)return;let[l,u]=[i-c.x,a-c.z];if(o===c.over){let n=Math.hypot(l,u);if(n<e.swipe.step)return;t({x:i,z:a,dx:l,dz:u,speed:n/Math.max(s-c.seconds,.001),over:o},r)}n.set(r,{x:i,z:a,over:o,seconds:s})},end(e){n.delete(e)}}}(jn),Nn=function(t){let{sweepKeys:n,sweepLeast:r,sweepMost:i,sweepTravel:a,sweepSteady:o,sweepNarrow:s}=e.swipe,c=[];return{key(e,l,u){c.push({x:e,z:l,seconds:u}),c=c.filter(e=>u-e.seconds<=i);let d=u-c[0].seconds;if(d<r||new Set(c.map(e=>`${e.x},${e.z}`)).size<n)return;let f=e=>c.reduce((t,n)=>t+e(n),0)/c.length,[p,m,h]=[f(e=>e.x),f(e=>e.z),f(e=>e.seconds)],g=f(e=>(e.seconds-h)**2),_=f(e=>(e.x-p)*(e.seconds-h))/g,v=f(e=>(e.z-m)*(e.seconds-h))/g,y=Math.hypot(_,v);if(y*d<a)return;let b=y*y*g,x=f(e=>(((e.x-p)*_+(e.z-m)*v)/y)**2),S=f(e=>(e.x-p)**2+(e.z-m)**2);b<x*o||b<S*s||(c=[],t({x:e,z:l,dx:_*d,dz:v*d,speed:y,over:`both`}))}}}(jn);function Pn(e){if($t(e),e.kind!==`poke`)return;let{x:t,z:n}=y4(cw(e.place,Ze));Nn.key(t,n,performance.now()/1e3)}function Fn(e,t,n,r,i){if(e!==`move`&&An.delete(t),e===`end`)return Mn.end(t);let a=e===`start`&&Ft.touched(...Qe.onScreen(n,r));a&&An.set(t,a);let o=Qe.swipedAt(n,r,An.has(t));Mn[e](t,o.x,o.z,o.over,i)}var In=tn(),Ln=null;async function Rn(){if(Ln)return;Bn.hide(),document.body.classList.add(`playing`);let e=[Tt(window,Pn),nn(Xe,kn,$t,Fn),function(e){let t=e=>e.preventDefault();return e.addEventListener(`wheel`,t,{passive:!1}),e.addEventListener(`contextmenu`,t),e.addEventListener(`gesturestart`,t),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`contextmenu`,t),e.removeEventListener(`gesturestart`,t)}}(window),wX(window,zn),SX(window,qt.wake),...Bn.tilting?[eZ(window,e=>In.turned(e))]:[]];Ln=()=>e.forEach(e=>e()),await Promise.all([xX(document.documentElement),qt.unlock()])}function zn(){Ln?.(),Ln=null,In=tn(),qt.pause(),document.body.classList.remove(`playing`),Bn.show()}var Bn=function(e,{onStart:t,onMute:n,askTilt:r}){let i=document.createElement(`main`);i.id=`start`,i.innerHTML=`
    <h1>Splashland</h1>
    <button type="button">Start</button>
    <div>
      <label><input type="checkbox" role="switch" checked /> Sound</label>
      ${r?`<label><input type="checkbox" role="switch" /> Tilt</label>`:``}
    </div>
    <p>Hold Esc to leave</p>
  `,e.append(i);let a=i.querySelector(`button`),[o,s]=i.querySelectorAll(`input`);a.addEventListener(`click`,t),o.addEventListener(`change`,()=>n(!o.checked));let c=!1;s?.addEventListener(`change`,async()=>{if(c=!1,!s.checked||!r)return;let e=await r();s.checked=c=e&&s.checked});let l=!1;return a.addEventListener(`click`,()=>l=!0),{get tilting(){return c},show(){i.hidden=!1,l||a.focus()},hide(){a.blur(),i.hidden=!0}}}(document.body,{onStart:()=>void Rn(),onMute:e=>qt.setMuted(e),...EX()&&{askTilt:async function(){try{let e=await TX()?.requestPermission?.();return e===void 0||e===`granted`}catch{return!1}}}});Bn.show(),function(e){let t=()=>{document.fullscreenElement||e()};return document.addEventListener(`fullscreenchange`,t),()=>document.removeEventListener(`fullscreenchange`,t)}(zn);var Vn=0;window.addEventListener(`pointermove`,()=>{document.body.classList.remove(`pointer-idle`),clearTimeout(Vn),Vn=window.setTimeout(()=>document.body.classList.add(`pointer-idle`),e.pointerHideSeconds*1e3)}),Qe.onFrame((e,t,n)=>{let r=In.update(e);r&&kt.drift(r.dx,r.dz,r.strength),kt.update(e);let i=kt.at(0,0);qt.weather(Math.hypot(i.x,i.z)),Pt.update(e,kt.at),Ft.update(e,Ht.where(`plane`)),It.update(e),Rt.update(e),Lt.update(e,Pt.clouds.some(e=>e.raining)),Ut.update(e),At.setThings(Gt.forToys(Ut.standing)),At.update(e,Ht.hulls),jt.update(e,t),Wt.update(e),Mt.update(e),Nt.update(e),Bt.update(e),zt.update(e,t,kt.at),Vt.update(e),Ht.update(e),function(e){v6.sunFloaters.value.forEach((t,n)=>{let{x:r,z:i,r:a,up:o}=e[n]??{x:0,z:0,r:0,up:0};t.set(r+n6.x*o,i+n6.z*o,a,0)})}([...Ht.floating(),...Nt.floating()]),Jt.frame(n),Yt(n,Jt.level)}),Qe.start();