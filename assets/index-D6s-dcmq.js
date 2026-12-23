(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={oceanRadius:10,maxPixelRatio:2,spotCount:24,seas:{keyboard:{wide:1,deep:1,places:24},upright:{wide:.36,deep:.68,places:8},sideways:{wide:.8,deep:.34,places:8}},phoneTilt:{upright:46,sideways:40},spotSpread:8.3,neighbourReach:.6,joinClearance:.18,islandMost:4,leftoverReach:.75,takesAfter:.5,nearbyReach:.12,placesASecond:2,fullShare:.75,reachStep:1.3,phoneReachStep:1.45,phoneNewSpots:6,newSpots:10,newSpotsAt:.9,ringTries:40,popSeconds:1,popOver:.8,squash:.85,bounce:{cheerSeconds:1.4,cheerHeight:.4,hopSeconds:.6,bobSeconds:1.3,bobHeight:.25,bobGive:.05,perk:.12,perkMost:2,perkSeconds:1.5,cheers:1,crowd:2,neighbourRest:1},splashes:{dropsEvery:.9,ringRoom:6,ringEvery:.9,drops:5,fewDrops:2,dabSpeed:.6},joinSpreadSeconds:1.4,crossSeconds:2.5,windmillSpeed:.1,windmillWindSpeed:.35,windmillCheerSpeed:.45,visitors:{most:1,restSeconds:5},phoneVisitors:{birdSize:.7,planeSize:.8,flockSize:.75,flock:4},visitorPopSeconds:.45,visitorSeconds:{birds:9,boat:11,plane:11,ducks:10},palmKeys:4,palmSeconds:.15,palmGapSeconds:14,flockWaits:{calm:1.2,most:2},visitorWaits:{calm:.6,most:2},flockSeconds:7,maxEffects:40,maxVoices:4,calmNotes:3,gentleNote:.5,callGapSeconds:.3,mashingCallGapSeconds:2.5,tune:{chordSeconds:{calm:.5,mashing:4},restSeconds:4,phraseSeconds:1.5,quickSeconds:.25,clearly:.05,lowest:57,highest:81},masterVolume:.65,pointerHideSeconds:3,sea:{rings:34,fewRings:22},ripples:{cells:96,fewCells:64,speed:.47,fadeSeconds:5.5,maxHeight:.022,landRising:.6,raindrop:.008},foam:{streaks:40},toys:{radius:.06,fromRim:.09,reach:.35,glide:.3,glideSeconds:1,fastest:.3,carried:.25,hopSeconds:1.8},wind:{breezeLeast:.2,breezeMost:.4,gust:.4,gustSpeed:.6,gustEveryLeast:10,gustEveryMost:20,puff:.6,puffSpeed:1.2,puffSeconds:2,swipe:.4,swipeSeconds:3,treeLean:.6,current:.1},swipe:{step:.08,fullSpeed:2,sweepKeys:4,sweepLeast:.1,sweepMost:.5,sweepTravel:.4,sweepSteady:.9,sweepNarrow:.4},detail:{slowest:45,helps:1.15,nearly:.85,judgeSeconds:2,settleSeconds:3,tryAfterSeconds:30,pauseSeconds:.5,sharpness:.75},clouds:{skies:{round:{count:3,widthLeast:3.5,widthMost:4.5,up:4.6,fromRim:.28,side:.72,back:-.46,fading:.16},upright:{count:2,widthLeast:2.3,widthMost:2.8,up:4.3,fromRim:.2,side:.23,back:-.16,fading:.12},sideways:{count:2,widthLeast:2.3,widthMost:2.8,up:4.3,fromRim:.14,side:.52,back:.1,fading:.07}},speed:1.35,rainSeconds:3,leftAfterRain:.35,enoughToRain:.6,refillSeconds:20,generous:1.25,slideMost:.75,slideAlong:.25,slideAll:.5,slideHeld:3},rainbow:{stays:5,every:30}},t=new URL(`60.56-D6lpaSEx.mp3`,import.meta.url).href,n=new URL(`63.55-CM6UWfYl.mp3`,import.meta.url).href,r=new URL(`65.40-84q3keYr.mp3`,import.meta.url).href,i=new URL(`70.52-DlXMlBh6.mp3`,import.meta.url).href,a=new URL(`75.34-Cyu5apSd.mp3`,import.meta.url).href,o=new URL(`77.28-BnQYiIOW.mp3`,import.meta.url).href,s=new URL(`60.01-WSAN9h-2.mp3`,import.meta.url).href,c=new URL(`64.01-DPgLst2d.mp3`,import.meta.url).href,l=new URL(`71.00-57v4CkZE.mp3`,import.meta.url).href,u=new URL(`74.00-W1YGjf1Z.mp3`,import.meta.url).href,d=new URL(`77.00-9yf-DCQ-.mp3`,import.meta.url).href,f=new URL(`81.00-tA3BFYmB.mp3`,import.meta.url).href,p=Object.assign({"./recordings/kalimba/60.56.mp3":t,"./recordings/kalimba/63.55.mp3":n,"./recordings/kalimba/65.40.mp3":r,"./recordings/kalimba/70.52.mp3":i,"./recordings/kalimba/75.34.mp3":a,"./recordings/kalimba/77.28.mp3":o,"./recordings/vibraphone/60.01.mp3":s,"./recordings/vibraphone/64.01.mp3":c,"./recordings/vibraphone/71.00.mp3":l,"./recordings/vibraphone/74.00.mp3":u,"./recordings/vibraphone/77.00.mp3":d,"./recordings/vibraphone/81.00.mp3":f}),m=.004;async function h(e){let t={vibraphone:[],kalimba:[]};return await Promise.all(Object.entries(p).map(async([n,r])=>{let[i,a]=n.split(`/`).slice(-2),o=await fetch(r);if(!o.ok)throw Error(`${r}: ${o.status}`);let s=await e.decodeAudioData(await o.arrayBuffer());t[i].push({midi:parseFloat(a),buffer:s,from:function(e){let t=e.getChannelData(0).findIndex(e=>Math.abs(e)>m);return Math.max(0,t/e.sampleRate-.004)}(s)})})),t}function g(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var _={vibraphone:2,kalimba:.8},v=(e,t)=>[1,6,11].includes(Math.abs(e-t)%12),y=[0,2,3,5],b=[0,2,4,7,9],x=b.length,S=e=>(e%x+x)%x,C={rungs:[0,2,3]},w={rungs:[4,0,2]},T={rungs:[2,4,0],bends:[2,1]},E={rungs:[3,0,1],bends:[0,-1]},D=(e,{bends:t})=>12*Math.floor(e/x)+b[S(e)]+(t?.[0]===S(e)?t[1]:0),O=(e,t)=>t.rungs.includes(S(e)),k=(e,t)=>O(e,t)&&O(e,C)&&t.bends?.[0]!==S(e),A={at:[0,-1,0,-1,0,-1],arpeggio:!0},j=[{at:[0,1,2,3,2,1],arpeggio:!0},{at:[2,1,0,1,2,3],arpeggio:!0},{at:[2,3,1,2,0,1]},{at:[0,1,2,1,0,1],arpeggio:!0}],M=[{at:[0,2,4,3,2]},{at:[0,1,3,2]},{at:[0,3,2,1,2]}],N=[{at:[2,4,5,3]},{at:[2,1,3,4,3]},{at:[3,1,2,4,3]},{at:[2,3,5,4,3]}],P=({at:e})=>({at:[...e].reverse()}),F={harmony:()=>[C,w,T,E].map(e=>({shape:A,over:e,lands:e})),arpeggios:()=>[C,w,T,E].map((e,t)=>({shape:j[t],over:e,lands:e})),themes(e){let t=t=>t.splice(Math.floor(e()*t.length),1)[0],n=[...N],[r,i,a]=[t([...M]),t(n),t(n)];return[{shape:r,over:C,lands:C},{shape:r,over:T,lands:C,home:!0},{shape:i,over:w,lands:E},{shape:P(r),over:C,lands:C,home:!0},{shape:a,over:T,lands:C},{shape:r,over:w,lands:C,home:!0},{shape:P(i),over:T,lands:E}]}},ee=7,I=.85,te=.5,ne=[.4,.36,.32],re=[.5,1.5,2],ie={usual:.6,least:.4,most:.65},ae={3:0,4:0,8:0,9:0,7:1,0:1.5,5:2.5},L={0:0,7:.4,3:1,4:1,8:1,9:1,5:2.5},oe=e=>e.reduce((e,t)=>e+t,0)/e.length,se=(e,t)=>e.map(e=>({thing:e,cost:t(e)})).reduce((e,t)=>t.cost<e.cost?t:e).thing,ce=(e,t)=>se(e,e=>Math.abs(e-t)),le=(e,t)=>t-1-Math.abs(t-1-Math.abs(e)%(2*t-2));function ue(t,n=`themes`){let{chordSeconds:r,restSeconds:i,phraseSeconds:a,quickSeconds:o,clearly:s,lowest:c,highest:l}=e.tune,u=g(t),d=y[Math.floor(u()*y.length)],f=F[n](u),p=n===`themes`,m=Array.from({length:60},(e,t)=>t).filter(e=>[C,T,E].every(t=>d+D(e,t)>=c&&d+D(e,t)<=l)),[h,v]=[m[0],m.at(-1)],b=C,w=0,A=-1,j=0,M=0,N={now:-1/0,height:0,rung:0},P=[],ue=1/0,de=0,fe=ie.usual,pe=[],me=e=>d+D(e,b),he=({at:e,arpeggio:t},n,r)=>{let i=t?m.filter(e=>O(e,b)):m;return i[le(i.indexOf(ce(i,n))+e[r],i.length)]},ge=({shape:e},t,n)=>se(m.filter(t=>e.arpeggio||e.at.every(e=>t+e>=h&&t+e<=v)),r=>{let i=e.at.map((t,n)=>he(e,r,n)),a=i[0]-N.rung,o=a===0||n!==0&&Math.sign(a)!==Math.sign(n);return(oe(i)-t)**2/2+(p&&S(r)!==0?2:0)+(p&&!O(i[0],b)?1:0)+(o?4:0)}),_e=(e,t)=>{let n=t=>Math.abs(me(t)-me(e)),r=t?L:ae,i=P.at(-1)?.rung??e;return se(m.filter(e=>n(e)>2&&n(e)%12 in r),a=>{let o=Math.sign(a-i),s=o===0?2.1:(o===Math.sign(e-N.rung)?.6:0)+.8*Math.max(0,Math.abs(a-i)-2);return r[n(a)%12]+s+(O(a,b)?0:2)+ +(a===N.rung)+(t&&a<e?.5:0)+.3*u()})},ve=({shape:e,home:t},n)=>{let r=t?[N.rung,n]:[...e.at.slice(0,3)].reverse(),i=se(Array.from({length:13},(e,t)=>r.map(e=>e+x*(t-1))).filter(e=>e.every(e=>e>=h&&e<=v)),e=>Math.abs(oe(e)-n)+(t&&e[1]===n?6:0)),a=ce(m.filter(e=>O(e,b)&&e!==i[1]),i[0]),o=i.length>2?i[1]:a;return[a,...i.slice(1,-1),ce(m.filter(e=>k(e,b)&&e!==o),i.at(-1))]},ye=e=>{let t=e-N.now>i?C:b;return t.rungs.map(e=>(d+D(e,t)+12)%12)};return{key:d,chord:ye,climb(e,t,n,r=!1){r&&(w=n+_.vibraphone);let i=ye(n);return Array.from({length:12*t},(t,n)=>e+n).filter(e=>i.includes(e%12)).slice(0,t)},press({u:t,v:n},c){let l=c-N.now,u=l===1/0,d=l<=a,g=l<o,_=t*I+(1-n)*.15000000000000002,y=h+_*(v-h),T=u||Math.abs(_-N.height)<s?0:_-N.height;pe=pe.filter(e=>e>c-1).concat(c),P=P.filter(e=>e.from<=c).slice(-1);let E=pe.length<=e.calmNotes;d&&!g&&(fe=Math.min(ie.most,Math.max(ie.least,(fe+l)/2)));let D=l>i,F=c>ue;de=F?1:de+1,D&&(A=-1,b=C,w=c);let ae=D||F||j===f[A].shape.at.length;ae&&(A=(A+1)%f.length,j=0);let L=f[A],oe=p&&j===L.shape.at.length-1,se=g?3:T?(oe?3:2)+Math.floor(Math.abs(T)/.35):ae?x:3,le=m.filter(e=>(T>0?e>N.rung:T<0?e<N.rung:e!==N.rung)&&(!d||Math.abs(e-N.rung)<=se)),ye=oe?le.some(e=>k(e,L.lands))?L.lands:C:L.over;ye!==b&&le.length>0&&c-w>=(E?r.calm:r.mashing)&&(b=ye,w=c),(ae||!d&&T)&&(M=ge(L,y,T));let be=he(L.shape,M,j),R=T||(!u&&Math.abs(y-N.rung)>3?y-N.rung:0),xe=R===0||!g&&Math.sign(be-N.rung)===Math.sign(R)&&(ae||(be-y)*Math.sign(R)<3),Se=xe?be:R>0?Math.max(N.rung+1,y):Math.min(N.rung-1,y),Ce=ce([oe&&L.home?le.filter(e=>k(e,b)&&S(e)===0):[],oe?le.filter(e=>k(e,b)):[],g?le.filter(e=>O(e,b)&&Math.abs(me(e)-me(N.rung))<=ee):[],oe||ae||g?le.filter(e=>O(e,b)):[],le,[N.rung]].find(e=>e.length>0),Se);xe||(M+=Ce-be);let z=[{instrument:`vibraphone`,midi:me(Ce),after:0,share:1}],we=(e,t,n)=>{P.push({rung:e,from:c+t}),z.push({instrument:`kalimba`,midi:me(e),after:t,share:n})},B=oe&&!L.home&&E;(E?!p||oe||j%2==0:j===0)&&!B&&!g&&we(_e(Ce,oe),0,te),p&&E&&!g&&(oe?ve(L,Ce).forEach((e,t,{length:n})=>we(e,fe*re[t+re.length-n],ne[t])):de>=3&&!k(Ce,b)&&we(ce(m.filter(e=>k(e,b)),Ce),fe*re[1],ne[0]));let V=z.at(-1).after;return ue=V>0?c+V:1/0,N={now:c,height:_,rung:Ce},j++,z}}}var de=[523.3,587.3,659.3,784,880,1046.5],fe=24,pe={swells:.02,dies:.02,seconds:.13};function me(e){let t=0;for(let n of e)t=Math.max(t,Math.abs(n));return e.map(e=>e/t)}function he(e){let t=g(1),n=Math.floor(e/8),r=new Float32Array(e+n),i=0;for(let e=0;e<r.length;e++)r[e]=i=i*.94+(t()*2-1)*.06;let a=r.slice(0,e);for(let t=0;t<n;t++){let i=t/n;a[t]=r[t]*Math.sqrt(i)+r[e+t]*Math.sqrt(1-i)}return me(a)}function ge(e,t){let n=g(2),r=new Float32Array(e),i=Math.round(e/t*fe);for(let a=0;a<i;a++){let o=Math.floor((a+n())/i*e),s=de[Math.floor(n()*de.length)],c=.25+.75*n()**2;for(let n=0;n<pe.seconds*t&&o+n<e;n++){let e=n/t,i=Math.sin(Math.PI/2*Math.min(1,e/pe.swells))**2*Math.exp(-e/pe.dies);r[o+n]+=c*i*Math.sin(2*Math.PI*s*(e+e*e*2))}}for(let t=0;t<e;t++){let n=t/e;r[t]*=Math.min(1,n/.2)*Math.min(1,(1-n)/.35)}return me(r)}var _e=[`along`,`extra`,`note`],ve=.32,ye=.6,be={vibraphone:{recorded:1.36,madeUp:.18,overtones:[1,.12],left:.35},kalimba:{recorded:1.4,madeUp:.35,overtones:[1,.06],left:.1}},R=.05,xe={vibraphone:.018,kalimba:.055},Se=.045,Ce=.35,z=.06,we={from:60,apart:.11,swell:.07,ring:1.5,volume:.13},B={from:55,apart:.3,swell:.3,ring:2.2,volume:.1},V={from:69,volume:.22,below:.6,ring:2},Te={seconds:1.1,rise:.25,fall:.75,mouth:[300,620],volume:.13},Ee={seconds:7.6,rise:2,fall:3.2,mouth:[350,650],volume:.11},et=1,tt=.045,nt=ve/18,rt=12,it=.2,at=.1,ot=.8,st=350,ct=8,lt=.07,ut={sheep:{from:60,sings:[[0,0,-1],[.14,0,0],[.55,0,0],[.85,0,-1.5]],overtones:[1,.7,.6,.45,.25,.1],mouth:[600,1300],wobble:[6,.4],volume:.055},goat:{from:67,sings:[[0,0,-1.5],[.1,0,0],[.35,0,0],[.55,0,-1]],overtones:[1,.8,.5,.2],mouth:[800,1500],wobble:[9,.45],volume:.042},cow:{from:45,sings:[[0,0,-3],[.35,0,0],[.85,0,0],[1.25,0,-3]],overtones:[1,.9,.6,.4,.25,.1],mouth:[220,700],volume:.105},person:{from:67,sings:[[0,0,0],[.18,0,0],[.26,1,0],[.55,1,0]],overtones:[1,.2,.1],mouth:[800,1400],volume:.03}},dt=.18,ft={birds:{from:84,sings:[[0,0,-2],[.08,1,0],[.17,0,0],[.24,0,-2],[.32,1,0],[.45,0,0]],overtones:[1],mouth:[2e3,2e3],wobble:[4.5,1],volume:.032},ducks:{from:62,sings:[[0,0,-1],[.08,0,0],[.22,0,-2],[.32,0,0],[.5,0,-2]],overtones:[.6,1,.9,.5,.15],mouth:[700,1300],wobble:[4.2,1],volume:.05},plane:{from:55,sings:[[0,0,0],[.6,1,0],[1.7,2,0]],overtones:[1,.3,.12],mouth:[450,800],wobble:[6,.25],volume:.055},boat:{from:57,sings:[[0,0,-1],[.1,0,0],[.32,0,0],[.42,1,0],[.75,1,0]],overtones:[1,.6,.45,.25,.1],mouth:[380,750],wobble:[2.8,1],volume:.06}},pt={from:72,sings:[[0,0,0],[.6,1,0],[1.7,2,0]],overtones:[1,.1],mouth:[500,1200],wobble:[8,.8],volume:.03},mt=e=>440*2**((e-69)/12),ht=15,gt=(e,t)=>e.map((e,n)=>[e,t+n]),_t=e=>[...e].map(e=>`Key${e}`),vt=[0,.1,.325,.55,.775,1],yt=[[[`Escape`,.5],...gt([`F1`,`F2`,`F3`,`F4`],2.5),...gt([`F5`,`F6`,`F7`,`F8`],7),...gt([`F9`,`F10`,`F11`,`F12`],11.5)],[[`Backquote`,.5],...gt([...`1234567890`].map(e=>`Digit${e}`),1.5),[`Minus`,11.5],[`Equal`,12.5],[`Backspace`,14]],[[`Tab`,.75],...gt(_t(`QWERTYUIOP`),2),[`BracketLeft`,12],[`BracketRight`,13],[`Backslash`,14.25]],[[`CapsLock`,.9],...gt(_t(`ASDFGHJKL`),2.25),[`Semicolon`,11.25],[`Quote`,12.25],[`Enter`,13.9]],[[`ShiftLeft`,1.1],[`IntlBackslash`,1.75],...gt(_t(`ZXCVBNM`),2.75),[`Comma`,9.75],[`Period`,10.75],[`Slash`,11.75],[`ShiftRight`,13.6]],[[`ControlLeft`,.6],[`MetaLeft`,1.9],[`AltLeft`,3.1],[`Space`,6.9],[`AltRight`,10.6],[`MetaRight`,11.9],[`ContextMenu`,13.1],[`ControlRight`,14.4]]],bt=new Map(Object.entries({PrintScreen:{u:.82,v:0},ScrollLock:{u:.86,v:0},Pause:{u:.9,v:0},Insert:{u:.82,v:.2},Home:{u:.86,v:.2},PageUp:{u:.9,v:.2},Delete:{u:.82,v:.4},End:{u:.86,v:.4},PageDown:{u:.9,v:.4},ArrowUp:{u:.86,v:.8},ArrowLeft:{u:.82,v:1},ArrowDown:{u:.86,v:1},ArrowRight:{u:.9,v:1},NumLock:{u:.88,v:.2},NumpadDivide:{u:.92,v:.2},NumpadMultiply:{u:.96,v:.2},NumpadSubtract:{u:1,v:.2},Numpad7:{u:.88,v:.4},Numpad8:{u:.92,v:.4},Numpad9:{u:.96,v:.4},NumpadAdd:{u:1,v:.5},Numpad4:{u:.88,v:.6},Numpad5:{u:.92,v:.6},Numpad6:{u:.96,v:.6},Numpad1:{u:.88,v:.8},Numpad2:{u:.92,v:.8},Numpad3:{u:.96,v:.8},NumpadEnter:{u:1,v:.9},Numpad0:{u:.9,v:1},NumpadDecimal:{u:.96,v:1}}));yt.forEach((e,t)=>{for(let[n,r]of e)bt.set(n,{u:r/ht,v:vt[t]})}),yt.flat().map(([e])=>e);function xt(e){let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;let n=/^(Audio|Media|Brightness)/.test(e)?0:Math.floor(t/1e3)%1e3/999;return{u:t%1e3/999,v:n}}function St(e,t){let n=new Set,r=e=>{var r;e.preventDefault(),e.repeat||(n.add(e.code),t({kind:`poke`,id:e.code,place:(r=e.code,bt.get(r)??xt(r))}))},i=e=>{e.preventDefault(),n.delete(e.code)&&t({kind:`release`,id:e.code})},a=()=>{for(let e of n)t({kind:`release`,id:e});n.clear()};return e.addEventListener(`keydown`,r),e.addEventListener(`keyup`,i),e.addEventListener(`blur`,a),()=>{a(),e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i),e.removeEventListener(`blur`,a)}}function Ct(e,t,n,r=()=>{}){let i=new Set,a=e=>{if(e.pointerType===`mouse`)return;let a=`touch-${e.pointerId}`;i.add(a),n({kind:`poke`,id:a,place:t(e.clientX,e.clientY)}),r(`start`,a,e.clientX,e.clientY,e.timeStamp/1e3)},o=e=>{let t=`touch-${e.pointerId}`;i.has(t)&&r(`move`,t,e.clientX,e.clientY,e.timeStamp/1e3)},s=e=>{let t=`touch-${e.pointerId}`;i.delete(t)&&(n({kind:`release`,id:t}),r(`end`,t,e.clientX,e.clientY,e.timeStamp/1e3))},c=e=>e.preventDefault();return e.addEventListener(`pointerdown`,a),e.addEventListener(`pointermove`,o),e.addEventListener(`pointerup`,s),e.addEventListener(`pointercancel`,s),e.addEventListener(`touchstart`,c,{passive:!1}),()=>{for(let e of i)n({kind:`release`,id:e});i.clear(),e.removeEventListener(`pointerdown`,a),e.removeEventListener(`pointermove`,o),e.removeEventListener(`pointerup`,s),e.removeEventListener(`pointercancel`,s),e.removeEventListener(`touchstart`,c)}}var wt=1e3,Tt=1001,Et=1002,en=1003,tn=1004,nn=1005,rn=1006,an=1007,on=1008,sn=1009,cn=1010,ln=1011,un=1012,dn=1013,fn=1014,pn=1015,mn=1016,hn=1017,gn=1018,_n=1020,vn=35902,yn=35899,bn=1021,xn=1022,Sn=1023,Cn=1026,wn=1027,Tn=1028,En=1029,er=1030,tr=1031,nr=1033,rr=33776,ir=33777,ar=33778,or=33779,sr=35840,cr=35841,lr=35842,ur=35843,dr=36196,fr=37492,pr=37496,mr=37488,hr=37489,gr=37490,_r=37491,vr=37808,yr=37809,br=37810,xr=37811,Sr=37812,Cr=37813,wr=37814,Tr=37815,Er=37816,ei=37817,ti=37818,ni=37819,ri=37820,ii=37821,ai=36492,oi=36494,si=36495,ci=36283,li=36284,ui=36285,di=36286,fi=2300,pi=2301,mi=2302,hi=2303,gi=2400,_i=2401,vi=2402,yi=3200,bi=`srgb`,xi=`srgb-linear`,Si=`linear`,Ci=`srgb`,wi=7680,Ti=35044,Ei=35048,ea=2e3;function ta(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function na(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ra(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ia(){let e=ra(`canvas`);return e.style.display=`block`,e}var aa={};function oa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sa(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=sa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=sa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ca(...e){let t=e.join(` `);t in aa||(aa[t]=!0,H(...e))}function la(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ua={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},da=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pa=1234567,ma=Math.PI/180,ha=180/Math.PI;function ga(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fa[e&255]+fa[e>>8&255]+fa[e>>16&255]+fa[e>>24&255]+`-`+fa[t&255]+fa[t>>8&255]+`-`+fa[t>>16&15|64]+fa[t>>24&255]+`-`+fa[n&63|128]+fa[n>>8&255]+`-`+fa[n>>16&255]+fa[n>>24&255]+fa[r&255]+fa[r>>8&255]+fa[r>>16&255]+fa[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function _a(e,t){return(e%t+t)%t}function va(e,t,n){return(1-n)*e+n*t}function ya(e){return 2**Math.floor(Math.log2(e))}function ba(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ba(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Sa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ba(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ca={DEG2RAD:ma,RAD2DEG:ha,generateUUID:ga,clamp:W,euclideanModulo:_a,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:va,damp:function(e,t,n,r){return va(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(_a(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pa=e);let t=pa+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ma},radToDeg:function(e){return e*ha},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ya,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Sa,denormalize:xa},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ea.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ea.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new K,Ea=new wa,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ca(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(eo.makeScale(e,t)),this}rotate(e){return ca(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return ca(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eo=new q,to=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),no=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ro=function(){let e={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=io(e.r),e.g=io(e.g),e.b=io(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ao(e.r),e.g=ao(e.g),e.b=ao(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Si:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xi]:{primaries:t,whitePoint:r,transfer:Si,toXYZ:to,fromXYZ:no,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:t,whitePoint:r,transfer:Ci,toXYZ:to,fromXYZ:no,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),e}();function io(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ao(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var oo,so=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oo===void 0&&(oo=ra(`canvas`)),oo.width=e.width,oo.height=e.height;let t=oo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=oo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ra(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=io(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(io(t[e]/255)*255):t[e]=io(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},co=0,lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(uo(r[t].image)):e.push(uo(r[t]))}else e=uo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function uo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?so.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var fo=0,po=new K,mo=class e extends da{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Tt,i=Tt,a=rn,o=on,s=Sn,c=sn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=ga(),this.name=``,this.source=new lo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wt:e.x-=Math.floor(e.x);break;case Tt:e.x=e.x<0?0:1;break;case Et:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wt:e.y-=Math.floor(e.y);break;case Tt:e.y=e.y<0?0:1;break;case Et:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mo.DEFAULT_IMAGE=null,mo.DEFAULT_MAPPING=300,mo.DEFAULT_ANISOTROPY=1;var ho=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends da{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ho(0,0,e,t),this.scissorTest=!1,this.viewport=new ho(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends mo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yo=class extends mo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},bo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xo.setFromMatrixColumn(e,0).length(),i=1/xo.setFromMatrixColumn(e,1).length(),a=1/xo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Co,e,wo)}lookAt(e,t,n){let r=this.elements;return es.subVectors(e,t),es.lengthSq()===0&&(es.z=1),es.normalize(),To.crossVectors(n,es),To.lengthSq()===0&&(Math.abs(n.z)===1?es.x+=1e-4:es.z+=1e-4,es.normalize(),To.crossVectors(n,es)),To.normalize(),Eo.crossVectors(es,To),r[0]=To.x,r[4]=Eo.x,r[8]=es.x,r[1]=To.y,r[5]=Eo.y,r[9]=es.y,r[2]=To.z,r[6]=Eo.z,r[10]=es.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xo.set(r[0],r[1],r[2]).length(),o=xo.set(r[4],r[5],r[6]).length(),s=xo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),So.copy(this);let c=1/a,l=1/o,u=1/s;return So.elements[0]*=c,So.elements[1]*=c,So.elements[2]*=c,So.elements[4]*=l,So.elements[5]*=l,So.elements[6]*=l,So.elements[8]*=u,So.elements[9]*=u,So.elements[10]*=u,t.setFromRotationMatrix(So),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ea,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ea,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xo=new K,So=new bo,Co=new K(0,0,0),wo=new K(1,1,1),To=new K,Eo=new K,es=new K,ts=new bo,ns=new wa,rs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ts.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ts,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ns.setFromEuler(this),this.setFromQuaternion(ns,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER=`XYZ`;var is=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},as=0,os=new K,ss=new wa,cs=new bo,ls=new K,us=new K,ds=new K,fs=new wa,ps=new K(1,0,0),ms=new K(0,1,0),hs=new K(0,0,1),gs={type:`added`},_s={type:`removed`},vs={type:`childadded`,child:null},ys={type:`childremoved`,child:null},bs=!0,xs=!0,Ss=class e extends da{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=ga(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new rs,r=new wa,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bo},normalMatrix:{value:new q}}),this.matrix=new bo,this.matrixWorld=new bo,this.matrixAutoUpdate=bs,this.matrixWorldAutoUpdate=xs,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(ps,e)}rotateY(e){return this.rotateOnAxis(ms,e)}rotateZ(e){return this.rotateOnAxis(hs,e)}translateOnAxis(e,t){return os.copy(e).applyQuaternion(this.quaternion),this.position.add(os.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ps,e)}translateY(e){return this.translateOnAxis(ms,e)}translateZ(e){return this.translateOnAxis(hs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ls.copy(e):ls.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(us,ls,this.up):cs.lookAt(ls,us,this.up),this.quaternion.setFromRotationMatrix(cs),r&&(cs.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(cs),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gs),vs.child=e,this.dispatchEvent(vs),vs.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_s),ys.child=e,this.dispatchEvent(ys),ys.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gs),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,ds),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,fs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ca(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ca(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),bs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ca(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ca(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xs=e}};Ss.DEFAULT_UP=new K(0,1,0);var Cs=class extends Ss{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ws={type:`move`},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ws)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Es={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ec={h:0,s:0,l:0},tc={h:0,s:0,l:0};function nc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ro.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ro.workingColorSpace){return this.r=e,this.g=t,this.b=n,ro.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ro.workingColorSpace){if(e=_a(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=nc(i,r,e+1/3),this.g=nc(i,r,e),this.b=nc(i,r,e-1/3)}return ro.colorSpaceToWorking(this,r),this}setStyle(e,t=bi){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bi){let n=Es[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bi){return ro.workingToColorSpace(rc.copy(this),e),Math.round(W(rc.r*255,0,255))*65536+Math.round(W(rc.g*255,0,255))*256+Math.round(W(rc.b*255,0,255))}getHexString(e=bi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ro.workingColorSpace){ro.workingToColorSpace(rc.copy(this),t);let n=rc.r,r=rc.g,i=rc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ro.workingColorSpace){return ro.workingToColorSpace(rc.copy(this),t),e.r=rc.r,e.g=rc.g,e.b=rc.b,e}getStyle(e=bi){ro.workingToColorSpace(rc.copy(this),e);let t=rc.r,n=rc.g,r=rc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ec),this.setHSL(ec.h+e,ec.s+t,ec.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ec),e.getHSL(tc),ec.s===0&&(ec.h=tc.h),tc.s===0&&(tc.h=ec.h);let n=va(ec.h,tc.h,t),r=va(ec.s,tc.s,t),i=va(ec.l,tc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rc=new J;J.NAMES=Es;var ic=class extends Ss{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ac=new K,oc=new K,sc=new K,cc=new K,lc=new K,uc=new K,dc=new K,fc=new K,pc=new K,mc=new K,hc=new ho,gc=new ho,_c=new ho,vc=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ac.subVectors(e,t),r.cross(ac);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ac.subVectors(r,t),oc.subVectors(n,t),sc.subVectors(e,t);let a=ac.dot(ac),o=ac.dot(oc),s=ac.dot(sc),c=oc.dot(oc),l=oc.dot(sc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cc)!==null&&cc.x>=0&&cc.y>=0&&cc.x+cc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,cc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,cc.x),s.addScaledVector(a,cc.y),s.addScaledVector(o,cc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return hc.setScalar(0),gc.setScalar(0),_c.setScalar(0),hc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hc,i.x),a.addScaledVector(gc,i.y),a.addScaledVector(_c,i.z),a}static isFrontFacing(e,t,n,r){return ac.subVectors(n,t),oc.subVectors(e,t),ac.cross(oc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ac.subVectors(this.c,this.b),oc.subVectors(this.a,this.b),ac.cross(oc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;lc.subVectors(r,n),uc.subVectors(i,n),fc.subVectors(e,n);let s=lc.dot(fc),c=uc.dot(fc);if(s<=0&&c<=0)return t.copy(n);pc.subVectors(e,r);let l=lc.dot(pc),u=uc.dot(pc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(lc,a);mc.subVectors(e,i);let f=lc.dot(mc),p=uc.dot(mc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(uc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return dc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(dc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(lc,a).addScaledVector(uc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yc=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xc):xc.fromBufferAttribute(r,t),xc.applyMatrix4(e.matrixWorld),this.expandByPoint(xc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xc),xc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nl),rl.subVectors(this.max,nl),Cc.subVectors(e.a,nl),wc.subVectors(e.b,nl),Tc.subVectors(e.c,nl),!sl(ol,Cc,wc,Tc,rl)))return!1;Ec.subVectors(wc,Cc),el.subVectors(Tc,wc),tl.subVectors(Cc,Tc);let t=[0,-Ec.z,Ec.y,0,-el.z,el.y,0,-tl.z,tl.y,Ec.z,0,-Ec.x,el.z,0,-el.x,tl.z,0,-tl.x,-Ec.y,Ec.x,0,-el.y,el.x,0,-tl.y,tl.x,0];return sl(t,Cc,wc,Tc,rl)?(il.crossVectors(Ec,el),t=[il.x,il.y,il.z],sl(t,Cc,wc,Tc,rl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(bc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bc=[new K,new K,new K,new K,new K,new K,new K,new K],xc=new K,Sc=new yc,Cc=new K,wc=new K,Tc=new K,Ec=new K,el=new K,tl=new K,nl=new K,rl=new K,il=new K,al=new K,ol=[1,0,0,0,1,0,0,0,1];function sl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){al.fromArray(e,a);let o=i.x*Math.abs(al.x)+i.y*Math.abs(al.y)+i.z*Math.abs(al.z),s=t.dot(al),c=n.dot(al),l=r.dot(al);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cl=new K,ll=new G,ul=0,dl=class extends da{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ul++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ti,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e===void 0?void 0:ba(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix4(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyNormalMatrix(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.transformDirection(e),this.setXYZ(t,cl.x,cl.y,cl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sa(e,this.array):Math.round(e*t)}},fl=class extends dl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pl=class extends dl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ml=class extends dl{constructor(e,t,n){super(new Float32Array(e),t,n)}},hl=new yc,gl=new K,_l=new K,vl=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);let t=gl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(_l)),this.expandByPoint(gl.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yl=0,bl=new bo,xl=new Ss,Sl=new K,Cl=new yc,wl=new yc,Tl=new K,El=new K,eu=new K,tu=class e extends da{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yl++}),this.uuid=ga(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ta(e)?pl:fl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bl.makeRotationFromQuaternion(e),this.applyMatrix4(bl),this}rotateX(e){return bl.makeRotationX(e),this.applyMatrix4(bl),this}rotateY(e){return bl.makeRotationY(e),this.applyMatrix4(bl),this}rotateZ(e){return bl.makeRotationZ(e),this.applyMatrix4(bl),this}translate(e,t,n){return bl.makeTranslation(e,t,n),this.applyMatrix4(bl),this}scale(e,t,n){return bl.makeScale(e,t,n),this.applyMatrix4(bl),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sl).negate(),this.translate(Sl.x,Sl.y,Sl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ml(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cl.setFromBufferAttribute(n),this.morphTargetsRelative?(El.addVectors(this.boundingBox.min,Cl.min),eu.addVectors(this.boundingBox.max,Cl.max),this.boundingBox.expandByPoint(El),this.boundingBox.expandByPoint(eu)):(this.boundingBox.expandByPoint(Cl.min),this.boundingBox.expandByPoint(Cl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Cl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wl.setFromBufferAttribute(n),this.morphTargetsRelative?(El.addVectors(Cl.min,wl.min),eu.addVectors(Cl.max,wl.max),Cl.expandByPoint(El),Cl.expandByPoint(eu)):(Cl.expandByPoint(wl.min),Cl.expandByPoint(wl.max))}Cl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Tl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Tl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Tl.fromBufferAttribute(a,t),o&&(Sl.fromBufferAttribute(e,t),Tl.add(Sl)),r=Math.max(r,n.distanceToSquared(Tl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tl.fromBufferAttribute(e,t),Tl.normalize(),e.setXYZ(t,Tl.x,Tl.y,Tl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dl(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},nu=new K,ru=new K,iu=new q,au=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nu.subVectors(n,t).cross(ru.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||iu.getNormalMatrix(e),r=this.coplanarPoint(nu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ou=0,su=class extends da{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ga(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new au().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cu=new K,lu=new K,uu=new K,du=new K,fu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cu.copy(this.origin).addScaledVector(this.direction,t),cu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lu.copy(e).add(t).multiplyScalar(.5),uu.copy(t).sub(e).normalize(),du.copy(this.origin).sub(lu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uu),o=du.dot(this.direction),s=-du.dot(uu),c=du.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lu).addScaledVector(uu,d),f}intersectSphere(e,t){if(e.radius<0)return null;cu.subVectors(e.center,this.origin);let n=cu.dot(this.direction),r=cu.dot(cu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,L=ie*re-ae*ne,oe=I*ae-te*ie,se=ne*te-re*I;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=ee*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pu=class extends su{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new bo,hu=new fu,gu=new vl,_u=new K,vu=new K,yu=new K,bu=new K,xu=new K,Su=new K,Cu=new K,wu=new G,Tu=new G,Eu=new G,ed=new ho,td=new ho,nd=new K,rd=new K,id=class extends Ss{constructor(e=new tu,t=new pu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){td.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ed.fromBufferAttribute(a[e],t),o?td.addScaledVector(ed,r):td.addScaledVector(ed.sub(n),r))}n.add(td)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(i),hu.copy(e.ray).recast(e.near),gu.containsPoint(hu.origin)===!1&&(hu.intersectSphere(gu,_u)===null||hu.origin.distanceToSquared(_u)>(e.far-e.near)**2)||(mu.copy(i).invert(),hu.copy(e.ray).applyMatrix4(mu),(n.boundingBox===null||hu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=od(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=od(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=od(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=od(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ad(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rd.copy(s),rd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rd);return c<n.near||c>n.far?null:{distance:c,point:rd.clone(),object:e}}function od(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vu),e.getVertexAttribute(`position`,c,yu),e.getVertexAttribute(`position`,l,bu);let u=ad(e,t,n,r,vu,yu,bu,nd);if(u){let t=new K;vc.getBarycoord(nd,vu,yu,bu,t),i&&(e.getVertexAttribute(`uv`,s,wu),e.getVertexAttribute(`uv`,c,Tu),e.getVertexAttribute(`uv`,l,Eu),u.uv=new G().addScaledVector(wu,t.x).addScaledVector(Tu,t.y).addScaledVector(Eu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,wu),e.getVertexAttribute(`uv1`,c,Tu),e.getVertexAttribute(`uv1`,l,Eu),u.uv1=new G().addScaledVector(wu,t.x).addScaledVector(Tu,t.y).addScaledVector(Eu,t.z)),o&&(e.getVertexAttribute(`normal`,s,xu),e.getVertexAttribute(`normal`,c,Su),e.getVertexAttribute(`normal`,l,Cu),u.normal=new K().addScaledVector(xu,t.x).addScaledVector(Su,t.y).addScaledVector(Cu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};vc.getNormal(vu,yu,bu,n.normal),u.face=n,u.barycoord=t}return u}var sd=class extends mo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=en,l=en,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cd=class extends dl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ld=new bo,ud=new bo,dd=[],fd=new yc,pd=new bo,md=new id,hd=new vl,gd=class extends id{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ld),fd.copy(e.boundingBox).applyMatrix4(ld),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ld),hd.copy(e.boundingSphere).applyMatrix4(ld),this.boundingSphere.union(hd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(md.geometry=this.geometry,md.material=this.material,md.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hd.copy(this.boundingSphere),hd.applyMatrix4(n),e.ray.intersectsSphere(hd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ld),ud.multiplyMatrices(n,ld),md.matrixWorld=ud,md.raycast(e,dd);for(let e=0,n=dd.length;e<n;e++){let n=dd[e];n.instanceId=i,n.object=this,t.push(n)}dd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sd(new Float32Array(r*this.count),r,this.count,Tn,pn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_d=new vl,vd=new G(.5,.5),yd=new K,bd=class{constructor(e=new au,t=new au,n=new au,r=new au,i=new au,a=new au){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ea,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_d.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_d.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_d)}intersectsSprite(e){return _d.center.set(0,0,0),_d.radius=.7071067811865476+vd.distanceTo(e.center),_d.applyMatrix4(e.matrixWorld),this.intersectsSphere(_d)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yd.x=r.normal.x>0?e.max.x:e.min.x,yd.y=r.normal.y>0?e.max.y:e.min.y,yd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new bo,Sd=class e{constructor(){this.coordinateSystem=ea,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bd),n[e].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cd=class extends mo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wd=class extends mo{constructor(e,t,n=fn,r,i,a,o=en,s=en,c,l=Cn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Td=class extends wd{constructor(e,t=fn,n=301,r,i,a=en,o=en,s,c=Cn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ed=class extends mo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ef=class e extends tu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ml(c,3)),this.setAttribute(`normal`,new ml(l,3)),this.setAttribute(`uv`,new ml(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tf=class e extends tu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ml(a,3)),this.setAttribute(`normal`,new ml(o,3)),this.setAttribute(`uv`,new ml(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nf=class e extends tu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ml(u,3)),this.setAttribute(`normal`,new ml(d,3)),this.setAttribute(`uv`,new ml(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rf=class e extends nf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},af=class e extends tu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new ml(i,3)),this.setAttribute(`normal`,new ml(i.slice(),3)),this.setAttribute(`uv`,new ml(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},of=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new bo;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function sf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cf=new K,lf=new K,uf=new sf,df=new sf,ff=new sf,pf=class extends of{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(lf.subVectors(r[0],r[1]).add(r[0]),c=lf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(cf.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=cf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),uf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),df.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ff.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(uf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),df.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ff.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(uf.calc(s),df.calc(s),ff.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=hf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Sf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return _f(a,o,n,s,c,l,0),o}function hf(e,t,n,r,i){let a;if(i===yp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gp(i/r|0,e[i],e[i+1],a);return a&&cp(a,a.next)&&(_p(a),a=a.next),a}function gf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(cp(n,n.next)||sp(n.prev,n,n.next)===0)){if(_p(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function _f(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ep(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?yf(e,r,i,a):vf(e))t.push(c.i,e.i,l.i),_p(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=bf(gf(e),t),_f(e,t,n,r,i,a,2)):o===2&&xf(e,t,n,r,i,a):_f(gf(e),t,n,r,i,a,1);break}}}function vf(e){let t=e.prev,n=e,r=e.next;if(sp(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ap(i,s,a,c,o,l,m.x,m.y)&&sp(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(sp(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=np(p,m,t,n,r),v=np(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ap(s,u,c,d,l,f,y.x,y.y)&&sp(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ap(s,u,c,d,l,f,b.x,b.y)&&sp(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ap(s,u,c,d,l,f,y.x,y.y)&&sp(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ap(s,u,c,d,l,f,b.x,b.y)&&sp(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cp(r,i)&&lp(r,n,n.next,i)&&pp(r,i)&&pp(i,r)&&(t.push(r.i,n.i,i.i),_p(n),_p(n.next),n=e=i),n=n.next}while(n!==e);return gf(n)}function xf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&op(o,e)){let s=hp(o,e);o=gf(o,o.next),s=gf(s,s.next),_f(o,t,n,r,i,a,0),_f(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Sf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=hf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rp(o))}i.sort(Cf);for(let e=0;e<i.length;e++)n=wf(i[e],n);return n}function Cf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wf(e,t){let n=Tf(e,t);if(!n)return t;let r=hp(n,e);return gf(r,r.next),gf(n,n.next)}function Tf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cp(e,n))return n;do{if(cp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ip(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);pp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ef(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ef(e,t){return sp(e.prev,e,t.prev)<0&&sp(t.next,e,e.next)<0}function ep(e,t,n,r){let i=e;do i.z===0&&(i.z=np(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,tp(i)}function tp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function np(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ip(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ap(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ip(e,t,n,r,i,a,o,s)}function op(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!fp(e,t)&&(pp(e,t)&&pp(t,e)&&mp(e,t)&&(sp(e.prev,e,t.prev)||sp(e,t.prev,t))||cp(e,t)&&sp(e.prev,e,e.next)>0&&sp(t.prev,t,t.next)>0)}function sp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cp(e,t){return e.x===t.x&&e.y===t.y}function lp(e,t,n,r){let i=dp(sp(e,t,n)),a=dp(sp(e,t,r)),o=dp(sp(n,r,e)),s=dp(sp(n,r,t));return!!(i!==a&&o!==s||i===0&&up(e,n,t)||a===0&&up(e,r,t)||o===0&&up(n,e,r)||s===0&&up(n,t,r))}function up(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function dp(e){return e>0?1:e<0?-1:0}function fp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&lp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function pp(e,t){return sp(e.prev,e,e.next)<0?sp(e,t,e.next)>=0&&sp(e,e.prev,t)>=0:sp(e,t,e.prev)<0||sp(e,e.next,t)<0}function mp(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function hp(e,t){let n=vp(e.i,e.x,e.y),r=vp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gp(e,t,n,r){let i=vp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _p(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var bp=class{static triangulate(e,t,n=2){return mf(e,t,n)}},xp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Sp(e),Cp(n,e);let a=e.length;t.forEach(Sp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Cp(n,t[e]);let o=bp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Sp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Cp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var wp=class e extends af{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tp=class e extends tu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ml(p,3)),this.setAttribute(`normal`,new ml(m,3)),this.setAttribute(`uv`,new ml(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ep=class e extends tu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ml(s,3)),this.setAttribute(`normal`,new ml(c,3)),this.setAttribute(`uv`,new ml(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},em=class e extends tu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ml(p,3)),this.setAttribute(`normal`,new ml(m,3)),this.setAttribute(`uv`,new ml(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tm=class e extends tu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ml(c,3)),this.setAttribute(`normal`,new ml(l,3)),this.setAttribute(`uv`,new ml(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(im(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(im(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rm(e){let t={};for(let n=0;n<e.length;n++){let r=nm(e[n]);for(let e in r)t[e]=r[e]}return t}function im(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function am(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function om(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ro.workingColorSpace}var sm={clone:nm,merge:rm},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,um=class extends su{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nm(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ho().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new bo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dm=class extends um{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fm=class extends su{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pm=class extends su{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mm=class extends su{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hm=class extends su{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _m(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ym=class extends vm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gi,endingEnd:gi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _i:i=e,o=2*t-n;break;case vi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _i:a=e,s=2*n-t;break;case vi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bm=class extends vm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xm=class extends vm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sm=class extends vm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Tm(n,t,g,y,r);i[p]=Cm(x,o,_,b,m)}return i}};function Cm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Em=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gm(t,this.TimeBufferType),this.values=gm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gm(e.times,Array),values:gm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_m(e.settings)&&(n.settings={inTangents:gm(e.settings.inTangents,Array),outTangents:gm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fi:t=this.InterpolantFactoryMethodDiscrete;break;case pi:t=this.InterpolantFactoryMethodLinear;break;case mi:t=this.InterpolantFactoryMethodSmooth;break;case hi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fi;case this.InterpolantFactoryMethodLinear:return pi;case this.InterpolantFactoryMethodSmooth:return mi;case this.InterpolantFactoryMethodBezier:return hi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_m(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_m(this.settings)&&(th(this.settings.inTangents,e),th(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&na(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_m(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function th(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Em.prototype.ValueTypeName=``,Em.prototype.TimeBufferType=Float32Array,Em.prototype.ValueBufferType=Float32Array,Em.prototype.DefaultInterpolation=pi;var nh=class extends Em{constructor(e,t,n){super(e,t,n)}};nh.prototype.ValueTypeName=`bool`,nh.prototype.ValueBufferType=Array,nh.prototype.DefaultInterpolation=fi,nh.prototype.InterpolantFactoryMethodLinear=void 0,nh.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}};rh.prototype.ValueTypeName=`color`;var ih=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}};ih.prototype.ValueTypeName=`number`;var ah=class extends vm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wa.slerpFlat(i,0,a,c-o,a,c,s);return i}},oh=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};oh.prototype.ValueTypeName=`quaternion`,oh.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Em{constructor(e,t,n){super(e,t,n)}};sh.prototype.ValueTypeName=`string`,sh.prototype.ValueBufferType=Array,sh.prototype.DefaultInterpolation=fi,sh.prototype.InterpolantFactoryMethodLinear=void 0,sh.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends Em{constructor(e,t,n,r){super(e,t,n,r)}};ch.prototype.ValueTypeName=`vector`;var lh=class extends Ss{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uh=class extends lh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ss.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dh=new bo,fh=new K,ph=new K,mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new bo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bd,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new ho(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=new K,gh=new wa,_h=new K,vh=class extends Ss{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new bo,this.projectionMatrix=new bo,this.projectionMatrixInverse=new bo,this.coordinateSystem=ea,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hh,gh,_h),_h.x===1&&_h.y===1&&_h.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,gh,_h.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hh,gh,_h),_h.x===1&&_h.y===1&&_h.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hh,gh,_h.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yh=new K,bh=new G,xh=new G,Sh=class extends vh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yh.x,yh.y).multiplyScalar(-e/yh.z),yh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yh.x,yh.y).multiplyScalar(-e/yh.z)}getViewSize(e,t){return this.getViewBounds(e,bh,xh),t.subVectors(xh,bh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ch=class extends vh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends mh{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Th=class extends lh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ss.DEFAULT_UP),this.updateMatrix(),this.target=new Ss,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Eh=-90,eg=1,tg=class extends Ss{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sh(Eh,eg,e,t);r.layers=this.layers,this.add(r);let i=new Sh(Eh,eg,e,t);i.layers=this.layers,this.add(i);let a=new Sh(Eh,eg,e,t);a.layers=this.layers,this.add(a);let o=new Sh(Eh,eg,e,t);o.layers=this.layers,this.add(o);let s=new Sh(Eh,eg,e,t);s.layers=this.layers,this.add(s);let c=new Sh(Eh,eg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ng=class extends Sh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rg=RegExp(`[\\[\\]\\.:\\/]`,`g`),ig=`[^\\[\\]\\.:\\/]`,ag=`((?:WC+[\\/:])*)`.replace(`WC`,ig),og=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ig),sg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ig),cg=RegExp(`^`+ag+`([^\\[\\]:\\/]+)?`+og+sg+`$`),lg=[`material`,`materials`,`bones`,`map`],ug=[`__proto__`,`constructor`,`prototype`],dg=class{constructor(e,t,n){let r=n||fg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rg,``)}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ug.includes(r)||ug.includes(n.objectIndex)||ug.includes(i)||ug.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fg.Composite=dg,fg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fg.prototype.GetterByBindingType=[fg.prototype._getValue_direct,fg.prototype._getValue_array,fg.prototype._getValue_arrayElement,fg.prototype._getValue_toArray],fg.prototype.SetterByBindingTypeAndVersioning=[[fg.prototype._setValue_direct,fg.prototype._setValue_direct_setNeedsUpdate,fg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_array,fg.prototype._setValue_array_setNeedsUpdate,fg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_arrayElement,fg.prototype._setValue_arrayElement_setNeedsUpdate,fg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_fromArray,fg.prototype._setValue_fromArray_setNeedsUpdate,fg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new bo,mg=class{constructor(e,t,n=0,r=1/0){this.ray=new fu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return pg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pg),this}intersectObject(e,t=!0,n=[]){return gg(e,this,n,t),n.sort(hg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gg(e[r],this,n,t);return n.sort(hg),n}};function hg(e,t){return e.distance-t.distance}function gg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var _g=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function vg(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),_g.floatView[0]=e;let t=_g.uint32View[0],n=t>>23&511;return _g.baseTable[n]+((t&8388607)>>_g.shiftTable[n])}function yg(e){let t=e>>10;return _g.uint32View[0]=_g.mantissaTable[_g.offsetTable[t]+(e&1023)]+_g.exponentTable[t],_g.floatView[0]}var bg=class{static toHalfFloat(e){return vg(e)}static fromHalfFloat(e){return yg(e)}};function xg(e,t,n,r){let i=Sg(r);switch(n){case bn:return e*t;case Tn:case En:return e*t/i.components*i.byteLength;case er:case tr:return e*t*2/i.components*i.byteLength;case xn:return e*t*3/i.components*i.byteLength;case Sn:case nr:return e*t*4/i.components*i.byteLength;case rr:case ir:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cr:case ur:return Math.max(e,16)*Math.max(t,8)/4;case sr:case lr:return Math.max(e,8)*Math.max(t,8)/2;case dr:case fr:case mr:case hr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pr:case gr:case _r:case vr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case br:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Sr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Er:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ei:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ti:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ni:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ri:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ii:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ai:case oi:case si:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ci:case li:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ui:case di:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Sg(e){switch(e){case sn:case cn:return{byteLength:1,components:1};case un:case ln:case mn:return{byteLength:2,components:1};case hn:case gn:return{byteLength:2,components:4};case fn:case dn:case pn:return{byteLength:4,components:1};case vn:case yn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Cg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Tg=class extends _o{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ef(5,5,5),i=new um({name:`CubemapFromEquirect`,uniforms:nm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new id(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=rn),new tg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Eg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tg(1,10,null),this._boxMesh=new id(new ef(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function e_(e,t,n){return new Tg(e,{minFilter:on,generateMipmaps:t,type:mn,colorSpace:xi,depthBuffer:n})}function t_(e,t,n){return new um({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function n_(e){return t_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function r_(e){return t_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i_=256,a_=256,o_=512,s_=class{constructor(e){this._cubeMapGenerator=new Eg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ya(6/i),16),i_),o=Math.min(2*a,a_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=e_(a,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ya(n),a_),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=e_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c_(){return t_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},l_={basic:{uniforms:rm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:rm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:rm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:rm([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:rm([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:rm([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:rm([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:rm([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:rm([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:rm([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:rm([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:rm([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:rm([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};l_.physical={uniforms:rm([l_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var u_={r:0,b:0,g:0},d_=new bo,f_=new q;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new s_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(u_,om(e)),n.buffers.color.setClear(u_.r,u_.g,u_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new id(new ef(1,1,1),new um({name:`BackgroundCubeMaterial`,uniforms:nm(l_.backgroundCube.uniforms),vertexShader:l_.backgroundCube.vertexShader,fragmentShader:l_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f_),l.material.toneMapped=ro.getTransfer(i.colorSpace)!==Ci,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new id(new Tp(2,2),new um({name:`BackgroundMaterial`,uniforms:nm(l_.background.uniforms),vertexShader:l_.background.vertexShader,fragmentShader:l_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ro.getTransfer(i.colorSpace)!==Ci,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function h_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function __(e){let t=this,n=null,r=0,i=!1,a=!1,o=new au,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var v_=256,y_=3,b_=20,x_=256,S_=16,C_=3,w_=new K,T_=new J,E_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T_));let h=new tg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v_,ya(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e_(e,!1,!1),n=Math.log2(e)-y_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function e1(){return t_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x_}u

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
	`)}function t1(){return t_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S_}},`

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
	`)}function n1(){return t_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function r1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Tg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ca(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?pl:fl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function c1(e,t,n){let r=new WeakMap,i=new ho;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vo(h,p,m,u);g.type=pn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d1(e,t,n,r,i,a){let o=new _o(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new tu;u.setAttribute(`position`,new ml([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ml([0,2,0,0,2,0],2));let d=new dm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new id(u,d),p=new Ch(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _o(t,n,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new _o(t,n,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wd(t,n),a===!0&&(l.format=wn,l.type=_n)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ro.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f1=new mo,p1=new wd(1,1),m1=new Td(1),h1=new vo,g1=new yo,_1=new Cd,v1=[],y1=[],b1=new Float32Array(16),x1=new Float32Array(9),S1=new Float32Array(4);function C1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=v1[i];if(a===void 0&&(a=new Float32Array(i),v1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function w1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function T1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function E1(e,t){let n=y1[t];n===void 0&&(n=new Int32Array(t),y1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2fv(this.addr,t),T1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(w1(n,t))return;e.uniform3fv(this.addr,t),T1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4fv(this.addr,t),T1(n,t)}}function i0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;S1.set(r),e.uniformMatrix2fv(this.addr,!1,S1),T1(n,r)}}function a0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;x1.set(r),e.uniformMatrix3fv(this.addr,!1,x1),T1(n,r)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),T1(n,t)}else{if(w1(n,r))return;b1.set(r),e.uniformMatrix4fv(this.addr,!1,b1),T1(n,r)}}function s0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2iv(this.addr,t),T1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3iv(this.addr,t),T1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4iv(this.addr,t),T1(n,t)}}function d0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w1(n,t))return;e.uniform2uiv(this.addr,t),T1(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w1(n,t))return;e.uniform3uiv(this.addr,t),T1(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w1(n,t))return;e.uniform4uiv(this.addr,t),T1(n,t)}}function h0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1,n.setTexture2D(t||a,i)}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g1,i)}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1,n.setTextureCube(t||a,i)}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h1,i)}function b0(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return r0;case 35674:return i0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return s0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return y0}}function x0(e,t){e.uniform1fv(this.addr,t)}function S0(e,t){let n=C1(t,this.size,2);e.uniform2fv(this.addr,n)}function C0(e,t){let n=C1(t,this.size,3);e.uniform3fv(this.addr,n)}function w0(e,t){let n=C1(t,this.size,4);e.uniform4fv(this.addr,n)}function T0(e,t){let n=C1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E0(e,t){let n=C1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ev(e,t){let n=C1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tv(e,t){e.uniform1iv(this.addr,t)}function nv(e,t){e.uniform2iv(this.addr,t)}function rv(e,t){e.uniform3iv(this.addr,t)}function iv(e,t){e.uniform4iv(this.addr,t)}function av(e,t){e.uniform1uiv(this.addr,t)}function ov(e,t){e.uniform2uiv(this.addr,t)}function sv(e,t){e.uniform3uiv(this.addr,t)}function cv(e,t){e.uniform4uiv(this.addr,t)}function lv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h0(p1):f1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function uv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g1,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i),o;w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h0(m1):_1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fv(e,t,n){let r=this.cache,i=t.length,a=E1(n,i);w1(r,a)||(e.uniform1iv(this.addr,a),T1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h1,a[e])}function pv(e){switch(e){case 5126:return x0;case 35664:return S0;case 35665:return C0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return rv;case 35669:case 35673:return iv;case 5125:return av;case 36294:return ov;case 36295:return sv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var mv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b0(t.type)}},hv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},gv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_v=/(\w+)(\])?(\[|\.)?/g;function vv(e,t){e.seq.push(t),e.map[t.id]=t}function yv(e,t,n){let r=e.name,i=r.length;for(_v.lastIndex=0;;){let a=_v.exec(r),o=_v.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vv(n,l===void 0?new mv(s,e,t):new hv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gv(s),vv(n,e)),n=e}}}var bv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sv=37297,Cv=0;function wv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tv=new q;function Ev(e){ro._getMatrix(Tv,ro.workingColorSpace,e);let t=`mat3( ${Tv.elements.map(e=>e.toFixed(4))} )`;switch(ro.getTransfer(e)){case Si:return[t,`LinearTransferOETF`];case Ci:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wv(e.getShaderSource(t),r)}return i}var ty={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ny=new K;function ry(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ay(e){return e!==``}function oy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ly(e){return e.replace(cy,uy)}function uy(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ly(n)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fy(e){return e.replace(dy,py)}function py(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function my(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var hy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gy={302:`ENVMAP_MODE_REFRACTION`},_y={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_y[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ay).join(`
`),p=ry(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ay).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ay).join(`
`)).length>0&&(g+=`
`)):(h=[my(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ay).join(`
`),g=[my(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ty[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=Ev(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ro.getLuminanceCoefficients(ny),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ny.x.toFixed(4)}, ${ny.y.toFixed(4)}, ${ny.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ay).join(`
`)),o=ly(o),o=oy(o,n),o=sy(o,n),s=ly(s),s=oy(s,n),s=sy(s,n),o=fy(o),s=fy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xv(i,i.VERTEX_SHADER,v),x=xv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ey(i,b,`vertex`),n=ey(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bv(i,m),w=iy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yy=0,by=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xy(e),t.set(e,n)),n}},xy=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function Sy(e,t,n,r,i,a){let o=new is,s=new by,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,V=!!i.specularIntensityMap,Te=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,st={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ro.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ot.length-1:null,envMapSize:te?ot[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:V,transmission:ge,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ro.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ro.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l_[t];n=sm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Cy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ey(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wy),r.length>1&&r.sort(t||Ty),i.length>1&&i.sort(t||Ty)}}}function e2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ey,e.set(t,[i])):n>=r.length?(i=new Ey,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function n2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var r2=0;function i2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a2(e){let t=new t2,n=n2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new bo,o=new bo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o2(e){let t=new a2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o2(e),t.set(n,[a])):r>=i.length?(a=new o2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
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
}`,u2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],d2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],f2=new bo,p2=new K,m2=new K;function h2(e,t,n){let r=new bd,i=new G,a=new G,o=new ho,s=new mm,c=new hm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new um({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:c2,fragmentShader:l2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new tu;m.setAttribute(`position`,new dl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new id(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new _o(i.x,i.y,{format:er,type:mn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wd(i.x,i.y,pn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Cn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=en,d.map.depthTexture.magFilter=en}else l.isPointLight?(d.map=new Tg(i.x),d.map.depthTexture=new Td(i.x,fn)):(d.map=new _o(i.x,i.y),d.map.depthTexture=new wd(i.x,i.y,fn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Cn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=rn,d.map.depthTexture.magFilter=rn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=en,d.map.depthTexture.magFilter=en);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p2.setFromMatrixPosition(l.matrixWorld),e.position.copy(p2),m2.copy(e.position),m2.add(u2[t]),e.up.copy(d2[t]),e.lookAt(m2),e.updateMatrixWorld(),n.makeTranslation(-p2.x,-p2.y,-p2.z),f2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(f2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new _o(i.x,i.y,{format:er,type:mn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g2(e,t){let n=new function(){let t=!1,n=new ho,r=null,i=new ho(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ua[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new ho().fromArray(F),te=new ho().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ra(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Si:ro.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[wt]:e.REPEAT,[Tt]:e.CLAMP_TO_EDGE,[Et]:e.MIRRORED_REPEAT},ne={[en]:e.NEAREST,[tn]:e.NEAREST_MIPMAP_NEAREST,[nn]:e.NEAREST_MIPMAP_LINEAR,[rn]:e.LINEAR,[an]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ca(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=en,s=s!==1003&&s!==1006&&a.mipmaps.length>0?tn:en),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ro.getPrimaries(ro.workingColorSpace),r=o.colorSpace===``?null:ro.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===wn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&oe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=xg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=xg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ro.getPrimaries(ro.workingColorSpace),r=o.colorSpace===``?null:ro.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===wn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ro.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function v2(e,t){return{convert:function(n,r=``){let i,a=ro.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b2=`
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

}`,x2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new um({vertexShader:y2,fragmentShader:b2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new id(new Tp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S2=class extends da{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new Sh;T.viewport=new ho;let E=new Sh;E.viewport=new ho;let D=[T,E],O=new ng,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ts,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ts,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ts,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?wn:Cn,a=_.stencil?_n:fn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _o(d.textureWidth,d.textureHeight,{format:Sn,type:sn,depthTexture:new wd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _o(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ha*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,I=new Cg;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Sh,o.layers.enable(n),o.viewport=new ho,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ed,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},C2=new bo,w2=new q;w2.set(-1,0,0,0,1,0,0,0,1);function T2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,om(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t4=null;function n4(){return t4===null&&(t4=new sd(e4,16,16,er,mn),t4.name=`DFG_LUT`,t4.minFilter=rn,t4.magFilter=rn,t4.wrapS=Tt,t4.wrapT=Tt,t4.generateMipmaps=!1,t4.needsUpdate=!0),t4}var r4=class{constructor(e={}){let{canvas:t=ia(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([nr,tr,En]),g=new Set([sn,fn,un,_n,hn,gn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=bi;let j=0,M=0,N=null,P=-1,F=null,ee=new ho,I=new ho,te=null,ne=new J(0),re=0,ie=t.width,ae=t.height,L=1,oe=null,se=null,ce=new ho(0,0,ie,ae),le=new ho(0,0,ie,ae),ue=!1,de=new bd,fe=new Sd,pe=!1,me=!1,he=new bo,ge=new K,_e=new ho,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?L:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,V,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),U(`WebGLRenderer: `+e.message),e}function ht(){Se=new i1(R),Se.init(),ft=new v2(R,Se),Ce=new g_(R,Se,e,ft),z=new g2(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new s1(R),B=new Cy,V=new _2(R,Se,z,B,Ce,ft,we),Te=new r1(T),Ee=new wg(R),pt=new m_(R,Ee),et=new a1(R,Ee,we,pt),tt=new l1(R,et,Ee,pt,we),lt=new c1(R,Ce,V),ot=new __(B),nt=new Sy(T,Te,Se,Ce,pt,ot),rt=new T2(T,B),it=new e2,at=new s2(Se),ct=new p_(T,Te,z,tt,p,s),st=new h2(T,tt,Ce),mt=new E2(R,we,Ce,z),ut=new h_(R,Se,we),dt=new o1(R,Se,we),we.programs=nt.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=it,T.shadowMap=st,T.state=z,T.info=we}m!==1009&&(w=new d1(m,t.width,t.height,o,r,i));let gt=new S2(T,R);this.xr=gt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){gt.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*L,ae*L).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(ee.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(I.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),w!==null&&w.dispose(),ct.dispose(),it.dispose(),at.dispose(),V.dispose(),B.dispose(),Te.dispose(),tt.dispose(),et.dispose(),pt.dispose(),mt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Ct),gt.removeEventListener(`sessionend`,wt),Tt.stop()};function _t(e){e.preventDefault(),oa(`WebGLRenderer: Context Lost.`),E=!0}function vt(){oa(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),we.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nt.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=vn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=et.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Ee.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&ot.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=at.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=ot.init(this.clippingPlanes,me))===!0&&ot.setGlobalState(this.clippingPlanes,t),D!==null&&st.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new Cg;Tt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){St=e,gt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},gt.addEventListener(`sessionstart`,Ct),gt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=at.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,ea,t.reversedDepth),me=this.localClippingEnabled,pe=ot.init(this.clippingPlanes,me),b=it.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,T.sortObjects)}Et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ot.beginShadows();let i=x.state.shadowsArray;if(st.render(i,e,t),pe===!0&&ot.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tn(n,r,e,i[t]);ye&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];en(b,e,n,n.viewport)}}else r.length>0&&tn(n,r,e,t),ye&&ct.render(e),en(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),pe===!0&&ot.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=tt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function en(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&ot.setGlobalState(T.clippingPlanes,n),r&&z.viewport(ee.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new _o(1,1,{generateMipmaps:!0,type:e?mn:sn,minFilter:on,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ro.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),(re=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&ot.setGlobalState(T.clippingPlanes,r),nn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=nt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ot.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vn(e,t,n,r,i){t.isScene!==!0&&(t=ve),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ro.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==F)){let t=e===F&&r.id===P;ot.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ot.numPlanes||v.numIntersection!==ot.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===an(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ln(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=n4()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&yn(j,k),a&&r.fog===!0&&rt.refreshFogUniforms(j,a),rt.refreshMaterialUniforms(j,r,L,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}bv.upload(R,dn(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bv.upload(R,dn(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}function yn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest,z.viewport(ee),z.scissor(I),z.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest}else ee.copy(ce).multiplyScalar(L).round(),I.copy(le).multiplyScalar(L).round(),te=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ee),z.scissor(I),z.setScissorTest(te),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function bn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=bn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await la(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ro._getDrawingBufferColorSpace(e),t.unpackColorSpace=ro._getUnpackColorSpace()}},i4=e.oceanRadius-e.spotSpread,a4=e=>e.wide===e.deep?{thick:1.3,tuck:.6}:{thick:.8,tuck:.12};function o4({wide:t,deep:n},r){let[i,a]=[t*e.spotSpread,n*e.spotSpread],[o,s]=[Math.cos(r),Math.sin(r)],c=Math.hypot(i*o,a*s);return{x:i*i*o/c,z:a*a*s/c}}var s4=Array.from({length:72},(e,t)=>t/72*Math.PI*2);function c4(e,t,n=0){let{x:r,z:i}=o4(e,t),a=i4-n;return{x:r+Math.cos(t)*a,z:i+Math.sin(t)*a}}var l4=.01;function u4(e,{x:t,z:n},r){let{thick:i,tuck:a}=a4(e),o=1/0;for(let s of s4){let[c,l]=[Math.cos(s),Math.sin(s)],u=c4(e,s,l4),d=(u.x-t)*c+(u.z-n)*l;for(let e of r){let t=e.x*c+e.z*l;t>0&&(o=Math.min(o,(d+a*e.y/i)/t))}}return o}function d4(e,{x:t,z:n}){return Math.min(...s4.map(r=>{let i=c4(e,r);return(i.x-t)*Math.cos(r)+(i.z-n)*Math.sin(r)}))}function f4(t,n=1){let r=e.spotSpread/(e.oceanRadius*n);return{x:t.x*r,z:t.z*r}}var p4={room:(e,t)=>1-Math.hypot(e,t),share:(e,t)=>Math.hypot(e,t),inwards(e,t){let n=Math.hypot(e,t)||1;return{x:-e/n,z:-t/n}},within(e,t,n){let r=Math.min(1,(1-n)/(Math.hypot(e,t)||1));return{x:e*r,z:t*r}}},m4=(t,n)=>{let{x:r,z:i}=c4(t,n);return(r*Math.cos(n)+i*Math.sin(n))/e.oceanRadius};function h4(e){let t=s4.map(t=>({angle:t,x:Math.cos(t),z:Math.sin(t),edge:m4(e,t)})),n=(n,r,i)=>{let a=0,o=-1/0;for(let e of t){let t=i(n*e.x+r*e.z,e.edge);t>o&&([a,o]=[e.angle,t])}let s=t=>i(n*Math.cos(t)+r*Math.sin(t),m4(e,t));for(let e of[.08,.008,8e-4]){let[t,n]=[s(a-e),s(a+e)],r=t+n-2*o;if(r>-1e-14)break;let i=a+Math.max(-1,Math.min(1,(t-n)/(2*r)))*e,c=s(i);c>o&&([a,o]=[i,c])}return{angle:a,most:o}},r=(e,t)=>n(e,t,(e,t)=>e-t),i=e=>({x:-Math.cos(e),z:-Math.sin(e)});return{room:(e,t)=>-r(e,t).most,share:(e,t)=>n(e,t,(e,t)=>e/t).most,inwards:(e,t)=>i(r(e,t).angle),within(e,t,n){for(let a=0;a<4;a++){let{angle:a,most:o}=r(e,t),s=n+o;if(s<=1e-9)break;let c=i(a);[e,t]=[e+c.x*s,t+c.z*s]}return{x:e,z:t}}}}var g4=(t=e.seas.keyboard)=>t.wide===1&&t.deep===1?p4:h4(t),_4=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function v4(e){let t=[...e],n=[];for(;t.length;){let e=[t.pop()];for(let n of e)for(let r=t.length-1;r>=0;r--)_4(n,t[r])<=n.r+t[r].r&&e.push(...t.splice(r,1));n.push(e)}return n}var y4=.1,b4=.02,x4=.8,S4=.3,C4=.3,w4=.18,T4=.05,E4=.22,e3=.1,t3=.35,n3=.16,r3=.9,i3=1.5,a3=.04,o3=.3,s3=.9,c3=60;function l3({wide:t,deep:n}){let{round:r,upright:i,sideways:a}=e.clouds.skies;return t===n?r:t<n?i:a}function u3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new tu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=d3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=d3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function d3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?pn:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new dl(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var f3=.52,p3=.75,m3=`0.46, 0.55, 0.72`,h3=160,g3=e.oceanRadius*2.1,_3=[1,1],v3=_3.reduce((e,t)=>e+t)+1,y3=new sd(new Uint8Array(25600),h3,h3,Tn);y3.minFilter=y3.magFilter=rn;var b3=y3.image.data,x3=e=>(e/g3+.5)*h3-.5;function S3({left:e,top:t,wide:n,dark:r},i,a){let[o,s,c,l,u,d]=[i[a],i[a+1],i[a+2],i[a+3],i[a+4],i[a+5]],f=(c-o)*(d-s)-(u-o)*(l-s);if(Math.abs(f)<1e-6)return;let[p,m]=[Math.max(o,c,u),Math.max(s,l,d)];for(let i=Math.ceil(Math.min(s,l,d));i<=m;i++)for(let a=Math.ceil(Math.min(o,c,u));a<=p;a++){let p=((a-o)*(d-s)-(u-o)*(i-s))/f,m=((c-o)*(i-s)-(a-o)*(l-s))/f;p>=0&&m>=0&&p+m<=1&&(r[(i-t)*n+a-e]=1)}}function C3({dark:e},t,n,r,i,a){let o=new Float32Array(r);for(let s=0;s<n;s++){for(let t=0;t<r;t++)o[t]=e[s*i+t*a];for(let n=0;n<r;n++){let c=0;for(let e=Math.max(0,n-t);e<=Math.min(r-1,n+t);e++)c+=o[e];e[s*i+n*a]=c/(t*2+1)}}}function w3(e,t,n){let r=[];e.updateMatrixWorld(!0),e.traverseVisible(e=>void(e instanceof id&&r.push(e)));let i=({geometry:e})=>e.index?.count??e.attributes.position.count,a=new Float32Array(r.reduce((e,t)=>e+i(t),0)*2),o=0,[s,c,l,u]=[1/0,1/0,-1/0,-1/0];for(let e of r){let r=e.geometry.attributes.position.array,d=e.geometry.index?.array,f=e.matrixWorld.elements,p=i(e);for(let e=0;e<p;e+=3){let i=-1/0;for(let s=0;s<3;s++){let c=(d?d[e+s]:e+s)*3,[l,u,p]=[r[c],r[c+1],r[c+2]];i=Math.max(i,f[1]*l+f[5]*u+f[9]*p+f[13]),a[o+s*2]=x3(t.x+(f[0]*l+f[4]*u+f[8]*p+f[12])*n),a[o+s*2+1]=x3(t.z+(f[2]*l+f[6]*u+f[10]*p+f[14])*n)}if(!(i<f3))for(let e=o+6;o<e;o+=2)s=Math.min(s,a[o]),l=Math.max(l,a[o]),c=Math.min(c,a[o+1]),u=Math.max(u,a[o+1])}}if(!o)return{left:0,top:0,wide:0,deep:0,dark:new Float32Array};[s,c]=[Math.floor(s)-v3,Math.floor(c)-v3];let[d,f]=[Math.ceil(l)+v3+1-s,Math.ceil(u)+v3+1-c],p={left:s,top:c,wide:d,deep:f,dark:new Float32Array(d*f)};for(let e=0;e<o;e+=6)S3(p,a,e);for(let e of _3)C3(p,e,f,d,d,1),C3(p,e,d,f,1,d);return p}var T3=new Map,E3=new Float32Array(25600);function e6(...e){for(let[t,n]of e)n>0?T3.set(t,n):T3.delete(t);let t=e.map(([e])=>e).filter(e=>e.wide);if(!t.length)return;let n=Math.max(0,Math.min(...t.map(e=>e.left))),r=Math.max(0,Math.min(...t.map(e=>e.top))),i=Math.min(h3,Math.max(...t.map(e=>e.left+e.wide))),a=Math.min(h3,Math.max(...t.map(e=>e.top+e.deep)));for(let e=r;e<a;e++)E3.fill(1,e*h3+n,e*h3+i);for(let[e,t]of T3){let[o,s]=[Math.max(n,e.left),Math.min(i,e.left+e.wide)];for(let n=Math.max(r,e.top);n<Math.min(a,e.top+e.deep);n++){let r=(n-e.top)*e.wide-e.left;for(let i=o;i<s;i++)E3[n*h3+i]*=1-e.dark[r+i]*t}}for(let e=r;e<a;e++)for(let t=e*h3+n;t<e*h3+i;t++)b3[t]=Math.round((1-E3[t])*255);y3.needsUpdate=!0}function t6(e){let[t,n]=[e.onBeforeCompile,e.clone];return Object.assign(e,{onBeforeCompile:(n,r)=>{t.call(e,n,r),n.uniforms.groundShade={value:y3},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vStands;`).replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 stands = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            stands = instanceMatrix * stands;
          #endif
          vStands = (modelMatrix * stands).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vStands;
uniform sampler2D groundShade;`).replace(`#include <opaque_fragment>`,`float up = dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
          float under = texture2D(groundShade, vStands.xz / ${g3.toFixed(1)} + 0.5).r;
          under *= (1.0 - smoothstep(${f3}, ${p3}, vStands.y)) * smoothstep(0.5, 0.9, up);
          outgoingLight *= mix(vec3(1.0), vec3(${m3}), under);
          #include <opaque_fragment>`)},clone:()=>t6(n.call(e))})}var n6=3,r6=`0.53, 0.67, 0.81`,i6={value:Array.from({length:n6},()=>new ho(0,0,1,0))};function a6(e,t,n,r,i){i6.value[e].set(t,n,r,i)}function o6(e){let[t,n]=[e.onBeforeCompile,e.clone];return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.shadows=i6,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 ground = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ground = instanceMatrix * ground;
        #endif
        vGround = (modelMatrix * ground).xz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;
uniform vec4 shadows[${n6}];`).replace(`#include <opaque_fragment>`,`float shade = 0.0;
        for (int i = 0; i < ${n6}; i++) {
          float away = distance(vGround, shadows[i].xy) / shadows[i].z;
          shade = max(shade, shadows[i].w * smoothstep(1.0, 0.6, away));
        }
        outgoingLight *= mix(vec3(1.0), vec3(${r6}), shade);
        #include <opaque_fragment>`)},Object.assign(e,{customProgramCacheKey:()=>`under clouds ${t}`,clone:()=>o6(n.call(e))})}var s6=.65,c6=e=>1-Math.exp(-((e/s6)**3)),l6=.1,u6=.35,d6=2,f6=.3,p6=.15,m6=.25,h6=4.5,g6=.8,_6=.2,v6=.7,y6=e=>Math.exp(-e*e),b6=(e,t,n)=>e.strength*y6((t*e.direction.x+n*e.direction.z-e.along)/u6),x6=(t,n)=>{let{puffSeconds:r,puffSpeed:i}=e.wind,a=(n-t.age*i)/f6;return a>3||a<-3?0:Math.min(1,t.age/m6)*(1-(t.age/r)**3)*t.left*y6(a)},S6=20,C6=e.oceanRadius*2.1,w6=.1,T6=25,E6=4,eb=1.6,tb=.06,nb=.5,rb=[{speed:2.6,x:1.1,z:1.7},{speed:1.9,x:-1.6,z:.9}],ib=new sd(new Uint16Array(800),S6,S6,er,mn);ib.minFilter=ib.magFilter=rn;var ab=ib.image.data,ob=e=>((e+.5)/S6-.5)*C6,sb=e=>Math.min(18.999,Math.max(0,(e/C6+.5)*S6-.5)),cb=t=>e.wind.treeLean*c6(t);function lb(e){let[t,n]=[e.onBeforeCompile,e.clone];return Object.assign(e,{onBeforeCompile:(n,r)=>{t.call(e,n,r),n.uniforms.leaning={value:ib},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 sway;
uniform sampler2D leaning;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          if (sway.x > 0.0) {
            vec2 at = (modelMatrix * vec4(transformed, 1.0)).xz;
            vec2 lean = texture2D(leaning, at / ${C6.toFixed(1)} + 0.5).xy;
            // A bent tree is no longer than a straight one.
            transformed += vec3(lean.x, -0.5 * dot(lean, lean), lean.y) * sway.x;
            transformed.y -= dot(lean, sway.yz);
          }`)},clone:()=>lb(n.call(e))})}var ub=.3,db=Math.cos(Ca.degToRad(62)),fb=.7,pb=.2,mb=.5,hb=[1,.85,.55];function gb(e){let t=e.clone;return Object.assign(e,{onBeforeCompile:e=>{let t=Y.lights_lambert_pars_fragment.replace(`saturate( dot( geometryNormal, directLight.direction ) )`,`saturate( ( dot( geometryNormal, directLight.direction ) + ${ub} ) / 1.3 )`);e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,t)},clone:()=>gb(t.call(e))})}var _b=o6(lb(t6(gb(new pm({vertexColors:!0}))))),vb=o6(new fm({name:`window`,color:`#ffd76a`,emissive:`#ffb52e`,emissiveIntensity:.35})),yb=25e-5;function bb(e){let t=(e.index?e.toNonIndexed():e).getAttribute(`position`).array,n=t.length/3,r=new Float32Array(n),i=new Float32Array(n);for(let e=0,a=0;e<n;e+=3,a+=9){let n=t[a+3]-t[a],o=t[a+4]-t[a+1],s=t[a+5]-t[a+2],c=t[a+6]-t[a],l=t[a+7]-t[a+1],u=t[a+8]-t[a+2];r[e]=o*u-s*l,r[e+1]=s*c-n*u,r[e+2]=n*l-o*c;let d=Math.sqrt(r[e]**2+r[e+1]**2+r[e+2]**2)||1;for(let t=e;t<e+3;t++)i[t]=r[t]/d}let a=2**Math.ceil(Math.log2(n)),o=new Int32Array(a).fill(-1),s=new Int32Array(n),c=new Int32Array(n);for(let e=0;e<n;e++){let[n,r,i]=[Math.round(t[e*3]/yb),Math.round(t[e*3+1]/yb),Math.round(t[e*3+2]/yb)],l=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&a-1;c[e]=l,s[e]=o[l],o[l]=e}let l=new Float32Array(t.length),u=new Uint8Array(n),d=new Int32Array(n);for(let e=0;e<n;e++){if(u[e])continue;let[n,a,f,p]=[1,0,0,0];d[0]=e,u[e]=1;for(let l=0;l<n;l++){let m=d[l]-d[l]%3;a+=r[m],f+=r[m+1],p+=r[m+2];for(let r=o[c[e]];r>=0;r=s[r]){if(u[r])continue;let a=r-r%3;i[m]*i[a]+i[m+1]*i[a+1]+i[m+2]*i[a+2]<db||Math.abs(t[r*3]-t[e*3])+Math.abs(t[r*3+1]-t[e*3+1])+Math.abs(t[r*3+2]-t[e*3+2])>yb*3||(u[r]=1,d[n++]=r)}}let m=Math.sqrt(a*a+f*f+p*p)||1;for(let e=0;e<n;e++){let t=d[e]*3;l[t]=a/m,l[t+1]=f/m,l[t+2]=p/m}}return{at:t,looks:l}}var xb=500;function Sb(e){let t=new Map;return(...n)=>{let r=n.join(),i=t.get(r);return i||(t.size>=xb&&t.clear(),t.set(r,i=bb(e(...n)))),i}}var Cb=[`position`,`normal`,`color`],wb=1.3;function Tb(e,{foot:t,tall:n}){let r=new Float32Array(e.length);for(let i=0;i<r.length;i+=3){let a=Math.max(0,(e[i+1]-t[1])/n),o=wb*a**.30000000000000004;r[i]=n*a**wb,r[i+1]=(e[i]-t[0])*o,r[i+2]=(e[i+2]-t[2])*o}return r}var Z=class{pieces=[];add(e,t,{at:n=[0,0,0],scale:r=1,turn:i=[0,0,0],facet:a=fb,bends:o}={}){let{at:s,looks:c}=e instanceof tu?bb(e):e,l=typeof r==`number`?[r,r,r]:r,u=new bo().compose(new K(...n),new wa().setFromEuler(new rs(...i)),new K(...l)),d=u.elements,f=new q().getNormalMatrix(u).elements,p=new J(t),m=new Float32Array(s.length),h=new Float32Array(s.length),g=new Float32Array(s.length),_=1/0,v=-1/0;for(let e=0;e<s.length;e+=3){let t=s[e],n=s[e+1],r=s[e+2];m[e]=d[0]*t+d[4]*n+d[8]*r+d[12],m[e+1]=d[1]*t+d[5]*n+d[9]*r+d[13],m[e+2]=d[2]*t+d[6]*n+d[10]*r+d[14],_=Math.min(_,m[e+1]),v=Math.max(v,m[e+1])}let y=Math.max(1e-6,v-_),b=pb*Math.min(1,y/mb);for(let e=0;e<s.length;e+=3){let t=1-(m[e+1]-_)/y,n=b*t*Math.sqrt(t);g[e]=p.r*(1-n*hb[0]),g[e+1]=p.g*(1-n*hb[1]),g[e+2]=p.b*(1-n*hb[2])}for(let e=0;e<s.length;e+=9){let t=m[e+3]-m[e],n=m[e+4]-m[e+1],r=m[e+5]-m[e+2],i=m[e+6]-m[e],o=m[e+7]-m[e+1],s=m[e+8]-m[e+2],l=n*s-r*o,u=r*i-t*s,d=t*o-n*i,p=a/(Math.sqrt(l*l+u*u+d*d)||1);for(let t=e;t<e+9;t+=3){let e=f[0]*c[t]+f[3]*c[t+1]+f[6]*c[t+2],n=f[1]*c[t]+f[4]*c[t+1]+f[7]*c[t+2],r=f[2]*c[t]+f[5]*c[t+1]+f[8]*c[t+2],i=(1-a)/(Math.sqrt(e*e+n*n+r*r)||1),o=e*i+l*p,s=n*i+u*p,m=r*i+d*p,g=Math.sqrt(o*o+s*s+m*m)||1;h[t]=o/g,h[t+1]=s/g,h[t+2]=m/g}}return this.pieces.push({position:m,normal:h,color:g,sway:o&&Tb(m,o)}),this}build(e=_b){let t=new tu,n=this.pieces.reduce((e,t)=>e+t.position.length,0);for(let e of Cb){let r=new Float32Array(n),i=0;for(let t of this.pieces)r.set(t[e],i),i+=t[e].length;t.setAttribute(e,new dl(r,3))}if(this.pieces.some(e=>e.sway)){let e=new Float32Array(n),r=0;for(let{sway:t,position:n}of this.pieces)t&&e.set(t,r),r+=n.length;t.setAttribute(`sway`,new dl(e,3))}return this.pieces=[],new id(t,e)}},Eb=(e,t=1)=>new wp(e,t),e8=(e,t=7,n=5)=>new em(e,t,n),t8=(e,t=7)=>new rf(e,e*.35,t,1,!0),n8=(e,t,n)=>new ef(e,t,n),r8=(e,t,n,r=8)=>new nf(e,t,n,r);function i8(e,t){let n=[],r=[],i=new K(1,0,0);e.forEach((a,o)=>{let s=e[Math.min(o+1,e.length-1)].clone().sub(e[Math.max(o-1,0)]);Math.hypot(s.x,s.z)>1e-4&&i.set(s.z,0,-s.x).normalize();let c=t(o/(e.length-1))/2;for(let e of[-1,0,1])n.push(a.x+i.x*c*e,a.y,a.z+i.z*c*e);if(o===0)return;let[l,u]=[o*3,o*3-3];for(let e of[0,1])r.push(u+e,l+e,u+e+1,l+e,l+e+1,u+e+1)});let a=new tu;return a.setAttribute(`position`,new ml(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function a8(e){e.traverse(e=>{e instanceof id&&e.geometry.dispose()})}function o8(e,t,n){let r=Math.sin((e+1)*(t*78.233+12.9898))*43758.5453;return n[Math.floor((r-Math.floor(r))*n.length)]}var s8=Math.PI*2,c8=(e,t=1)=>e.reduce((n,r,i)=>{let a=e[(i+1)%e.length];return n+r[0]*a[t]-a[0]*r[t]},0);function l8(e,t=`closed`){let n=e[0].length,r={closed:n-2,dented:n,open:0}[t],i=new Float32Array(((e.length-1)*n*2+r)*9),a=c8(e[0],2)>0,o=0,s=e=>{i[o++]=e[0],i[o++]=e[1],i[o++]=e[2]},c=(e,t,n)=>{s(e),s(a?n:t),s(a?t:n)};for(let t=1;t<e.length;t++)for(let r=0;r<n;r++){let[i,a,o]=[e[t-1],e[t],(r+1)%n];c(i[r],i[o],a[o]),c(i[r],a[o],a[r])}let l=e[e.length-1];if(t===`closed`)for(let e=2;e<n;e++)c(l[0],l[e-1],l[e]);if(t===`dented`){let e=[0,1,2].map(e=>l.reduce((t,n)=>t+n[e],0)/n);l.forEach((t,r)=>c(e,t,l[(r+1)%n]))}return new tu().setAttribute(`position`,new dl(i,3))}var u8=(e,t)=>e.map(([e,n])=>[e,t,n]);function d8(e,t,n=1){return e.flatMap(([r,i],a)=>{let o=typeof t==`number`?t:t[a];if(!o)return[[r,i]];let[s,c]=[e[(a+e.length-1)%e.length],e[(a+1)%e.length]].map(([e,t])=>{let n=Math.min(.5,o/Math.hypot(e-r,t-i));return[(e-r)*n,(t-i)*n]});return Array.from({length:n+1},(e,t)=>{let[a,o]=[(1-t/n)**2,(t/n)**2];return[r+s[0]*a+c[0]*o,i+s[1]*a+c[1]*o]})})}function f8(e,t){let n=Math.sign(c8(e)),r=(e,t)=>{let r=Math.hypot(t[0]-e[0],t[1]-e[1]);return[(e[1]-t[1])/r*n,(t[0]-e[0])/r*n]};return e.map((n,i)=>{let[a,o]=[r(e[(i+e.length-1)%e.length],n),r(n,e[(i+1)%e.length])],s=t/(1+a[0]*o[0]+a[1]*o[1]);return[n[0]+(a[0]+o[0])*s,n[1]+(a[1]+o[1])*s]})}var p8=(e,t,n)=>l8(e.map(([e,n])=>Array.from({length:t},(r,i)=>{let a=i/t*s8;return[Math.sin(a)*e,n,Math.cos(a)*e]})),n);function m8({at:e,looks:t},n){let r=[0,1,2].map(()=>new K),[i,a,o]=r,s=[];for(let t=0;t<e.length;t+=9)if(r.forEach((n,r)=>n.fromArray(e,t+r*3)),n(r,a.clone().sub(i).cross(o.clone().sub(i)).normalize()))for(let e=t;e<t+9;e++)s.push(e);return{at:s.map(t=>e[t]),looks:Float32Array.from(s,e=>t[e])}}var Q=Sb(Eb),h8=Sb(n8),g8=(e,t)=>[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],_8=Sb((e,t,n,r=Math.min(.1,Math.min(e,n)*.14))=>{let i=r?d8(g8(e,n),r):g8(e,n),a=Math.min(r||Math.min(e,n)*.16,t*.42);return l8([u8(i,-t/2),u8(i,t/2-a),u8(f8(i,a),t/2)])}),v8=(e,t,n,r)=>l8([u8(e,-r/2),u8(f8(e,Math.min(.03,r/2,t*.12,n*.12)),r/2)]).rotateX(Math.PI/2),y8=Sb((e,t,n)=>v8(d8(g8(e,t),Math.min(e,t)*.26),e,t,n)),b8=Sb((e,t,n)=>{let r=Math.min(e*.46,t*.46);return v8(d8(g8(e,t),[r,r,0,0],2),e,t,n)}),x8=Sb((e,t)=>p8([[e,-t/2],[e,t/2]],6,`open`)),S8=Sb((e,t)=>l8([[.94,-.02],[1,.08],[.55,.55],[.17,.95]].map(([n,r])=>u8(d8(g8(e*n*2,e*n*2),e*n*.4),r*t)))),C8=Sb((e,t,n)=>{let r=d8([[-e/2,0],[e/2,0],[0,-t]],[.08,.08,.2]);return l8([u8(r,-n/2),u8(r,n/2-.045),u8(f8(r,.045),n/2)]).rotateX(Math.PI/2)}),w8=Sb((e,t,n,r=8)=>{let i=Math.min(.09,e*.42,n*.4);return p8([[t,-n/2],[e+(t-e)*i/n,n/2-i],[e-i,n/2]],r)}),T8=Sb((e,t,n=8)=>p8([[.86,0],[1,.09],[.6,.52],[.26,.85],[.1,.96]].map(([n,r])=>[n*e,(r-.5)*t]),n)),E8=[[[0,-.03,.2,.37],[-.3,.09,-.08,.38],[.27,.04,-.1,.4],[-.62,-.04,.02,.3],[.64,-.05,.02,.29],[-.84,-.13,.08,.17],[0,.05,-.32,.27]],[[.12,-.04,.2,.37],[-.18,.1,-.1,.41],[.38,.03,-.12,.34],[-.54,-.02,.02,.32],[.62,-.06,.04,.27],[-.83,-.13,.08,.18],[.84,-.14,.02,.17]],[[-.05,-.03,.2,.37],[.3,.1,-.08,.39],[-.3,.05,-.12,.37],[.64,-.04,.03,.31],[-.63,-.05,.03,.28],[.85,-.14,.12,.15],[.02,.05,-.33,.26]]],ex=-.27,tx=.2,nx=.94,[rx,ix,ax]=[`#eff4fa`,`#e3edf8`,`#b5d3ee`].map(e=>new J(e)),ox=`#2b2b33`;function sx([e,t,n,r]){let i=new Z,a=(i,a,o)=>({at:[e+Math.sin(i)*Math.cos(a)*r*o,t+Math.sin(a)*r*o,n+Math.cos(i)*Math.cos(a)*r*o],turn:[-a,i,0]}),o=e=>new tm(e,.017,4,8,Math.PI).rotateZ(Math.PI);for(let e of[-1,1])i.add(o(.062),ox,a(e*.42,.62,.99)),i.add(t8(.065,8).rotateX(Math.PI/2),`#ffb0bf`,a(e*.74,.38,.97));return i.add(o(.05),ox,a(0,.45,.99)).build().geometry}var cx=[.3,.6,.87].flatMap(e=>[-.55,0,.55].map(t=>{let n=Math.sqrt(1-e**2);return new K(t*n,e,Math.sqrt(1-t**2)*n)})),lx=([e,t,n,r],i)=>{let a=Eb(r,r<tx?1:2).rotateY(i*1.3).rotateX(i*.7).translate(e,t,n),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++)o.getY(e)<t&&o.setY(e,t+(o.getY(e)-t)*(t-ex)/r);return bb(a)};function ux([e,t,n,r],i,a){let o=new K(e,t,n).sub(i);return o.addScaledVector(a,-Math.max(0,o.dot(a))),o.y>0&&(o.y*=r/(t-ex)),o.length()<r*nx}function dx(e){let t=E8[e%E8.length],n=new Z;t.forEach((e,r)=>{let i=t.filter(t=>t!==e&&t[3]>=tx);n.add(m8(lx(e,r),(e,t)=>cx.some(n=>t.dot(n)>0&&!i.some(t=>e.every(e=>ux(t,e,n))))),`#ffffff`)});let r=n.build().geometry,[i,a]=[r.getAttribute(`position`),r.getAttribute(`color`)],o=new J;for(let e=0;e<i.count;e+=3){let t=(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3;t>.1?o.lerpColors(ix,rx,Math.min(1,(t-.1)/.2)):o.lerpColors(ax,ix,(t-ex)/.37);for(let t=0;t<3;t++)a.setXYZ(e+t,o.r,o.g,o.b)}return{whole:u3([sx(t[0]),r]),puffs:r}}var fx=[{aside:.62,up:.16,ahead:.05,size:.34,after:0},{aside:-.58,up:.3,ahead:.12,size:.27,after:.1},{aside:.1,up:.52,ahead:-.05,size:.22,after:.2}],px=.35,mx=1.7,hx=.45,gx=.25,_x=fx.length*2,vx=e=>Ca.smoothstep(e,0,1);function yx(e,t){let n=new gd(new Z().add(Eb(1,1),`#eaf1f9`).build().geometry,t,_x);n.name=`wisps`,n.count=0,n.frustumCulled=!1,e.add(n);let r=[],i=new Ss;return{leave(e,t,n,i,a){let o=Math.hypot(i,a)||1,[s,c]=[i/o,a/o],l=fx.map(({aside:r,up:i,ahead:a,size:o,after:l})=>({x:e+s*a-c*r,y:t+i,z:n+c*a+s*r,dx:s,dz:c,size:o,age:-l}));r=[...r,...l].slice(-_x)},update(e){if(r.length||n.count){for(let t of r)t.age+=e;r=r.filter(e=>e.age<mx),n.count=0;for(let e of r){if(e.age<=0)continue;let t=1-(1-e.age/mx)**2;i.position.set(e.x+e.dx*hx*t,e.y+gx*t,e.z+e.dz*hx*t),i.scale.setScalar(e.size*vx(e.age/px)*vx((mx-e.age)/1.35)),i.updateMatrix(),n.setMatrixAt(n.count++,i.matrix)}n.instanceMatrix.needsUpdate=!0}}}}var bx=.2,xx=.08,Sx=2,Cx=1.6,wx={left:bx,clear:.3,whole:.8},Tx=.1,Ex=1,e5=.96,t5=.18,n5=.7,r5=4,i5=.8,a5=1.6,o5=.6,s5=.5,c5=.55,l5=.12,u5=.8,d5=2.2,f5=.09,p5=.3,m5=.5,h5=.55,g5=.65,_5=.75,v5=.09,y5=.8,b5=.5,x5=10,S5=new pu({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function C5(e){let t=new fm({vertexColors:!0,roughness:1,transparent:!0,emissive:`#7fb2e6`,emissiveIntensity:.2});return t.userData.hole=e,t.onBeforeCompile=t=>{t.uniforms.hole=e,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 hole;`).replace(`#include <opaque_fragment>`,`float away = distance(-vViewPosition.xy / vViewPosition.z, hole.xy) * vViewPosition.z / hole.w;
      diffuseColor.a *= 1.0 - hole.z * ${1-wx.left} * (1.0 - smoothstep(${wx.clear.toFixed(2)}, ${wx.whole.toFixed(2)}, away));
      #include <opaque_fragment>`)},t}var w5=e.oceanRadius*1.05,T5=64;function E5(e){let t=e.getAttribute(`position`),n=e.getIndex().array,r=e=>Math.min(63,Math.max(0,Math.floor((e+w5)/(2*w5)*T5))),i=Array.from({length:4096},()=>[]);for(let e=0;e<n.length;e+=3){let a=[n[e],n[e+1],n[e+2]],[o,s]=[a.map(e=>t.getX(e)),a.map(e=>t.getZ(e))];for(let t=r(Math.min(...s));t<=r(Math.max(...s));t++)for(let n=r(Math.min(...o));n<=r(Math.max(...o));n++)i[t*T5+n].push(e)}let a=[0,0,0],o=(e,r,i)=>{let[o,s,c]=[n[e],n[e+1],n[e+2]],[l,u]=[t.getX(c),t.getZ(c)],[d,f,p,m]=[t.getX(o)-l,t.getZ(o)-u,t.getX(s)-l,t.getZ(s)-u],h=d*m-p*f;return a[0]=((r-l)*m-p*(i-u))/h,a[1]=(d*(i-u)-(r-l)*f)/h,a[2]=1-a[0]-a[1],Math.min(a[0],a[1],a[2])};return(e,t,s)=>{let c=-1,l=-1/0;for(let e of i[r(s)*T5+r(t)]){let n=o(e,t,s);if(n>l&&([c,l]=[e,n]),n>=0)break}if(c<0)return 0;o(c,t,s);let[u,d]=[0,0];for(let t=0;t<3;t++){let r=Math.max(0,a[t]);u+=e(n[c+t])*r,d+=r}return u/d}}var e7={wide:1,deep:1},t7=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function n7(e,t,n){let[r,i]=[n.x-t.x,n.z-t.z],a=((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i),o=Math.min(1,Math.max(0,a));return t7(e,{x:t.x+o*r,z:t.z+o*i})}function r7(e,t,n,r){if(e===n||e===r||t===n||t===r)return!1;let i=(e,t,n)=>(t.x-e.x)*(n.z-e.z)>(t.z-e.z)*(n.x-e.x);return i(e,t,n)!==i(e,t,r)&&i(n,r,e)!==i(n,r,t)}function i7({u:e,v:t},{wide:n,deep:r}=e7){let i=2*e-1,a=2*t-1;return{x:i*Math.sqrt(1-a*a/2)*n,z:a*Math.sqrt(1-i*i/2)*r}}function a7(e,{wide:t,deep:n}){if(Math.hypot(e.x/t,e.z/n)<=1)return e;let[r,i]=[Math.SQRT1_2,Math.SQRT1_2],[a,o]=[Math.abs(e.x),Math.abs(e.z)];for(let e=0;e<6;e++){let e={x:(t**2-n**2)*r**3/t,z:(n**2-t**2)*i**3/n},s=Math.hypot(t*r-e.x,n*i-e.z),c=Math.hypot(a-e.x,o-e.z);r=Math.max(0,(a-e.x)*s/c+e.x)/t,i=Math.max(0,(o-e.z)*s/c+e.z)/n;let l=Math.hypot(r,i);r/=l,i/=l}return{x:Math.sign(e.x)*t*r,z:Math.sign(e.z)*n*i}}function o7(e,t=e7){let n=a7(e,t),r=1/Math.max(1,Math.hypot(n.x/t.wide,n.z/t.deep)),i=n.x/t.wide*r,a=n.z/t.deep*r,o=e=>Math.sqrt(Math.max(0,e)),s=(e,t)=>{let n=2+e*e-t*t,r=2*Math.SQRT2*e;return(o(n+r)-o(n-r))/2};return{u:(s(i,a)+1)/2,v:(s(a,i)+1)/2}}var s7=3600;function c7(e,t){let n=t=>e[(t+1)%e.length],r=e.map((e,t)=>t7(e,n(t))),i=r.reduce((e,t)=>e+t)/t,a=[],o=0;return e.forEach((e,s)=>{for(;a.length<t&&a.length*i<=o+r[s];){let t=r[s]?(a.length*i-o)/r[s]:0;a.push({x:e.x+(n(s).x-e.x)*t,z:e.z+(n(s).z-e.z)*t})}o+=r[s]}),a}function l7(e,t){let n=new tu;return n.setAttribute(`position`,new ml(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function u7(e,{thick:t,tuck:n}){let r=[[-.055,.1],[n*.45,.74],[n*.45+.36,1]],i=e.flatMap(({x:e,z:t})=>[e,0,t]),a=e.length/2;for(let[n,o]of r)for(let r=0;r<a;r++){let[a,s,c]=[e.at(r*2-1),e[r*2],e[r*2+1]],l=t7(a,c)/n;i.push(s.x-(a.z-c.z)/l,-t*o,s.z-(c.x-a.x)/l)}let o=[];for(let e=0;e<a;e++){let t=(e+1)%a,[n,i,s]=[e*2,e*2+1,t*2],c=n=>[a*2+n*a+e,a*2+n*a+t],[l,u]=c(0);o.push(n,l,i,i,l,u,i,u,s);for(let e=1;e<r.length;e++){let[[t,n],[r,i]]=[c(e-1),c(e)];o.push(t,r,n,n,r,i)}}return l7(i,o)}function d7(t,n){let r=e.oceanRadius/n,i=n*6,a=t.deep>t.wide,o=a?{wide:t.deep,deep:t.wide}:t,[s,c]=[c4(o,0).x,c4(o,Math.PI/2).z],l=s-c,u=Math.round(c/r),d=Math.round(2*l/r),f=Array.from({length:d+1},(e,t)=>({x:d?l-2*l*t/d:0,z:0})),p=f.map(()=>0),m=[],h=e=>{let t=e%(2*d||1);return t<=d?t:2*d-t},g=[],_=Array.from({length:s7},(e,t)=>{let n=-t/s7*Math.PI*2;return{...c4(o,n),end:Math.sign(Math.cos(n))*l}});for(let e=1;e<=u;e++){let t=e/u,n=_.map(({x:e,z:n,end:r})=>({x:e*t+r*(1-t),z:n*t})),r=f.length,a=2*d+6*e,o=e===u?Math.ceil(i/a):1;g=c7(n,a*o),f.push(...g),p.push(...g.map(()=>t*t));let s=e=>r+e%(a*o),c=e=>s(e*o),[l,v]=[0,0];for(let t of[e,e+d,e,e,e+d,e])for(let e=0;e<t;e++,l++){for(let e=l*o;e<(l+1)*o;e++)m.push(s(e),s(e+1),h(v));e<t-1&&m.push(c(l+1),h(v+1),h(v++))}h=c}let v=({x:e,z:t})=>a?{x:t,z:-e}:{x:e,z:t};return{surface:l7(f.map(v).flatMap(({x:e,z:t})=>[e,0,t]),m),slab:u7(g.map(v),a4(t)),calm:p,rim:f.length-g.length}}var f7=[{x:1.1,z:0,speed:.9,high:.13},{x:.6,z:1.7,speed:-.7,high:.12},{x:2.3,z:-2.3,speed:1.1,high:.04}],p7=[{x:12.3,z:4.1,speed:4.6},{x:-5.7,z:13.9,speed:-3.7},{x:8.9,z:-9.7,speed:4.1}],m7=.03,h7=`#41bbe8`,g7=`#63c8ef`,_7=`#3cb5e3`,v7=.12,y7=1.6,b7=4,x7=4,S7=1.3,C7=.4,w7=.05,T7=.5,E7=.03,e9=.05,t9=3,n9=.05,r9=.6,i9=.05,a9=.22,o9=.07,s9=.45,c9=.04,l9=.2,u9=.35,d9=.06,f9=.06,p9=[.17,.29],m9=[.1,.6],h9=[.88,1],g9=.02,_9=.22/(2*Math.PI)/(2*g9),v9=.75,y9=e=>`vec3(${new J(e).toArray().map(e=>e.toFixed(4))})`;function b9(){let e=gb(new pm),t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float foam;
attribute vec3 part;
varying float vFoam;
varying vec3 vPart;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFoam = foam;
vPart = part;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFoam;
varying vec3 vPart;`).replace(`#include <color_fragment>`,`float top = vPart.y / max(0.001, length(vPart));
        float pale = vFoam * smoothstep(${p9}, vFoam) * smoothstep(${h9.map(e=>e.toFixed(2))}, top);
        vec3 sea = mix(${y9(h7)}, ${y9(_7)}, smoothstep(${m9}, -vFoam));
        diffuseColor.rgb = mix(sea, ${y9(g7)}, pale);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        vec3 facet = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        normal = normalize(mix(normal, facet, ${v9}));`)},o6(e)}var x9=gb(new pm({vertexColors:!0})),S9=.2,C9=`#2787bd`;function w9(e){let t=e.getAttribute(`position`),[n,r,i]=[new J(h7),new J(C9),new J],a=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)i.lerpColors(n,r,Math.min(1,-t.getY(e)/S9)).toArray(a,e*3);return new dl(a,3)}function T9(e){let t=e.getIndex().array,n=Array.from({length:e.getAttribute(`position`).count},()=>new Set);for(let e=0;e<t.length;e+=3)for(let[r,i]of[[0,1],[1,2],[2,0]])n[t[e+r]].add(t[e+i]),n[t[e+i]].add(t[e+r]);let r=new Uint32Array(n.length+1);return n.forEach((e,t)=>r[t+1]=r[t]+e.size),{list:Uint32Array.from(n.flatMap(e=>[...e])),from:r}}function E9(e,t,n){let{surface:r,slab:i,calm:a,rim:o}=d7(e,t);i.setAttribute(`color`,w9(i));let s=r.getAttribute(`position`),c=new dl(new Float32Array(s.count),1);s.setUsage(Ei),c.setUsage(Ei),r.setAttribute(`foam`,c);let l=new dl(new Float32Array(s.count*3),3).setUsage(Ei);r.setAttribute(`part`,l);let u=new id(r,n);u.name=`surface`;let d=new id(i,x9);return d.name=`slab`,u.add(d),{mesh:u,side:i.getAttribute(`position`),below:i.getAttribute(`position`).getY(s.count-o),position:s,foam:c,part:l,calm:a,rim:o,read:E5(r),going:new Int8Array(s.count).fill(1),turned:new Float32Array(s.count).fill(-1),near:T9(r),ripple:new Float32Array(s.count),lifted:new Float32Array(s.count),slosh:new Float32Array(s.count),dip:new Float32Array(s.count),wake:new Float32Array(s.count),asideX:new Float32Array(s.count),asideZ:new Float32Array(s.count),rings:t}}var eS=()=>0,tS=.9,nS=9,rS=.35,iS=3,aS=.3;function oS(e,t){let{geometry:n,material:r}=new Z().add(e,`#f2fbff`,{facet:.3}).build();return new gd(n,r,t)}var sS=.5,cS=.085,lS=9,uS=1.7,dS=3.4,fS=7,pS=2,mS=2.5,hS=.5,gS=1.2,_S=.045,vS=.012,yS=4,bS=.004,xS=.025,SS=[0,1.05,1.25,1.4,1.55],$=.42,CS=`#f3d38a`,wS=`#8ccf5a`;function TS(e){return SS[e]}var ES=[[1,-.37],[.886,.2],[.79,.33]],eC=[[.82,.26],[.79,.365],[.69,$]],tC=.04,nC=.4,rC=e=>Sb(t=>{let n=d8(Array.from({length:11},(e,n)=>{let r=n/11*Math.PI*2;return[Math.sin(r)*t,Math.cos(r)*t]}),t*tC);return l8(e.map(([e,t])=>u8(n.map(([t,n])=>[t*e,n*e]),t)))}),iC=rC(ES),aC=rC(eC);function oC(e,t,n=wS){let r=TS(e),i={turn:[0,t*Math.PI*2,0],facet:nC},a=new Z().add(iC(r),CS,i);return e>1&&a.add(aC(r),n,i),new Cs().add(a.build())}var sC=TS(4),cC=.22;function lC(e,t){return sC-.11*t*Math.cos(Math.min(1,Math.abs(e))*Math.PI/2)**2}function uC(e,t,n){let r=Math.hypot(e.x,e.z),i=Math.abs(t*e.x+n*e.z)/r,a=Math.abs(t*e.z-n*e.x)/r,o=i>r?Math.hypot(i-r,a):a;return lC(i/r,r)-cC-o}var dC={color:CS,edge:[[0,-.37],[.2,.2],[.33,.33]]},fC={color:wS,edge:[[.28,.26],[.33,.365],[.47,$]]};function pC({edge:e},t){let n=e.findIndex(([e])=>e>=t);if(n<0)return e[e.length-1][1];if(n===0)return-1/0;let[[r,i],[a,o]]=[e[n-1],e[n]];return i+(o-i)*(t-r)/(a-r)}var mC=e=>Math.max(dC.edge[0][1],pC(dC,e),pC(fC,e)),hC=(e,t,n)=>mC(uC(e,t,n)+cC);function gC(e,t,n=()=>[fC]){let r=Math.hypot(e.x,e.z),[i,a]=[e.x/r,e.z/r],o=r*.4,s=e=>1+.045*Math.sin(t*50+e*2.4),c=e=>[-1,1].flatMap(t=>[-1,0,1].map(n=>[n*t*-o,t*(lC(n*o/r,r)-e)])),l=(e,t)=>d8(e,e.map((e,n)=>t.includes(n)?0:.2)),u=e=>t=>{let n=lC(o/r,r)-t,i=Array.from({length:7},(n,i)=>{let a=(i/6-.5)*Math.PI,o=sC*(i===0||i===6?1:s(i+e*9))-t;return[e*(r+Math.cos(a)*o),Math.sin(a)*o]});return l([[e*o,-n],...i,[e*o,n]],[0,8])},d=(e,t,{edge:n},s)=>{let[c,l]=n[n.length-1],u=sC-c-.09;for(let n=o+.2;n<r+u-.12;n+=.3){let o=n<r?lC(n/r,r)-c-.09:Math.sqrt(u*u-(n-r)**2);e.add(n8(.13,.1,o*2),s,{at:[t*(n-r)*i,l,t*(n-r)*a],turn:[0,-Math.atan2(a,i),0]})}};return[[-1,u(-1)],[0,c],[1,u(1)]].map(([e,t])=>{let o=e*r,s=e=>t(e).map(([e,t])=>[(e-o)*i-t*a,(e-o)*a+t*i]),c=new Z;for(let t of[dC,...n(e)])c.add(l8(t.edge.map(([e,t])=>u8(s(e),t)),`dented`),t.color,{facet:nC}),t.ridges&&d(c,e,t,t.ridges);let l=c.build();return l.position.set(o*i,0,o*a),l})}var _C=5,vC=4,yC=.2,bC=.3,xC=.8,SC=.12,CC=.13,wC=12,TC=.05,EC=.618,ew=.755;function tw(){let e=Eb(1),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=Math.max(0,t.getY(e)),r=1-.55*n**2;t.setXYZ(e,t.getX(e)*r,t.getY(e)+.75*n**2,t.getZ(e)*r)}return e.computeVertexNormals(),e}var nw=[`#ff7f78`,`#ffb45f`,`#ffe272`,`#8fdc92`,`#74bdf4`,`#b795ea`],rw=.053,iw=[[0,0],[.24,.2],[.76,.2],[1,0]],aw=26,ow=[1,1-nw.length*rw].map(e=>({x:e,y:-.4}));function sw(){let e=[{x:0,y:-.4,angle:Math.PI},...Array.from({length:27},(e,t)=>({x:0,y:0,angle:Math.PI*(1-t/aw)})),{x:0,y:-.4,angle:0}],t=nw.map((t,n)=>{let r=e.flatMap(({y:e,angle:t})=>iw.flatMap(([r,i])=>{let a=1-(n+r)*rw;return[Math.cos(t)*a,e+Math.sin(t)*a,i*rw]})),i=[];for(let t=0;t<e.length-1;t++)for(let e=0;e<iw.length-1;e++){let[n,r]=[t*iw.length+e,(t+1)*iw.length+e];i.push(n,n+1,r,r,n+1,r+1)}let a=new tu;a.setAttribute(`position`,new ml(r,3)),a.setIndex(i);let o=new J(t);return a.setAttribute(`color`,new ml(r.map((e,t)=>o.toArray()[t%3]),3)),a}),n=u3(t);return t.forEach(e=>e.dispose()),n.computeVertexNormals(),n}var cw=1,lw=1.6,uw=.88,dw=.12,fw=3,pw=.95,mw=.9,hw=2.6,gw=new fu,_w=new au(new K(0,1,0),0),vw=`#2b2b33`,yw=`#ffffff`,bw=10,xw=.58,Sw=.18,Cw=Math.PI/2,ww=e=>[Math.sin(e*Cw),Math.cos(e*Cw)];function Tw(e,t,n){let r=e.rotateX(Cw-xw).rotateY(-t*Sw).getAttribute(`position`);for(let e=0;n&&e<r.count;e++){let t=.55-r.getX(e)**2*.8;r.getY(e)<t&&r.setXYZ(e,r.getX(e),t+(r.getY(e)-t)*.12,r.getZ(e)*.6)}return e}var Ew=Sb((e,t,...n)=>Tw(p8(n.map(ww),bw,`open`),e,t)),eT=Sb((e,t,n)=>Tw(p8([ww(n)],bw),e,t)),tT=Sb(()=>p8([ww(.13)],6).rotateX(Cw-xw-.18).rotateY(-.22)),nT=Sb(e=>new em(1.09,3,6,-.25*Cw,(1.25-e)*Cw).rotateZ(-Cw)),rT=Sb(()=>new rf(.2,.8,3,1,!0).translate(0,.4,0));function iT(e,t,{y:n,z:r,apart:i,scale:a=1}){let{iris:o,size:s,tall:c=1,colour:l,dark:u,lid:d,lidColor:f=vw,lashes:p,smile:m}=t,h=s*a,g=[h,h*c,h],_=Number(!!m);for(let t of[-1,1]){let m=[t*i,n,r+(.1-s)*a*.7],v={at:m,scale:g,facet:0};l<1&&e.add(Ew(t,_,1.2,(1.2+l)/2,l),yw,v);let y=l>1&&s>.12?[l,(l+u)/2,u]:[l,u];if(e.add(Ew(t,_,...y),o,v),e.add(eT(t,_,u),vw,v),(d??1)>.5&&e.add(tT(),yw,{at:m,scale:g.map(e=>e*1.04),facet:0}),d!==void 0&&e.add(nT(d),f,{at:m,scale:g,turn:[0,0,-t*.05],facet:0}),p)for(let r of[.35,.85,1.35])e.add(rT(),vw,{at:[m[0]+t*Math.sin(r)*h*.9,n+Math.cos(r)*h*c*.9,m[2]+h*.35],turn:[.35,0,-t*r],scale:h})}}var aT={sheep:{iris:`#8a5a34`,size:.128,tall:1.25,colour:.54,dark:.4,smile:!0},cow:{iris:`#8f5229`,size:.12,colour:.64,dark:.42,lashes:!0},goat:{iris:`#3a2a2a`,size:.075,colour:1.2,dark:.7},chick:{iris:`#4a3020`,size:.1,colour:.56,dark:.5},rabbit:{iris:`#6b3b2e`,size:.08,tall:1.45,colour:1.2,dark:.6},bear:{iris:`#3f8fd8`,size:.1,colour:.64,dark:.36,lid:.7},bird:{iris:`#fff4dc`,size:.14,colour:1.2,dark:.52},duck:{iris:`#c9822c`,size:.09,tall:1.15,colour:1.2,dark:.55,lashes:!0},duckling:{iris:`#5a3216`,size:.11,colour:1.2,dark:.72},plane:{iris:`#2f9e77`,size:.115,tall:1.25,colour:.6,dark:.36}},oT=[`#94522a`,`#c08030`,`#3b8fdc`,`#3fa862`,`#a3924a`],sT=[{size:.115,colour:.58,dark:.35},{size:.115,colour:.52,dark:.33,lid:.76},{size:.08,colour:.6,dark:.38},{size:.118,colour:.56,dark:.36,smile:!0},{size:.088,tall:1.4,colour:.62,dark:.38,lashes:!0}],cT=`#2b2b33`,lT=`#4a4550`,uT=Sb((e,t)=>p8([[e,-t/2],[e*.64,0],[e*.24,t/2]],6)),dT=Sb(e=>p8([[.05,0],[.085,.035],[.08,e]],7,`open`)),fT=Sb(()=>p8([[.055,0],[.088,.04],[.075,.24]],7,`open`)),pT=Sb(()=>p8([[.27,.19],[.34,.25],[.28,.52],[.17,.76]],9,`open`));function mT(e,t,n,r,i,a){for(let o of[-1,1])for(let s of[i,a])e.add(dT(n),t,{at:[o*r,0,s]})}function hT(e,t,n,r,i){let a=new Cs;return a.add(e.build()),a.position.set(t,0,n),a.scale.setScalar(r),a.rotation.set(-.24,i,0,`YXZ`),a}var gT=(e,t,n,r)=>{let i=new Z;mT(i,lT,.45,.25,.16,-.3),i.add(Q(.5),`#fffdf6`,{at:[0,.62,-.08],scale:[1.08,.85,1]});for(let[e,t,n]of[[-.36,.8,-.05],[.36,.8,-.05],[0,.98,-.2]])i.add(Q(.24),`#ffffff`,{at:[e,t,n]});i.add(Q(.31),lT,{at:[0,.78,.42],scale:[.95,1.1,.9]}),i.add(Q(.21),`#ffffff`,{at:[0,1.08,.36],scale:[1.3,.8,1]});for(let e of[-1,1])i.add(Q(.13,0),lT,{at:[e*.38,.86,.36],scale:[1.4,.6,.7]});return iT(i,aT.sheep,{y:.82,z:.66,apart:.13}),i.add(Q(.05,0),`#f2a3b3`,{at:[0,.66,.7],scale:[1.4,.8,.6]}),hT(i,e,t,n,r)},_T=(e,t,n,r)=>{let i=new Z;mT(i,`#fff8ee`,.58,.26,.2,-.32),i.add(Q(.52),`#fffaf2`,{at:[0,.72,-.12],scale:[1,.85,1.15]}),i.add(Q(.27),`#5b3a29`,{at:[-.32,.86,-.1],scale:[.9,1,1.2]}),i.add(Q(.24,0),`#5b3a29`,{at:[.34,.74,-.35]}),i.add(Q(.34),`#fffaf2`,{at:[0,.98,.42],scale:[.95,1,.85]}),i.add(Q(.17),`#5b3a29`,{at:[.18,1.14,.5]}),i.add(Q(.24),`#f6b1b8`,{at:[0,.82,.62],scale:[1.15,.72,.8]});for(let e of[-1,1])i.add(Q(.045,0),`#b8606e`,{at:[e*.09,.85,.82]}),i.add(Q(.13,0),`#5b3a29`,{at:[e*.4,1.06,.36],scale:[1.4,.6,.7]}),i.add(uT(.07,.24),`#f0dfb8`,{at:[e*.2,1.36,.36],turn:[0,0,-e*.4]});return iT(i,aT.cow,{y:1.07,z:.67,apart:.15}),hT(i,e,t,n,r)},vT=(e,t,n,r)=>{let i=new Z;mT(i,`#8d7f78`,.6,.17,.16,-.32),i.add(Q(.42),`#fbf7f0`,{at:[0,.68,-.1],scale:[.85,.8,1.15]}),i.add(Q(.28),`#fbf7f0`,{at:[0,1,.38],scale:[.9,1.1,.95]}),i.add(Q(.15),`#e8d9cc`,{at:[0,.87,.6],scale:[1,.8,.9]}),i.add(uT(.1,.3),`#d8c6b6`,{at:[0,.65,.55],turn:[Math.PI,0,0]});for(let e of[-1,1])i.add(uT(.08,.42),`#8d7f78`,{at:[e*.13,1.4,.26],turn:[-.35,0,-e*.2]}),i.add(Q(.11,0),`#e8d9cc`,{at:[e*.32,1.02,.32],scale:[1.5,.55,.7]});return iT(i,aT.goat,{y:1.07,z:.6,apart:.13}),hT(i,e,t,n,r)},yT=(e,t,n,r,{skin:i,hair:a,clothes:o,eyes:s})=>{let c=new Z;for(let e of[-1,1])c.add(fT(),cT,{at:[e*.12,0,.01]}),c.add(x8(.07,.4),o,{at:[e*.32,.55,.02],turn:[0,0,e*.7]}),c.add(Q(.09,0),i,{at:[e*.45,.4,.04]});return c.add(pT(),o),c.add(Q(.34),i,{at:[0,1,0]}),c.add(Q(.36),a,{at:[0,1.09,-.09],scale:[1.03,.98,.95]}),iT(c,{...s,lidColor:i},{y:1,z:.3,apart:.13}),c.add(Q(.05,0),`#d9576b`,{at:[0,.85,.31],scale:[1.7,.8,.6]}),hT(c,e,t,n,r)},bT=[`#c9473f`,`#b84a5e`,`#4f7fae`];function xT(e,t,n,r,i=$){e.add(_8(1,.8,.8),r,{at:[t,i+.4,n]}),e.add(C8(1.24,.74,.96),`#6d4a3d`,{at:[t,i+.74,n]}),e.add(b8(.44,.52,.06),`#fff3df`,{at:[t,i+.27,n+.4]}),e.add(h8(.06,.52,.08),r,{at:[t,i+.27,n+.41]})}function ST(e,t,n){e.add(w8(.5,.5,.05,11),`#e9d8a6`,{at:[t,$+.02,n],scale:[1.1,1,.75]}),e.add(w8(.42,.42,.05,11),`#4fb8e3`,{at:[t,$+.05,n],scale:[1.1,1,.75]})}function CT(e,t){for(let n=0;n<8;n++){let r=Math.PI*(1.08+.84*n/7),[i,a]=[Math.cos(r)*t,Math.sin(r)*t];if(e.add(w8(.05,.055,.42,6),`#fff6e6`,{at:[i,$+.16,a]}),n===7)continue;let o=r+Math.PI*.84/7,[s,c]=[Math.cos(o)*t,Math.sin(o)*t];e.add(x8(.038,Math.hypot(s-i,c-a)),`#fff6e6`,{at:[(i+s)/2,$+.24,(a+c)/2],turn:[0,-Math.atan2(c-a,s-i),Math.PI/2]})}}function wT(e){let t=e.z>=0?e:{x:-e.x,z:-e.z},n=Math.abs(e.z)/Math.hypot(e.x,e.z);return{front:t,deep:n,at:(e,n,r)=>({x:t.x*e+n,z:t.z*e+r}),blend:(e,t)=>e+(t-e)*n}}var TT=.15,ET=.6,eE=.3,tE=.65,nE=1e3,rE=.03;function iE(e,t,n,r){if(e.face===void 0)return 0;let i=r.z-n.deep/2-t.z;if(r.z<=t.z)return 0;let a=Math.abs(r.x-t.x)-n.wide/2-(e.shows??e.wide*tE)/2-eE*Math.max(0,i),o=n.tall-e.face-ET*Math.max(0,i);return a>=0||o<=0?0:Math.min(-a,o)}function aE(e,t,n,r){let i=(e.wide+n.wide)/2-Math.abs(t.x-r.x),a=(e.deep+n.deep)/2-Math.abs(t.z-r.z);return Math.max(0,Math.min(i,a))}function oE(e,{wide:t,deep:n},{x:r,z:i}){let a=0;for(let o of[-.5,.5])for(let s of[-.5,.5])a=Math.max(a,-uC(e,r+o*t,i+s*n));return a}function sE(e,t){let n=Math.abs(e.x)+TS(4),r=Math.abs(e.z)+TS(4),i=[];for(let a of t){if(a.fixed){i.push(a.wish);continue}let o={x:0,z:0},s=1/0,c=0,l=n=>{let r=(n.x-a.wish.x)**2+(n.z-a.wish.z)**2;if(r>=s)return;let l=oE(e,a,n);i.forEach((e,r)=>{if(!e)return;let i=t[r];l+=aE(a,n,i,e)+iE(a,n,i,e)+iE(i,e,a,n)});let u=r+nE*l;u<s&&([o,s,c]=[n,u,l])};l(a.wish);for(let e=-n;e<=n;e+=TT)for(let t=-r;t<=r;t+=TT)l({x:e,z:t});i.push(a.extra&&c>rE?null:o)}return i}var{cheerSeconds:cE,cheerHeight:lE,hopSeconds:uE}=e.bounce;function dE(e,t){return{y:.04*(1+Math.sin(e*2.1+t*2.4)),turn:.3*Math.sin(e*.6+t*1.7)}}var fE=e=>e>=0&&e<cE,pE=e=>e>=0&&e<uE,mE=t=>t>=0&&t<e.bounce.bobSeconds,hE=t=>mE(t)?1-e.bounce.bobGive*Math.sin(t/e.bounce.bobSeconds*Math.PI*2):1,gE={cheer:{pose:function(e){return fE(e)?{y:lE*Math.abs(Math.sin(e/cE*Math.PI*2)),turn:0}:{y:0,turn:0}},seconds:cE},hop:{pose:function(e){return pE(e)?{y:lE/2*Math.sin(e/uE*Math.PI),turn:0}:{y:0,turn:0}},seconds:uE},bob:{pose:function(t){return mE(t)?{y:e.bounce.bobHeight*Math.sin(t/e.bounce.bobSeconds*Math.PI),turn:0}:{y:0,turn:0}},seconds:e.bounce.bobSeconds}},_E=.3,vE=3;function yE(t,n=0){let r=t/_E,i=(vE-t)/2.7,a=Math.max(0,Math.min(1,r,i)),{breezeMost:o}=e.wind,s=Math.min(1,Math.max(0,(n-o)/(1-o))),c=e.windmillSpeed+(e.windmillWindSpeed-e.windmillSpeed)*s;return c+(e.windmillCheerSpeed-c)*a*a*(3-2*a)}var bE=(e,t)=>({color:e,ridges:t,edge:[[.56,$-.1],[.58,$],[.64,$+.03]]}),xE=bE(`#f6cf57`,`#e3ab2f`),SE=bE(`#c3a0ea`,`#9a6fd0`),CE=bE(`#b98256`,`#5cab4a`),wE=1.83,TE=1.08,EE=.64,eD=.4,tD=[`#e8483f`,`#3b7fd1`,`#d9508f`];function nD(e){let t=new Z().add(w8(.4,.66,1.95,8),`#fffaf0`,{at:[0,.975,0],turn:[0,Math.PI/8,0]}).add(w8(.6,.68,.22,8),e,{at:[0,.11,0],turn:[0,Math.PI/8,0]}).add(w8(.48,.52,.12,8),e,{at:[0,1.42,0],turn:[0,Math.PI/8,0]}).add(T8(.54,.52,8),e,{at:[0,2.21,0],turn:[0,Math.PI/8,0]}).add(b8(.36,.5,.1),`#8a5a3b`,{at:[0,.27,.59]}).add(w8(.07,.07,.3,8),`#8a5a3b`,{at:[0,wE,.45],turn:[Math.PI/2,0,0]}),n=new Z().add(y8(.2,.24,.06),`#ffffff`,{at:[0,.96,.5],turn:[-.13,0,0]}),r=new Z().add(Q(.14),`#fffaf0`,{at:[0,0,.06]});for(let t=0;t<4;t++){let n=t*Math.PI/2,i=(e,t,r)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n),r];r.add(y8(.08,TE,.05),`#fffaf0`,{at:i(0,TE/2,0),turn:[0,0,n]}),r.add(y8(.33,.8,.03),t%2?`#ffffff`:e,{at:i(.2,.6600000000000001,0),turn:[0,0,n]})}let i=r.build();return i.name=`sails`,i.position.set(0,wE,EE),i.rotation.z=Math.PI/5,{mill:new Cs().add(t.build(),n.build(vb),i),sails:i}}var rD=[`#e0584f`,`#f0913e`,`#3f8fc4`,`#8a63b8`,`#2f9e8a`],iD=[`#fff1d8`,`#ffe3cf`,`#f4f0ff`],aD=[`#f6cfae`,`#e0a67c`,`#b87a50`,`#7d4e33`],oD=[`#3a2a25`,`#6b4329`,`#d9a441`,`#b5522f`,`#8d8d99`],sD=[`#e85d8a`,`#3f9fd0`,`#f2b32f`,`#5fae57`,`#8c6ad0`],cD=(e,t)=>({skin:o8(e,40+t,aD),hair:o8(e,50+t,oD),clothes:o8(e,60+t,sD),eyes:function(e,t){let n=(t,n)=>n.indexOf(o8(e,t,n));return{...sT[(n(90,sT)+t)%sT.length],iris:oT[(n(91,oT)+t*2)%oT.length]}}(e,t)}),lD={color:`#dcd9e6`,edge:[[.55,$-.1],[.58,$],[.64,$+.04]]},uD=$+.04,dD=[`#ee6a5f`,`#2fa69b`,`#7d68d8`,`#e2659c`,`#3f86d6`,`#4b57a8`],fD=`#fff6e6`,pD=`#5b6472`,mD=(e,t,n,r,i=.2,a=.24,o=0)=>e.add(y8(i,a,.06),`#ffffff`,{at:[t,n,r],turn:[0,o,0]}),hD={tall:2.92,wide:1.02,deep:.86,build(e,t,n){e.add(_8(.96,1.3,.8),n,{at:[0,.65,0]}),e.add(_8(1.02,.08,.86),fD,{at:[0,1.32,0]}),e.add(_8(.72,.78,.6),n,{at:[0,1.73,0]}),e.add(_8(.78,.08,.66),fD,{at:[0,2.14,0]}),e.add(_8(.46,.3,.4),n,{at:[0,2.3,0]}),e.add(_8(.52,.07,.46),fD,{at:[0,2.46,0]}),e.add(T8(.12,.34,6),fD,{at:[0,2.64,0]}),e.add(Q(.09),`#ffc93c`,{at:[0,2.83,0]}),e.add(w8(.27,.27,.06,14),fD,{at:[0,1.75,.32],turn:[Math.PI/2,0,0]}),e.add(h8(.05,.19,.03),`#2b2b33`,{at:[0,1.82,.36]}),e.add(h8(.15,.05,.03),`#2b2b33`,{at:[.06,1.75,.36]});for(let e of[-.28,0,.28])for(let n of[.56,1])mD(t,e,n,.4,.2,.28);mD(t,0,2.31,.2,.24,.15),e.add(b8(.3,.32,.06),fD,{at:[0,.16,.4]})}},gD={tall:2.42,wide:.94,deep:.94,build(e,t,n){e.add(w8(.44,.46,2,12),n,{at:[0,1,0]}),e.add(w8(.5,.5,.1,12),fD,{at:[0,2.03,0]}),e.add(Q(.42),`#ffc93c`,{at:[0,2.07,0],scale:[1,.85,1]});for(let e of[.42,.86,1.3,1.74])for(let n of[-.72,0,.72])mD(t,Math.sin(n)*.455,e,Math.cos(n)*.455,.2,.24,n)}},_D={tall:2.62,wide:1.04,deep:.72,build(e,t,n){e.add(_8(.5,2.15,.62),n,{at:[-.26,1.075,0]}),e.add(_8(.56,.08,.68),fD,{at:[-.26,2.17,0]}),e.add(_8(.48,1.55,.56),`#fff0d9`,{at:[.25,.775,.02]}),e.add(_8(.54,.08,.62),n,{at:[.25,1.57,.02]}),e.add(x8(.03,.3),pD,{at:[-.26,2.35,0]}),e.add(Q(.08),`#e8483f`,{at:[-.26,2.54,0]});for(let e of[.45,.85,1.25,1.65])for(let n of[-.37,-.15])mD(t,n,e+.2,.31,.15,.26);for(let e of[.62,1.02,1.38])mD(t,.25,e,.3,.3,.22);e.add(b8(.24,.32,.06),fD,{at:[-.26,.16,.31]})}},vD={tall:2.2,wide:.96,deep:.8,build(e,t,n){e.add(_8(.9,1.5,.74),n,{at:[0,.75,0]}),e.add(_8(.98,.1,.82),fD,{at:[0,1.53,0]});for(let t of[-.13,.13])for(let n of[-.13,.13])e.add(x8(.03,.2),pD,{at:[t,1.66,n]});e.add(w8(.22,.22,.28,9),`#c98a5a`,{at:[0,1.88,0]}),e.add(T8(.27,.2,9),`#e8483f`,{at:[0,2.12,0]});for(let e of[-.27,0,.27])for(let n of[.58,.92,1.26])mD(t,e,n,.37);e.add(b8(.3,.34,.06),fD,{at:[0,.17,.37]})}},yD={tall:1.45,wide:1.1,deep:.86,build(e,t,n){e.add(_8(1.04,.9,.72),n,{at:[0,.45,-.04]}),e.add(_8(1.1,.1,.78),fD,{at:[0,.93,-.04]}),e.add(_8(.96,.06,.64),`#7cc653`,{at:[0,.97,-.04]});for(let[t,n]of[[-.24,.24],[.24,.19]])e.add(Q(n),`#3f9e4d`,{at:[t,1+n*.85,-.05],bends:{foot:[t,1,-.05],tall:n*1.85}});for(let t=0;t<6;t++)e.add(_8(.17,.05,.28,0),t%2?`#ffffff`:`#e8483f`,{at:[(t-2.5)*.17,.48,.42],turn:[.5,0,0]});for(let e of[-.3,0,.3])mD(t,e,.72,.32,.22,.2);for(let e of[-.24,.24])mD(t,e,.2,.32,.34,.3)}},bD={wide:1.9,deep:.62};function xD(){let[e,t]=[bD.wide/2,bD.deep/2],n=d8([[-e,-t],[e,-t],[e,t],[-e,t]],.09),r=new Z().add(l8([u8(n,-.04),u8(n,.04)]),pD);for(let e of[-.45,0,.45])r.add(h8(.28,.03,.09),`#ffffff`,{at:[e,.04,0]});for(let e of[-1,1])for(let t of[-.18,0,.18])r.add(h8(.16,.03,.08),`#ffffff`,{at:[e*.8,.04,t]});return r.build()}var SD=.75;function CD(e,t){let n=new Z().add(_8(.86,.26,.5),o8(e,80,[`#e8483f`,`#d9508f`,`#7a55c7`]),{at:[0,.32,0]}).add(_8(.96,.08,.6),t,{at:[0,.47,0]});for(let e of[-.27,.27])for(let t of[-.27,.27])n.add(w8(.18,.18,.1,9),`#4a3b3f`,{at:[e,.18,t],turn:[Math.sign(t)*Math.PI/2,0,0]});return n.build()}var wD=Sb(()=>p8([[.05,0],[.085,.2],[.075,.36],[.025,.47]],7));function TD(e){let t=e?`#ffd93b`:`#fffaf2`,n=new Z().add(Q(.26,0),t,{at:[0,.6,0]}).add(Q(.29),t,{at:[0,.92,.04]});if(iT(n,e?aT.chick:aT.rabbit,{y:.96,z:.26,apart:.125}),e)n.add(uT(.085,.2),`#f07f2e`,{at:[0,.83,.37],turn:[Math.PI/2,0,0]}),n.add(uT(.075,.2),`#f07f2e`,{at:[0,1.25,0]});else{n.add(uT(.055,.08),`#e8718a`,{at:[0,.85,.34],turn:[Math.PI,0,0]});for(let e of[-1,1])n.add(wD(),`#f7b8c6`,{at:[e*.085,1.1,-.02],scale:[1,1,.8],turn:[0,0,-e*.2]})}let r=n.build();return r.rotation.x=-.2,r}var ED=TS(4)-.11,eO=1.32,tO=1.42,nO=1.05,rO=.44,iO=.46;function aO(t){let n=t/e.crossSeconds;return n<0||n>=1?null:n-.5*Math.sin(n*Math.PI*2)/(Math.PI*2)}var oO=2.6,sO=1.2,cO=2,lO=.78,uO=()=>1/0;function dO(e,t,n,r){let i=Math.hypot(e.x,e.z),a={x:e.x/i,z:e.z/i},o=Math.min(1,Math.max(0,(i-nO)/eO)),s=[1,-1].flatMap(e=>(t?[1,.8,.6,.4,.2,0]:[0]).map(n=>{let r=n*o,s=t?i-eO*r:Math.max(i,1.2),c=e*(t?eO*Math.sqrt(1-r*r):tO);return{middle:{x:-a.z*c,z:a.x*c},half:{x:a.x*s,z:a.z*s}}})),c=[e,{x:-e.x,z:-e.z},...n],l=({middle:e,half:t})=>{let i=0;for(let a of[-1,-.6,-.2,.2,.6,1]){let[o,s]=[e.x+t.x*a,e.z+t.z*a],l=c.some(e=>e.z>s&&e.z<s+oO&&Math.abs(e.x-o)<sO),u=Math.min(cO,...n.map(e=>Math.hypot(e.x-o,e.z-s))),d=Math.max(0,lO-r({x:o,z:s}));i+=+!l-2.5*(cO-u)-1e3*d}return i};return s.reduce((e,t)=>l(t)>l(e)+.01?t:e)}function fO(e,t=[],n=uO){let r=Math.hypot(e.x,e.z)>ED;return{water:r,...dO(e,r,t,n)}}var pO=e=>Math.min(6,Math.max(4,Math.round(e/.6)));function mO(e,t,n){let r=o8(n,70,[`#e8483f`,`#ffffff`,`#f2a03d`]),i=pO(e),a=t=>t*e;return Array.from({length:i},(e,n)=>{let o=(n+.5)/i-.5,s=new Z,c=(e,n,r,i)=>{let[s,c,l,u]=[a(e-o),a(n-o),t(e)-t(o)+r,t(n)-t(o)+r];return{long:Math.hypot(c-s,u-l),at:[(s+c)/2,(l+u)/2,i],lean:Math.atan2(u-l,c-s)}},l=1/i/2;for(let e of[-1,0]){let t=o+e*l,r=c(t+.06*l,t+.94*l,-.05,0);s.add(_8(r.long,.1,.94,0),(n*2+e)%2?`#d9a066`:`#c58a50`,{at:r.at,turn:[0,0,r.lean]})}for(let e of[-.45,.45]){let n=c(o-l,o+l,.3,e);s.add(x8(.045,n.long),r,{at:n.at,turn:[0,0,n.lean-Math.PI/2]});let i=t(o)+.35;s.add(w8(.05,.055,i+.36,6),r,{at:[0,.36-(i+.36)/2,e]})}let u=s.build();return u.position.y=t(o),{u:o,piece:u}})}function hO(e,t){let n=Math.max(4,Math.round(e/.56)),r=e/n,i=(e,r)=>(e===0||e===n?.4:.56)+.05*Math.sin(t*40+e*2.6+r);return Array.from({length:n},(e,t)=>{let a=(e,t)=>e===0?t-.2:e===n?.2-t:0,o=e=>{let o=(n,o)=>[(n-t-.5)*r+a(n,e),o*(i(n,o)-e)],[s,c]=[t===0?.2:0,t===n-1?.2:0];return d8([o(t,-1),o(t+1,-1),o(t+1,1),o(t,1)],[s,c,c,s])},s=new Z().add(l8([u8(o(0),-.37),u8(o(.15),.2),u8(o(.2),.41000000000000003)]),CS).add(h8(r+.002,.08,.6),`#8f8aa3`,{at:[0,.42000000000000004,0]}).add(h8(r*.5,.02,.08),`#fff6dc`,{at:[0,.465,0]});return{u:(t+.5)/n-.5,piece:s.build()}})}function gO(e,t,n=uO){let{middle:r,half:i}=fO(e,t,n);return[-1,-.6,-.2,.2,.6,1].map(e=>({x:r.x+i.x*e,z:r.z+i.z*e}))}var _O=9,vO=Math.PI/_O,yO=[[1,0],[.8,.24],[.63,.44],[.47,.64],[.28,.87],[.11,1]],bO=.05,xO=(e,t,n)=>e+(t-e)*n;function SO(e){let t=Math.max(1,yO.findIndex(([,t])=>t>=e)),[[n,r],[i,a]]=[yO[t-1],yO[t]];return xO(n,i,(e-r)/(a-r))}var CO=(e,t)=>e*SO(t)*Math.cos(vO);function wO(e,t,n){let r=Ca.smoothstep(Math.abs(Math.atan2(Math.sin(e),Math.cos(e))),.4,1.4);return 1+.2*t**.5*(1-t)*r*(Math.sin(e*3+n)+.8*Math.sin(e*2+n*2.3+t*2))}function TO(e,{r:t,tall:n,seed:r},i,a,o=[0,0,0]){let s=(e,n)=>{let i=(e*2+1)*vO,a=t*SO(n)*wO(i,n,r);return[Math.sin(i)*a,Math.cos(i)*a]},c=a?yO.slice(0,5):yO;if(e.add(l8(c.map(([,e])=>Array.from({length:_O},(t,r)=>{let[i,a]=s(r,e);return[i,e*n,a]})),a?`open`:`closed`),i,{at:o}),!a)return e;let l=(e,t,r)=>{let[i,a]=[s(Math.floor(e/2),t),s(Math.ceil(e/2),t)],[o,c]=[(i[0]+a[0])/2,(i[1]+a[1])/2],l=1+r/Math.hypot(o,c);return[o*l,t*n,c*l]},u=e=>.73+.07*Math.cos(e*5*Math.PI/_O+r),d=bO*Math.sqrt(t),f=l8([[u,0,0],[e=>u(e)+.02,d,0],[()=>.87,d*.8,d*.7],[()=>1,d*.2,d*.5]].map(([e,t,n])=>Array.from({length:18},(r,i)=>{let[a,o,s]=l(i,e(i),t);return[a,o+n,s]})));return e.add(f,`#ffffff`,{at:o})}var EO=new J(`#5cc6ee`),ek=new J(`#b4e5f6`),tk=`#e6f6fb`,nk=1.5,rk=.32,ik=.6,ak=1.75;function ok(e,t,n,r,{ran:i=0,wet:a=0}={}){let o=i8(e,t),s=new ml(new Float32Array(e.length*9),3);o.setAttribute(`color`,s);let c=[0];for(let t=1;t<e.length;t++)c.push(c[t-1]+e[t].distanceTo(e[t-1]));let l=r.map(({mesh:t,at:n})=>(t.geometry.computeBoundingBox(),{tall:t.geometry.boundingBox.max.y,along:c[Math.round(n*(e.length-1))],sunk:0})),u=0,d=new J,f=t=>{u+=t;let f=a+Math.max(0,u-(i?0:ik))*ak,p=c.filter(e=>e<f).length;o.setDrawRange(0,Math.max(0,p-1)*12),r.forEach(({mesh:e},t)=>{let n=l[t],r=n.along<a?1:Math.min(1,Math.max(0,(f-n.along)/.8)),i=r?n.tall*(1-r):0;e.visible=r>0,e.scale.setScalar(1+.04*Math.sin(u*1.2+t*2)),e.position.y+=n.sunk-i,n.sunk=i}),c.forEach((t,r)=>{let a=n(r/(e.length-1));for(let e of[0,1,2]){let n=.5+.5*Math.cos((t-(e===1?.16:0)-(i+u)*rk)/nk*Math.PI*2);d.lerpColors(EO,ek,a*n).toArray(s.array,(r*3+e)*3)}}),s.needsUpdate=!0};return f(0),{mesh:new id(o,_b),update:f,ran:()=>i+u}}function sk(e,t,n,r){let i=e.getAttribute(`position`).count-r*12,a=()=>{let a=t.geometry.drawRange.count/12-n;e.setDrawRange(0,i+Math.min(r,Math.max(0,a))*12)};return a(),a}var ck=[`#3f9e4d`,`#58b04a`,`#2f8f63`,`#7dbb3c`,`#e58a4e`],lk=[`#9a93a6`,`#a89688`,`#8796a8`],uk=Sb(()=>p8([[.15,0],[.1,.6]],6,`open`)),dk=Sb(()=>p8([[.84,0],[1,.1],[.56,.5],[.27,.82],[.09,1]],8));function fk(e,t,n,r,i,a,o){let s=o8(a,o,ck),c=[0,o*1.3,0],l={foot:[t,n,r],tall:1.6*i},u=(a,o,u,d)=>e.add(Q(a),s,{at:[t+o*i,n+u*i,r+d*i],scale:i,turn:c,bends:l});e.add(uk(),`#8a5a3b`,{at:[t,n,r],scale:i,bends:l}),a<.5?(e.add(dk(),s,{at:[t,n+.42*i,r],scale:[.61*i,.88*i,.61*i],turn:c,bends:l}),e.add(dk(),s,{at:[t,n+.88*i,r],scale:[.47*i,.74*i,.47*i],turn:c,bends:l})):(u(.55,0,1,0),u(.33,.35,.8,.15),u(.26,-.36,1.08,.1))}function pk(e){return{x:(e<.5?-1:1)*.62,r:.62,tall:(2.75+e*.3)*.55}}function mk(e){let{x:t,r:n,tall:r}=pk(e),i=t+Math.sign(t)*.05;return[...Array.from({length:11},(e,t)=>{let a=.7*(1-t/10)+.04;return new K(i,$-.05+a*r,CO(n,a)+(a>.6?.07:.04))}),new K(i,$,CO(n,0)+.13)]}var hk=$-.05,gk=[[-.3,0,.14],[.02,.08,.16],[.32,0,.13]],_k=.32,vk=1.1;function yk(e,t,n,r,i){let a=[],o=e=>new K(t.x,hk+e*t.tall,t.z+CO(t.r,e)+(e>.6?.08:.04));for(let e=0;e<=14;e++)a.push(o(.72*(1-e/14)+.03));let s=new K(t.x,$,t.z+CO(t.r,0)+.15),c=t=>{let n=s.z;for(;uC(e,t,n)>-.1;)n+=.02;for(;uC(e,t,n)>-.2&&i({x:t,z:n})>_k;)n+=.02;return n},l=t=>[.25,.5,.75].every(n=>uC(e,s.x+(t-s.x)*n,s.z+(c(t)-s.z)*n)>.25),u=e=>Math.min(_k,i({x:e,z:c(e)})),d=[.7,.45,.2,0].map(e=>s.x+(n-s.x)*e).filter(e=>e===s.x||l(e)).reduce((e,t)=>u(t)>u(e)+.02?t:e),f=c(d),[p,m]=[d-s.x,f-s.z],h=Math.min(.32,m*.12)*r,g=new pf([s,new K(s.x+p*.3+h,0,s.z+m*.33),new K(s.x+p*.7-h,0,s.z+m*.66),new K(d,0,f)]),_=Math.max(8,Math.round(g.getLength()/.12));for(let t of g.getSpacedPoints(_)){let n=Math.max(-.06,hC(e,t.x,t.z+(t.z>f-.6?-.09:0)));a.push(new K(t.x,n+.035,t.z))}return{path:a,pool:s,fall:14/(a.length-1)}}var bk={wild:function(e,t){let n=oC(e,t),r=new Z;if(e===1&&fk(r,0,$-.1,0,1,t,1),e===2&&(r.add(Q(.95,2),o8(t,2,[`#6fbf4e`,`#83c955`,`#5fb562`]),{at:[0,$-.05,0],scale:[1,.85+t*.1,.9]}),fk(r,.05,$+.7,-.1,.85,t,1),fk(r,-.68,$,.42,.6,t,3),fk(r,.72,$,.35,.65,t,4)),e>=3){let n=(e===3?2.3:2.75)+t*.3,i=o8(t,5,lk),a=t<.5?-1:1,o=t*6,s=(t,n,a,s)=>TO(r,{r:a,tall:s,seed:o+t},i,e===4,[t,$-.05,n]);s(0,-.25,1.05,n),s(a*.62,0,.62,e===4?pk(t).tall:n*.55),fk(r,-a*.85,$-.05,.4,.5,t,6),e===3&&fk(r,a*.35,$-.05,.85,.5,t,7)}n.add(r.build());let i=e===4?[vT(.1,.85,.85,0)]:[];return i.forEach(e=>e.position.y=$),i.length&&n.add(...i),{root:n,residents:i,voice:e===4?`goat`:null}},farm:function(e,t){let n=oC(e,t,o8(t,1,[`#9ed85f`,`#8ccf5a`,`#a9d65a`])),r=t<.5?gT:_T,i=o8(t,2,bT),a=o8(t,3,[!0,!1]),o=new Z,s=!1;(e===4||e===3&&a)&&(xT(o,e===4?-.35:0,-.62,i),s=!0),e===4?(ST(o,.72,-.35),CT(o,1.28)):e===3&&!a&&(ST(o,0,-.55),s=!0),s&&n.add(o.build());let c={0:[],1:[[0,-.05,.95,0]],2:[[-.52,.1,.78,.25],[.55,.05,.78,-.25]],3:[[-.6,.45,.8,.2],[.55,.5,.8,-.2]],4:[[-.78,.45,.78,.25],[.02,.82,.78,0],[.8,.42,.78,-.25]]}[e].map(([e,t,n,i])=>r(e,t,n,i));return c.forEach(t=>t.position.y=$-(e===1?.1:0)),n.add(...c),{root:n,residents:c,voice:t<.5?`sheep`:`cow`}},home:function(e,t){let n=oC(e,t),r=new Z,i=new Z,a=t<.5?1:-1,o=({x:e,z:n,size:a,tall:o=1},s)=>{let c=.85*a,l=.68*a*o,u=o8(t,10+s,iD);r.add(_8(c,l,c),u,{at:[e,$+l/2-.05,n]}),r.add(S8(c*.62,.6*a),o8(t,20+s,rD),{at:[e,$+l-.05,n]}),r.add(b8(c*.28,.4*a,.06),`#8a5a3b`,{at:[e-c*.22,$+.2*a-.05,n+c/2]});let d=Math.round(o);for(let t=0;t<d;t++){let r=$+.42*a+t*.55*a-.05;i.add(y8(c*.28,.22*a,.06),`#ffffff`,{at:[e+c*.22,r,n+c/2]}),t>0&&i.add(y8(c*.28,.22*a,.06),`#ffffff`,{at:[e-c*.22,r,n+c/2]})}};({0:[],1:[{x:-.28,z:-.15,size:1}],2:[{x:-.55,z:-.1,size:.92},{x:.48,z:-.4,size:.92}],3:[{x:-.72,z:.05,size:.85},{x:.02,z:-.65,size:.95,tall:1.6},{x:.76,z:0,size:.85}],4:[{x:-.9,z:.05,size:.8},{x:-.62,z:-.75,size:.8,tall:2},{x:.68,z:-.72,size:.8,tall:2.6},{x:.92,z:.08,size:.8}]})[e].forEach((e,t)=>o({...e,x:e.x*a},t)),e===4&&((e,n)=>{r.add(_8(.5,1.5,.5),`#fff8ea`,{at:[e,$+.7,n]});for(let t of[-1,1])for(let i of[-1,1])r.add(x8(.05,.45),`#fff8ea`,{at:[e+t*.18,$+1.65,n+i*.18]});r.add(Q(.16),`#f2b32f`,{at:[e,$+1.64,n],scale:[1,1.15,1]}),r.add(S8(.335,.6),o8(t,30,rD),{at:[e,$+1.85,n]}),i.add(y8(.2,.3,.06),`#ffffff`,{at:[e,$+1,-.09999999999999998]})})(0,-.35),n.add(r.build(),i.build(vb));let s={0:[],1:[[.5,.35,.85]],2:[[.1,.55,.85]],3:[[-.35,.8,.8],[.4,.8,.8]],4:[[-.62,.9,.75],[0,.95,.75],[.62,.9,.75]]}[e].map(([e,n,r],i)=>yT(e*a,n,r,0,cD(t,i)));return s.forEach(e=>e.position.y=$-.08),n.add(...s),{root:n,residents:s,voice:`person`}}};function xk({character:e,stage:t,variant:n}){return bk[e??`wild`](t,n)}var Sk={city:function(e,t){let n=new Cs;n.add(...gC(t,e,()=>[fC,lD]));let r=e<.5?1:-1,{at:i,blend:a}=wT(t),o=[hD,...o8(e,1,[[gD,_D,yD,vD],[_D,gD,vD,yD],[vD,_D,yD,gD]]),_D,yD],s=[[0,0,.5],[1,0,-.5],[-1,1,-.5],[2,1,.5],[-2,2,.5],[3,2,-.5],[-3,3,-.5]],c=[[-.95,.35,-.75],[.95,.35,.75],[-.2,.5,0],[-1.45,.75,.8],[1.45,.75,-.8]],l=o.map(({wide:e,deep:t,tall:n},o)=>{let[c,l,u]=s[o];return{wide:e,deep:t,tall:n,wish:i(a(0,-1),r*a(c*1.05,u),a(-.65,-.45+l*.88)),extra:o>2}}),u=c.map(([e,t,n],r)=>({wide:.62,deep:.4,tall:1.1,face:.6,wish:i(a(e,t),a(0,n),r<3?.25:.6),extra:r>3})),d=[{...bD,tall:0,face:.1,wish:i(a(0,1),0,.72)},...l,...u],f=[...d.filter(e=>!e.extra),...d.filter(e=>e.extra)],p=sE(t,f),m=e=>p[f.indexOf(e)],h=xD(),g=m(d[0]);h.position.set(g.x,uD+.02,g.z),n.add(h);let _=Math.floor(e*97)%dD.length;o.forEach((e,t)=>{let r=m(l[t]);if(!r)return;let i=new Z,a=new Z;e.build(i,a,dD[(_+t)%dD.length]);let o=new Cs().add(i.build(),a.build(vb));o.position.set(r.x,uD,r.z),n.add(o)});let v=u.flatMap((t,n)=>{let r=m(t),i=sD[(_+n)%sD.length];return r?yT(r.x,r.z,SD,0,{...cD(e,n),clothes:i}):[]});return v.forEach(e=>e.position.y=uD),n.add(...v),{root:n,residents:v,voice:`person`,replaces:!0,runway:{x:g.x,z:g.z}}},range:function(e,t,n=[],r=()=>1/0){let i=new Cs;i.add(...gC(t,e));let{at:a,blend:o,deep:s,front:c}=wT(t),l=Math.hypot(t.x,t.z),u=e<.5?1:-1,d=[[0,0,-.1,1.14,2.86],[1.08,1.3,.52,1,2.2+e*.2],[-1.02,.95,-.62,.88,1.6+e*.15],[-1.85,2,-.68,.74,1.15],[2.05,2.85,-.72,.66,.85]],f={x:c.x/l,z:c.z/l},p=Math.abs(f.x)<.2?u:Math.sign(f.x),m=e=>{for(let n=0;n<40&&uC(t,e.x,e.z)<e.r*.65+.15;n++){let t=Math.min(l,Math.max(-l,e.x*f.x+e.z*f.z));e.x+=(t*f.x-e.x)*.1,e.z+=(t*f.z-e.z)*.1}return e},h=l<1.45?3:l<2?4:5,g=d.slice(0,h).map(([e,t,n,r,i],a)=>{let c=o(u*e,t-l-.1),d=o(0,p*n);return m({x:c*f.x-d*f.z,z:c*f.z+d*f.x-(a%2?.42:.28)*(1-s),r,tall:i})}),_=o8(e,5,lk);g.forEach((t,n)=>{let r=new J(_).offsetHSL(0,0,[0,-.05,.05,-.02,.03][n]),a=TO(new Z,{...t,seed:e*9+n*2},`#${r.getHexString()}`,!0).build();a.name=`peak`,a.position.set(t.x,hk,t.z),i.add(a)});let v=e=>g.some(t=>t.z>e.z+.1&&Math.abs(t.x-e.x)<t.r*.7+.3),y=g.find(e=>!v(e))??g[1],{path:b,pool:x,fall:S}=yk(t,y,c.x,u,r),C=b[b.length-1].clone().setY(.03),w=e=>gk.every(([t,n,i])=>r({x:C.x+t*e,z:C.z+n*e})>i*e*vk),T=1;for(;T>.2&&!w(T);)T-=.05;let E=e=>e<S?.3+e/S*.26:.5*(1-(1-T)*Ca.smoothstep(e,.7,1)),D=(e,t,n=new Z)=>{for(let[e,r,i]of t)n.add(Q(i),tk,{at:[e,0,r],scale:[1,.8,1]});let r=n.build();return r.position.copy(e),r},O=new Z().add(r8(.37,.37,.03,12),`#7fd3f4`,{scale:[1.1,1,.75]}),k=D(x.clone().setY($+.05),[[-.3,-.08,.13],[.3,-.06,.12],[-.13,-.16,.11],[.15,-.16,.12]],O),A=D(C,gk.map(e=>e.map(e=>e*T))),j=[{at:S,mesh:k},{at:.97,mesh:A}],M=ok(b,E,e=>e<S?.9:.35,j);M.mesh.name=`waterfall`,A.scale.setScalar(vk);let N=Math.round(S*b.length)+2,P=b.slice(N,-3),F=new Z().add(r8(.44,.44,.06,12),`#e9d8a6`,{at:[x.x,$,x.z],scale:[1.1,1,.75]}).add(i8(P,()=>.72),`#e9d8a6`,{at:[0,-.015,0]}).build(),ee=sk(F.geometry,M.mesh,N,P.length-1),I=new Cs().add(F,M.mesh,...j.map(e=>e.mesh));for(let e of I.children)e.position.sub(x);I.position.copy(x),I.name=`river`,i.add(I);let te=.5,ne={wide:.66,deep:.8,tall:1.35,face:.62},re=[...g.map(e=>({wide:e.r*1.7,deep:e.r*1.7,tall:e.tall*.5,wish:e,fixed:!0})),{wide:.6,deep:.1,tall:0,face:.25,wish:x,fixed:!0},...b.filter((e,t)=>t/b.length>S&&t%3==0).map(e=>({wide:.5,deep:.3,tall:0,face:.05,wish:e,fixed:!0}))],ie=[{wide:1,deep:.95,tall:1.85,face:1.12,wish:a(o(0,.4),o(y.x-u,-p*.75),.6)},{...ne,wish:a(o(0,1),o(y.x+u*.95,-p*.55),.75)},{...ne,extra:!0,wish:a(o(0,.95),-u*o(2.2,.8),.6)},...[[2.4,.2,.9],[-1.8,.9,-1],[-2.9,.4,1],[1.9,1,.9]].map(([e,t,n])=>({wide:.5,deep:.5,tall:.95,extra:!0,wish:a(o(0,t),u*o(e,n),.4)}))],[ae,L,oe,...se]=sE(t,[...re,...ie]).slice(re.length),ce=(e,{x:t,z:n},r)=>{let a=e.build();a.position.set(t,r,n),i.add(a)};ce(new Z().add(w8(.46,.57,te,8),_,{at:[0,te/2-.01,0]}),ae,$),se.forEach((t,n)=>{if(!t)return;let r=new Z;fk(r,0,0,0,.58,e,20+n),ce(r,t,$-.03)});let le=[ae,L,oe].flatMap((e,t)=>{if(!e)return[];let n=vT(e.x,e.z,.82,t===0?u*.15:-u*.2);return n.position.y=$+(t===0?.48:0),n});return i.add(...le),{root:i,residents:le,voice:`goat`,replaces:!0,update:e=>{M.update(e),ee()},streams:[{path:b,halves:b.map((e,t)=>E(t/(b.length-1))/2),pool:Math.round(S*(b.length-1))+1,lake:0,ran:M.ran,drawn:I}]}},bigFarm:function(t,n){let r=new Cs,[i,a]=o8(t,4,[[xE,SE],[SE,xE],[CE,xE],[xE,CE]]);r.add(...gC(n,t,e=>e===0?[fC]:[fC,e<0?i:a]));let{at:o,blend:s}=wT(n),c=o8(t,7,[1,-1]),l=[[-1.6,.35,.75],[-.6,.75,-.6],[.5,1,.45],[1.5,.15,-.8]],u=[[-2.6,-.4,1],[2.7,.6,1],[-3.2,1,-1]],d=Math.min(.78,.6+.11*Math.hypot(n.x,n.z)),f=([e,t,n],r)=>({wide:d*1.08,deep:d*1.02,tall:1.2,face:.45,wish:o(s(0,t),c*s(e,n),s(r%2?.8:.55,.3))}),p={wide:1.32,deep:1.3,tall:2.6,face:.62,shows:1.9,wish:o(s(0,-1),c*s(.35,.3),s(-.55,-.3))},m=sE(n,[p])[0],h={wide:TE*2,deep:.1,tall:2.6,wish:{x:m.x,z:m.z+EE},fixed:!0},[,,...g]=sE(n,[{...p,wish:m,fixed:!0},h,...l.map(f),{wide:1.12,deep:.85,tall:1.35,extra:!0,wish:o(s(0,-.5),-c*s(1.6,.6),s(-.6,.6))},{wide:.6,deep:.6,tall:1.7,extra:!0,wish:o(s(0,-.6),-c*s(2.4,.8),s(-.55,-.4))},{...f([2.5,1.15,-.5],4),extra:!0},...u.map(([e,t,n])=>({wide:.6,deep:.6,tall:1,extra:!0,wish:o(s(0,t),c*s(e,n),-.4)}))]),[_,v,y,...b]=g.splice(l.length),x=[...g,y],S=(e,t)=>{t&&(e.position.set(t.x,$,t.z),r.add(e))},{mill:C,sails:w}=nD(o8(t,3,tD));S(C,m);let T=new Z;xT(T,0,0,o8(t,2,bT),0),S(T.build(),_),S(new Z().add(w8(.28,.28,1.3,10),`#e9e4da`,{at:[0,.65,0]}).add(w8(.3,.3,.1,10),`#b9b3c4`,{at:[0,.75,0]}).add(Q(.29),`#b9b3c4`,{at:[0,1.3,0]}).build(),v);let E={foot:[0,0,0],tall:.92};b.forEach((e,n)=>{let r=new Z().add(w8(.07,.09,.4,6),`#8a5a3b`,{at:[0,.2,0],bends:E}).add(Q(.32),o8(t,30+n,[`#3f9e4d`,`#58b04a`]),{at:[0,.6,0],bends:E});for(let[e,t]of[[-.14,.52],[.15,.6],[0,.74]])r.add(Q(.06,0),`#e8483f`,{at:[e,t,.27],bends:E});S(r.build(),e)});let[D,O]=t<.5?[gT,_T]:[_T,gT],k=x.flatMap((e,t)=>{if(!e)return[];let n=(t%3==2?O:D)(e.x,e.z,d,0);return n.position.y=$,n});r.add(...k);let A=e.windmillSpeed,j=0;return{root:r,residents:k,sails:w,voice:t<.5?`sheep`:`cow`,replaces:!0,feel:e=>void(j=e),update(e,t=1/0){let n=yE(t,j),r=yE(t+e,j)>n;A=Math.max(n,r?A:A-e*eD),w.rotation.z-=e*A*Math.PI*2}}},link:function(e,t,n=[],r=uO){var i,a,o;let s=new Cs,{water:c,middle:l,half:u}=fO(t,n,r),d=2*Math.hypot(u.x,u.z),f=c?d*.14:0,p=e=>(c?rO:iO)+f*Math.cos(e*Math.PI),m=-Math.atan2(u.z,u.x);if(c)for(let e of[-1,1]){let t=new Z().add(w8(.52,.7,.7,7),CS,{at:[0,-.03,0]}).build();t.position.set(l.x+e*u.x*.94,0,l.z+e*u.z*.94),s.add(t)}for(let{u:t,piece:n}of c?mO(d,p,e):hO(d,e))n.position.x=l.x+u.x*t*2,n.position.z=l.z+u.z*t*2,n.rotation.y=m,s.add(n);let{crosser:h,cart:g}=(i=o8(e,81,[!0,!1]),a=CD(e,i?`#fffaf0`:`#ffd23f`),o=new Cs().add(a,TD(i)),o.name=`crosser`,{crosser:o,cart:a});return h.visible=!1,s.add(h),{root:s,residents:[],voice:null,replaces:!1,crosser:h,cross(e){if(h.visible=e!==null,e===null)return;let t=(e-.5)*.92;h.position.set(l.x+u.x*t*2,p(t),l.z+u.z*t*2),h.scale.setScalar(Math.max(.02,Math.min(1,e/.08,(1-e)/.08)));let n=-f*Math.PI*Math.sin(t*Math.PI);g.rotation.set(0,m,Math.atan2(n,d),`YZX`)}}}};function Ck({kind:e,a:t,b:n},r,i=[],a){return Sk[e]((t.variant+n.variant)/2,r,i,a)}var wk=.08,Tk=2.3,Ek=.36,eA=40,tA=.4,nA=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function rA(e,t,n){let[r,i]=[n.x-t.x,n.z-t.z],a=Math.min(1,Math.max(0,((e.x-t.x)*r+(e.z-t.z)*i)/(r*r+i*i||1)));return{x:t.x+r*a,z:t.z+i*a}}function iA(e,t,n){let r=e.map(e=>({a:e,b:e,r:e.r}));return e.forEach((i,a)=>e.slice(a+1).forEach((e,o)=>{let s=n.some(([e,t])=>e===a&&t===a+1+o||t===a&&e===a+1+o),c=nA(i,e)<5&&t.every(t=>nA(t,rA(t,i,e))>Tk);(s||c)&&r.push({a:i,b:e,r:Math.min(i.r,e.r)-.055*nA(i,e)})})),r}function aA(e,t){let n=-1/0,r=t;for(let{a:i,b:a,r:o}of e){let e=rA(t,i,a),s=o-nA(t,e);s>n&&([n,r]=[s,e])}let i=nA(t,r)||1;return{deep:n,out:{x:(t.x-r.x)/i,z:(t.z-r.z)/i}}}function oA(e){let t=(t,n)=>n*Math.max(...e.flatMap(({a:e,b:r,r:i})=>[e[t]*n+i,r[t]*n+i]))+n*tA,[n,r]=[t(`x`,-1),t(`z`,-1)],[i,a]=[Math.ceil((t(`x`,1)-n)/tA)+1,Math.ceil((t(`z`,1)-r)/tA)+1],o=(e,t)=>({x:n+e*tA,z:r+t*tA}),s=Array.from({length:i*a},(t,n)=>aA(e,o(n%i,Math.floor(n/i))).deep+wk),c=(e,t)=>e>=0&&t>=0&&e<i&&t<a&&s[t*i+e]>0,l=s.findIndex(e=>e>0),u=[],[d,f,p]=[l%i,Math.floor(l/i),0],m=[[0,-1],[1,0],[0,1],[-1,0]],h=`${d},${f},0`;do{let[e,t]=m[p],[n,r]=[d+e,f+t];if(c(n,r)){[d,f]=[n,r],p=(p+3)%4;continue}let[a,l]=[s[f*i+d],s[r*i+n]??-.4],[h,g]=[o(d,f),a/(a-l)];u.push({x:h.x+e*tA*g,z:h.z+t*tA*g}),p=(p+1)%4}while(`${d},${f},${p}`!==h);return u}function sA(e,t){let n=e.map((t,n)=>nA(t,e[(n+1)%e.length])),r=Math.max(8,Math.round(n.reduce((e,t)=>e+t)/t)),i=n.reduce((e,t)=>e+t)/r,a=[],[o,s]=[0,0];for(let t=0;t<r;t++){for(;s+n[o]<t*i;)s+=n[o++];let[r,c,l]=[e[o],e[(o+1)%e.length],(t*i-s)/n[o]];a.push({x:r.x+(c.x-r.x)*l,z:r.z+(c.z-r.z)*l})}return a}function cA(e){let t=sA(oA(e),Ek);for(let n=0;n<eA;n++)t=t.map((n,r)=>{let[i,a]=[t[(r+t.length-1)%t.length],t[(r+1)%t.length]],o={x:(n.x*2+i.x+a.x)/4,z:(n.z*2+i.z+a.z)/4},{deep:s,out:c}=aA(e,o),l=Math.max(0,s+wk);return{x:o.x+c.x*l,z:o.z+c.z*l}}),n%10==9&&(t=sA(t,Ek));return t}function lA(e,t){let{x:n,z:r}=t,i=1/0,a=!1,o=e[e.length-1];for(let t=0;t<e.length;t++){let s=e[t],c=o.x-s.x,l=o.z-s.z,u=Math.min(1,Math.max(0,((n-s.x)*c+(r-s.z)*l)/(c*c+l*l))),d=s.x+c*u-n,f=s.z+l*u-r;i=Math.min(i,d*d+f*f),s.z>r!=o.z>r&&n<c*(r-s.z)/l+s.x&&(a=!a),o=s}return Math.sqrt(i)*(a?1:-1)}var uA=[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]];function dA(e,t){let n=t.flatMap(({a:e,b:t,r:n})=>{let r=Math.ceil(nA(e,t)/.9);return Array.from({length:r+1},(i,a)=>({x:e.x+(t.x-e.x)*a/(r||1),z:e.z+(t.z-e.z)*a/(r||1),r:n+wk}))});e.forEach((t,r)=>{if(n.some(e=>nA(e,t)<e.r+.12))return;let[i,a]=[e[(r+e.length-1)%e.length],e[(r+1)%e.length]],o=nA(i,a),s={x:(i.z-a.z)/o,z:(a.x-i.x)/o},c=e=>({x:t.x+s.x*e,z:t.z+s.z*e,r:e}),l=[1.6,1.3,1,.8,.6,.4].find(t=>lA(e,c(t))>t-.06)??.25;n.push(c(l))});let r=[...e,...n.flatMap(({x:e,z:t,r:n})=>uA.map(([r,i])=>({x:e+r*n,z:t+i*n})))],i=[],a=e=>t=>nA(e,t)<e.r+.12;for(;r.length;){let e=n.reduce((e,t)=>r.filter(a(t)).length>r.filter(a(e)).length?t:e);i.push(e),r=r.filter(t=>!a(e)(t))}return i}function fA(e){let t=e.map(({x:e,z:t})=>[e,t]),n=new Z;for(let{edge:e,color:r}of[dC,fC]){let i=e.map(([e,n])=>u8(e?f8(t,e):t,n));if(n.add(l8(i,`open`),r,{facet:.4}),r!==fC.color)continue;let a=i[i.length-1],o=xp.triangulateShape(a.map(([e,,t])=>new G(e,t)),[]).flatMap(([e,t,n])=>{let[r,i,o]=[a[e],a[t],a[n]];return(i[2]-r[2])*(o[0]-r[0])-(i[0]-r[0])*(o[2]-r[2])>0?[r,i,o]:[r,o,i]});n.add(new tu().setAttribute(`position`,new ml(o.flat(),3)),r,{facet:.4})}let r=n.build();return r.name=`ground`,r}var pA=-.1,mA=.3,hA=4,gA=1.4,_A=(e,t)=>Math.max(0,nA(e,t)-gA)/hA,vA=(t,n)=>Math.max(...t.map(e=>_A(e,n)))+e.popSeconds;function yA(t,n){let r=t.geometry.getAttribute(`position`),i=Float32Array.from({length:r.count},(e,t)=>r.getY(t)),a=Float32Array.from({length:r.count},(e,t)=>_A({x:r.getX(t),z:r.getZ(t)},n)),o=a.map(e=>pA+-.30000000000000004*Math.min(1,e/mA));return t=>{for(let n=0;n<i.length;n++){let s=(1-Math.min(1,Math.max(0,(t-a[n])/e.popSeconds)))**3;r.setY(n,i[n]+(o[n]-i[n])*s)}r.needsUpdate=!0}}var bA=.15;function xA(e,t,n,r){if(e.index)return null;let i=e.getAttribute(`position`),a=new K,o=[];for(let e=0;e<i.count;e+=3){let s=!0;for(let o=e;s&&o<e+3;o++)a.fromBufferAttribute(i,o).applyMatrix4(n),s=a.y<t(a)+bA&&a.y<r;s||o.push(e,e+1,e+2)}if(o.length===i.count)return null;let s=new tu;for(let[t,{array:n,itemSize:r}]of Object.entries(e.attributes)){let e=new Float32Array(o.length*r);o.forEach((t,i)=>{for(let a=0;a<r;a++)e[i*r+a]=n[t*r+a]}),s.setAttribute(t,new dl(e,r))}return s}var SA=.15,CA=$+.022,wA=.42,TA=.27,EA=.14,ej=.62,tj=.1,nj=.34,rj=.12,ij=5.5,aj=.75,oj=[1,1.2,.8],sj=.62,cj=24;function lj(e){let[t,n]=[e.map(e=>e.x),e.map(e=>e.z)],[r,i]=[Math.min(...t)-.5,Math.min(...n)-.5],[a,o]=[Math.ceil((Math.max(...t)+.5-r)/SA)+1,Math.ceil((Math.max(...n)+.5-i)/SA)+1],s=new Float32Array(a*o);for(let t=0;t<s.length;t++)s[t]=lA(e,{x:r+t%a*SA,z:i+Math.floor(t/a)*SA});return{left:r,top:i,wide:a,deep:o,inside:s,high:new Float32Array(a*o),risky:new Uint8Array(a*o),space:new Float32Array(a*o).fill(1)}}function*uj({left:e,top:t,wide:n,inside:r,space:i},a){let o=0;for(let s=0;s<i.length;s++)r[s]>.5||r[s]<-.9||(i[s]=a({x:e+s%n*SA,z:t+Math.floor(s/n)*SA}),++o%200==0&&(yield))}function dj(e,t,n,r=1){let{left:i,top:a,wide:o,deep:s,high:c}=e;t.updateWorldMatrix(!0,!0);let l=t.matrixWorld.clone().invert(),u=new bo,[d,f]=[[0,0,0],[0,0,0]],p=e=>{if(!e.visible||e.name===`river`||(e.children.forEach(p),!(e instanceof id)))return;let t=e.geometry.attributes.position.array,m=e.geometry.index?.array,h=u.multiplyMatrices(l,e.matrixWorld).elements,g=m?.length??t.length/3,_=e=>(m?m[e]:e)*3,v=e=>h[1]*t[e]+h[5]*t[e+1]+h[9]*t[e+2]+h[13];for(let e=0;e<g;e+=3){let l=Math.max(v(_(e)),v(_(e+1)),v(_(e+2)));if(l<CA)continue;for(let o=0;o<3;o++){let s=_(e+o);d[o]=(n.x+(h[0]*t[s]+h[4]*t[s+1]+h[8]*t[s+2]+h[12])*r-i)/SA,f[o]=(n.z+(h[2]*t[s]+h[6]*t[s+1]+h[10]*t[s+2]+h[14])*r-a)/SA}let[u,p]=[Math.max(0,Math.round(Math.min(...d))),Math.min(o-1,Math.round(Math.max(...d)))],[m,g]=[Math.max(0,Math.round(Math.min(...f))),Math.min(s-1,Math.round(Math.max(...f)))],y=p-u<2&&g-m<2,b=Math.sign((d[1]-d[0])*(f[2]-f[0])-(d[2]-d[0])*(f[1]-f[0]))||1;for(let e=m;e<=g;e++)for(let t=u;t<=p;t++){let n=e*o+t;c[n]<l&&(y||fj(d,f,b,t,e))&&(c[n]=l)}}};t.children.forEach(p)}function fj(e,t,n,r,i){for(let a=0;a<3;a++){let o=(a+1)%3,[s,c]=[e[o]-e[a],t[o]-t[a]];if((s*(i-t[a])-c*(r-e[a]))*n<-.55*Math.hypot(s,c))return!1}return!0}var pj=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];function mj({wide:e,deep:t},n,r){let i=new Float32Array(e*t).fill(1/0),a=new Float32Array(e*t),o=new Int32Array(e*t).fill(-1),s=[],c=(e,t)=>void(s[Math.floor(t*8)]??=[]).push(e);for(let[e,t]of n)t>=i[e]||(i[e]=t,c(e,t));for(let n=0;n<s.length;n++)for(let l=0;l<(s[n]?.length??0);l++){let u=s[n][l];if(Math.floor(i[u]*8)<n)continue;let[d,f]=[u%e,Math.floor(u/e)];for(let[n,s,l]of pj){if(d+n<0||f+s<0||d+n>=e||f+s>=t)continue;let p=u+s*e+n,m=i[u]+r[p]*l*SA;m<i[p]-1e-6&&(i[p]=m,a[p]=a[u]+l*SA,o[p]=u,c(p,m))}}return{cost:i,far:a,before:o}}function hj({middle:e,half:t},n){let r=Math.hypot(t.x,t.z),[i,a]=[n.x-e.x,n.z-e.z];return Math.abs((a*t.x-i*t.z)/r)<sj&&Math.abs((i*t.x+a*t.z)/r)<r+.4}function gj({wide:e,deep:t},n){let r=new Float32Array(e*t);for(let e=0;e<r.length;e++)r[e]=n(e)?0:99;let i=(n,i,a,o)=>{i>=0&&i<e&&a>=0&&a<t&&(r[n]=Math.min(r[n],r[a*e+i]+o*SA))};for(let t of[-1,1])for(let n=0;n<r.length;n++){let a=t<0?n:r.length-1-n,[o,s]=[a%e,Math.floor(a/e)];i(a,o+t,s,1),i(a,o,s+t,1),i(a,o+t,s+t,Math.SQRT2),i(a,o-t,s+t,Math.SQRT2)}return r}function*_j(e,t,n,r){let{left:i,top:a,wide:o,deep:s,inside:c,high:l,risky:u,space:d}=e,f=e=>({x:i+e%o*SA,z:a+Math.floor(e/o)*SA}),p=e=>Math.round((e.z-a)/SA)*o+Math.round((e.x-i)/SA),m=new Set(t.kind===`end`?t.path.slice(0,-5).map(p):[]),h=gj(e,e=>l[e]>0),g=new Float32Array(l.length);for(let e=0;e<l.length;e++)if(!(c[e]<-.4))for(let t=1;t*SA<3.4&&e+t*o<l.length;t++)l[e+t*o]-.42>t*SA*aj+.1&&(g[e]=1);let _=new Float32Array(l.length);for(let e=0;e<l.length;e++){let{x:t,z:n}=f(e);if(h[e]<EA||c[e]<-.24-.1||d[e]<rj||m.has(e)){_[e]=1/0;continue}let i=.7+.7*Math.sin(t*2.1+r*9)*Math.sin(n*2.4+r*23),a=c[e]<-.05?40:c[e]<.65?13:c[e]<.9?4:0,o=d[e]<.45?12:0;_[e]=1+i+a+o+g[e]*9+u[e]*6+Math.max(0,.7-h[e])*2.5+(h[e]<.2?30:h[e]<TA?14:h[e]<wA?3:0)}yield;let v=a+s*SA,y=e=>!(c[e]<=-.09)||h[e]<EA||d[e]<rj||c[e]>-.18&&d[e]>2*rj?1/0:Math.max(0,nj-d[e])*40+g[e]*12+u[e]*14+(v-f(e).z)*1.1,b=[];for(let e=0;e<l.length;e++)c[e]<=-.09&&Number.isFinite(_[e])&&Number.isFinite(y(e))&&b.push([e,y(e)]);let x=new Map(b),S=e=>Math.min(ej,h[e]-.12,c[e]-.5),C=[];if(t.kind===`lake`)for(let e=0;e<l.length;e++){let t=S(e);t>=tj&&C.push({n:e,worth:t*14-g[e]*8,from:0})}else t.kind===`pool`?t.at.forEach((e,t)=>{for(let[n,r]of[[0,.32],[.24,.26],[-.24,.26],[.36,.1],[-.36,.1]])C.push({n:p({x:e.x+n,z:e.z+r}),worth:-g[p(e)]*6-(r<.2),from:t})}):t.path.forEach((e,t)=>C.push({n:p(e),worth:t*4,from:t}));let w=({before:e},t)=>{let n=[];for(let r=t;r>=0;r=e[r])n.push(f(r));return n},T=[],E=-1/0,D=(e,n,r,i,a)=>{if(!Number.isFinite(r)||!Number.isFinite(_[e.n]))return;let o=Math.min(ij,n)*(t.kind===`end`?0:8)-r+e.worth+(i?cj:0);o<=E||(E=o,T.push({path:a,n:e.n,from:e.from,under:i,good:o}))};if(t.kind===`pool`)t.at.forEach((t,n)=>{let r=C.filter(e=>e.from===n&&Number.isFinite(_[e.n]));if(!r.length)return;let i=mj(e,r.map(e=>[e.n,0]),_);for(let[e,t]of b)D(r[0],i.far[e],i.cost[e]+t,!1,()=>w(i,e).reverse())});else{let t=mj(e,b,_);for(let e of C)D(e,t.far[e.n],t.cost[e.n],!1,()=>w(t,e.n))}for(let{middle:t,half:r}of n){yield;let n=Math.hypot(r.x,r.z),i={x:-r.z/n,z:r.x/n},a=_.slice();for(let e=0;e<a.length;e++)hj({middle:t,half:r},f(e))&&(a[e]=1/0);let o=mj(e,b,a);for(let n of[1,-1]){let r=e=>({x:t.x-i.x*n*e,z:t.z-i.z*n*e}),s=e=>oj.map(t=>p(r(t*e))).find(e=>Number.isFinite(a[e]??NaN)),[l,u]=[s(-1),s(1)];if(l===void 0||c[l]<.5)continue;let d=.3;for(;d<1&&!Number.isFinite(y(p(r(d))));)d+=.1;let f=y(p(r(d))),m=Number.isFinite(f)?f:void 0;if(m===void 0&&u===void 0)continue;let[h,g]=m===void 0?[1+o.far[u],1+o.cost[u]]:[d,d+m];if(!Number.isFinite(g))continue;let _=mj(e,[[l,0]],a),v=()=>m===void 0?w(o,u):[r(d)];for(let e of C)D(e,_.far[e.n]+1+h,_.cost[e.n]+1+g,!0,()=>[...w(_,e.n),t,...v()])}}let O=T.at(-1);if(!O)return null;let k=O.path(),A=k.findIndex(e=>x.has(p(e))),j=A<0?k:k.slice(0,A+1),M=t.kind===`pool`?t.at[O.from]:null,N=e=>M!==null&&Math.hypot(e.x-M.x,e.z-M.z)<.35,P=Math.min(...j.filter(e=>!N(e)).map(e=>h[p(e)])),F=e=>O.under&&n.some(({middle:t})=>Math.hypot(e.x-t.x,e.z-t.z)<oj[0]),ee=O.under?gj(e,e=>l[e]>0&&!n.some(t=>hj(t,f(e)))):h,I=e=>{let[t,n]=[(e.x-i)/SA,(e.z-a)/SA],[r,s]=[Math.floor(t),Math.floor(n)],c=e=>h[e*o+r]*(1-t+r)+h[e*o+r+1]*(t-r);return c(s)*(1-n+s)+c(s+1)*(n-s)};for(let e of[16,10,6,3,1]){let n=M?vj([M,...j],e,.14).slice(1):vj(j,e,.14);for(let e=0;e<5;e++)for(let e=1;e<n.length-1;e++){let[t,r,i]=[n[e],n[e-1],n[e+1]];if(I(t)>.36||c[p(t)]<.3||N(t)||F(t))continue;let a=Math.hypot(i.x-r.x,i.z-r.z)||1;for(let o of[-.025,.025]){let s={x:t.x+(i.z-r.z)/a*o,z:t.z-(i.x-r.x)/a*o};I(s)>I(n[e])+.001&&(n[e]=s)}}let r=n.map(e=>F(e)?Math.min(wA,ee[p(e)]):I(e));if(!(e>1&&r.some((e,t)=>e<Math.min(.23,P)&&!N(n[t]))))return{kind:t.kind,path:n,room:r,lake:t.kind===`lake`?S(O.n):0,from:O.from,under:O.under}}return null}function vj(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<t;e++)r=r.map((e,t)=>t===0||t===r.length-1?e:{x:(r[t-1].x+e.x*2+r[t+1].x)/4,z:(r[t-1].z+e.z*2+r[t+1].z)/4});let i=[r[0]],a=n;for(let e=1;e<r.length;e++){let t=r[e-1],o=r[e],s=Math.hypot(o.x-t.x,o.z-t.z);for(;s>=a;)t={x:t.x+(o.x-t.x)*a/s,z:t.z+(o.z-t.z)*a/s},i.push(t),s-=a,a=n;a-=s}return a<n-.04&&i.push(r[r.length-1]),i}var yj=`#e9d8a6`,bj=`#6fcdf2`,xj=`#7fd3f4`,Sj=1.15,Cj=[.22,.3],wj=.1,Tj=.03,Ej=.025,eM=.1,tM=(e,t)=>e.reduce((e,n,r)=>t(n)?r:e,-1),nM=e=>e.reduce((t,n,r)=>t+(r?n.distanceTo(e[r-1]):0),0),rM=({left:e,top:t,wide:n},r)=>Math.round((r.z-t)/.15)*n+Math.round((r.x-e)/.15);function iM(e,t){let{high:n}=e;for(let r of t){let t=rM(e,r);t>=0&&t<n.length&&(n[t]=Math.max(n[t],$+.03))}}function aM({left:e,top:t,wide:n,deep:r,high:i},a,o){for(let{x:s,z:c,r:l}of a){let[a,u,d]=[(s-e)/.15,(c-t)/.15,(l+o)/.15];for(let e=Math.max(0,Math.ceil(u-d));e<=Math.min(r-1,u+d);e++)for(let t=Math.max(0,Math.ceil(a-d));t<=Math.min(n-1,a+d);t++)Math.hypot(t-a,e-u)<=d&&(i[e*n+t]=Math.max(i[e*n+t],$+.03))}}function oM({left:e,top:t,wide:n,deep:r,risky:i},a){a.forEach((o,s)=>{for(let c of a.slice(s+1)){let[a,s,l]=[c.x-o.x,c.z-o.z,Math.min(o.r,c.r)],u=Math.hypot(a,s);if(u>5.2)continue;let d=(e,t,n,r)=>[Math.max(0,Math.ceil((Math.min(t,n)-l-e)/.15)),Math.min(r-1,Math.floor((Math.max(t,n)+l-e)/.15))],[[f,p],[m,h]]=[d(e,o.x,c.x,n),d(t,o.z,c.z,r)];for(let r=m;r<=h;r++)for(let c=f;c<=p;c++){let d=e+c*.15-o.x,f=t+r*.15-o.z,p=Math.min(1,Math.max(0,(d*a+f*s)/(u*u)));(d-a*p)**2+(f-s*p)**2<l*l&&(i[r*n+c]=1)}}})}var sM=({shore:e,old:t})=>n=>{let r=mC(lA(e,n));return r<.3?r:r+Math.max(0,...t.map(e=>Math.hypot(n.x-e.x,n.z-e.z)<e.r-.1?e.lift:0))};function*cM(e){let{shore:t,standing:n,arches:r,springs:i,streams:a,places:o,others:s,room:c,seed:l}=e,u=lj(t);yield,yield*uj(u,c);let d=i;for(let[e,{model:t,size:r,x:i,z:a}]of n.entries()){yield;let n=u.high.slice();dj(u,t,{x:i,z:a},r);let o=e=>[-.13,0,.13].map(t=>rM(u,{x:e.x+t,z:e.z})).some(t=>u.high[t]>n[t]&&u.high[t]>e.y);d=d.filter(({on:t,path:n})=>t===e||!n.some(o))}yield;let f=[-.1,-3*eM].map(e=>{let t={...u,high:u.high.slice()};return aM(t,s,e),t});aM(u,s,eM),yield,oM(u,o),yield;let p=[],m=a.map(({path:e,halves:t,pool:n})=>{let r=e.findIndex((r,i)=>{if(i<=n||i===e.length-1)return!1;let[a,o]=[e[i+1].x-e[i-1].x,e[i+1].z-e[i-1].z],s=Math.hypot(a,o)||1;return[-1.15,0,1.15].some(e=>u.high[rM(u,{x:r.x+o/s*t[i]*e,z:r.z-a/s*t[i]*e})]>0)});return r<0?e.length:r});for(let[e,n]of a.entries()){let{path:r,pool:i,lake:a}=n,o=Math.max(i+1,tM(r,e=>e.y>$)),c=r[r.length-1];if(m[e]===r.length&&lA(t,c)<=-.1&&s.every(e=>Math.hypot(e.x-c.x,e.z-c.z)>e.r)){let e=r.slice(o+1);p.push({course:{kind:`end`,path:e,room:e.map(()=>1),lake:a,from:0,under:!1},head:r.slice(0,o+1),pool:i,lake:a,old:n}),iM(u,r)}}for(let[e,t]of a.entries()){if(p.some(e=>e.old===t))continue;let{path:n,pool:i,lake:a}=t,o=Math.min(m[e]-1,Math.max(i+1,tM(n,e=>e.y>$))),s=(yield*_j(u,{kind:`end`,path:n.slice(i+1,o+1)},r,l))??(yield*_j(u,{kind:`pool`,at:[n[i]]},r,l));p.push({course:s,head:n.slice(0,s?.kind===`end`?i+1+s.from:Math.max(s?1:2,i+1)),pool:i,lake:a,old:t}),s&&iM(u,s.path)}if(p.some(e=>e.course))return{chart:u,plans:p};let h=d.map(({path:e})=>e[e.length-1]),g=null,_=null;for(let e of[u,...f]){if(_)break;h.length&&(g=yield*_j(e,{kind:`pool`,at:h},r,l)),_=g??(yield*_j(e,{kind:`lake`},r,l))}let v=g?d[g.from].path:[];return _&&p.push({course:_,head:v,pool:Math.max(0,v.length-1),lake:_.lake}),{chart:u,plans:p}}function lM(e,{x:t,y:n,z:r},i,a,o,s){let c=Array.from({length:16},(e,n)=>{let a=n/16*Math.PI*2,o=i*(1+.08*Math.sin(a*3+s*20)+.05*Math.sin(a*2+s*50));return[t+Math.sin(a)*o*1.1,r+Math.cos(a)*o*.9]});e.add(l8([u8(c,n+a-.03),u8(c,n+a)]),o)}var uM=(e,t)=>t?uM(e.map((t,n)=>(e[Math.max(0,n-1)]+t+e[Math.min(e.length-1,n+1)])/3),t-1):[...e];function dM(e,{course:t,head:n,pool:r,lake:i,old:a}){let o=sM(e),s=[...n.slice(r+1),...t?.path??[]],c=(e,t,n)=>{let[r,i]=[e[Math.max(0,t-1)],e[Math.min(e.length-1,t+1)]],a=Math.hypot(i.x-r.x,i.z-r.z)||1;return o({x:e[t].x+(i.z-r.z)/a*n,z:e[t].z-(i.x-r.x)/a*n})},l=s.map(e=>o(e)),u=l.map((e,t)=>e<0?e:Math.max(...l.slice(Math.max(0,t-2),t+2),c(s,t,.3),c(s,t,-.3))).map(e=>Math.max(Ej,e+Tj));for(let e=u.length-2;e>=0;e--)u[e]=Math.max(u[e],u[e+1]);let d=s.map((e,t)=>new K(e.x,u[t],e.z)),f=n.slice(0,r+1),p=Math.max(f[r]?Math.max(a?f[r].y:0,o(f[r])+Tj):0,d[0]?.y??0),m=[...f.map((e,t)=>e.clone().setY(t<r?Math.max(e.y,p):p)),...d],h=[...n.map((e,t)=>a?.halves[t]??.14),...uM((t?.room??[]).map((e,t,{length:n})=>{let r=Cj[0]+(Cj[1]-Cj[0])*t/n;return Math.max(.12,Math.min(r,e-wj-.02))}),2).map((e,n)=>Math.min(e,Math.max(.11,t.room[n]-.05)))];if(a&&n.length>r+1)for(let e=0;e<6&&n.length+e<h.length;e++)h[n.length+e]+=(a.halves[n.length-1]-h[n.length+e])*(6-e)/7;let g=(t,n,r)=>{let[i,a,o]=[m[t],m[Math.max(f.length,t-1)],m[Math.min(m.length-1,t+1)]],s=Math.hypot(o.x-a.x,o.z-a.z)||1,[c,l]=[(o.z-a.z)/s,(a.x-o.x)/s],u=n;for(;u>r&&[-1,1].some(t=>e.room({x:i.x+c*u*t,z:i.z+l*u*t})<.05);)u-=.03;return u};s.forEach((e,t)=>h[t+f.length]=g(t+f.length,h[t+f.length],.1));let _=e=>t=>e[Math.round(t*(e.length-1))]*2,v=(e,t,n)=>{let r=e.getAttribute(`position`),i=r.count/3-1;for(let e=i;e>=t;e--)for(let t of[e*3,e*3+2]){let[a,s]=[r.getX(t),r.getZ(t)],c=o({x:a,z:s})+.02;e<i&&(c=Math.max(c,2*(o({x:(a+r.getX(t+3))/2,z:(s+r.getZ(t+3))/2})+.02)-r.getY(t+3))),r.setY(t,n(r.getY(t),c))}e.computeVertexNormals()},y=[],b=new Z,x=tM(m,e=>e.y>$),S=m.slice(r,x+1),C=i8(S,_(h.slice(r,x+1).map((e,t)=>t?g(r+t,e+wj,e):e+wj)));v(C,0,(e,t)=>Math.min(e,Math.max(-.1,t)));let w=(e,t)=>{let n=new Z;for(let[e,r,i]of t)n.add(Q(i),tk,{at:[e,0,r],scale:[1,.55,1]});let r=n.build();return r.position.copy(e),r};if(r){let t=h[r-1]/.14*.25;lM(b,m[r],t+.08,-.012,yj,e.seed),lM(b,m[r],t,.002,xj,e.seed);let n=[[-.8,-.24,.36],[.8,-.2,.32],[0,-.52,.36]].map(e=>e.map(e=>e*t));y.push({at:r/(m.length-1),mesh:w(m[r],n)})}if(i&&(lM(b,m[0],i+.1,-.012,yj,e.seed),lM(b,m[0],i,.004,bj,e.seed)),t){let t=m[m.length-1].clone().setY(.03),[n,r]=[t.clone().sub(m[m.length-4]),h[h.length-1]*.8],[i,a]=[n.x,n.z].map(e=>e/Math.hypot(n.x,n.z)),o=[[-r,-.05,.14],[0,.03,.17],[r,-.05,.13]].map(([e,t,n])=>[e*a+t*i,t*a-e*i,n]),s=1;for(;s>.2&&o.some(([n,r,i])=>e.room({x:t.x+n*s,z:t.z+r*s})<i*s*Sj);)s-=.05;y.push({at:.98,mesh:w(t,o.map(e=>e.map(e=>e*s)))})}b.add(C,yj,{at:[0,-.012,0]});let T=ok(m,_(h),e=>e*(m.length-1)<r?.9:.35,y,a?{ran:a.ran(),wet:nM(m.slice(0,n.length))}:{wet:i&&i*1.25+.35});v(T.mesh.geometry,f.length,Math.max);let E=b.build(),D=sk(E.geometry,T.mesh,r,S.length-1),O=new Cs().add(E,T.mesh,...y.map(e=>e.mesh));O.name=`river`;let k=0,A=e=>{k+=e,E.position.y=a?0:-.12*Math.max(0,1-k/.6)**2,i&&(T.mesh.position.y=E.position.y),T.update(e),D()};return A(0),{update:A,stream:{path:m,halves:h,pool:r,lake:i,ran:T.ran,drawn:O}}}var fM=.55,pM=7,mM=2,hM=[`#ff8fb8`,`#ffffff`,`#ffd64f`,`#c59bf0`];function gM(e,t,n){let r=sM(e),{seed:i}=e,{left:a,top:o,wide:s,high:c,inside:l}=t,u=n.flatMap(({path:e,lake:t})=>[...e.filter(e=>e.y>0).map(e=>({x:e.x,z:e.z,r:.4})),...t?[{x:e[0].x,z:e[0].z,r:t+.25}]:[]]),d=[];for(let e=0;e<c.length;e++){if(l[e]<.85||c[e])continue;let[t,n]=[e%s,Math.floor(e/s)];if(t%2||n%2)continue;let r=9;for(let t=-10;t<=10;t++)for(let n=-10;n<=10;n++)c[e+t*s+n]>.47&&(r=Math.min(r,Math.hypot(n,t)*.15));r>=fM&&d.push({x:a+t*.15,z:o+n*.15,open:r})}let f=new Z,p=0,m=0;for(;p<pM;){let e=null;for(let t of d){let n=Math.min(t.open,1.5,...u.map(e=>Math.hypot(e.x-t.x,e.z-t.z)-e.r+.2));n>=fM&&n>(e?.open??0)+.01&&(e={...t,open:n})}if(!e)break;let{x:t,z:n,open:a}=e,o=r(e)-.01,s=u.some(e=>e.r===.4&&Math.abs(e.x-t)<.5&&e.z<n&&n-e.z<1.5);if(m<mM&&a>.95&&!s)fk(f,t,o-.02,n,.6,i,40+p),m++;else if(p%2){let e=o8(i,50+p,[`#58b04a`,`#3f9e4d`,`#7dbb3c`]);f.add(Q(.2),e,{at:[t,o+.11,n],scale:[1.1,.85,1]}).add(Q(.14),e,{at:[t+.2,o+.07,n+.05],scale:[1.1,.85,1]})}else{let e=o8(i,60+p,hM);for(let[r,i]of[[0,0],[.19,.08],[-.17,.1],[.05,-.17],[-.06,.23]])f.add(Q(.105,0),e,{at:[t+r*1.3,o+.09,n+i*1.3],scale:[1,.7,1]}).add(Q(.045,0),`#ffc93c`,{at:[t+r*1.3,o+.17,n+i*1.3+.03]})}u.push({x:t,z:n,r:.6}),p++}if(!p)return null;let h=f.build();return h.name=`lawn`,h}var _M=.62,vM=t=>({x:t.x*e.spotSpread,z:t.z*e.spotSpread,r:TS(t.stage)*t.size});function yM({a:t,b:n},r,i=e.seas.keyboard){let a=Math.max(t.size,n.size),o={x:(t.x+n.x)/2,z:(t.z+n.z)/2},s=({x:t,z:n})=>({x:(t-o.x)*e.spotSpread/a,z:(n-o.z)*e.spotSpread/a});return{size:a,middle:o,span:s(n),others:r.filter(e=>e.id!==t.id&&e.id!==n.id).map(s),room:({x:t,z:n})=>d4(i,{x:o.x*e.spotSpread+t*a,z:o.z*e.spotSpread+n*a})/a}}function bM(t,n,r){let{size:i,middle:a,room:o}=yM(t,n,r),s=[...t.before??[],t],c=[...new Map(s.flatMap(e=>[e.a,e.b]).map(e=>[e.id,e])).values()],l=({x:t,z:n})=>({x:(t-a.x)*e.spotSpread/i,z:(n-a.z)*e.spotSpread/i}),u=c.map(e=>({...l(e),r:TS(4)*e.size/i})),d=n.filter(e=>!c.some(t=>t.id===e.id)).map(l),f=e=>c.findIndex(t=>t.id===e.id);return{size:i,middle:a,room:o,stands:u,others:d,ties:s.map(({a:e,b:t})=>[f(e),f(t)]),joins:s,from:l}}var xM=new WeakMap;function SM(e,t,n){let r=xM.get(e);if(r&&r.sea===n)return r;let{stands:i,others:a,ties:o}=bM(e,t,n),s=iA(i,a,o),c=cA(s),l={sea:n,shore:c,circles:dA(c,s)};return xM.set(e,l),l}function CM(t,n,r){let{size:i,middle:a,span:o,others:s,room:c}=yM(t,n,r),l=(t,n)=>({x:a.x*e.spotSpread+t.x*i,z:a.z*e.spotSpread+t.z*i,r:n*i});if(t.kind===`island`)return SM(t,n,r).circles.map(e=>l(e,e.r));if(t.kind===`link`)return gO(o,s,c).map(e=>l(e,_M));let u=Math.ceil(2*Math.hypot(o.x,o.z)/.9);return Array.from({length:u+1},(e,t)=>{let n=2*t/u-1;return l({x:o.x*n,z:o.z*n},TS(4))})}var wM=e.popOver;function TM(t,n=wM){let r=Math.max(0,t/e.popSeconds);return r>=1?1:Math.max(.02,Math.sqrt(r*(1.5-r**2/2))+n*r**3*(1-r))}var EM=.12,eN=25,tN=e.bounce.perk*e.bounce.perkMost,nN=.6,rN=.2,iN=.55,aN=.12,oN=e.joinSpreadSeconds+aN+e.popSeconds,sN=.5,cN=.003,lN=e=>({tall:e,wide:1+(1-e)*.25}),uN={tall:0,wide:0},dN=lN(e.squash),fN=(e,t,n=wM)=>{let r=TM(t,n);return{tall:e.tall+(1-e.tall)*r,wide:e.wide+(1-e.wide)*r}},pN=(e,t,{tall:n,wide:r})=>e.scale.set(t*r,t*n,t*r),mN=e=>{let t=new yc().setFromObject(e.root);return{tall:t.max.y,wide:t.max.x-t.min.x}};function hN(e){let t=[];e.updateWorldMatrix(!0,!0);let n=e.getWorldPosition(new K);return e.traverse(e=>{if(!(e instanceof id))return;let r=e.geometry.getAttribute(`position`);for(let i=0;i<r.count;i++){let a=new K().fromBufferAttribute(r,i).applyMatrix4(e.matrixWorld);a.y<0&&t.push(a.sub(n))}}),t}var gN=e=>e.residents.map(e=>({body:e,y:e.position.y,turn:e.rotation.y,size:e.scale.x,late:0})),_N=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),vN=.98,yN=30;function bN(e,t,n,r){let[i,a]=[Math.sin(r),Math.cos(r)],o=e.map(({x:e,y:t,z:n})=>({side:Math.abs(e),up:t*a-n*i,ahead:-t*i-n*a})),s=Math.tan(t/2),c=e=>{let t=Math.max(...o.map(t=>t.up-s*e*t.ahead)),n=Math.min(...o.map(t=>t.up+s*e*t.ahead));return{back:(t-n)/(2*s*e),up:(t+n)/2}},l=c(vN),u=Math.max(...o.map(e=>e.side/(s*n*vN)-e.ahead));if(l.back<u){let[e,t]=[0,vN];for(let n=0;n<yN;n++){let n=(e+t)/2;(l=c(n)).back<u?t=n:e=n}}return{tilt:r,distance:l.back+l.up*a/i,aimZ:-l.up/i}}var xN=new mg,SN=new au(new K(0,1,0),0),CN=new au,wN=new K,TN=new K;function EN(t,n,r,i=e.seas.keyboard,a=!1){let o=e.oceanRadius;xN.setFromCamera(new G(n,r),t);let s=xN.ray.intersectPlane(SN,new K);if(!a&&s&&d4(i,s)>=0)return{x:s.x/o,z:s.z/o,over:`sea`};t.matrixWorld.extractBasis(wN,TN,CN.normal),CN.constant=0;let c=xN.ray.intersectPlane(CN,new K);return{x:c.dot(wN)/o,z:-c.dot(TN)/o,over:`sky`}}var eP=32,tP=Ca.degToRad(40),nP=3.4,rP=.7,iP=3.5,aP=.1;function oP(){let t=[];for(let n=0;n<24;n++){let r=n/24*Math.PI*2,i=Math.cos(r)*e.oceanRadius,a=Math.sin(r)*e.oceanRadius;t.push(new K(i,0,a)),a<0&&t.push(new K(i*.85,nP,a*.85))}return t}function sP(e){let{thick:t,tuck:n}=a4(e);return s4.flatMap(r=>{let[i,a,o]=[c4(e,r),c4(e,r,n),o4(e,r)];return[new K(i.x,0,i.z),new K(a.x,-t,a.z),new K(o.x,iP,o.z)]})}function cP(e,t,{tilt:n,distance:r,aimZ:i}){e.fov=eP,e.aspect=t,e.position.set(0,Math.sin(n)*r,Math.cos(n)*r+i),e.lookAt(0,0,i),e.updateProjectionMatrix(),e.updateMatrixWorld()}function lP(e){let t=new Sh,n=oP(),r=new K;for(let i=15;i<200;i+=.5)if(cP(t,e,{tilt:tP,distance:i,aimZ:rP}),n.every(e=>(r.copy(e).project(t),Math.abs(r.x)<.95&&Math.abs(r.y)<.95)))return i;return 200}function uP(t,n,r=e.seas.keyboard){if(r.wide===r.deep){cP(t,n,{tilt:tP,distance:lP(n),aimZ:rP});return}let{upright:i,sideways:a}=e.phoneTilt,o=Ca.degToRad(n<1?i:a);cP(t,n,bN(sP(r),Ca.degToRad(eP),n,o))}var dP=3,fP=.8,pP=12,mP=.3,hP=1.2,gP=.3,_P=.6,vP=.75,yP=.11,bP=2.6,xP=3.2,SP=.16,CP=3.4,wP=16,TP=9,EP=Math.PI*2,eF=`#fffaf0`;function tF(e){let{position:t,normal:n}=e.toNonIndexed().attributes;return{at:t.array,looks:n.array}}var nF=e=>m8(e,(e,t)=>t.y>-.9);function rF(e){let t=[`#ff5a4e`,eF,`#ffc93c`,eF,`#3f7fe8`,eF],n=[.5,0,-.45];t.forEach((r,i)=>{let a=new em(.64,3,8,i/t.length*EP,EP/t.length);e.add(tF(a),r,{turn:n})});for(let t of[0,Math.PI]){let r=p8([[.16,.6],[.11,.665]],7).rotateX(t);e.add(r,eF,{turn:n})}}function iF(e){for(let t=0;t<4;t++){let n=new tm(.46,.22,8,5,EP/4);n.rotateZ(t/4*EP),n.rotateX(-Math.PI/2),e.add(nF(tF(n)),t%2?eF:`#ff6b9d`,{at:[0,.1,0]})}}function aF(e){let t=(t,n)=>e.add(nF(bb(n.rotateZ(.26-Math.PI/2))),t,{at:[0,.1,0]}),n=(e,n,r=9)=>t(e,p8(n,r,`open`));t(`#1f9c67`,p8([[.37,.5],[.32,.61],[.2,.68]],9).rotateZ(Math.PI)),n(`#2fbf83`,[[.37,-.5],[.37,-.42]]),n(`#fff3d9`,[[.37,-.42],[.37,-.02]]),n(`#ff5a4e`,[[.37,-.3],[.405,-.26],[.405,-.18],[.37,-.14]]),n(`#2fbf83`,[[.37,-.02],[.35,.12],[.25,.27],[.15,.36],[.15,.54]]),n(`#8ce8bf`,[[.15,.52],[.2,.545],[.2,.605],[.12,.63]],8),t(`#c98f55`,p8([[.11,.6],[.13,.76],[.1,.8]],7))}var oF={ball:[.7,.7],ring:[.76,.76],bottle:[.84,.46]},sF=1.1,cF=.26,lF=70,uF=6,dF=.25,fF=.12,pF=8.6,mF=.456,hF=(e,t)=>(e-pF*t)/mF,gF=(e,t,n)=>Math.min(n,Math.max(t,e)),_F=e=>gF(e,0,1)**2*(3-2*gF(e,0,1)),vF=e=>Math.atan2(Math.sin(e),Math.cos(e));function yF(e,t,[n,r]=[.04,.88]){let i=t=>{let i=gF(t,n,r),[a,o]=[e(i-.012),e(i+.012)];return Math.atan2(o.x-a.x,o.z-a.z)};return n=>{let r=vF(i(n+.02)-i(n-.02))/.04;return{...e(n),turn:i(n),bank:gF(r/(Math.PI*2)*t,-.7,.7)}}}function bF(e,t){let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t].x-e[t-1].x,e[t].z-e[t-1].z));let r=n[e.length-1],i=Math.max(2,Math.round(r/t)),a=1;return Array.from({length:i+1},(t,o)=>{let s=o/i*r;for(;a<e.length-1&&n[a]<s;)a++;let c=gF((s-n[a-1])/Math.max(1e-9,n[a]-n[a-1]),0,1);return{x:e[a-1].x+(e[a].x-e[a-1].x)*c,z:e[a-1].z+(e[a].z-e[a-1].z)*c}})}function xF(e,t,n=.6){let r=e.length-1,i=[0],a=[0];for(let n=0;n<=r;n++){let[o,s]=[e[Math.max(0,n-1)],e[Math.min(r,n+1)]],c=Math.atan2(s.x-o.x,s.z-o.z);if(n===0){i[0]=c;continue}i.push(i[n-1]+vF(c-i[n-1]));let l=Math.hypot(e[n].x-e[n-1].x,e[n].z-e[n-1].z);a.push(a[n-1]+l+Math.abs(i[n]-i[n-1])/Math.PI*t)}let o=t=>{let o=gF(t,0,1),s=(o-n*Math.sin(o*Math.PI*2)/(Math.PI*2))*a[r],[c,l]=[0,r];for(;l-c>1;){let e=c+l>>1;a[e]<=s?c=e:l=e}let u=(s-a[c])/Math.max(1e-9,a[l]-a[c]),[d,f]=[e[c],e[l]];return{x:d.x+(f.x-d.x)*u,z:d.z+(f.z-d.z)*u,turn:i[c]+(i[l]-i[c])*u}};return e=>{let t=(o(e+.015).turn-o(e-.015).turn)/.03;return{...o(e),y:0,bank:gF(-t*.012,-.2,.2)}}}var SF=e=>e.x>0?1:-1;function CF(t,n,r,i=SF(t)){let[a,o]=[2.5*n,2.1*n],s=function(e,t){let n=Math.min(1,t/Math.max(1e-6,Math.hypot(e.x,e.z)));return{x:e.x*n,z:e.z*n}}(t,e.oceanRadius*r-a-1.8*n),c=3.95*n,l={x:s.x,z:Math.max(s.z,hF(c+1.75*n,r)+o)},u={x:t.x,y:1.5*n,z:t.z+.75*n},d=Math.atan2((u.z-l.z)/o,(u.x-l.x)/a);return yF(e=>{let t=_F(e/.3)*_F((1-e)/.3),r=(1-(1-gF(e/.16,0,1))**2)*_F((1-e)/.24),s=d+i*Math.PI*2*e;return{x:u.x+(l.x+Math.cos(s)*a-u.x)*t,y:u.y+(c+.18*n*Math.sin(e*Math.PI*6)-u.y)*r,z:u.z+(l.z+Math.sin(s)*o-u.z)*t}},.5)}function wF(e,t,n,r){let[i,a]=[1.12*t,4.05*t],o=Math.abs(e.x)<2.5*t,s=(e.x>0?-1:1)*(o&&r?-1:1),c={x:e.x-s*(.45+.5*r)*t,z:e.z},l=hF(a+1.1*t,n)+1.6*t,u=Math.max(l,e.z+gF(2.2*t-e.z,-5*t,6*t)),d=u-6.5*t>l,f=r&&!o?u+(d?-6.5:5)*t:u,p=r&&!o&&!d?-s:s,m={x:e.x+s*Math.sqrt(Math.max(25*t**2,60*t**2-(f-e.z)**2)),z:f},h=e=>{let[n,r,i]=[(1-e)**2,2*e*(1-e),e**2],a=c.x+s*3*t;return{x:n*c.x+r*a+i*m.x,z:(n+r)*c.z+i*m.z}};return yF(e=>{let n=gF(e,0,1)*Math.PI*2,r=(1-Math.cos(n))/2,o=3.2*t*Math.sin(n)*r,[s,c]=[h(r-.01),h(r+.01)],l=Math.hypot(c.x-s.x,c.z-s.z),{x:u,z:d}=h(r),f=_F((e-.045)/.17)*_F((1-e-.045)/.17);return{x:u+(c.z-s.z)/l*p*o,y:i+(a+.12*t*Math.sin(e*Math.PI*4)-i)*f,z:d-(c.x-s.x)/l*p*o}},.36)}function TF(e,t,n){let r=e-t;return e-(r<-n?0:r>n?r:(r+n)**2/(4*n))}function EF(e,t,n){let r=e.x>0?-1:1,[i,a,o]=[{x:e.x+r*2.5*t,z:Math.max(e.z+.5*t,-3*n)},{x:r*6*n,z:-1.5*n},{x:r*1.5*n,z:-14*n}],s=.25;return yF(r=>{let c=(r<s?r**2/(2*s):r-s/2)/(1-s/2),[l,u,d,f]=[(1-c)**3,3*c*(1-c)**2,3*c**2*(1-c),c**3],p=1-(1-gF(r/.22,0,1))**2,m=l*e.z+u*i.z+d*a.z+f*o.z,h=(.9+3*p)*t,g=pF*n+mF*m-1.05*t-.15*Math.max(0,-8.5*n-m);return{x:l*e.x+u*i.x+d*a.x+f*o.x,y:TF(h,g,.25*t),z:m}},.4,[.04,.985])}var eI=_b.clone();function tI(e,t){let n=new gd(e.geometry,eI,t);return n.setColorAt(0,new J(`#ffffff`)),n.count=0,n.frustumCulled=!1,n}function nI(e){for(let[t,n]of Object.entries(e))n.name=t;return Object.values(e)}var rI=new J(`#ffffff`);function iI(e,t,n=rI){e.setMatrixAt(e.count,t),e.setColorAt(e.count,n),e.count++}function aI(t,n){if(t<0||t>=n)return 0;let r=Math.min(0,t/e.visitorPopSeconds-1);return Math.max(.02,1+3.2*r**3+2.2*r**2)*Math.min(1,(n-t)/.4)}function oI(e,t){let[n,r]=[e(Math.max(0,t-.01)),e(Math.min(1,t+.01))];return Math.atan2(r.y-n.y,Math.hypot(r.x-n.x,r.z-n.z))}function sI(e,t,n,r=0,i){e.position.set(t.x,t.y+(i?.lift??0),t.z),e.rotation.set(-r,t.turn,-t.bank,`YXZ`),i&&e.quaternion.premultiply(i.lean),e.scale.setScalar(n),e.updateMatrix()}var cI=e=>Math.max(-1.35,Math.min(1.35,vF(-e)));function lI(e,t){return e.updateMatrix(),e.matrix.premultiply(t.matrix)}var uI=`#2b2b33`,dI=[`#ee7568`,`#f5c75f`,`#ab8ce0`].map(e=>new J(e)),fI=1.2,[pI,mI]=[.6,1.25],hI=.2,gI=.08,_I=new K(0,1,0),vI=[[-.06,.97],[-.16,.85],[-.29,.56],[-.38,.2],[-.4,-.18],[-.35,-.54],[-.17,-.76]],yI=e=>[...vI,...vI.map(([e,t])=>[-e,t]).reverse()].map(([t,n])=>[t*(1+e),n*(1+e*.5)]),bI=[[.87,.22],[.5,.42],[.06,.47],[-.4,.5]],xI={behind:0,within:1.1,covers:({x:e,z:t,turn:n},r)=>bI.map(([i,a])=>({x:e+Math.sin(n)*i*r,z:t+Math.cos(n)*i*r,r:a*r}))},SI=()=>new Z().add(l8([u8(yI(-.35),-.3),u8(yI(-.06),.08),u8(yI(.05),.46)],`open`),`#ffffff`).build(),CI=.5,wI=()=>new Z().add(l8([u8(yI(.15),.47),u8(yI(.08),.58),u8(yI(-.08),.58),u8(yI(-.13),.49)],`open`),`#fff6e6`).add(l8([u8(yI(-.12),CI)]),`#c98a4b`).build(),TI=-.28,EI=[0,2.62,-.73],eL=()=>{let[e,t]=[`#a5673f`,`#f0cfa0`],n=new Z().add(p8([[.06,-1.1],[.05,1.1]],6),`#8a5a3b`,{at:[0,1.56,-.42],turn:[TI,0,0]}).add(p8([[.27,.48],[.29,.66],[.17,.92]],8,`open`),`#3f86d6`,{at:[0,0,.04]}).add(Q(.35),e,{at:[0,1.12,.12],scale:[1.08,.96,.95]}).add(e8(.18,8,4),t,{at:[0,1.03,.4],scale:[1.15,.85,.85]}).add(Q(.06,0),uI,{at:[0,1.12,.52],scale:[1.35,.9,.7]}).add(p8([[.27,0],[.285,.08]],9,`open`),`#2f5fa8`,{at:[0,1.35,.08],turn:[-.2,0,0]}).add(p8([[.29,.07],[.32,.14],[.2,.23]],9),`#ffffff`,{at:[0,1.35,.08],turn:[-.2,0,0]});for(let t of[-1,1])n.add(Q(.12,0),e,{at:[t*.32,1.33,.04]});return iT(n,{...aT.bear,lidColor:e},{y:1.18,z:.4,apart:.145}),n.build()},tL=4;function nL(e,t,n,r){let i=(r,i)=>{let a=e*(1-i)**.86,o=Math.sin(Math.PI*Math.min(1,i*.8+.16))*Math.sin(Math.PI*r*.82);return[.05*Math.sign(e)+a*r,n+(t-n)*i-.05*Math.sin(Math.PI*r)*(1-i),.3*Math.abs(e)*o]},a=[],o=Math.abs(e)>1?3:2;for(let e=0;e<tL;e++)if(r(e))for(let t=0;t<o;t++){let[n,r,s,c]=[[t,e],[t+1,e],[t+1,e+1],[t,e+1]].map(([e,t])=>i(e/o,t/tL));for(let e of[[n,r,s],[n,s,c],[s,r,n],[c,s,n]])a.push(...e.flat())}return new tu().setAttribute(`position`,new ml(a,3))}var rL=[0,.95,-.27],iL=e=>{let t=t=>t%2==0===e,n=e?`#ffffff`:`#fff3df`;return new Z().add(nL(1.15,1.65,.1,t),n,{facet:.3}).add(nL(-.72,1.4,.1,t),n,{facet:.3}).build()};function aL(){let e=[.13,.11,.075,.02],t=[],n=(t,n)=>[t*.15,e[t]*n-t*.012,.05*Math.sin(t*1.9)];for(let r=0;r<e.length-1;r++){let[e,i,a,o]=[n(r,-1),n(r+1,-1),n(r+1,1),n(r,1)];for(let n of[[e,i,a],[e,a,o],[a,i,e],[o,a,e]])t.push(...n.flat())}return new Z().add(new tu().setAttribute(`position`,new ml(t,3)),`#ffffff`).build()}function oL(e){let t={hull:tI(SI(),e),deck:tI(wI(),e),captain:tI(eL(),e),stripes:tI(iL(!0),e),cloth:tI(iL(!1),e),pennant:tI(aL(),e)},[n,r,i]=[new Ss,new Ss,new Ss],[a,o]=[new wa,new K];return{parts:nI(t),behind:[0],draw({route:e,look:s,age:c,clock:l,seconds:u,size:d,sinceAnswer:f,rides:[p]}){let m=aI(c,u)*d,h=dI[s%dI.length];if(!m)return;let g=e(c/u),_=Math.min(1,f/fI),v=Math.sin(_*Math.PI),y=.05*Math.sin(l*1.7)+.2*v*Math.sin(_*Math.PI*2),b=.04*Math.sin(l*2.3)+.2*v,x=p?.wind??{x:0,z:0},S=x.x*Math.cos(g.turn)-x.z*Math.sin(g.turn);sI(n,{...g,y:g.y+b*d,bank:g.bank+y+gI*S},m,.04*Math.sin(l*1.3),p),iI(t.hull,n.matrix,h),iI(t.deck,n.matrix);let C=.35*Math.sin(g.turn);sI(r,{...g,y:g.y+b*d,turn:C,bank:(g.bank+y)*.8},m,0,p),a.setFromUnitVectors(_I,o.set(x.x*hI,1,x.z*hI).normalize());let w=o.set(0,CI*m,0).applyQuaternion(r.quaternion);r.position.add(w).sub(w.applyQuaternion(a)),r.quaternion.premultiply(a),r.updateMatrix(),iI(t.captain,r.matrix),i.scale.set(1,1,pI+(mI-pI)*Math.hypot(x.x,x.z)),i.rotation.set(TI,0,0),i.position.set(...rL);let T=lI(i,r);iI(t.stripes,T,h),iI(t.cloth,T),i.scale.setScalar(1),i.rotation.set(0,0,0),i.position.set(...EI),iI(t.pennant,lI(i,r),h)}}}var[sL,cL]=[new J(`#fffaf0`),new J(`#fbd75c`)],lL=1.1,uL=[{size:1.15,behind:0,colour:sL},{size:.62,behind:1.42/lL,colour:cL},{size:.62,behind:2.49/lL,colour:cL},{size:.62,behind:3.56/lL,colour:cL}],dL=1.1,fL=1.3,pL=[.26,.16],mL=uL.map(({size:e,behind:t},n)=>{let[r,i]=n?[fL,pL[1]]:[1,pL[0]];return{behind:t,within:.95*e,covers({x:t,z:n,turn:a},o){let s=e*o,c=a+cI(a),l={x:t+Math.sin(a)*i*s,z:n+Math.cos(a)*i*s},u=(e,t,n,r)=>({x:e.x+Math.sin(t)*n*s,z:e.z+Math.cos(t)*n*s,r:r*s});return[u({x:t,z:n},a,-.47,.17),u({x:t,z:n},a,-.2,.36),u({x:t,z:n},a,.06,.42),u(l,c,.1*r,.28*r),u(l,c,.43*r,.15*r)]}}}),hL=.4,gL=e=>m8(bb(e),(e,t)=>t.y>-.72),_L=()=>{let e=e8(.42,8,4).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getZ(e);n<0&&t.setY(e,t.getY(e)+n*n*1.6),t.setZ(e,n*(n<0?1.5:1.1))}return new Z().add(gL(e),`#ffffff`,{at:[0,.2,0],scale:[.96,.85,1],facet:hL}).build()},vL=()=>new Z().add(e8(.3,5,2).rotateZ(Math.PI/2),`#f3f3f6`,{at:[.03,-.13,-.1],turn:[.1,.25,.12],scale:[.24,.62,1.15],facet:hL}).build(),yL=()=>new Z().add(gL(e8(.27,8,4)),`#ffffff`,{at:[0,.3,.1],scale:[1,1.08,1],facet:hL}).build(),bL=(e,t)=>{let n=p8(t,6).rotateY(Math.PI/6),r=new Z().add(n,`#ff8a1f`,{at:[0,.27,.28],turn:[Math.PI/2+.15,0,0],scale:[1.15,1,.5],facet:hL});return iT(r,e,{y:.41,z:.29,apart:.13}),r.build()};function xL(e){let t=e*uL.length,n={duck:tI(_L(),t),head:tI(yL(),t),wing:tI(vL(),t*2),face:tI(bL(aT.duck,[[.14,0],[.16,.18],[.1,.28]]),e),ducklingFace:tI(bL(aT.duckling,[[.17,0],[.13,.27]]),t-e)},[r,i]=[new Ss,new Ss],a=({route:e,age:t,clock:a,seconds:o,size:s,sinceAnswer:c,rides:l},u)=>{let{size:d,behind:f,colour:p}=uL[u],m=t-f,h=aI(m,o)*d*s;if(!h)return;let g=e(m/o),_=Math.max(0,Math.min(1,(c-u*.09)/dL)),v=Math.sin(_*Math.PI),y=(a-f)*(u?6:4.5),b=g.y+s*d*(.03*Math.sin(y*.5)+.35*v);sI(r,{...g,y:b,turn:g.turn+.1*Math.sin(y),bank:.06*Math.sin(y)},h,.35*v,l[u]),iI(n.duck,r.matrix,p),i.scale.setScalar(u?fL:1),i.position.set(0,.34,pL[+!!u]+.03*Math.sin(y)),i.rotation.set(0,cI(g.turn),0);let x=lI(i,r);iI(n.head,x,p),iI(u?n.ducklingFace:n.face,x);for(let e of[-1,1])i.scale.set(e,1,1),i.position.set(e*.34,.42,0),i.rotation.set(0,0,e*v*(1.5+.9*Math.sin(_*Math.PI*3))),iI(n.wing,lI(i,r),p)};return{parts:nI(n),behind:uL.map(e=>e.behind),draw:e=>uL.forEach((t,n)=>a(e,n))}}var{visitorSeconds:SL}=e,CL={boat:{bodies:[xI],beach:.4,rim:.73,lanes:1,length:14,shortest:5,along(e,t,n){let r=Math.min(1.3,Math.max(.6,t/(14*n)));return{route:xF(e,1.6*n),seconds:SL.boat*r}}},ducks:{bodies:mL,beach:.42,rim:.79,lanes:1.2,length:lL*SL.ducks,shortest:5,along:(e,t,n)=>({route:xF(e,0,0),seconds:t/(lL*n)})}},wL=.06,TL=.16,EL=.55,eR=.2,tR=.22,nR=new K(0,1,0),rR=new K;function iR(){let t={lift:0,lean:new wa,wind:{x:0,z:0}},n=null,[r,i,a,o,s]=[NaN,0,0,0,1/0];return{ride:t,shifted(e){o=o*(1-_F(s/tR))-e,s=0},update(c,{x:l,y:u,z:d,turn:f},p,m,h){let g=h(l/e.oceanRadius,d/e.oceanRadius),_=Math.hypot(g.x,g.z),v=c6(_)/(_||1);n||Object.assign(t.wind,n={x:g.x*v,z:g.z*v});let y=1-Math.exp(-c/EL);for(let e of[`x`,`z`])n[e]+=(g[e]*v-n[e])*y,t.wind[e]+=(n[e]-t.wind[e])*y;let[b,x]=[.65*p,.35*p],[S,C]=[Math.sin(f),Math.cos(f)],[w,T]=[m(l+S*b,d+C*b),m(l-S*b,d-C*b)],[E,D]=[m(l+C*x,d-S*x),m(l-C*x,d+S*x)],O=(2*m(l,d)+w+T+E+D)/6,[k,A]=[(w-T)/(2*b),(E-D)/(2*x)],j=u>.05?0:1,[M,N]=[(S*k+C*A)*j,(C*k-S*A)*j],P=Math.hypot(M,N),F=P>1e-6?eR*Math.tanh(P/eR)/P:1;Number.isNaN(r)&&([r,i,a]=[O,M*F,N*F]),r+=(O-r)*(1-Math.exp(-c/(wL*p))),r=gF(r,O-.15*p,O+.08*p);let ee=1-Math.exp(-c/TL);i+=(M*F-i)*ee,a+=(N*F-a)*ee,s+=c,t.lift=r+o*(1-_F(s/tR)),t.lean.setFromUnitVectors(nR,rR.set(-i,1,-a).normalize())}}}var aR=[`#f98a7c`,`#fbd06a`,`#b795e6`].map(e=>new J(e)),oR=[{behind:0,aside:0,up:0},{behind:1.2,aside:.45,up:.15},{behind:2.4,aside:-.35,up:-.1}],sR=.9,cR=1.5,lR=.5,uR=.12,dR=()=>new Z().add(e8(.44,8,6),`#ffffff`,{scale:[1,.94,1.08],facet:.5}).add(e8(1,6,2).rotateY(Math.PI/6),`#dcd6e0`,{at:[0,.13,-.58],scale:[.21,.06,.3],turn:[.35,0,0]}).build(),fR=()=>{let e=p8([[.13,0],[.04,.24]],6),t=new Z().add(e,`#ff8a1f`,{at:[0,.03,.4],turn:[Math.PI/2,0,0],scale:[1,1,.85]});return iT(t,aT.bird,{y:.21,z:.33,apart:.175,scale:1.25}),t.build()},pR=()=>new Z().add(e8(1,8,2).rotateY(Math.PI/8),`#f0ecf2`,{at:[.42,0,0],scale:[.5,.08,.27],facet:.4}).build();function mR(e){let t={bird:tI(dR(),e),birdFace:tI(fR(),e),birdWing:tI(pR(),e*2)},[n,r]=[new Ss,new Ss];return{parts:nI(t),draw(e,i,a,o,s){sI(n,e,a,i),iI(t.bird,n.matrix,s),sI(r,{...e,turn:e.turn+cI(e.turn),bank:e.bank*.4},a,.35),iI(t.birdFace,r.matrix),r.scale.setScalar(1);for(let e of[0,1])r.position.set(e?-.32:.32,.02,-.16),r.rotation.set(0,e*Math.PI,o,`YXZ`),iI(t.birdWing,lI(r,n),s)}}}function hR(e,t){return .15+(.75-.6*(Math.max(0,Math.sin(e*1.9))*(1-t)))*Math.sin(e*sR*Math.PI*2)}var gR=(e,t,n)=>({...e,x:e.x+Math.cos(e.turn)*t,y:e.y+n,z:e.z-Math.sin(e.turn)*t}),_R=e=>e>=0&&e<cR?Math.sin(e/cR*Math.PI)**2:0;function vR(e){let t=mR(e*oR.length),n=({route:e,look:n,age:r,seconds:i,size:a,sinceAnswer:o},s)=>{let{behind:c,aside:l,up:u}=oR[s],d=r-c,f=aI(d,i);if(!f)return;let p=d/i,m=Math.min(1,p*5,(1-p)*5)*a,h=_R(o-s*uR),g=gR(e(p),l*m,(u-h*lR)*m),_=oI(e,p)*.7,v=h>.05?.9*h:hR(d+s*.37,Math.max(0,_));t.draw(g,_,a*f*(1+.15*h),v,aR[(s+n)%aR.length])};return{parts:t.parts,behind:oR.map(e=>e.behind),draw:e=>oR.forEach((t,r)=>n(e,r))}}var yR=6,bR=.9,xR=Array.from({length:yR},(e,t)=>({behind:t*.8,aside:t?bR*(t%2?1:-1)*(t%3?1:.7):0,up:.1*Math.sin(t*2.4)}));function SR(e=yR){let t=xR.slice(0,e),n=mR(e);return{parts:n.parts,behind:t.map(e=>e.behind),draw({route:e,age:r,seconds:i,size:a,sinceAnswer:o}){t.forEach(({behind:t,aside:s,up:c},l)=>{let u=r-t,d=aI(u,i);if(!d)return;let f=u/i,p=Math.min(1,.5+f*2)*a,m=1-.7*Math.max(0,(f-.68)/.32),h=oI(e,f)*.6,g=_R(o-l*uR),_=gR(e(f),s*p,(c-g*lR)*p);n.draw(_,h,.9*a*d*m,hR(u+l*.29,Math.max(0,h)),aR[l%aR.length])})}}}var CR=`#2b2b33`,wR=[[`#fbd068`,`#ee7b6c`],[`#f493a9`,`#9c86da`]].map(e=>e.map(e=>new J(e))),TR=1.2,ER=.6,[ez,tz,nz]=[.54,.675,.18],rz=()=>{let e=e8(ez,12,8).rotateX(Math.PI/2),t=e.getAttribute(`position`);for(let e=0;e<t.count;e++){let n=t.getZ(e);n<0&&t.setY(e,t.getY(e)+n*n*.7),t.setZ(e,nz+n*(n<0?2.5:tz/ez))}return new Z().add(e,`#ffffff`,{facet:.5}).build()},iz=(e,t,n)=>[[.78,0],[-.78,0],[-.945,.2],[-1,.5],[-.945,.8],[-.78,1],[.78,1],[.945,.8],[1,.5],[.945,.2]].map(([r,i])=>[r*e,t+(n-t)*i]);function az(e,t,n,r){for(let i of[0,Math.PI])e.add(l8([u8(t,0),u8(f8(t,.045),r/2)]),`#ffffff`,{at:[0,n,0],turn:[0,0,i]})}var oz=()=>{let e=new Z;az(e,iz(1.12,.37,-.27),-.17,.17),az(e,iz(.52,-.74,-1.13),.23,.12);let t=p8([[.24,0],[.22,.32],[.11,.5]],8);return e.add(t,`#ffffff`,{at:[0,.26,-.92],turn:[-.35,0,0],scale:[.28,1,1]}).build()},sz=()=>{let e=new Z().add(p8([[.23,-.1],[.23,.02],[.15,.1]],9),`#fff6e6`,{at:[0,0,.86],turn:[Math.PI/2,0,0]});for(let t of[-1,1]){let n=[0,0,-t*Math.PI/2];e.add(w8(.17,.17,.15),CR,{at:[t*.34,-.52,.3],turn:n}),e.add(new tf(.17,8),CR,{at:[t*.265,-.52,.3],turn:[0,-t*Math.PI/2,0]}),e.add(p8([[.08,0],[.05,.03]],7),`#ffffff`,{at:[t*.41,-.52,.3],turn:n})}return e.build()};function cz(){let[e,t,n]=[.19,Math.PI*.8,7],r=new tm(e,.03,3,n,t),i=r.getAttribute(`position`);for(let r=0;r<i.count;r++){let a=r%(n+1);(a===0||a===n)&&i.setXYZ(r,Math.cos(a/n*t)*e,Math.sin(a/n*t)*e,0)}return r.rotateZ(Math.PI*1.1)}var lz=()=>{let e=new Z().add(cz(),CR,{at:[0,.2,.5],turn:[-.15,0,0]});return iT(e,aT.plane,{y:.4,z:.36,apart:.2,scale:1.65}),e.build()},uz=()=>{let e=new Z().add(p8([[.12,0],[.1,.1],[.04,.16]],7),`#ff8f3f`,{turn:[Math.PI/2,0,0]});for(let t of[0,1,2]){let n=t/3*Math.PI*2;e.add(e8(1,6,2),`#fff6e6`,{at:[Math.sin(n)*.25,Math.cos(n)*.25,0],turn:[Math.PI/2,-n,0],scale:[.08,.03,.19]})}return e.build()};function dz(e){let t={plane:tI(rz(),e),wings:tI(oz(),e),wheels:tI(sz(),e),face:tI(lz(),e),propeller:tI(uz(),e)},[n,r]=[new Ss,new Ss];return{parts:nI(t),behind:[0],draw({route:e,look:i,age:a,seconds:o,size:s,sinceAnswer:c}){let l=aI(a,o)*s;if(!l)return;let u=a/o,d=e(u),f=Math.min(1,c/TR),p=.4*Math.sin(f*Math.PI)*Math.sin(f*Math.PI*2),m=Math.max(-.45,Math.min(.6,oI(e,u)));sI(n,{...d,bank:d.bank+p},l,m);let[h,g]=wR[i%wR.length];iI(t.plane,n.matrix,h),iI(t.wings,n.matrix,g),iI(t.wheels,n.matrix);let _=cI(d.turn),v=1/Math.hypot(Math.sin(_)/ez,Math.cos(_)/tz)-ez;r.rotation.set(0,_,0),r.position.set(Math.sin(_)*v,0,nz+Math.cos(_)*v),iI(t.face,lI(r,n)),r.rotation.set(0,0,a*ER*Math.PI*2),r.position.set(0,0,.94),iI(t.propeller,lI(r,n))}}}var fz=.75,[pz,mz]=[Math.sin(fz),Math.cos(fz)],hz=2.7,gz=.25,_z=(e,t)=>Math.hypot(e.x-t.x,(e.y-t.y)*mz-(e.z-t.z)*pz),vz=({route:e,seconds:t,age:n,behind:r},i)=>r.map(e=>(n+i-e)/t).filter(e=>e>=0&&e<1).map(e);function yz(e,t){let n=({seconds:e,age:t,behind:n})=>e+Math.max(...n)-t;return t.every(t=>{let r=hz*(e.size+t.size)/2;for(let i=0;i<Math.min(n(e),n(t));i+=gz){let n=vz(t,i);if(n.length&&vz(e,i).some(e=>n.some(t=>_z(e,t)<r)))return!1}return!0})}var bz=e=>e/180*Math.PI,xz=bz(16),Sz=3.5;function Cz(t,n){let[r,i]=[c4(t,0).x*n,c4(t,Math.PI/2).z*n],{thick:a,tuck:o}=a4(t),s=e.oceanRadius-e.spotSpread-i,c=Object.values(e.phoneTilt).map(bz).map(e=>{let[t,n]=[Math.tan(e-xz),Math.tan(e+xz)],r=i-o,c=(Sz+a-t*s+n*r)/(n-t),l=Sz+t*(c-s);return{top:t,down:Math.sin(e),along:Math.cos(e),distance:l*Math.sin(e)+c*Math.cos(e)}});return{wide:r,deep:i,ceiling:e=>Math.min(...c.map(({top:t})=>Sz+t*(e-s))),furthestBack:e=>Math.max(...c.map(({top:t})=>s+(e-Sz)/t)),side:(e,t)=>Math.min(...c.map(({down:n,along:i,distance:a})=>r*(1-Math.max(0,e*n+t*i)/a)))}}var wz=3.95,Tz=7.7;function Ez(e,t){let n=Cz(e,t),r=e.deep>e.wide,i=({x:e,y:t,z:r},i,a)=>{let o=TF(t,n.ceiling(r)-i,.3);return{x:Math.sign(e)*TF(Math.abs(e),n.side(o,r)-a,.3),y:o,z:r}};return{birds(e,t,a=SF(e)){let o=(r?2.6:2)*Math.sqrt(t),s=n.furthestBack(wz+1.8*t)+o,c=Math.max(s,Math.min(e.z,n.deep-o-1)),l=n.side(wz+t,c+o)-1.8*t,u=Math.min(2.5*Math.sqrt(t),l),d={x:gF(e.x,u-l,l-u),z:c},f={x:e.x,y:1.5,z:e.z+.75},p=Math.atan2((f.z-d.z)/o,(f.x-d.x)/u);return yF(e=>{let n=_F(e/.3)*_F((1-e)/.3),r=(1-(1-gF(e/.16,0,1))**2)*_F((1-e)/.24),s=p+a*Math.PI*2*e;return i({x:f.x+(d.x+Math.cos(s)*u-f.x)*n,y:f.y+(wz+.18*t*Math.sin(e*Math.PI*6)-f.y)*r,z:f.z+(d.z+Math.sin(s)*o-f.z)*n},1.7*t,t*(.6+1.5*_F(e/.12)*_F((1-e)/.12)))},.5)},plane(e,t){let[a,o]=[.52+.6*t,4.05],s=e.x>0?-1:1,c=n.side(o,e.z)-1.8*t,l={x:gF(e.x-s*.45*t,-c,c),z:e.z},[u,d]=[n.furthestBack(o+1.25*t)+(r?0:2*t),n.deep-1],f=r?{x:0,z:d-e.z>e.z-u?d:u}:{x:s*(n.side(o+t,u+2*t)-1.4*t),z:u},p=Math.min(1,Tz/Math.hypot(f.x-e.x,f.z-e.z)),m={x:e.x+(f.x-e.x)*p,z:Math.max(u,e.z+(f.z-e.z)*p)},h=e=>{let[n,r,i]=[(1-e)**2,2*e*(1-e),e**2];return{x:n*l.x+r*(l.x+s*2*t)+i*m.x,z:(n+r)*l.z+i*m.z}};return yF(e=>{let n=gF(e,0,1)*Math.PI*2,r=(1-Math.cos(n))/2,c=3.2*t*Math.sin(n)*r,[l,u]=[h(r-.01),h(r+.01)],d=Math.hypot(u.x-l.x,u.z-l.z),{x:f,z:p}=h(r),m=_F((e-.045)/.17)*_F((1-e-.045)/.17);return i({x:f+(u.z-l.z)/d*s*c,y:a+(o+.12*t*Math.sin(e*Math.PI*4)-a)*m,z:p-(u.x-l.x)/d*s*c},1.1*t,1.5*t)},.36)},flock(e,t){let a=e.x>0?-1:1,o=.9*t,s=bR*t,c=n.furthestBack(wz+o),l=Math.max(e.z+.3,c+s),u=n.side(wz,l)-s-1.2*o,d={x:gF(e.x,-u,u),z:e.z},f={x:gF(d.x+a*1.5,-u,u),z:l},p={x:a*u,z:r?c:c+s/2},m={x:a*n.wide*.68,z:-1.25*n.deep},h=.25;return yF(e=>{let t=(e<h?e**2/(2*h):e-h/2)/(1-h/2),[r,a,c,l]=[(1-t)**3,3*t*(1-t)**2,3*t**2*(1-t),t**3],u=e=>r*d[e]+a*f[e]+c*p[e]+l*m[e],g=e=>(1-t)**2*(f[e]-d[e])+2*t*(1-t)*(p[e]-f[e])+t**2*(m[e]-p[e]),_=1-(1-gF(e/.22,0,1))**2,[v,y]=[u(`x`),u(`z`)],b=s*Math.abs(g(`x`))/Math.max(1e-6,Math.hypot(g(`x`),g(`z`))),x=n.ceiling(y)-n.ceiling(y-b);return i({x:v,y:.9+3.0500000000000003*_,z:y},1.5*o+x,1.2*o+s)},.4,[.04,.985])}}}var eB=.2,tB=30,nB=4,rB=.16,iB=.05;function aB({age:e,timetable:t},n){if(!t)return e+n;let r=n/eB,i=t.length-1;if(r>=i)return t[i]+(r-i)*eB;let a=Math.floor(r);return t[a]+(t[a+1]-t[a])*(r-a)}var oB=(e,t)=>e.map((n,r)=>aB({age:0,timetable:e},r*eB+t)),sB=e=>Math.max(...e.map(e=>e.behind)),cB=t=>t<e.visitorPopSeconds?1.14:1;function lB({route:e,seconds:t,size:n,bodies:r},i){return r.flatMap(({behind:r,covers:a})=>{let o=i-r;return o<0||o>=t?[]:a(e(o/t),n*cB(o))})}var uB=(e,t,n)=>e.some(e=>t.some(t=>(e.x-t.x)**2+(e.z-t.z)**2<(e.r+t.r+n)**2)),dB=({route:e,seconds:t,size:n,bodies:r},i)=>r.flatMap(({behind:r,within:a,covers:o})=>{let s=i-r;if(s<0||s>=t)return[];let c=e(s/t),l=n*cB(s),u;return[{x:c.x,z:c.z,r:a*l,parts:()=>u??=o(c,l)}]}),fB=(e,t,n)=>e.some(e=>t.some(t=>(e.x-t.x)**2+(e.z-t.z)**2<(e.r+t.r+n)**2&&uB(e.parts(),t.parts(),n)));function pB({route:e,seconds:t,size:n,bodies:r},i=0){if(r.length<2)return!1;for(let a=i;a<t+sB(r);a+=eB){let i=r.map(r=>lB({route:e,seconds:t,size:n,bodies:[r]},a));if(i.some((e,t)=>i.slice(0,t).some(t=>uB(e,t,iB))))return!0}return!1}function mB(e,t){let n=Math.ceil((e.seconds+sB(e.bodies)-e.age)/eB),r=n+tB,i=[],a=[],o=e=>a[e]??=t.flatMap(t=>dB(t,aB(t,e*eB/2))),s=new Int8Array((n+1)*(r+1)),c=(t,r)=>{let a=r*(n+1)+t;return s[a]||(i[t]??=dB(e,e.age+t*eB),s[a]=fB(i[t],o(r*2),rB)?2:1),s[a]===2};if(c(0,0))return!1;let l=0;for(;l<=n&&!c(l,l);)l++;if(l>n)return null;let u=Array.from({length:n+1},(t,n)=>e.bodies.some(({behind:t})=>[-2,0,2].some(r=>{let i=(e.age+(n+r)*eB-t)/e.seconds;return i>0&&i<1&&e.route(i).y>.05}))),d=[new Uint8Array(31)];d[0][0]=1;let f=-1,p=0;for(;p<r&&f<0;p++){let t=new Uint8Array(31),r=!1;for(let i=0;i<=tB;i++){let a=p-i;!d[p][i]||a<0||(c(Math.min(n,a+1),p+1)||(t[i]|=1),i<tB&&(p>=nB||e.age>0)&&!u[a]&&!c(a,p+1)&&(t[i+1]|=2),r=!0)}if(!r)return!1;d.push(t),f=t.findIndex((e,t)=>e>0&&p+1-t>=n)}if(f<0)return!1;if(f===0)return null;let m=new Float32Array(p+1),h=!1;for(let t=p,n=f;t>=0;t--)m[t]=e.age+(t-n)*eB,(h=d[t][n]===3?h:d[t][n]===2)&&n--;let g=e=>e<0?m[0]+e*eB:e>p?m[p]+(e-p)*eB:m[e],_=m.map((e,t)=>t===0?m[0]:(g(t-2)+g(t-1)+g(t)+g(t+1)+g(t+2))/5),v={...e,timetable:_};for(let t=0;t<=p*2;t++)if(fB(dB(e,aB(v,t*eB/2)),o(t),iB))return!1;return _}var hB=1584,gB=.948,_B=.0425;function vB(e){let[t,n,r]=[new Float64Array(hB),new Float64Array(hB),new Float64Array(hB)];for(let i=0;i<hB;i++){let a=e(Math.floor(i/72),i%72/72*Math.PI*2);[t[i],n[i],r[i]]=[a.x,a.z,a.inward]}return{x:t,z:n,inward:r}}function yB(t){let n=e.oceanRadius*t;return{scale:t,small:!1,...vB((e,t)=>{let r=n*(gB-_B*e);return{x:Math.cos(t)*r,z:Math.sin(t)*r,inward:(.052000000000000046+e*_B)*n}}),room:(e,t)=>n-Math.hypot(e,t),bringIn(e,t){let r=(n-t)/Math.max(n-t,Math.hypot(e.x,e.z));e.x*=r,e.z*=r}}}var bB=60;function xB(t,n){let[r,i,a]=[new Float64Array(61),new Float64Array(61),new Float64Array(61)];for(let e=0;e<=bB;e++){let o=e/bB*(Math.PI/2),s=c4(t,o);[r[e],i[e]]=[Math.cos(o),Math.sin(o)],a[e]=(s.x*r[e]+s.z*i[e])*n}let o=0,s=(e,t)=>{let[n,s]=[Math.abs(e),Math.abs(t)],c=1/0;for(let e=0;e<=bB;e++){let t=a[e]-n*r[e]-s*i[e];t<c&&([c,o]=[t,e])}return c},c=.052000000000000046*e.oceanRadius;return{scale:1,small:!0,...vB((e,r)=>{let i=c4(t,Math.atan2(Math.sin(r)*t.wide,Math.cos(r)*t.deep),c/n),a=n*(1-e/22.3);return{x:i.x*a,z:i.z*a,inward:s(i.x*a,i.z*a)}}),room:s,bringIn(e,t){for(let n=0;n<3;n++){let n=t-s(e.x,e.z);if(n<=1e-9)return;e.x-=Math.sign(e.x)*r[o]*n,e.z-=Math.sign(e.z)*i[o]*n}}}}var SB=new Map;function CB(t=e.seas.keyboard,n=1){let r=[t.wide,t.deep,n].join();return SB.has(r)||SB.set(r,t.wide===t.deep?yB(n):xB(t,n)),SB.get(r)}var wB=null;function TB(e,t){if(wB?.land===e&&wB.waters===t)return wB.chart;let n={x:Float32Array.from(t.x),z:Float32Array.from(t.z),room:new Float32Array(hB),hidden:new Uint8Array(hB)};for(let r=0;r<hB;r++){let[i,a]=[t.x[r],t.z[r]],o=3*t.scale;for(let t of e){let e=t.x-i,s=t.z-a,c=e*e+s*s;c<(o+t.r)*(o+t.r)&&(o=Math.sqrt(c)-t.r),s>0&&s<t.r*2.4&&Math.abs(e)<t.r*.8&&(n.hidden[r]=1)}n.room[r]=o}return wB={land:e,waters:t,chart:n},n}function*EB(e){let t=Math.floor(e/72);for(let n=Math.max(0,t-1);n<=Math.min(21,t+1);n++)for(let r of[-1,0,1])(n!==t||r)&&(yield n*72+(e+r+72)%72)}var eV=Array.from({length:hB},(e,t)=>[...EB(t)]);function tV({x:e,z:t},n,r){let i=new Float32Array(hB).fill(1/0),a=new Float32Array(hB),o=new Int16Array(hB).fill(-1),s=new Uint8Array(hB),c=[n];i[n]=0;for(let n=0;n<c.length;n++){let l=c[n];s[l]=0;for(let n of eV[l]){if(r[n]===1/0)continue;let[u,d]=[e[n]-e[l],t[n]-t[l]],f=Math.sqrt(u*u+d*d),p=i[l]+f*r[n];p>=i[n]-1e-4||(i[n]=p,a[n]=a[l]+f,o[n]=l,s[n]||c.push(n),s[n]=1)}}return{cost:i,length:a,wayTo:e=>{let t=[e];for(;o[t[0]]>=0;)t.unshift(o[t[0]]);return t}}}var nV=(e,t)=>Math.sqrt((e.x-t.x)**2+(e.z-t.z)**2),rV=({x:e,z:t},n)=>({x:e[n],z:t[n]}),iV=1e-5;function aV(e,t,n){let[r,i]=[-1,1/0];for(let a=0;a<hB;a++){let o=nV(rV(e,a),t);o<i-iV&&n(a)&&([r,i]=[a,o])}return r}var oV=(e,t)=>t.reduce((t,n)=>Math.min(t,nV(n,e)-n.r),1/0);function sV(e,t,n,r,i){for(let r of n){let[n,i]=[e.x-r.x,e.z-r.z],a=n*n+i*i,o=r.r+t;if(a>=o*o)continue;let s=o/Math.max(1e-6,Math.sqrt(a));e.x=r.x+n*s,e.z=r.z+i*s}i.bringIn(e,r)}var cV=(e,t,n)=>t.filter(t=>e.some(e=>(e.x-t.x)**2+(e.z-t.z)**2<(t.r+n)**2)),lV=.1,uV=.3;function dV(e,{within:t,covers:n},r,i,a,o){let s=e.length,[c,l]=[new Float32Array(s),new Float32Array(s)];e.forEach((a,o)=>{let u=r.filter(e=>(a.x-e.x)**2+(a.z-e.z)**2<(e.r+t*i)**2);if(!u.length)return;let[d,f]=[e[(o+s-1)%s],e[(o+1)%s]],p=0;for(let e of n({...a,y:0,turn:Math.atan2(f.x-d.x,f.z-d.z),bank:0},i))for(let t of u){let n=Math.max(1e-6,nV(e,t)),r=t.r+e.r-lV/2-n;r<=p||(p=r,c[o]=(e.x-t.x)/n*r,l[o]=(e.z-t.z)/n*r)}}),e.forEach((e,t)=>{let[n,r]=[(t+s-1)%s,(t+1)%s];(c[t]||l[t]||c[n]||l[n]||c[r]||l[r])&&(e.x+=(c[n]+2*c[t]+c[r])/4,e.z+=(l[n]+2*l[t]+l[r])/4,a.bringIn(e,o))})}function*fV(e,t,n,r,i,a){let[o,s,c]=[n.beach*i,n.lanes*i,n.rim*i],l={...e[0]},u=e,d=r;for(let e=0;e<30;e++){e%6==0&&(yield,u=bF([...u,u[0]],Math.min(uV*i,nH(u)/20)).slice(0,-1),d=cV(u,r,o+i));let f=u.length,p=Math.min(Math.ceil(s*1.45/Math.max(1e-6,nV(u[0],u[1]))),Math.max(1,Math.floor(f/2)-1));for(let e of[.6,-.62]){let t=u.map(e=>({...e}));u.forEach((n,r)=>{let[i,a]=[t[(r+f-1)%f],t[(r+1)%f]];n.x+=((i.x+a.x)/2-n.x)*e,n.z+=((i.z+a.z)/2-n.z)*e})}for(let e=0;e<f;e++){let t=u[e];for(let n=e+p;n<Math.min(f,e+f-p+1);n++){let e=u[n],[r,i]=[t.x-e.x,t.z-e.z],a=r*r+i*i;if(a>=s*s||a<1e-9)continue;let o=(s/Math.sqrt(a)-1)*.3;t.x+=r*o,t.z+=i*o,e.x-=r*o,e.z-=i*o}}for(let e of u)sV(e,o,d,c,a);a.small&&e%2&&dV(u,n.bodies[0],d,i,a,c),t&&Object.assign(u[0],l)}return u}function pV(e,t){let n=n=>e.map((r,i)=>{let[a,o]=[e[Math.max(0,i-1)],e[Math.min(e.length-1,i+1)]],s=Math.max(1e-6,nV(a,o));return{x:r.x-n*t*(o.z-a.z)/s,z:r.z+n*t*(o.x-a.x)/s}});return[...n(1),...n(-1).reverse()]}var mV=(e,t)=>Array.from({length:24},(n,r)=>({x:e.x+t*Math.cos(r/24*Math.PI*2),z:e.z+t*Math.sin(r/24*Math.PI*2)}));function hV(e,t,n,r,i,a=0,o=e.seconds){let s={...e,size:r,bodies:[{...t.bodies[0],behind:0}]};for(let c=a;c<=o;c+=i.small?.05:.12){let a=e.route(c/e.seconds);if(a.y<.05&&oV(a,n)<.6*t.beach*r)return!1;let o=lB(s,c);if(o.some(e=>i.room(e.x,e.z)<e.r+.09*r)||i.small&&a.y<.05&&o.some(e=>oV(e,n)<e.r-.8*lV))return!1}return!0}var gV=.19,_V=300;function vV(e){let t=e(0).turn;for(let n=1;n<=_V;n++){let{turn:r}=e(n/_V);if(Math.abs(vF(r-t))>gV)return!0;t=r}return!1}var yV=(e,t,n,r,{inward:i,scale:a})=>e.room.map((o,s)=>{let c=Math.min(o-t.beach*r,i[s]-t.rim*r)-n;return c<0?1/0:1+Math.max(0,1-c/(.6*a))+2.5*e.hidden[s]});function bV(e,t){let n=new Uint8Array(hB),r=[],i=e=>{n[e]||t[e]===1/0||(n[e]=1,r.push(e))};e.forEach((e,t)=>e<1/0&&i(t));for(let e=0;e<r.length;e++)eV[r[e]].forEach(i);return n}var xV=10,SV=2.5,CV=4.5,wV=[[1,CV],[.8,CV],[.65,CV],[1,1/0],[.65,1/0]],TV=[[1,CV],[.8,CV],[.65,CV]];function*EV(e,t,n,r,i,a,o){let s=CB(o,r);for(let[r,o]of s.small?TV:wV){let c=yield*tH(e,t,n*r,s,i,a,o*s.scale);if(c)return c}return null}function eH(e,t,n,r,i,a=[],o){let s=EV(e,t,n,r,i,()=>a,o);for(;;){let{done:e,value:t}=s.next();if(e)return t}}function*tH(e,t,n,r,i,a,o){let{chart:s,narrow:c,wide:l,open:u}=function(e,t,n,r){let i=TB(r,n),a=yV(i,e,0,t,n),o=yV(i,e,e.lanes*t/2,t,n);return{chart:i,narrow:a,wide:o,open:bV(o,a)}}(e,n,r,i),{scale:d,inward:f}=r;yield;let[p,m,h]=[e.beach*n,e.lanes*n/2,e.length*n],g=a().flatMap(e=>[0,1,2].flatMap(t=>lB(e,e.age+t))),_=a().map(e=>e.route(.5)),v=e.shortest*n,y=function*(s,c=!1){let l=yield*fV(s,c,e,i,n,r);yield;let u=function(e,t){let n=e.reduce((n,r,i)=>nV(r,t)<nV(e[n],t)?i:n,0);return bF([...e.slice(n),...e.slice(0,n+1)],nH(e)/e.length)}(l,c?l[0]:t),d=nH(u);if(d<v||d>1.5*h||r.small&&nV(u[0],t)>o)return null;let f=!c&&d<.55*h?[...u,...u.slice(1)]:u,p=e.along(f,nH(f),n);if(vV(p.route))return null;let m={...p,size:n,bodies:e.bodies,age:0},g=r.small?4:1;for(let t=0;t<g;t++)if(t&&(yield),!hV(p,e,i,n,r,t/g*p.seconds,(t+1)/g*p.seconds))return null;if(pB(m))return null;yield;let _=mB(m,a());return _===!1?null:{...p,timetable:_,size:n}},b=(e,t,n)=>{let[r,i]=[-1,-1/0];for(let a=0;a<hB;a++){if(e.cost[a]===1/0||l[a]===1/0)continue;let o=rV(s,a),c=Math.min(4,..._.map(e=>nV(e,o)/d)),u=-3*Math.abs(e.length[a]-n)/n+Math.min(1.2,s.room[a]/d)+.15*o.z/d+.4*nV(o,t)/n+.4*c-2*s.hidden[a];u>i+iV&&([r,i]=[a,u])}return r},x=[],S=function*(){let e=x;x=[];for(let{middle:t,r:n}of e){let e=yield*y(mV(t,n));if(e)return e}return null};for(let a=0;a<xV;a++){let a=aV(s,t,e=>{if(!u[e]||f[e]<n)return!1;let t=rV(s,e);return g.every(e=>nV(e,t)>e.r+.9*n)});if(a<0)break;let _=rV(s,a);if(nV(_,t)>o)break;if(x.length&&nV(_,t)>x[0].near+SV*n){let e=yield*S();if(e)return e}let v=tV(s,a,c),C=b(v,_,h/2),w=v.wayTo(C).map(e=>rV(s,e));if(v.length[C]>.2*h){let e=w.slice(4,-4),t=tV(s,C,c.map((t,n)=>t<1/0&&e.some(e=>nV(e,rV(s,n))<1.4*d)?t*3:t)).wayTo(a).map(e=>rV(s,e));yield;let n=yield*y([...w,...t.slice(1,-1)],!r.small);if(n)return n}let T=tV(s,aV(s,_,e=>l[e]<1/0&&v.cost[e]<1/0),l),E=T.wayTo(b(T,_,Math.max(1,h/2-3*m))).map(e=>rV(s,e));if(E.length>1){yield;let e=yield*y(pV(lH(bF(E,uV*n),p+m,i,r,m),m));if(e)return e}let D=t=>Math.min(s.room[t]-p,f[t]-e.rim*n),O=aV(s,_,e=>v.cost[e]<1/0&&D(e)>1.35*m);O>=0&&x.push({near:nV(_,t),middle:rV(s,O),r:Math.min(1.4*n,D(O))}),v.length.forEach((e,t)=>e<5*n&&v.cost[t]<1/0&&(u[t]=0))}return yield*S()}var nH=e=>e.reduce((t,n,r)=>t+(r?nV(n,e[r-1]):0),0);function rH({route:e,seconds:t,bodies:n,age:r,size:i},a){let o=Math.max(...n.map(e=>e.behind));for(let n=Math.max(0,r-o);n<=t;n+=.1){let r=e(n/t);if(r.y<.05&&oV(r,a)<.1*i)return!0}return!1}var iH=.7,aH=2.2,oH=.4;function sH(e,t,[n,r],i,a){let[o,s]=[1/0,-1/0];for(let c=Math.max(0,n);c<=r;c+=.05){let n=e(c/t);n.y>.05||oV(n,i)>.1*a||([o,s]=[Math.min(o,c),Math.max(s,c)])}if(o>s)return e;let[c,l]=[o-.25,s>t-.25?t+.3:s+.25];return n=>{let r=e(n),i=(n*t-c)/(l-c);return i<=0||i>=1?r:{...r,y:Math.max(r.y,1.2*a*Math.sin(i*Math.PI)**.7)}}}function cH(e,t,n,r,i,a){let o=CB(a,n),{route:s,seconds:c,age:l,size:u,bodies:d}=t,f=Math.max(...d.map(e=>e.behind)),p=e=>{let t={route:sH(t=>s(t*e/c),e,[l-f,e],r,u),seconds:e,size:u};return{...t,timetable:mB({...t,bodies:d,age:l},i)||null}},m=s(Math.min(1,l/c)),h=l;for(;h<c&&oV(s(h/c),r)>.1*u;)h+=.05;if(l>=c||h>=c)return p(c);let g=TB(r,o),_=e.beach*u,v=yV(g,e,0,u,o),y=oV(m,r)<.6*_,b=aV(g,m,e=>v[e]<1/0);if(b>=0&&nV(m,rV(g,b))<aH*o.scale){let t=tV(g,b,v),n=aV(g,s(1),e=>t.cost[e]<1/0),a=t.wayTo(n).map(e=>rV(g,e)),p=lH(bF([y?rV(g,b):m,...a],uV*u),_,r,o),{route:h,seconds:x}=e.along(p,Math.max(1.5*u,nH(p)),u),S=l+x,C={route:sH(e=>{let t=e*S-l;if(t<=0)return s(e*S/c);let n=h(t/x),r=Math.min(1,t/iH);if(r===1)return n;let i=r*r*(3-2*r);return{x:m.x+(n.x-m.x)*i,y:y?1.3*u*Math.sin(r*Math.PI):0,z:m.z+(n.z-m.z)*i,turn:m.turn+vF(n.turn-m.turn)*i,bank:n.bank}},S,[l-f,l],r,u),seconds:S,size:u,bodies:d,age:l};if(hV(C,e,r,u,o,l)&&!pB(C,l)){let e=mB(C,i);if(e!==!1)return{route:C.route,seconds:S,timetable:e,size:u}}}return p(Math.min(c,Math.max(l+oH,h-.3)))}function lH(e,t,n,r,i=0){let a=r.inward[0]+i,o=cV(e,n,t+r.scale);for(let n=0;n<24;n++)for(let n=1;n<e.length-1;n++){let i=e[n];i.x+=((e[n-1].x+e[n+1].x)/2-i.x)*.6,i.z+=((e[n-1].z+e[n+1].z)/2-i.z)*.6,sV(i,t,o,a,r)}return e}function uH(e,t){return e.character===`wild`?`birds`:e.character===`farm`?`ducks`:t?.joins.some(({kind:t,a:n,b:r})=>t===`city`&&(n.id===e.id||r.id===e.id))?`plane`:`boat`}var dH=2.5,fH=e.palmSeconds+.05,pH={birds:aR.length,boat:dI.length,plane:wR.length,ducks:1,flock:1},mH=e=>e in CL,hH=e=>mH(e.kind),gH=3,_H=({kind:e,route:t,seconds:n,size:r,age:i,timetable:a,sincePlanned:o})=>({route:t,seconds:n,size:r,age:i,bodies:CL[e].bodies,timetable:a&&oB(a,o)}),vH=.5,yH=({kind:t,route:n,seconds:r,size:i,age:a,timetable:o,sincePlanned:s},c)=>CL[t].bodies.flatMap(({behind:t,covers:l})=>{let u=e=>(o?aB({age:a,timetable:o},s+e):a+e)-t,d=u(c),f=aI(d,r)*i,p=n(gF(d/r,0,1));if(!f||p.y>.05)return[];let m=n(gF(u(c+vH)/r,0,1)),h=e.oceanRadius,[g,_]=[(m.x-p.x)/vH/h,(m.z-p.z)/vH/h];return l(p,f).map(({x:e,z:t,r:n})=>({x:e/h,z:t/h,r:n/h,dx:g,dz:_}))}),bH=[1,-1],xH={instead:!1,many:6,birds:(e,t,n)=>bH.map(r=>({size:t,route:CF(e,t,n,r*SF(e))})),plane:(e,t,n)=>[0,1].map(r=>({size:t,route:wF(e,t,n,r)})),flock:(e,t,n)=>[{size:n,route:EF(e,n,n)}]};function SH(t){let{flock:n,birdSize:r,planeSize:i,flockSize:a}=e.phoneVisitors;return{instead:!0,many:n,birds:(e,n,i)=>bH.map(n=>({size:r,route:Ez(t,i).birds(e,r,n*SF(e))})),plane:(e,n,r)=>[{size:i,route:Ez(t,r).plane(e,i)}],flock:(e,n,r)=>[{size:a,route:Ez(t,r).flock(e,a)}]}}var CH=3;async function wH(e){try{await e.requestFullscreen(),await navigator.keyboard?.lock()}catch{}}function TH(e,t){let n=()=>{document.visibilityState===`visible`&&t()};return document.addEventListener(`visibilitychange`,n),e.addEventListener(`pointerup`,t),()=>{document.removeEventListener(`visibilitychange`,n),e.removeEventListener(`pointerup`,t)}}var EH=1500;function eU(e,t){let n,r=()=>{clearTimeout(n),n=void 0},i=e=>{e.code===`Escape`&&n===void 0&&(n=setTimeout(()=>{document.fullscreenElement||t()},EH))},a=e=>{e.code===`Escape`&&r()};return e.addEventListener(`keydown`,i),e.addEventListener(`keyup`,a),e.addEventListener(`blur`,r),()=>{r(),e.removeEventListener(`keydown`,i),e.removeEventListener(`keyup`,a),e.removeEventListener(`blur`,r)}}var tU=.5,nU=.36,rU=40,iU=200;function aU(e,{wide:t,deep:n},r){let i=()=>Array.from({length:e},()=>{let e=r()*Math.PI*2,i=Math.sqrt(r());return{x:Math.cos(e)*i*t,z:Math.sin(e)*i*n}}),a=e=>{for(let r=0;r<iU;r++){let r=!1;if(e.forEach((t,n)=>{for(let i of e.slice(n+1)){let e=Math.max(t7(t,i),.001);if(e>=.36)continue;r=!0;let n=(nU*1.01-e)/2/e,[a,o]=[(i.x-t.x)*n,(i.z-t.z)*n];t.x-=a,t.z-=o,i.x+=a,i.z+=o}}),!r)break;for(let r of e){let e=Math.max(1,Math.hypot(r.x/t,r.z/n));r.x/=e,r.z/=e}}return e},o=e=>Math.min(...e.flatMap((t,n)=>e.slice(n+1).map(e=>t7(t,e)))),s=a(i());for(let e=1;e<rU&&o(s)<.36;e++){let e=a(i());o(e)>o(s)&&(s=e)}return s}function oU(t){let n=t.map(e=>e.stage),r=n.sort((e,t)=>t-e).slice(0,Math.ceil(n.length*e.fullShare));return r.reduce((e,t)=>e+t,0)/(r.length*4)}function sU(e,t,n){let r=e.flatMap(e=>t.map(t=>({a:e,b:t}))).sort((e,t)=>t7(e.a,e.b)-t7(t.a,t.b)),i=r.find(({a:e,b:t})=>n.clearBetween(e,t)),a=i??r[0];return a?{...a,clear:!!i}:null}function cU(e,t){let{spots:n,lands:r}=e,i=[],a=n.filter(e=>e.stage===0);n.splice(0,n.length,...n.filter(e=>e.stage>0));let o=n.filter(e=>e.stage<4);for(let e of o)e.stage=4;for(let t of n){let n=t.land===null&&e.partnerFor(t);n&&i.push(e.tie(t,n).join)}for(;;){let t=sU(n.filter(e=>e.land===null),n.filter(e=>e.land!==null),e);if(!t)break;i.push(e.tie(t.a,t.b,`link`).join)}if(t){let t=new Set(r.filter(e=>e.spots.some(e=>e.size===1)));for(let n of t){let a=(t=>sU(n.spots,t.flatMap(e=>e.spots),e))([...t].filter(e=>e!==n));t.delete(n),a?.clear&&(t.delete(r.find(e=>e.id===a.b.land)),i.push(e.tie(a.a,a.b,`link`).join))}}return{sank:a,finished:o,joins:i.map(e=>({land:r.find(t=>t.id===e.a.land),join:e}))}}var lU=(e.oceanRadius-e.spotSpread)/e.spotSpread,uU=.38,dU=.37,fU=.04,pU=30;function mU(t,n,r,i,a,o){let s=n.flatMap(e=>e.joins),c=n.map(e=>e.spots).filter(e=>e.length>2),l=c.flatMap(t=>t.flatMap((n,r)=>t.slice(r+1).filter(t=>t7(n,t)<e.neighbourReach).map(e=>[n,e]))),u=e=>Math.min(...t.map(t=>t7(t,e)-nU),...s.map(t=>n7(e,t.a,t.b)-(t.kind===`link`?uU:nU)),...c.flat().map(t=>t7(t,e)-dU),...l.map(([t,n])=>n7(e,t,n)-dU)),[d,f]=[r.wide,r.deep].map(e=>(e+lU)*i-lU),p=[];for(let e=-d+a()*fU;e<=d;e+=fU)for(let t=-f+a()*fU;t<=f;t+=fU){if(Math.hypot(e/d,t/f)>1)continue;let n=u({x:e,z:t});n>=0&&p.push({x:e,z:t,spare:n})}let m=[];for(let t=0;t<pU&&m.length<e.phoneNewSpots;t++){let t=[],n=p,r=n[Math.floor(a()*n.length)];for(;r&&t.length<e.phoneNewSpots;){let e=r;t.push(e),n=n.filter(t=>t7(t,e)>=nU),r=n.length?n.reduce((t,n)=>t7(n,e)<t7(t,e)?n:t):void 0}t.length>m.length&&(m=t)}for(let e=0;e<3;e++)m.forEach((e,t)=>{let n=m.filter((e,n)=>n!==t),r=e=>Math.min(e.spare,...n.map(t=>t7(t,e)-nU));m[t]=p.reduce((e,t)=>r(t)>r(e)?t:e)});return m.map(({x:e,z:t},n)=>({id:o+n,x:e,z:t,character:null,stage:0,variant:a(),size:1,land:null}))}function hU(t,n,r,i,a){let o=e.newSpots,s=Math.PI*2/o,c=i.map(e=>i7(e)).map(({x:e,z:t})=>({x:e*n,z:t*n})),l=Array.from({length:o},()=>(r()-.5)*s*.15),u=l.map(()=>r()),d=r()*s,f=t=>l.map((r,i)=>{let o=d+t+i*s+r,[c,l]=[Math.cos(o),Math.sin(o)].map(t=>t*e.newSpotsAt*n);return{id:a+i,x:c,z:l,character:null,stage:0,variant:u[i],size:n,land:null}}),p=e=>{let n=[...t,...e],r=new Set(c.map(e=>n.reduce((t,n)=>t7(n,e)<t7(t,e)?n:t)));return e.filter(e=>!r.has(e)).length},m=f(0);if(!c.length)return m;let h=p(m);for(let t=1;t<e.ringTries&&h>0;t++){let n=f(t/e.ringTries*s),r=p(n);r<h&&([m,h]=[n,r])}return m}var gU=[`wild`,`farm`,`home`],_U={wild:`range`,farm:`bigFarm`,home:`city`},vU=.9,yU=.82,bU=.04;function xU(e){let t=Math.max(1,Math.round(Math.sqrt(e))),n=Array.from({length:t},(e,n)=>{let r=t===1?0:(n/(t-1)-.5)*2*yU;return{z:r,half:Math.sqrt(vU*vU-r*r),n:0}});for(let t=0;t<e;t++){let e=n.reduce((e,t)=>t.half/(t.n+1)>e.half/(e.n+1)?t:e);e.n++}return n.flatMap(({z:e,half:t,n})=>Array.from({length:n},(r,i)=>({x:n===1?0:(i/(n-1)-.5)*2*t,z:e})))}var SU=.16,CU=1e-4,wU=e=>e>=1?1:(15*e-10*e**3+3*e**5)/8,TU=e=>{let t=wU(Math.max(1e-6,e)/SU);return(1-t)/t};function EU(t=g4()){let n=[],r=(e,n)=>1-t.share(e,n)**2,i=(e,t,n,r)=>(n.x*t-n.z*e)*r,a=(e,a,o)=>{let s=i(e,a,o,r(e,a)),c=1+TU(t.room(e,a));for(let t of n){let n=TU(_4(t,{x:e,z:a})-t.r);n&&(s+=n*i(t.middle.x,t.middle.z,o,t.deep),c+=n)}return s/c};return{setLand(e){n=v4(e).flatMap(e=>{let t=t=>e.reduce((e,n)=>e+t(n),0)/e.length,n={x:t(e=>e.x),z:t(e=>e.z)},i=r(n.x,n.z);return e.map(e=>({...e,middle:n,deep:i}))})},at(t,r,i){if(n.some(e=>_4(e,{x:t,z:r})<=e.r))return{x:0,z:0};let o=(a(t,r+CU,i)-a(t,r-CU,i))/(2*CU),s=-(a(t+CU,r,i)-a(t-CU,r,i))/(2*CU),c=Math.hypot(i.x,i.z)*3,l=e.wind.current*Math.min(1,c/Math.max(1e-9,Math.hypot(o,s)));return{x:o*l,z:s*l}}}}var eW=.8,tW=.55,nW=.62,rW=.12,iW=.45;function aW(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/n));return Array.from({length:i+1},(n,a)=>{let o=a/i;return{x:e.x+(t.x-e.x)*o,z:e.z+(t.z-e.z)*o,r:r(o)}})}function oW(e,t,n,r){let i={x:-t.x,z:-t.z};if(e!==`link`)return aW(i,t,eW,e=>lC(e*2-1,Math.hypot(t.x,t.z)));let{water:a,middle:o,half:s}=fO(t,n,r),c=(e,t=0)=>{let n=Math.hypot(s.x,s.z);return{x:o.x+s.x*e-s.z/n*t,z:o.z+s.z*e+s.x/n*t}};if(!a)return aW(c(-1),c(1),tW,()=>tW);let l=pO(2*Math.hypot(s.x,s.z)),u=Array.from({length:l},(e,t)=>(t+.5)/l*2-1).flatMap(e=>[-.45,iW].map(t=>({...c(e,t),r:rW})));return[{...c(-.94),r:nW},...u,{...c(.94),r:nW}]}var sW=new WeakMap;function cW(t,n,r,i){let a=sW.get(t);if(a?.reach===r&&a.sea===i)return a.circles;if(t.kind===`island`){let a=1/(e.oceanRadius*r),o=CM(t,n,i).map(e=>({x:e.x*a,z:e.z*a,r:e.r*a}));return sW.set(t,{reach:r,sea:i,circles:o}),o}let{size:o,middle:s,span:c,others:l,room:u}=yM(t,n,i),d=o/(e.oceanRadius*r),f=f4(s,r),p=oW(t.kind,c,l,u).map(e=>({x:f.x+e.x*d,z:f.z+e.z*d,r:e.r*d}));return sW.set(t,{reach:r,sea:i,circles:p}),p}function lW(t,n,r,i){let a=1/(e.oceanRadius*r),o=t.filter(e=>e.stage>0).map(e=>({...f4(e,r),r:TS(e.stage)*e.size*a}));for(let e of n)for(let n of e.joins)o.push(...cW(n,t,r,i));return o}var uW=1/120,dW=.1,fW=.1,pW=2.7,mW=2.5,hW=2,gW=.2,_W=1.4,vW=2,yW=6;function bW(e,t,n,r){let i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*t+i;return(e[c]*(1-o)+e[c+1]*o)*(1-s)+(e[c+t]*(1-o)+e[c+t+1]*o)*s}function xW(t,n=g4()){let{speed:r,fadeSeconds:i,maxHeight:a}=e.ripples,o=2*Math.log(20)/i,s=Math.exp(-o*uW),c=Math.exp(-(o+yW)*uW),l=vW*uW*uW,u=t+2,d=2/t,f=new Float32Array(u*u),p=new Float32Array(u*u),m=new Float32Array(u*u),h=new Uint8Array(u*u),g=new Float32Array(u*u),_=0,v=new Uint32Array(u*u),y=new Float32Array(u*u),b=new Float32Array(u*u),x=new Float32Array(u*u),S=e=>(e-.5)*d-1,C=(e,t)=>Math.max(1,Math.floor((e-t+1)/d+.5)),w=(e,n)=>Math.min(t,Math.ceil((e+n+1)/d+.5)),T=[],E=()=>{let e=new Uint8Array(u*u);for(let r=1;r<=t;r++)for(let i=1;i<=t;i++)n.room(S(i),S(r))>0&&(e[r*u+i]=1);return e},D=E(),O=e=>{T=e,h.set(D);for(let t of e)for(let e=C(t.z,t.r);e<=w(t.z,t.r);e++)for(let n=C(t.x,t.r);n<=w(t.x,t.r);n++)(S(n)-t.x)**2+(S(e)-t.z)**2<=t.r**2&&(h[e*u+n]=0);for(let e=u;e<u*u-u;e++){h[e]||(f[e]=p[e]=m[e]=0);let t=!(h[e-1]&&h[e+1]&&h[e-u]&&h[e+u]);g[e]=t?c:s}};O([]);let k=e=>{if(e===t)return;let[n,r,i,a]=[f,p,u,d];t=e,u=t+2,d=2/t,[f,p,m,g,y,b,x]=Array.from({length:7},()=>new Float32Array(u*u)),h=new Uint8Array(u*u),v=new Uint32Array(u*u),D=E();for(let e=1;e<=t;e++)for(let o=1;o<=t;o++){let t=(S(o)+1)/a+.5,s=(S(e)+1)/a+.5;f[e*u+o]=bW(n,i,t,s),p[e*u+o]=bW(r,i,t,s)}O(T)},A=()=>{let e=(r*uW/d)**2;for(let n=1;n<=t;n++)for(let r=n*u+1,i=n*u+t;r<=i;r++){if(!h[r])continue;let t=f[r],n=(h[r-1]?f[r-1]:t)+(h[r+1]?f[r+1]:t)+(h[r-u]?f[r-u]:t)+(h[r+u]?f[r+u]:t);m[r]=t+(t-p[r])*g[r]+e*(n-4*t)-l*t}let n=p;p=f,f=m,m=n},j=e=>a*Math.tanh(e/a),M=(e,t)=>{let n=Math.min(u-1.001,Math.max(0,(e+1)/d+.5)),r=Math.min(u-1.001,Math.max(0,(t+1)/d+.5));return h[Math.round(r)*u+Math.round(n)]?j(bW(f,u,n,r)):0};return{setLand:O,setCells:k,push(e,t,n=1){let r=T.find(n=>Math.hypot(e-n.x,t-n.z)<=n.r)??{x:e,z:t,r:0},i=r.r+fW*pW,o=0,s=0,c=0,l=0;for(let e=C(r.z,i);e<=w(r.z,i);e++)for(let t=C(r.x,i);t<=w(r.x,i);t++){let n=e*u+t;if(!h[n])continue;let i=Math.sqrt((S(t)-r.x)**2+(S(e)-r.z)**2)-r.r,d=(Math.max(0,i)/fW)**2;if(d>pW**2)continue;let p=Math.exp(-d);v[o]=n,y[o]=p,b[o++]=p*(1-d),s+=p,c+=p*(1-d),l+=p*Math.abs(f[n])/a}if(!o)return;let d=-n*mW*a/(1+l/s*hW),m=c/s;for(let e=0;e<o;e++){let t=d*(b[e]-m*y[e]);f[v[e]]+=t,p[v[e]]+=t}},sweep(e,t,n,i,o=1){let s=Math.hypot(n,i);if(!s)return;let[c,l]=[n/s,i/s],d=(n,r)=>((n-e)*c+(r-t)*l)/fW,m=(n,r)=>((n-e)*l-(r-t)*c)/gW,g=Math.max(gW,fW)*2.5,_=0,[T,E,D,O]=[0,0,0,0];for(let n=C(t,g);n<=w(t,g);n++)for(let t=C(e,g);t<=w(e,g);t++){let e=n*u+t;if(!h[e])continue;let i=d(S(t),S(n)),o=Math.exp(-(m(S(t),S(n))**2)),s=Math.exp(-i*i)*o;if(s<.002)continue;let c=i+r*uW/fW;v[_]=e,y[_]=s,b[_]=i*s,x[_]=c*Math.exp(-c*c)*o,T+=s,E+=b[_],D+=x[_++],O+=s*Math.abs(f[e])/a}if(!_)return;let k=o*_W*a/(1+O/T*hW);for(let e=0;e<_;e++)f[v[e]]+=k*(b[e]-E/T*y[e]),p[v[e]]+=k*(x[e]-D/T*y[e])},update(e){for(_+=Math.min(e,dW);_>=.008333332333333334;)A(),_-=uW},heightAt:M,roughness(){let e=0,t=0;for(let n=0;n<h.length;n++)t+=h[n],e+=Math.min(a,Math.abs(f[n]));return t?e/t/a:0},slopeAt(e,t){return{x:(M(e+d,t)-M(e-d,t))/(2*d),z:(M(e,t+d)-M(e,t-d))/(2*d)}}}}var SW=3,CW=10,wW=.3,TW=.5,EW=.15,eG=250;function tG(t,n,r){let[i,a,o]=[0,0,0];for(let s of r){let r=s.r+e.toys.radius,[c,l]=[t-s.x,n-s.z];if(c*c+l*l>=r*r)continue;let u=Math.hypot(c,l);r-u>i&&([i,a,o]=[r-u,c/(u||1),l/(u||1)])}return{deep:i,nx:a,nz:o}}function nG({x:t,z:n,hop:r},i,a,o,s){let c=e.toys.hopSeconds*(1-r),l=Array.from({length:Math.ceil((c+SW)/EW)},(t,n)=>{let r=a(n*EW);return{all:r,...function(t){let n=t.reduce((e,t)=>e+t.x,0)/(t.length||1),r=t.reduce((e,t)=>e+t.z,0)/(t.length||1);return{x:n,z:r,r:t.reduce((t,i)=>Math.max(t,Math.hypot(i.x-n,i.z-r)+i.r+e.toys.radius),0)}}(r)}}),u=tG(t,n,l[0].all).deep,d=(e,r)=>{let[i,a]=[u,0];for(let o=1;o<l.length&&a<r;o++){let r=Math.min(1,o*EW/c),[s,u,d]=[t+(e.x-t)*r,n+(e.z-n)*r,l[o]],f=(s-d.x)**2+(u-d.z)**2<d.r*d.r?tG(s,u,d.all).deep:0;(f>i||f&&(r===1||o*EW>TW))&&(a+=o*EW<c+wW?CW:1),i=Math.min(i,f)}return Math.min(a,r)},[f,p]=[null,d(i,1/0)];if(!p)return null;let m=e=>(e.x-t)**2+(e.z-n)**2,h=o.filter(s).map(e=>({to:e,far:m(e)})).sort((e,t)=>e.far-t.far);for(let{to:e}of h.slice(0,eG)){let t=d(e,p);if(t<p&&([f,p]=[e,t]),!p)break}return f&&{to:f,meets:p>0}}var rG=.5,iG=9,aG=1.8,oG=1.4,sG=.02,cG=.025,lG=.16,uG=1.2,dG=.6,fG=.012,pG=.1,mG=.25,hG=.03,gG=.25,_G=.3,vG=2,yG=.1,bG=.3,xG=.7,SG=.5;function CG(e){let t=new Map;return n=>t.get(n)??t.set(n,e(n)).get(n)}function wG(t,n=g4()){let{radius:r,fromRim:i,reach:a,glide:o,glideSeconds:s,fastest:c,carried:l,hopSeconds:u}=e.toys,d=g(t),f=d()*Math.PI*2,p=[`ball`,`ring`,`bottle`].map((e,t)=>{let r=f+t/3*Math.PI*2+(d()-.5)*.8,i=.35+d()*.3,a=1/n.share(Math.cos(r),Math.sin(r)),o={x:Math.cos(r)*i*a,z:Math.sin(r)*i*a};return{toy:{kind:e,...o,turn:d()*Math.PI*2,hop:0},vx:0,vz:0,spin:0,way:d()<.5?-1:1,from:o,to:o,looks:0,least:1/0,stuck:0,washes:null}}),m=[],h=Array.from({length:Math.ceil(1/hG)},(e,t)=>(t+.5)*hG),_=h.flatMap(e=>h.map(t=>({x:e,z:t}))).filter(({x:e,z:t})=>n.room(e,t)>=i).flatMap(({x:e,z:t})=>[{x:e,z:t},{x:-e,z:t},{x:e,z:-t},{x:-e,z:-t}]),v=_,y=e=>e.toy.hop>0?e.to:e.toy,b=(e,t,n,r)=>(e-n.x)**2+(t-n.z)**2>=(r-1e-9)**2,x=(e,t)=>m.every(n=>b(e,t,n,n.r+r)),S=(e,t)=>x(e,t)&&n.room(e,t)>=i-2e-9,C=(e,t,n)=>p.every(i=>i===e||b(t,n,y(i),r*2)),w=(e,t,n)=>S(t,n)&&C(e,t,n),T=e=>{let{x:t,z:r}=e.toy;for(let n=0;n<2;n+=cG){let i=Math.max(1,Math.ceil(n*Math.PI*2/cG));for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s={x:t+Math.cos(o)*n,z:r+Math.sin(o)*n};if(w(e,s.x,s.z))return s}}let a=Math.hypot(t,r),[o,s]=a>1e-6?[t/a,r/a]:[0,1];return n.within(t+o*2,r+s*2,i)},E=(e,t=T(e))=>{e.vx=e.vz=0,Math.hypot(t.x-e.toy.x,t.z-e.toy.z)<1e-6||(e.from={x:e.toy.x,z:e.toy.z},e.to=t,e.toy.hop=1e-6,D(e,1))},D=(e,t)=>{e.spin=Math.max(-1.8,Math.min(aG,e.spin+aG*t*e.way))},O=(e,t,n,r)=>{let i=-(e.vx*t+e.vz*n);return i<=0?0:(e.vx+=t*i*(1+r),e.vz+=n*i*(1+r),i)},k=(e,t,a)=>{let[o,s]=[e.toy.x+t,e.toy.z+a];for(let t=0;t<4&&!w(e,o,s);t++){for(let t of m){let n=Math.hypot(o-t.x,s-t.z);if(n>=t.r+r)continue;let[i,a]=n>1e-6?[(o-t.x)/n,(s-t.z)/n]:[1,0];[o,s]=[t.x+i*(t.r+r),t.z+a*(t.r+r)],O(e,i,a,rG)}for(let t of p){if(t===e)continue;let n=y(t),i=Math.hypot(o-n.x,s-n.z);if(i>=r*2)continue;let[a,c]=i>1e-6?[(o-n.x)/i,(s-n.z)/i]:[1,0];[o,s]=[n.x+a*r*2,n.z+c*r*2];let l=O(e,a,c,0);t.toy.hop||(t.vx-=a*l,t.vz-=c*l)}if(n.room(o,s)<i){let t=n.inwards(o,s);O(e,t.x,t.z,rG),{x:o,z:s}=n.within(o,s,i)}}w(e,o,s)&&([e.toy.x,e.toy.z]=[o,s])},A=(e,t)=>{let{toy:n}=e,i=T(e),a=Math.hypot(i.x-n.x,i.z-n.z),o=[0,.5,1].every(e=>m.every(t=>b(n.x+(i.x-n.x)*e,n.z+(i.z-n.z)*e,t,t.r)));!n.hop&&a<r*1.5&&o&&w(e,i.x,i.z)?e.washes=i:E(e,t?.(0).length&&N(e,t,i)?.to||i)},j=(e,t)=>{let{toy:n,washes:r}=e;if(!r)return;let[i,a]=[r.x-n.x,r.z-n.z],o=mG*t/Math.hypot(i,a);o<1?(n.x+=i*o,n.z+=a*o):(Object.assign(n,r),[e.vx,e.vz]=[0,0],e.washes=null)},M=(e,t,{ripples:n,hulls:r})=>{let{toy:i,from:a,to:o}=e,s=i.hop+t/u;if(e.looks-=t,r&&e.looks<=0&&s<xG){e.looks=gG;let a=r(0).length&&N(e,r,o)?.to;if(a)return e.from={x:(i.x-a.x*i.hop)/(1-i.hop),z:(i.z-a.z*i.hop)/(1-i.hop)},e.to=a,M(e,t,{ripples:n,hulls:r,land:m})}s<1?(i.hop=s,i.x=a.x+(o.x-a.x)*s,i.z=a.z+(o.z-a.z)*s):(Object.assign(i,{x:o.x,z:o.z,hop:0}),n.push(i.x,i.z,SG),S(i.x,i.z)||A(e,r))},N=(e,t,n=e.toy)=>nG(e.toy,n,t,v,t=>C(e,t.x,t.z)),P=({toy:e},t)=>{let{x:a,z:o}=e,s=0;for(let e=yG;e<vG;e+=yG){let{deep:c,nx:l,nz:u}=tG(a,o,t(e)),d=Math.min(c,dG*yG);[a,o]=[a+l*d,o+u*d];for(let e of m){let t=Math.hypot(a-e.x,o-e.z)||1;t<e.r+r&&([a,o]=[e.x+(a-e.x)/t*(e.r+r),e.z+(o-e.z)/t*(e.r+r)])}if(n.room(a,o)<i&&({x:a,z:o}=n.within(a,o,i)),(s=tG(a,o,t(e)).deep>fG?s+yG:0)>pG*2)return!0}return!1},F=(e,t)=>{for(let n of t){let[t,i]=[e.toy.x-n.x,e.toy.z-n.z],a=Math.hypot(t,i)||1e-6,o=Math.hypot(n.dx,n.dz),s=Math.max(0,a-n.r-r),l=(t*n.dx+i*n.dz)/(a*o||1);if(s>=lG||l<=0)continue;let[u,d]=[n.dx/o,n.dz/o],f=n.r+r*1.5,p=Math.sign(u*i-d*t)||1,m=[p,-p].find(t=>S(e.toy.x-d*t*f,e.toy.z+u*t*f))??p,[h,g]=[t/a*(1-l)-d*m*l,i/a*(1-l)+u*m*l],_=Math.hypot(h,g)||1;[h,g]=[h/_,g/_];let v=Math.min(c,o*uG)*(1-s/lG)-(e.vx*h+e.vz*g);v<=0||(e.vx+=h*v,e.vz+=g*v)}},ee=(e,t,n,i)=>{let{deep:a,nx:o,nz:s}=tG(e.toy.x,e.toy.z,n);if(e.looks-=t,a<fG&&([e.least,e.stuck]=[1/0,0],i&&e.looks<=0&&n.some(t=>!b(e.toy.x,e.toy.z,t,t.r+r+_G)))){e.looks=gG;let t=P(e,i)&&N(e,i);if(t&&!t.meets)return E(e,t.to)}if(!a)return;let c=Math.min(a,dG*t);k(e,o*c,s*c);let l=tG(e.toy.x,e.toy.z,n).deep;if(e.stuck=l<e.least-c/4?0:e.stuck+t,e.least=Math.min(e.least,l),!i||e.looks>0||l<fG||e.stuck<pG)return;e.looks=gG;let u=N(e,i);u&&E(e,u.to)},I=(e,t,n,r)=>{let{toy:i}=e,a=n.ripples.slopeAt(i.x,i.z),o=n.flowAt?.(i.x,i.z),l=1-Math.exp(-t/s);e.vx+=((o?.x??0)-e.vx)*l-a.x*iG*t,e.vz+=((o?.z??0)-e.vz)*l-a.z*iG*t,F(e,r);let u=Math.hypot(e.vx,e.vz);u>c&&(e.vx*=c/u,e.vz*=c/u);let d=Math.ceil(Math.min(u,c)*t/sG);for(let n=0;n<d;n++)k(e,e.vx*t/d,e.vz*t/d);ee(e,t,r,n.hulls)};return{toys:p.map(e=>e.toy),canGiveWay(e,t){let n=CG(e);return p.every(e=>{let r=y(e),i=0;for(;i*bG<t&&tG(r.x,r.z,n(i*bG)).deep<fG;)i++;if(i*bG>=t)return!0;let a=Math.max(0,i-Math.round(u/bG))*bG,o=nG({x:r.x,z:r.z,hop:0},r,e=>n(a+e),v,t=>C(e,t.x,t.z));return!!o&&!o.meets})},pushFrom(e,t,n=1){for(let r of p){let i=Math.hypot(r.toy.x-e,r.toy.z-t);if(i>=a||r.toy.hop>0)continue;let c=(1-(i/a)**2)*n,[l,u]=i>.001?[(r.toy.x-e)/i,(r.toy.z-t)/i]:[Math.cos(r.toy.turn),Math.sin(r.toy.turn)];r.vx+=l*c*o/s,r.vz+=u*c*o/s,D(r,c)}},carry(t,n,r,i,o=1){let s=Math.hypot(r,i);if(!s)return;let[u,d]=[r/s,i/s];for(let r of p){if(r.toy.hop>0)continue;let i=Math.min(s,Math.max(0,(t-r.toy.x)*u+(n-r.toy.z)*d)),f=Math.hypot(t-u*i-r.toy.x,n-d*i-r.toy.z);if(f>=a)continue;let p=Math.min(l,o*e.swipe.fullSpeed)*(1-(f/a)**2)-(r.vx*u+r.vz*d);p<=0||(r.vx+=u*p,r.vz+=d*p,D(r,p/c))}},update(e,t){let n=t.land!==m;m=t.land,n&&(v=_.filter(e=>x(e.x,e.z))),t.hulls&&(t={...t,hulls:CG(t.hulls)});let r=t.hulls?.(0)??[];for(let i of p)i.toy.hop>0?M(i,e,t):(n&&!S(i.toy.x,i.toy.z)&&A(i,t.hulls),i.washes?j(i,e):S(i.toy.x,i.toy.z)&&I(i,e,t,r)),i.spin*=Math.exp(-e/oG),i.toy.turn+=i.spin*e}}}var TG=.06,EG=.3,eK=[-.25,0,.25],tK=()=>({x:0,z:0}),nK=document.querySelector(`#sea`),rK=function(t,n,r){return r?n>t?e.seas.upright:e.seas.sideways:e.seas.keyboard}(window.innerWidth,window.innerHeight,window.matchMedia(`(pointer: coarse)`).matches),iK=function(t,n){let r=new r4({canvas:t,antialias:!0}),i=t=>r.setPixelRatio(Math.min(window.devicePixelRatio,e.maxPixelRatio)*t);i(1);let a=new ic;a.background=new J(`#bfe6f7`),a.add(new uh(`#f8fbff`,`#b3cbc8`,1.85));let o=new Th(`#ffefd6`,2);o.position.set(-8,14,9),a.add(o);let s=new Sh,c=()=>{let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);r.setSize(e,t,!1),uP(s,e/t,n)};c(),window.addEventListener(`resize`,c);let l=[],u=0,d=null,f=e=>{let t=d===null?0:(e-d)/1e3,n=Math.min(t,aP);d=e,u+=n;for(let e of l)e(n,u,t);r.render(a,s)},p=(e,t)=>[e/window.innerWidth*2-1,1-t/window.innerHeight*2];return{scene:a,renderer:r,camera:s,onScreen:p,pointedAt:(t,n,r)=>function(t,n,r,i){xN.setFromCamera(new G(n,r),t);let a=xN.intersectObjects(i)[0]?.point??xN.ray.intersectPlane(SN,new K);return a?{x:a.x/e.spotSpread,z:a.z/e.spotSpread}:{x:n,z:-1}}(s,...p(t,n),r),swipedAt:(e,t,r)=>EN(s,...p(e,t),n,r),onFrame:e=>void l.push(e),setSharpness:i,start(){d=null,r.setAnimationLoop(f)},stop:()=>void r.setAnimationLoop(null)}}(nK,rK),aK=function(t=e.placesASecond){let n=[];return{start(e){return n=n.filter(t=>t>e-1),n.length>=t?!1:(n.push(e),!0)}}}(),oK=function(t,n,{bowls:r=1,places:i=[],sea:a=e.seas.keyboard,mayGrow:o=()=>!0}={}){let s=g(t),c=()=>(s()*2-1)*bU,l=e=>e[Math.floor(s()*e.length)],u=a.wide===a.deep,d=e=>u?xU(e):aU(e,a,s),f=()=>u?c():0,p=typeof n==`number`?d(n).map(({x:e,z:t},n)=>({id:n,x:e+f(),z:t+f(),character:null,stage:0,variant:s(),size:1,land:null})):n.map(e=>({...e})),m=Math.min(r,u?3:2)-1,h=[...p],_=[],v=e=>_.find(t=>t.id===e.land)??null,y=0,b=0,x=1,S=!1,C=!0,w=(t,n=e.neighbourReach)=>p.filter(e=>e!==t&&t7(e,t)<n*Math.max(e.size,t.size)),T=t=>{let n=w(t).flatMap(e=>e.character??[]);return n.length&&s()<e.takesAfter?l(n):l(gU)},E=(t,n)=>p.every(r=>r===t||r===n||n7(r,t,n)>=e.joinClearance*Math.max(t.size,n.size))&&_.every(e=>e.joins.every(e=>!r7(t,n,e.a,e.b))),D=e=>{let t=t=>(t.character===e.character?0:100)+t7(t,e);return w(e).filter(t=>t.stage===4&&t.land===null&&E(e,t)).sort((e,n)=>t(e)-t(n))[0]},O=t=>{if(!h.includes(t))return;let n=v(t)?.spots??[t],r=e.islandMost-n.length;return n.flatMap(e=>w(e).map(t=>({a:e,b:t}))).filter(({a:e,b:t})=>t.stage===4&&!n.includes(t)&&(v(t)?.spots.length??1)<=r&&E(e,t)).sort((e,t)=>t7(e.a,e.b)-t7(t.a,t.b))[0]},k=e=>v(e)?.spots??[e],A=t=>t.every(n=>w(n).every(r=>t.includes(r)||k(r).length>e.islandMost-t.length||!E(n,r))),j=t=>{if(!h.includes(t))return;let n=k(t);if(A(n))return n.flatMap(t=>w(t,e.leftoverReach).map(e=>({a:t,b:e,theirs:k(e)}))).filter(({a:e,b:t,theirs:r})=>{let i=n.length===1||r.length===1;return t.stage===4&&!n.includes(t)&&i&&E(e,t)&&A(r)}).sort((e,t)=>t7(e.a,e.b)-t7(t.a,t.b))[0]},M=(e,t,n)=>{let r=n??(e.character===t.character?_U[e.character]:`link`),[i,a]=[v(e),v(t)],o={kind:r,a:e,b:t};r===`island`&&(o.before=[...i?.joins??[],...a?.joins??[]]);let s=a??i;s||_.push(s={id:y++,spots:[],joins:[]}),i&&a&&i!==a&&(a.joins.push(...i.joins),a.spots.push(...i.spots),_.splice(_.indexOf(i),1)),s.joins.push(o);for(let n of[e,t])s.spots.includes(n)||s.spots.push(n);for(let e of s.spots)e.land=s.id;return{land:s,join:o}},N=t=>{let n=t.land===null&&D(t);if(n)return{a:t,b:n};let r=O(t);if(r)return{...r,as:`island`};let i=j(t);if(!i)return;let a=k(i.a).length+k(i.b).length;return{...i,as:a>2&&a<=e.islandMost?`island`:`link`}},P=e=>{if(e.stage<4)return e.character??=T(e),e.stage+=1,{kind:`grew`,spot:e};let t=N(e);if(t&&o())return{kind:`joined`,spot:e,...M(t.a,t.b,t.as)};let n=w(e).filter(t=>t.stage===4&&(t.land===null||t.land!==e.land));return{kind:`cheered`,spot:e,land:v(e),beside:n}},F=t=>{let n=x,r=Math.max(...p.map(e=>e.id))+1,o=cU({spots:p,lands:_,partnerFor:D,clearBetween:E,tie:M},b===1);return b=b===0?1:2,x*=u?e.reachStep:e.phoneReachStep,h=u?hU(p,x,s,i,r):mU(p,_,a,x,s,r),p.push(...h),C=!1,{kind:`overflowed`,spot:t,from:n,reach:x,...o}};return{spots:p,lands:_,get bowl(){return b},get reach(){return x},get fill(){return oU(h)},get full(){return S},poke(t,n=x){let r=i7(t,a),i={x:r.x*n,z:r.z*n},s=e=>e.reduce((e,t)=>t7(t,i)<t7(e,i)?t:e),c=s(p),l=e=>e.stage<4&&C;if(c.stage<4&&!(C&&o()))return[{kind:`splashed`,spot:c,...i}];let u=c.stage===4,d=[P(c)],f=u?p.filter(l):[];if(f.length){let t=s(f);t7(t,i)<=t7(c,i)+e.nearbyReach*n&&o()&&d.push(P(t))}let g=d.filter(e=>e.kind===`grew`).at(-1);return g&&!S&&oU(h)===1&&(b<m?d.push(F(g.spot)):S=!0),d},settle(){C=!0}}}(Math.floor(Math.random()*2**32),rK.places,{sea:rK,mayGrow:()=>aK.start(performance.now()/1e3)}),sK=function(t){let n=e.wind,r=g(t),i=Array.from({length:4},()=>r()*Math.PI*2),a=r()*Math.PI*2,o=(e,t)=>e+r()*(t-e),s=0,c=0,l={x:1,z:0},u=[],d=o(n.gustEveryLeast,n.gustEveryMost)/2,f=[],p=0,m=0,h=0,_=0,v=0,y=0,b=()=>{h=a+p+1.2*Math.sin(s*.041+i[0])+.6*Math.sin(s*.023+i[1]),l.x=Math.cos(h),l.z=Math.sin(h);let e=.6*Math.sin(s*.31+i[2])+.4*Math.sin(s*.17+i[3]);c=n.breezeLeast+(e+1)/2*(n.breezeMost-n.breezeLeast)};return b(),{direction:l,at(e,t){let r=l.x*(c+_),i=l.z*(c+_);for(let n of u){let a=b6(n,e,t);r+=l.x*a,i+=l.z*a}for(let a of f){let[o,s]=[e-a.x,t-a.z],c=Math.hypot(o,s),l=n.puff*x6(a,c)/Math.max(c,p6);r+=o*l,i+=s*l}let a=Math.hypot(r,i);if(a<=v6)return{x:r,z:i};let o=v6+.30000000000000004*Math.tanh((a-v6)/.30000000000000004);return{x:r/a*o,z:i/a*o}},gustAt(e,t){let r=0;for(let n of u)r+=b6(n,e,t);return Math.min(1,r/n.gust)},puffAt(e,t){let n=0;for(let r of f){let i=Math.sqrt((e-r.x)**2+(t-r.z)**2);n+=x6(r,i)*Math.min(1,i/p6)}return Math.min(1,n)},puff(e,t){f.push({x:e,z:t,age:0,left:1})},follow(e,t,r=1){if(!e&&!t)return;let i=Math.atan2(t,e)-h;m=p+Math.atan2(Math.sin(i),Math.cos(i)),v=n.swipe*r,y=n.swipeSeconds},update(e){let t=Math.min(e,l6);s+=t;let r=(m-p)*(1-Math.exp(-6*t));p+=Math.max(-4.5*t,Math.min(h6*t,r)),y-=t;let i=y>0?v:0;_=i>_?Math.min(i,_+g6*t):Math.max(i,_-_6*t),b(),(d-=t)<=0&&(d+=o(n.gustEveryLeast,n.gustEveryMost),u.push({direction:{...l},along:-2,strength:n.gust*o(.7,1)}));for(let e of u)e.along+=n.gustSpeed*t;u=u.filter(e=>e.along<d6),f.forEach((e,n)=>{e.age+=t,n<f.length-1&&(e.left-=t/m6)}),f=f.filter(e=>e.age<n.puffSeconds&&e.left>0)}}}(Math.floor(Math.random()*2**32)),cK=function(t,n=1,r=1,i=e.seas.keyboard,a=tK){let o=g4(i),s=xW(e.ripples.cells,o),c=wG(n,o),l=EU(o),u=[],d=!1,f=[],p=[],m=(e,t)=>l.at(e,t,a(e,t)),h=(e,t,n)=>u.every(r=>Math.hypot(e-r.x,t-r.z)>=r.r+n)&&o.room(e,t)>=n;return{ripples:s,toys:c.toys,toysGiveWay:c.canGiveWay,flowAt:m,isOpen:h,press(n,a){let{x:s,z:l}=f4(n.at??i7(n,i),r),p=o.within(s,l,TG);f.push({...p,strength:1}),c.pushFrom(p.x,p.z);for(let t of a){if(t.kind===`cheered`||t.kind===`splashed`)continue;let[n,i]=t.kind===`joined`?[t.join.a,t.join.b]:[t.spot,t.spot];f.push({...f4({x:(n.x+i.x)/2,z:(n.z+i.z)/2},r),strength:e.ripples.landRising}),d=!0}return d&&(u=lW(t.spots,t.lands,r,i)),u.find(e=>Math.hypot(p.x-e.x,p.z-e.z)<=e.r)??{...p,r:.03}},drip(t,n){return h(t,n,0)?(f.push({x:t,z:n,strength:e.ripples.raindrop}),!0):!1},swipe({x:t,z:n,dx:r,dz:i,speed:a,over:o}){if(o===`sky`)return 0;let s=Math.min(1,a/e.swipe.fullSpeed),l=Math.hypot(r,i)||1,[u,d]=[r/l,i/l];if(o===`sea`)p.push({x:t,z:n,dx:r,dz:i,strength:s});else for(let e of eK)p.push({x:t+u*EG-d*e,z:n+d*EG+u*e,dx:r,dz:i,strength:s});return c.carry(t,n,r,i,s),s},update(e,t){d&&(s.setLand(u),l.setLand(u));for(let{x:e,z:t,strength:n}of f)s.push(e,t,n);for(let{x:e,z:t,dx:n,dz:r,strength:i}of p)s.sweep(e,t,n,r,i);d=!1,f.length&&(f=[]),p.length&&(p=[]),s.update(e),c.update(e,{ripples:s,land:u,flowAt:m,hulls:t})}}}(oK,Math.floor(Math.random()*2**32),1,rK,sK.at),lK=function(t,n=e.seas.keyboard,r=eS,i=eS){let a=e.oceanRadius,{maxHeight:o}=e.ripples,s=new Cs,c=o*w7,l=b9(),u=E9(n,e.sea.rings,l);s.add(u.mesh);let d=0,f=0,p=(e,t)=>{let n=0;for(let r of f7)n+=Math.sin(e*r.x+t*r.z+d*r.speed)*r.high;return n},m=(e,t)=>{let n=0;for(let r of p7)n+=Math.sin(e*r.x+t*r.z+d*r.speed)*m7;return n},h=.975/a,g=(e,n)=>t.heightAt(e*h,n*h),_=(e,t,n,r,i)=>{let{part:o,wake:s,asideX:c,asideZ:l}=u,d=Math.min(1,s[e]/p9[1]),[f,p,m]=[c[e]*d,d,l[e]*d];if(d<1&&i){let e=(g(n+g9*a,r)-g(n-g9*a,r))*_9,i=(g(n,r+g9*a)-g(n,r-g9*a))*_9,o=(1-d)/Math.sqrt(e*e+t*t+i*i);f+=e*o,p+=t*o,m+=i*o}else p-=1-d;o.setXYZ(e,f,p,m)},v=(e,t,n,r,i,o)=>{let s=u.position.array,c=n*n+r*r||1,l=(i*a)**2;for(let i=0,a=0;a<s.length;i++,a+=3){let[u,d]=[s[a]-e,s[a+2]-t],f=Math.min(1,Math.max(0,-(u*n+d*r)/c)),[p,m]=[u+n*f,d+r*f],h=p*p+m*m;h<l&&o(i,Math.sqrt(h/l),p,m)}},y=e=>{let{position:n,side:s,below:l,foam:h,part:v,calm:y,rim:b,near:x,ripple:S,going:C,turned:w,lifted:T,slosh:E,dip:D,wake:O}=u,k=n.array,A=h.array,j=1-Math.exp(-e/n9),M=1-Math.exp(-e/i9),N=1-Math.exp(-e/a9),P=Math.exp(-e/s9),F=1-Math.exp(-e/x7),ee=Math.exp(-e/C7),I=o*(v7+Math.max(0,f-E7)*y7),te=Ca.mapLinear(Math.min(Math.max(f,E7),d9),E7,d9,l9,u9);for(let e=0,t=0;e<A.length;e++,t+=3)S[e]=g(k[t],k[t+2]);for(let e=0,t=0;e<A.length;e++,t+=3){let n=0;for(let t=x.from[e];t<x.from[e+1];t++)n+=S[x.list[t]];let o=S[e]+(n/(x.from[e+1]-x.from[e])-S[e])*r9;T[e]+=(o*a-T[e])*j;let s=i(k[t]/a,k[t+2]/a),l=Math.min(1,r(k[t]/a,k[t+2]/a)+s),u=p(k[t],k[t+2])+(l>.01?l*m(k[t],k[t+2]):0);k[t+1]=u*(1-y[e])+T[e];let f=o/(I+E[e]*b7+(o>0?Math.max(0,D[e]-c)*S7:0));D[e]=Math.max(-o,D[e]*ee),E[e]+=(Math.abs(o)-E[e])*F;let h=f/(1+Math.abs(f));_(e,o,k[t],k[t+2],h>p9[0]);let g=Math.max(O[e],h)-A[e];if(O[e]*=P,g*C[e]<0){if(Math.abs(g)<f9||d-w[e]<te)continue;C[e]=-C[e],w[e]=d}A[e]+=g*(g>0?M:N)}let ne=A.length-b;for(let e=0;e<ne;e++)s.setY(e,k[(b+e)*3+1]);for(let e=0;e<ne/2;e++)s.setY(ne+e,l+k[(b+e*2)*3+1]);let re=t.roughness()-f;f+=re*(1-Math.exp(-e/(re>0?e9:t9)));for(let e of[n,s,h,v])e.needsUpdate=!0};return y(1),{mesh:s,heightAt:(e,t)=>u.read(e=>u.position.getY(e),e,t),wake(e,t,n,r,i){let{wake:o,asideX:s,asideZ:c}=u,l=.4+.6*i;v(e,t,n,r,o9*2,(e,t,n,r)=>{let i=l*Math.min(1,2-2*t);i<o[e]||(o[e]=i,s[e]=n/(c9*a),c[e]=r/(c9*a))}),this.pressed(e,t,n,r)},pressed(e,t,n=0,r=0){let{slosh:i,dip:a}=u;v(e,t,n,r,T7,(e,t)=>{i[e]*=t*t,a[e]*=t*t})},setCoarse(t){let r=t?e.sea.fewRings:e.sea.rings;if(r===u.rings)return;let i=E9(n,r,l);for(let e=0;e<i.lifted.length;e++){let[t,n]=[i.position.getX(e),i.position.getZ(e)];for(let r of[`lifted`,`slosh`,`dip`,`wake`,`asideX`,`asideZ`])i[r][e]=u.read(e=>u[r][e],t,n);i.foam.setX(e,u.read(e=>u.foam.getX(e),t,n))}s.remove(u.mesh),a8(u.mesh),u=i,s.add(u.mesh),y(0)},update(e,t){d=t,y(e)}}}(cK.ripples,rK,sK.gustAt,sK.puffAt);iK.scene.add(lK.mesh);var uK=function(t,n,{heightAt:r,flowAt:i,isOpen:a},o=1){let s=e.oceanRadius,c=g(o),[l,u]=[c4(n,0).x,c4(n,Math.PI/2).z],d=Math.round(e.foam.streaks*l*u/s**2),f=Array.from({length:d},()=>({x:0,z:0,vx:0,vz:0,path:new Float32Array(28),step:1,gone:0,age:0,stays:0,left:0,over:!0})),p=d*14*2,m=new tu,h=new dl(new Float32Array(p*3),3).setUsage(Ei),_=new dl(new Float32Array(p*4).fill(1),4).setUsage(Ei);m.setAttribute(`position`,h),m.setAttribute(`color`,_),m.setIndex(f.flatMap((e,t)=>Array.from({length:13},(e,n)=>(t*14+n)*2).flatMap(e=>[e,e+1,e+2,e+2,e+1,e+3])));let v=new id(m,o6(new pu({color:`#f2fdff`,vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));v.name=`foam`,v.frustumCulled=!1,t.add(v);let y=0,b=1,x=0,S=_.array;for(let e=3;e<S.length;e+=4)S[e]=0;let C=e=>{let[t,n]=[(c()*2-1)*l,(c()*2-1)*u];if(!a(t/s,n/s,_S))return!1;let r=i(t/s,n/s),o=Math.hypot(r.x,r.z);if(o<bS)return!1;Object.assign(e,{x:t,z:n,vx:r.x*s,vz:r.z*s,gone:0,age:0,left:1,over:!1}),e.stays=fS+c()*6,e.step=Math.min(dS,Math.max(uS,o*s*lS))/13;for(let r=0;r<14;r++){e.path[r*2]=t,e.path[r*2+1]=n;let{x:o,z:c}=i(t/s,n/s),l=Math.hypot(o,c);if(!l||!a(t/s,n/s,vS))return e.left=0,e.over=!0,!1;t-=o/l*e.step,n-=c/l*e.step}return!0},w=e=>{let t=i(e.x/s,e.z/s),[n,r]=[t.x*s,t.z*s];(!(n*(e.path[0]-e.path[4])+r*(e.path[1]-e.path[5])>0)||Math.hypot(t.x,t.z)<bS||!a(e.x/s,e.z/s,vS))&&(e.over=!0);for(let t=2;t<14&&!e.over;t+=2)e.over=!a(e.path[t*2]/s,e.path[t*2+1]/s,vS);e.vx=n,e.vz=r},T=(e,t)=>{let{path:n}=e;e.x+=e.vx*t,e.z+=e.vz*t,e.gone=Math.hypot(e.x-n[0],e.z-n[1]),e.gone<e.step||(n.copyWithin(2,0,n.length-2),n[0]=e.x,n[1]=e.z,e.gone=0)},E=h.array,D=(e,t)=>{let n=sS*y*e.left*Math.min(1,e.age/pS,Math.max(0,(e.stays-e.age)/mS)),{path:i}=e,a=1-e.gone/e.step,[o,s]=[e.x,e.z];for(let c=0;c<14;c++){let[l,u]=[Math.max(0,c-1)*2,c*2],[d,f]=c?[i[l]+(i[u]-i[l])*a,i[l+1]+(i[u+1]-i[l+1])*a]:[e.x,e.z],[p,m]=c?[o-d,s-f]:[e.vx,e.vz],h=Math.hypot(p,m)||1,g=Math.sin(Math.PI*c/13),[_,v]=[-m/h*cS*g,p/h*cS*g],y=r(d,f)+xS,b=(t+c)*2;E[b*3]=d+_,E[b*3+1]=y,E[b*3+2]=f+v,E[b*3+3]=d-_,E[b*3+4]=y,E[b*3+5]=f-v,S[b*4+3]=S[b*4+7]=n*Math.min(1,g*1.5),[o,s]=[d,f]}};for(let e of f)C(e)&&(e.age=c()*e.stays);return{show(e){b=+!!e},update(e){if(y=b>y?Math.min(1,y+e/gS):Math.max(b,y-e/gS),v.visible=y>0,!v.visible){for(let e of f)e.left=0;return}x++;let t=!1;f.forEach((n,r)=>{n.age+=e,n.left>0&&(r+x)%yS===0&&w(n),n.over&&(n.left=Math.max(0,n.left-e/hS)),(!n.left||n.age>=n.stays)&&!t&&(t=!0,C(n)),n.left>0&&T(n,e),D(n,r*14)}),h.needsUpdate=!0,_.needsUpdate=!0}}}(iK.scene,rK,{heightAt:lK.heightAt,flowAt:cK.flowAt,isOpen:cK.isOpen}),dK=function(t,n,r){let i=e.oceanRadius,a=e.toys.radius*i,o=n.map(e=>{let n=new Cs;n.name=e.kind;let r=function(e){let t=new Z;return e===`ball`?rF(t):e===`ring`?iF(t):aF(t),t.build()}(e.kind);e.kind===`ball`&&(r.position.y=cF);let a=function(e){let[t,n]=oF[e],r=new Ep(.4,1,18);return r.rotateX(-Math.PI/2),new Z().add(r,`#a6e6f9`,{at:[0,.05,0],scale:[t,1,n]}).build()}(e.kind);return n.add(r,a),t.add(n),{toy:e,body:n,model:r,waterline:a,x:e.x*i,z:e.z*i,y:0,vy:0,up:new K(0,1,0)}}),s=new K(0,1,0),c=new K,l=new K,u=new wa,d=new wa;return{update(e){for(let t of o){let{toy:n,body:o,model:f}=t,[p,m]=[n.x*i,n.z*i],h=r(p,m);if(n.hop>0)t.y=h+Math.sin(n.hop*Math.PI)*sF,t.vy=-3.2,c.copy(s);else{t.vy+=((h-t.y)*lF-t.vy*uF)*e,t.y+=t.vy*e;let n=r(p+a,m)-r(p-a,m),i=r(p,m+a)-r(p,m-a);c.set(-n,2*a,-i).normalize()}if(t.waterline.visible=n.hop===0,t.up.lerp(c,1-Math.exp(-e/fF)).normalize(),o.position.set(p,t.y,m),u.setFromUnitVectors(s,t.up),n.kind===`ball`){let e=Math.hypot(p-t.x,m-t.z);e>1e-6&&(l.set((m-t.z)/e,0,(t.x-p)/e),f.quaternion.premultiply(d.setFromAxisAngle(l,e/a*dF))),o.quaternion.copy(u)}else o.quaternion.copy(u).multiply(d.setFromAxisAngle(s,n.turn));[t.x,t.z]=[p,m]}}}}(iK.scene,cK.toys,lK.heightAt),fK=function(t,n=e.seas.keyboard){let r=e.clouds,{count:i,widthLeast:a,widthMost:o,fromRim:s,side:c,back:l,fading:u}=l3(n),d=g4(n),f=g(t),p=(e,t)=>e+f()*(t-e),m=new Map,h=new Map,_=new Map,v=new Map,y={x:0,z:0,sinceTurn:1/0,shaking:0},b=[],[x,S]=[1/d.share(1,0),1/d.share(0,1)],C=S-s,w=e=>Math.max(0,s-d.room(e.x,e.z),Math.abs(e.x)-c,l-e.z),T=e=>{for(let t=0;t<4&&w(e)>0;t++)e=d.within(Math.max(-c,Math.min(c,e.x)),Math.max(l,e.z),s);return{x:e.x,z:e.z}},E=(e,t,n)=>b.every(r=>r===n||_4(r,e)>=r.r+t+b4*2),D=()=>{let e={x:0,z:0};do e={x:p(-c,c),z:p(l,C)};while(w(e)>0);return e};for(;b.length<i;){let t=p(a,o)/2/e.oceanRadius,n=D(),r=0;for(;!E(n,t)&&++r<c3;)n=D();r<c3?b.push({...n,r:t,water:1,raining:!1,wobble:0,fade:1}):b.length=0}for(let e of b)v.set(e,{x:0,z:0,byX:0,byZ:0,toX:0,toZ:0,left:0,held:0});let O=(e,t)=>{let n=Math.hypot(t.x,t.z);if(!n)return;let[r,i]=[t.x/n,t.z/n],a=D();for(;w(a)<u;)a.x-=r*x*.01,a.z-=i*S*.01;E(a,e.r,e)&&Object.assign(e,a)},k=()=>{for(let e=0;e<8;e++){for(let e=0;e<b.length;e++)for(let t=e+1;t<b.length;t++){let[n,r]=[b[e],b[t]];if(!n.fade||!r.fade)continue;let i=_4(n,r),a=n.r+r.r+b4-i;if(a<=0)continue;let[o,s]=i?[(r.x-n.x)/i,(r.z-n.z)/i]:[1,0];n.x-=o*a/2,n.z-=s*a/2,r.x+=o*a/2,r.z+=s*a/2}for(let e of b)e.fade>s3&&v.get(e).held>0&&Object.assign(e,T(e))}};return{clouds:b,update(e,t){let n=Math.min(e,y4);y.sinceTurn+=n,y.shaking=Math.max(0,y.shaking-n/i3);for(let e of b){let i=t(e.x,e.z),a=w(e),o=e.raining||e.wobble>0,s=h.get(e)??1,c=o?Math.max(0,s-n/S4):Math.min(1,s+n/S4);h.set(e,c);let l=i.x*r.speed*e.r*x*c,d=i.z*r.speed*e.r*S*c,f=v.get(e);f.left-=n,f.held-=n,f.left<=0&&(f.toX*=Math.exp(-n/t3),f.toZ*=Math.exp(-n/t3));let p=1-Math.exp(-n/n3);f.byX+=(f.toX-f.byX)*p,f.byZ+=(f.toZ-f.byZ)*p;let g=f.left>0||Math.hypot(f.byX,f.byZ)>a3;if(f.held>0&&e.fade>0&&(g||!o)){l+=f.byX,d+=f.byZ;let t=T({x:e.x+l*E4,z:e.z+d*E4});l=(t.x-e.x)/E4,d=(t.z-e.z)/E4;let n=e.fade<1?u/o3/(Math.hypot(l,d)||1):1;l*=Math.min(1,n),d*=Math.min(1,n),_.delete(e)}else if(o){let t=_.get(e)??T(e);_.set(e,t);let n=_4(e,t),r=Math.min(n/w4,C4)*(1-c);n&&(l+=(t.x-e.x)/n*r,d+=(t.z-e.z)/n*r)}else _.delete(e);f.x+=(l-f.x)*(1-Math.exp(-n/T4)),f.z+=(d-f.z)*(1-Math.exp(-n/T4)),e.x+=f.x*n,e.z+=f.z*n;let y=w(e);e.fade===0&&y>=u&&y>=a&&O(e,t(0,0));let b=m.get(e);b?(b.left-=n,e.water-=b.rate*n,e.raining=b.left>0,e.raining||m.delete(e)):e.water=Math.min(1,e.water+(1-r.leftAfterRain)/r.refillSeconds*n),e.wobble=Math.max(0,e.wobble-n/x4)}k();for(let e of b)e.fade=Math.max(0,1-w(e)/u)},slide(t,n,i=1,a=null){let o=Math.hypot(t,n);if(!o)return;y.x*t+y.z*n<=0&&(y.shaking=Math.min(1,y.shaking+Math.max(0,1-y.sinceTurn/r3)),y.sinceTurn=0),Object.assign(y,{x:t,z:n});let s=1-.9*y.shaking;for(let c of b){let l=s*Math.min(r.slideMost,i*e.swipe.fullSpeed)*(c===a?1:a?r.slideAlong:r.slideAll),u=v.get(c);u.toX=t/o*l,u.toZ=n/o*l,u.left=e3,u.held=r.slideHeld}},rain(e,t=null){let n=t=>Math.min(...e.map(e=>_4(t,e))),i=b.filter(e=>e.fade>.2&&n(e)<=e.r*r.generous),a=t??i.sort((e,t)=>n(e)-n(t))[0];return a?a.raining||a.water<r.enoughToRain?(a.wobble=1,{cloud:a,answer:`wobbled`}):(a.raining=!0,t||_.set(a,T(e.reduce((e,t)=>_4(a,t)<_4(a,e)?t:e))),m.set(a,{left:r.rainSeconds,rate:(a.water-r.leftAfterRain)/r.rainSeconds}),{cloud:a,answer:`rained`}):null}}}(Math.floor(Math.random()*2**32),rK),pK=function(t,n,r,i){let a=e.oceanRadius,{up:o}=l3(i),s=n.map((e,n)=>{let r=new Cs;r.name=`cloud`;let i=dx(n),a=new id(i.puffs,S5);a.name=`outline`;let o=new ho(0,0,0,1),s=C5({value:o}),c=new id(i.whole,s);return c.name=`puffs`,r.add(a,c),t.add(r),{cloud:e,number:n,body:r,outline:a,puffs:c,paint:s,hole:o,clear:1,stays:0,wobble:0,squeeze:0,answers:!1,covers:new ho,next:new ho,holds:0,lift:0,rained:1/0,through:[],left:1/0}}),c=yx(t,C5({value:new ho(0,0,0,1)})),l=0,[u,d,f,p]=Array.from({length:4},()=>new K),m=new mg,h=new G,g=(e,t,n,i)=>{p.copy(e.position).sub(r.position);let a=p.dot(f);return a>i?!1:(p.addScaledVector(f,-a),u.setFromMatrixColumn(r.matrixWorld,0),d.setFromMatrixColumn(r.matrixWorld,1),Math.hypot(p.dot(u)/(t+n),p.dot(d)/(t*o5+n))<1)},_=(e,t)=>{let{hole:n,covers:i,next:a,body:o}=e;e.holds-=t,(!n.z||e.holds<=0&&!i.equals(a))&&(i.copy(a),e.holds=i5);let s=i.w*o.scale.x;p.set(i.x,i.y,i.z).applyMatrix4(r.matrixWorldInverse);let[c,l]=[p.x/-p.z,p.y/-p.z];if(n.z){let[e,i]=[c-n.x,l-n.y],a=Math.min(1,r5*t/o.position.distanceTo(r.position)/(Math.hypot(e,i)||1));n.x+=e*a,n.y+=i*a,n.w+=(s-n.w)*(1-Math.exp(-t/t5))}else n.set(c,l,0,s);n.z=Math.min(1,n.z+t/Tx)},v=(e,t)=>{let{x:n,y:r,z:i}=e.body.position,a=e.body.scale.x;e.through=t.map((t,o)=>{let s=e.through[o];return Math.hypot((t.x-n)/a,(t.y-r)/(a*g5),(t.z-i)/(a*h5))<(s?1:_5)?{x:t.x,y:t.y,z:t.z}:(s&&e.paint.opacity>b5&&(c.leave(s.x,s.y,s.z,t.x-s.x,t.z-s.z),e.left=0),null)})},y=(e,t,n)=>{let[i,a]=[0,Ex].map(i=>p.set(e,o+i+n*s5,t).project(r).y);return Ex*Math.min(1,Math.max(0,(e5-i)/(a-i)))};return{reveal(e,t,n,i=1){f.set(e,t,n).sub(r.position);let o=f.length();f.divideScalar(o);for(let r of s)g(r.body,r.cloud.r*a,a5,o)&&(r.stays=Sx,r.next.set(e,t,n,i))},touched(e,t){return m.setFromCamera(h.set(e,t),r),f.copy(m.ray.direction),s.find(e=>e.cloud.fade>.2&&g(e.body,e.body.scale.x,0,1/0))?.cloud??null},heightOf:e=>s[e].body.position.y,update(e,t=[]){l+=e;let n=1-Math.exp(-e/f5);for(let r of s){let{cloud:i,body:c,paint:u}=r,d=r.stays>0;i.raining||i.wobble>0?r.answers=!0:!d&&!r.hole.z&&(r.answers=!1);let[f,p]=[.8*e/xx,.8*e/(r.answers?xx*2:Cx)];r.clear=d&&!r.answers?Math.max(bx,r.clear-f):Math.min(1,r.clear+p),d&&r.answers?_(r,e):r.hole.z=Math.max(0,r.hole.z-e/Cx),r.stays-=e,u.opacity=i.fade*r.clear,c.visible=u.opacity>0,r.wobble+=(i.wobble-r.wobble)*n,r.squeeze+=(Number(i.raining)-r.squeeze)*n,r.rained=i.raining?Number.isFinite(r.rained)?r.rained+e:0:1/0;let m=r.rained<m5?Math.sin(r.rained/m5*Math.PI)**2*p5:0;r.left+=e;let h=r.left<y5?Math.sin(r.left/y5*Math.PI)**2*v5:0,g=Math.sin(l*Math.PI*2*d5)*r.wobble,b=Math.sin(l*u5+r.number*2),x=i.r*a*(c5+.44999999999999996*i.water),S=d&&r.answers?y(i.x*a,i.z*a,x):0;r.lift+=(S-r.lift)*(1-Math.exp(-e/(S>r.lift?t5:n5))),c.position.set(i.x*a,o+b*l5+r.lift,i.z*a),c.rotation.z=g*.05,c.scale.set(x*(1+.06*g+.05*r.squeeze+.3*m+.4*h),x*(1-.1*g-.14*r.squeeze-m-h+.02*b),x*(1+.06*g));let C=x5;for(let e of s)e.cloud.z<i.z&&(C+=2);r.outline.renderOrder=C,r.puffs.renderOrder=C+1,a6(r.number,c.position.x,c.position.z,x,i.fade),v(r,t)}c.update(e)}}}(iK.scene,fK.clouds,iK.camera,rK),mK=function(t,n,{heightAt:r,heightOf:i,drip:a}){let o=e.oceanRadius,s=new fm({color:`#5fb8ea`,emissive:`#6cc4f2`,emissiveIntensity:.6,flatShading:!0,roughness:1}),c=new gd(tw(),s,n.length*wC);c.name=`rain`,c.frustumCulled=!1,c.visible=!1,t.add(c);let l=[],u=n.map(({x:e,z:t})=>({due:bC,count:0,x:e,z:t,dx:0,dz:0})),d=new Ss,f=(e,t)=>{let r=n[e],a=t*EC%1*2-1,s=(t*ew%1*2-1)*Math.sqrt(1-a**2),[c,u]=[r.x+a*r.r*xC,r.z+s*r.r*xC];l.push({from:e,x:c*o,z:u*o,up:i(e),size:r.r*o*CC,age:0,landed:!1,onLand:!1})};return{update(e){n.forEach((t,n)=>{let r=u[n],i=Math.hypot(t.x-r.x,t.z-r.z)<TC;if(r.dx=i?(t.x-r.x)*o:0,r.dz=i?(t.z-r.z)*o:0,r.x=t.x,r.z=t.z,!t.raining)r.due=bC;else for(r.due-=e;r.due<=0;)r.due+=1/_C,f(n,r.count++)}),l.length?(l=l.filter(t=>(t.age+=e,!t.landed||t.age<yC)),l.forEach((e,t)=>{e.landed||(e.x+=u[e.from].dx,e.z+=u[e.from].dz);let n=e.onLand?$:r(e.x,e.z),i=e.up-SC-e.age*vC;if(!e.landed&&i<=n+e.size&&(e.landed=!0,e.onLand=!a(e.x/o,e.z/o),e.age=0),e.landed){let t=e.age/yC;d.position.set(e.x,n+.05,e.z),d.scale.set(e.size*(1+t),e.size*(1-t)*.6,e.size*(1+t))}else d.position.set(e.x,i,e.z),d.scale.setScalar(e.size*Math.min(1,.3+e.age*6));d.updateMatrix(),c.setMatrixAt(t,d.matrix)}),c.count=l.length,c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0):c.visible=!1}}}(iK.scene,fK.clouds,{heightAt:lK.heightAt,heightOf:pK.heightOf,drip:cK.drip}),hK=function(t,n,r){let{stays:i,every:a}=e.rainbow,o=new fm({vertexColors:!0,flatShading:!0,roughness:1,transparent:!0,depthWrite:!1}),s=new id(sw(),o);s.name=`rainbow`,s.visible=!1,t.add(s);let c=c4(r,-Math.PI/2),[l,u]=[new K,new K],d=1/0,f=!1,p=0,[m,h,g]=[0,0,1],_=e=>ow.every(({x:t,y:i})=>(l.set(t*g,h+(i-e)*g,-m).applyMatrix4(n.matrixWorld),gw.origin.copy(n.position),gw.direction.copy(l).sub(n.position).normalize(),gw.intersectPlane(_w,u)!==null&&d4(r,u)>0)),v=()=>{p=n.aspect,l.set(0,0,c.z).applyMatrix4(n.matrixWorldInverse),m=fw-l.z;let e=Math.tan(Ca.degToRad(n.fov/2))*m,t=l.y/-l.z*m,r=e*pw;g=Math.min((r-t)*hw,e*n.aspect*mw)/.97;do g*=.97,h=Math.min(r-g,t);while(g>e*.1&&!(_(0)&&_(dw)))};return{update(e,t){d+=e,f&&!t&&d>=a&&(d=0),f=t;let r=cw+i+lw-d;if(s.visible=r>0,!s.visible)return;let c=Math.min(1,d/cw);o.opacity=uw*Math.min(c,r/lw,1),p!==n.aspect&&v(),s.position.set(0,h-g*dw*(1-c)**2,-m).applyMatrix4(n.matrixWorld),s.quaternion.setFromRotationMatrix(n.matrixWorld),s.scale.setScalar(g)}}}(iK.scene,iK.camera,rK),gK=function(t,n,r){let i=e.oceanRadius,{up:a}=l3(r),o=Array.from({length:pP},()=>({x:0,z:0,dx:1,dz:0,strength:0,bend:0,age:1/0})),s=new tu,c=new dl(new Float32Array(1152).fill(a),3).setUsage(Ei),l=new dl(new Float32Array(1536).fill(1),4).setUsage(Ei);s.setAttribute(`position`,c),s.setAttribute(`color`,l),s.setIndex(o.flatMap((e,t)=>Array.from({length:15},(e,n)=>(t*wP+n)*2).flatMap(e=>[e,e+1,e+2,e+2,e+1,e+3])));let u=new id(s,new pu({color:`#ffffff`,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));u.name=`streaks`,u.frustumCulled=!1,u.visible=!1,u.renderOrder=TP,t.add(u);let d=c.array,f=l.array;for(let e=3;e<f.length;e+=4)f[e]=0;let p=1/0,m=0,h=new au(new K(0,1,0),-a),[g,_,v]=Array.from({length:3},()=>new K),y=new fu,b=(e,t)=>{let n=vP*e.strength*Math.max(0,Math.min(1,e.age/gP,(hP-e.age)/_P)),r=xP*(1-(1-Math.min(1,Math.max(0,e.age/hP)))**2-.5);for(let i=0;i<wP;i++){let a=i/15,o=r+(.5-a)*bP,s=o/CP*Math.PI*2+e.bend,c=Math.sin(s)*SP,l=Math.sin(Math.PI*a),u=(t+i)*2;for(let t of[0,1]){let r=c+(t?-.11:yP)*l;d[(u+t)*3]=e.x+e.dx*o-e.dz*r,d[(u+t)*3+2]=e.z+e.dz*o+e.dx*r,f[(u+t)*4+3]=n*l}}};return{blow(e,t,r,a,s,c){let l=Math.hypot(r,a);if(!(!l||p<mP)&&(c===`sky`?(g.setFromMatrixColumn(n.matrixWorld,0),_.setFromMatrixColumn(n.matrixWorld,1),v.copy(g).multiplyScalar(e*i).addScaledVector(_,-t*i)):v.set(e*i,0,t*i),y.origin.copy(n.position),y.direction.copy(v).sub(n.position).normalize(),y.intersectPlane(h,v))){p=0;for(let e=0;e<dP;e++){let t=o.find(e=>e.age>=hP);if(!t)return;let n=(e-1)*fP,[i,c]=[r/l,a/l],u=e===1?.5:-.3;Object.assign(t,{x:v.x-c*n+i*u,z:v.z+i*n+c*u,dx:i,dz:c,strength:.4+.6*Math.min(1,s),bend:m++*2.4,age:-.09*e})}}},update(e){p+=e;let t=u.visible;u.visible=o.some(e=>e.age<hP),(u.visible||t)&&(o.forEach((t,n)=>{t.age>=hP||(t.age+=e,b(t,n*wP))}),c.needsUpdate=!0,l.needsUpdate=!0)}}}(iK.scene,iK.camera,rK),_K=function(t,n=[],r=e.seas.keyboard){let i=new Map,a=new Map,o=new Map,s=e=>e?.joins.flatMap(e=>a.get(e)??[])??[],c=e=>s(o.get(e.land??-1)).filter(({join:t})=>t?.a.id===e.id||t?.b.id===e.id),l=null,u=(e,t,n,i)=>Math.max(1,u4(r,e,i.map(e=>({x:e.x*n,y:t+e.y*n,z:e.z*n})))),d=(n,r,i,a,o,s)=>{let[c,l]=[mN(r),hN(r.root)],d=new Cs;return d.name=n,d.position.set(i.x*e.spotSpread,a,i.z*e.spotSpread),d.add(r.root),t.add(d),{holder:d,model:r,size:o,box:c,widest:u(d.position,a,o,l),shade:w3(r.root,d.position,o),sinceShade:-e.popSeconds,oldShade:[],phase:s,move:{since:0,from:uN,overshoot:wM,beat:null,sinceBeat:1/0,again:!1,hit:null,idle:1,sinceCheer:1/0},perk:0,perked:0,share:1,joining:null,spot:null,onIsland:!1,work:null,residents:gN(r),sinceRise:0,rising:[],before:null,sinceCross:1/0,back:!1,join:null,shores:[]}},f=({holder:e,model:n})=>{t.remove(e),a8(n.root)},p=({sinceShade:e})=>Math.min(1,Math.max(0,e/sN)),m=e=>[[e.shade,p(e)],...e.oldShade.map(([t,n])=>[t,n*(1-p(e))])],h=(e,t)=>{e.sinceShade>=sN||(e.sinceShade+=t,e.sinceShade<=0||(e6(...m(e)),e.sinceShade>=sN&&(e.oldShade=[])))},g=e=>{let t=i.get(e.id),n=t??d(`spot-${e.id}`,xk(e),e,e.id*cN,e.size,e.id);if(n.shores=[vM(e)],n.spot=e,i.set(e.id,n),!t){x(n.move,uN);return}let r=xk(e),a=mN(r);n.widest=u(n.holder.position,n.holder.position.y,n.size,hN(r.root)),x(n.move,S(n,a)),n.holder.remove(n.model.root),a8(n.model.root),n.oldShade=m(n),n.shade=w3(r.root,n.holder.position,n.size),n.sinceShade=0,n.model=r,n.box=a,n.holder.add(r.root),n.residents=gN(r)},_=()=>[...i.values(),...a.values()],v=()=>_().flatMap(e=>e.before?[e,e.before.view]:[e]),y=t=>t.since<e.popSeconds,b=e=>!y(e)&&e.beat!==`bob`,x=(e,t,n=O(e))=>{e.overshoot=n||t!==uN&&!b(e)?0:wM,e.since=0,e.from=t},S=(e,t=e?.box)=>{if(!e||!t||b(e.move))return dN;let{holder:n,size:r,box:i}=e,{x:a,y:o}=n.scale;return{tall:o/r*(i.tall/t.tall),wide:a/r*(i.wide/t.wide)}},C=({spot:e,join:t},{id:n})=>e?e.id===n:t?.a.id===n||t?.b.id===n,w=e=>v().filter(t=>t.move===e),T=e=>!e.onIsland||!e.move.hit||C(e,e.move.hit)?1:nN,E=(e,t,n=0)=>{e.beat=t,e.sinceBeat=-n,e.again=!1;for(let t of w(e)){for(let e of t.residents)e.late=0;t.share=T(t)}},D=e=>_().filter(({move:t})=>!e.includes(t)&&(t.beat&&t.beat!==`hop`||y(t))).length,O=(...t)=>D(t)>=e.bounce.crowd,k=(t,n=[t])=>D(n)>=e.bounce.cheers||t.since>0&&y(t)?`bob`:`cheer`,A=(t,n,r=0)=>{let i=[...new Set(t.map(e=>e.joining??e.move))],a=[...i,...t.map(e=>e.move)],o=O(...a),s=t.some(e=>e.rising.length||e.work);for(let c of i)if(c.sinceCheer=-r,c.hit=n,!r&&!o&&!s&&b(c)&&c.beat!==`cheer`&&x(c,dN,!1),c.beat){c.again=!0;for(let r of t)(r.joining??r.move)===c&&(!r.onIsland||C(r,n))&&(r.perk=Math.min(tN,r.perk+e.bounce.perk))}else E(c,k(c,a),r)},j=(e,t)=>{if(e.sinceBeat+=t,!e.beat)return;let n=e.sinceBeat-gE[e.beat].seconds-Math.max(0,...w(e).flatMap(e=>e.residents.map(e=>e.late)));n<0||E(e,e.again?e.beat===`hop`?k(e):`bob`:null,-n)},M=e=>{let{joining:t,move:n}=e;!t||n.beat||y(n)||y(t)||t.beat&&t.sinceBeat>.034||(t.idle=Math.min(t.idle,n.idle),e.move=t,e.joining=null,e.onIsland=!0,e.share=T(e))},N=t=>{for(let n of[i.get(t.id)??c(t)].flat()){let t=n.joining??n.move;n.model.cross||t.beat||t.sinceBeat<e.bounce.neighbourRest||O(t)||(t.hit=null,E(t,`hop`))}},P=(e,t,n=0)=>{let r=s(e).filter(e=>e.model.cross&&e.join);if(!r.length)return;let i=({join:e})=>Math.min(_N(t,e.a),_N(t,e.b)),a=r.reduce((e,t)=>i(t)<i(e)?t:e);a.sinceCross<0||aO(a.sinceCross)!==null||(a.sinceCross=-n,a.back=_N(t,a.join.b)<_N(t,a.join.a))},F=e=>[...e.spots.flatMap(e=>i.get(e.id)??[]),...s(e)],ee=({model:e,holder:t,size:n},r)=>{e.root.updateMatrixWorld(!0);let i=new bo().makeScale(n,n,n).setPosition(t.position),a=new Set(e.residents),o=s=>{if(!(a.has(s)||s===e.crosser)){if(s instanceof id){let a=new bo().copy(e.root.matrixWorld).invert().multiply(s.matrixWorld),o=xA(s.geometry,r,i.clone().multiply(a),t.position.y+($-.01)*n);o&&(s.geometry.dispose(),s.geometry=o)}s.children.forEach(o)}};o(e.root)},I=(t,i,s)=>{let{size:c,middle:l,from:u,joins:f,room:p}=bM(i,n,r),m=({x:t,z:n})=>u({x:t/e.spotSpread,z:n/e.spotSpread}),h=F(t),{shore:g}=SM(i,n,r),v=fA(g),y={root:new Cs().add(v),residents:[],voice:null,replaces:!1},x=d(`join-${a.size}`,y,l,-.02-a.size*cN,c,s.id);Object.assign(x,{join:i,onIsland:!0,shores:CM(i,n,r)}),x.move.since=1/0,a.set(i,x),o.set(t.id,t);let S=u(s),{move:C}=x;C.hit=s,E(C,O(C,...h.map(e=>e.move))||h.some(e=>!b(e.move))?`bob`:`cheer`),C.sinceCheer=0;for(let e of h){if(e.work=null,e.model.cross||(e.joining=C,M(e),e.move!==C))continue;let t=m(e.holder.position);for(let n of e.residents){let{x:r,z:i}=n.body.position;n.late=_A({x:t.x+r*e.size/c,z:t.z+i*e.size/c},S)}}P(t,s,oN);let w=({holder:e})=>e.position.y-x.holder.position.y,T=(e,t)=>{let n=m(e.holder.position),r=e.size/c;return t.map(t=>new K(n.x+t.x*r,t.y*r+w(e),n.z+t.z*r))},D=yA(v,S),k=vA(g,S);D(0),x.model.update=e=>{x.sinceRise>=k||(x.sinceRise+=e,D(x.sinceRise))},x.work=(function*(){let a=h.flatMap(e=>(e.model.streams??[]).map(t=>({v:e,own:t,now:{...t,path:T(e,t.path),halves:t.halves.map(t=>t*e.size/c),lake:t.lake*e.size/c}}))),o=n.filter(e=>!t.spots.includes(e)).map(e=>({...u(e),r:TS(4)*e.size/c})),s={shore:g,standing:h.map(e=>({...m(e.holder.position),model:e.model.root,size:e.size/c})),old:h.filter(e=>!e.model.cross).flatMap(e=>e.shores.map(t=>({...m(t),r:t.r/c,lift:e.join?.kind===`island`?0:w(e)}))),arches:f.filter(e=>e.kind===`link`).flatMap(e=>{let t=yM(e,n,r),{water:i,middle:a,half:o}=fO(t.span,t.others,t.room),[s,l]=[t.size/c,u(t.middle)];return i?[{middle:{x:l.x+a.x*s,z:l.z+a.z*s},half:{x:o.x*s,z:o.z*s}}]:[]}),springs:h.flatMap((e,t)=>e.spot?.character===`wild`?[{on:t,path:T(e,mk(e.spot.variant))}]:[]),streams:a.map(({now:e})=>e),places:o,others:[...o,..._().filter(e=>e!==x&&!h.includes(e)).flatMap(e=>e.shores.map(e=>({...m(e),r:e.r/c})))],room:p,seed:i.a.variant};do yield;while(x.sinceRise<k||h.some(e=>e.rising.length));let{chart:l,plans:d}=yield*cM(s);yield;for(let e of h){let t=e.join?.kind===`island`&&e.model.root.getObjectByName(`ground`);t&&a8(t.removeFromParent()),ee(e,e=>mC(lA(g,m(e)))*c+x.holder.position.y),yield}let v=d.map(e=>dM(s,e));for(let{v:e,own:t,now:n}of a)d.some(({old:e})=>e===n)&&(e.model.streams=e.model.streams?.filter(e=>e!==t),a8(t.drawn.removeFromParent()));for(let{stream:e}of v)y.root.add(e.drawn);y.streams=v.filter((e,t)=>d[t].course).map(e=>e.stream),y.update=e=>v.forEach(t=>t.update(e)),yield;let b=gM(s,l,[...s.streams,...v.map(e=>e.stream)]);if(!b)return;x.shade=w3(b,x.holder.position,c),x.sinceShade=-e.popSeconds,y.root.add(b);let S=0,C=t=>{S+=t,b.scale.y=TM(Math.min(S,e.popSeconds),0)};C(0),y.update=t=>{v.forEach(e=>e.update(t)),S<e.popSeconds&&C(t)}})()},te=(t,s,l)=>{let{a:p,b:h}=s,{size:g,middle:_,span:v,others:y,room:x}=yM(s,n,r),C=Ck(s,v,y,x),w=d(`join-${a.size}`,C,_,-.02-a.size*cN,g,p.id);w.move.since=1/0,w.join=s,w.shores=CM(s,n,r),a.set(s,w),o.set(t.id,t);let T=({x:e,z:t})=>{let n=(e*v.x+t*v.z)/(v.x**2+v.z**2);return Math.min(1,Math.max(-1,l===h?-n:n))},D=t=>Math.max(0,(T(t.position)+iN)/1.55)*e.joinSpreadSeconds,k=[l,l===p?h:p].map(e=>i.get(e.id)),[j,M]=k.map(e=>S(e));w.rising=C.root.children.filter(e=>e!==C.crosser).map(e=>{let t=T(e.position),n=!C.replaces||Math.abs(t)<=iN?uN:t<0?j:M,r=e.position.y>0,{x:i,y:a,z:o}=e.position,s=w.holder.position,c=u({x:s.x+i*g,z:s.z+o*g},s.y+a*g,g,hN(e));return{piece:e,size:e.scale.x,from:n,widest:c,stands:r,far:n!==uN&&t>0,late:D(e)+(r&&n===uN?aN:0)}});let N=Math.min(...w.rising.flatMap(e=>e.far?e.late:[])),ee=!O(w.move)&&k.every(e=>!e||b(e.move));E(w.move,ee?`cheer`:`bob`,rN),w.move.sinceCheer=-.2;for(let e of w.residents)e.late=D(e.body);for(let e of[p,h]){let t=i.get(e.id);t&&C.replaces&&(w.oldShade.push(...m(t)),t.sinceShade=1/0,e!==l&&N<1/0?w.before={view:t,until:N}:f(t),i.delete(e.id))}let I=i.get(l.id)??c(l).find(e=>e!==w&&!e.model.cross);I&&A([I],l);for(let n of F(t))n!==w&&n!==I&&!n.model.cross&&A([n],l,e.joinSpreadSeconds);ne(w),P(t,l,oN)},ne=e=>{e.before&&e.sinceRise>=e.before.until&&(f(e.before.view),e.before=null);for(let{piece:t,size:n,from:r,widest:i,late:a,far:o,stands:s}of e.rising){let c=e.sinceRise-a;if(t.visible=c>=0||r!==uN&&!(o&&e.before),s&&r===uN)t.scale.setScalar(n*TM(c));else{let{tall:e,wide:a}=fN(r,c);pN(t,n,{tall:e,wide:Math.min(i,Math.max(1,a))})}}e.sinceRise>oN&&(e.rising=[])};return{standing:()=>v().map(e=>e.holder),shores:()=>l??=_().flatMap(e=>e.shores),leavingFrom(t){let n=c(t).find(e=>e.model.runway);if(!n)return{x:t.x*e.spotSpread,z:t.z*e.spotSpread};let{x:r,z:i}=n.model.runway;return{x:n.holder.position.x+r*n.size,z:n.holder.position.z+i*n.size}},react(e){let{spot:t}=e;if(e.kind!==`cheered`&&(l=null),e.kind===`grew`&&g(t),e.kind===`joined`&&(e.join.kind===`island`?I:te)(e.land,e.join,t),e.kind===`cheered`){let n=i.get(t.id),r=e.land?F(e.land):n?[n]:[];A(r.filter(e=>!e.model.cross),t),e.land&&P(e.land,t),e.beside.forEach(N)}return(i.get(t.id)??c(t)[0])?.model.voice??null},update(t,n,r){let i=v();for(let e of new Set(i.map(e=>e.move))){e.since+=t,e.sinceCheer+=t,j(e,t);let n=e.beat!==null&&e.sinceBeat>=0;e.idle=Math.min(1,Math.max(0,e.idle+(n?-1:1)*t/EM))}for(let a of i){a.joining&&M(a);let{move:i}=a,o=fN(i.from,i.since,i.overshoot),s=lN(i.beat===`bob`?hE(i.sinceBeat):1),c=a.rising.length?1:a.widest;if(pN(a.holder,a.size,{tall:o.tall*s.tall,wide:a.onIsland?1:Math.min(c,o.wide*s.wide)}),r&&a.model.feel){let{x:t,z:n}=r(a.holder.position.x/e.oceanRadius,a.holder.position.z/e.oceanRadius);a.model.feel(Math.hypot(t,n))}a.model.update?.(t,i.sinceCheer),h(a,t),a.sinceCross+=t;let l=aO(a.sinceCross);a.model.cross?.(l!==null&&a.back?1-l:l),a.rising.length&&(a.sinceRise+=t,ne(a));for(let e=0;a.work&&e<Math.ceil(t*60-.01);e++)a.work.next().done&&(a.work=null);let u=!a.rising.length;a.perk=u?Math.max(0,a.perk-tN*t/e.bounce.perkSeconds):0,a.perked+=(a.perk-a.perked)*(1-Math.exp(-t*eN)),a.residents.forEach(({body:e,y:t,turn:r,size:o,late:s},c)=>{let l=dE(n,a.phase+c*.7),d=i.beat&&gE[i.beat].pose(i.sinceBeat-s);e.position.y=t+l.y*i.idle+(d?.y??0)*a.share,e.rotation.y=r+l.turn*i.idle,u&&e.scale.setScalar(o*(1+a.perked))})}}}}(iK.scene,oK.spots,rK),vK=function(t){let n=new Float32Array(800),r=new Float32Array(800),i=0,a=(e,t,i,a)=>{r[e]+=((t-n[e])*T6-r[e]*E6)*a,r[e+1]+=((i-n[e+1])*T6-r[e+1]*E6)*a;let o=Math.min(1,eb/(Math.sqrt(r[e]*r[e]+r[e+1]*r[e+1])||1));for(let t=e;t<e+2;t++)r[t]*=o,n[t]+=r[t]*a,ab[t]=bg.toHalfFloat(n[t])};return{leanAt(e,t){let[r,i]=[sb(e),sb(t)],[a,o]=[Math.floor(r),Math.floor(i)],s=e=>{let t=t=>n[(t*S6+a)*2+e]*(a+1-r)+n[(t*S6+a+1)*2+e]*(r-a);return t(o)*(o+1-i)+t(o+1)*(i-o)};return{x:s(0),z:s(1)}},update(r){let o=Math.min(r,w6);i+=o;for(let r=0;r<n.length;r+=2){let n=ob(r/2%S6),s=ob(Math.floor(r/2/S6)),c=t(n/e.oceanRadius,s/e.oceanRadius),l=tb*Math.sin(i*rb[0].speed+n*rb[0].x+s*rb[0].z),u=tb*Math.sin(i*rb[1].speed+n*rb[1].x+s*rb[1].z),d=Math.sqrt(c.x*c.x+c.z*c.z),f=cb(d)/(d||1)+l+u,p=(l-u)*nb;a(r,c.x*f-c.z*p,c.z*f+c.x*p,o)}ib.needsUpdate=!0}}}(sK.at),yK=function(t,n){let{dropsEvery:r,ringRoom:i,ringEvery:a,drops:o,fewDrops:s,dabSpeed:c}=e.splashes,l=oS(new tm(1,.055,6,36).rotateX(Math.PI/2),n),u=oS(e8(.16),n*o);for(let e of[l,u])e.count=0,e.frustumCulled=!1,t.add(e);let d=[],f=[],p=[],m=0,h=new Ss,[g,_,v]=[new J(`#ffffff`),new J(g7),new J];l.setColorAt(0,g);let y=()=>{f.forEach((e,t)=>{let n=1-(e.age/rS)**3,r=e.r+e.age*iS;h.position.set(e.x,aS*n,e.z),h.scale.set(r,n,r),h.updateMatrix(),l.setMatrixAt(t,h.matrix),l.setColorAt(t,v.lerpColors(g,_,e.age/rS))}),l.count=f.length,l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0},b=()=>{let e=0;for(let t of d){let n=1-t.age/tS;for(let r=0;r<t.drops;r++){let i=t.turn+r/t.drops*t.arc,a=t.from+t.age*(1.5+r%3*.5)*t.speed,o=(4.2+r%4*.7)*t.speed;h.position.set(t.x+Math.cos(i)*a,.2+o*t.age-nS*t.age**2/2,t.z+Math.sin(i)*a),h.scale.setScalar(n),h.updateMatrix(),u.setMatrixAt(e++,h.matrix)}}u.count=e,u.instanceMatrix.needsUpdate=!0},x=e=>{d.length>=n&&d.shift(),d.push({...e,age:0})},S=(e,t,n=.3)=>x({x:e,z:t,turn:.9+.4*Math.sin(m++*2.4),drops:s,arc:2.8,from:n,speed:c});return{splash(e,t){d.some(n=>n.x===e&&n.z===t&&n.age>0&&n.age<r)||x({x:e,z:t,turn:e+t,drops:d.length?s:o,arc:Math.PI*2,from:.9,speed:1})},dab:S,ring(e,t,r=.3,a=!1){if(p.some(n=>Math.hypot(n.x-e,n.z-t)<i)){a&&S(e,t,r);return}f.length>=n&&f.shift();let o={x:e,z:t,r,age:0};f.push(o),p.push(o)},update(e){if(p.length||l.count){for(let t of p)t.age+=e;p=p.filter(e=>e.age<a),f=f.filter(e=>e.age<rS),y()}if(d.length||u.count){for(let t of d)t.age+=e;d=d.filter(e=>e.age<tS),b()}},activeCount:()=>d.length+f.length}}(iK.scene,e.maxEffects),bK=function(t,{sea:n,heightAt:r=()=>0,windAt:i=()=>({x:0,z:0}),clock:a=()=>performance.now(),toysGiveWay:o=()=>!0,heard:s=()=>{},limit:c=e.visitors}={}){let l=n&&n.wide!==n.deep?SH(n):xH,u={birds:e.visitorSeconds.birds,plane:e.visitorSeconds.plane,flock:e.flockSeconds},d={birds:vR(c.most),boat:oL(c.most),plane:dz(c.most),ducks:xL(c.most),flock:SR(l.many)},f=Object.values(d).flatMap(e=>e.parts);t.add(...f);let p=[],m=1/0,h=!1,g=[],_=[],v={land:[],reach:1},y=1/0,b=null;for(let e of Object.values(CL))eH(e,{x:0,z:0},1,1,[{x:0,z:0,r:1.5}]);let x={birds:-1,boat:-1,plane:-1,ducks:-1,flock:-1},S=e=>e.route(Math.min(1,e.age/e.seconds)),C=e=>CL[e.kind].bodies.map(({behind:t})=>e.route(gF((e.age-t)/e.seconds,0,1))),w=e=>[...p,...g].filter(t=>t.kind===e).length,T=()=>m<c.restSeconds,E=()=>T()||p.length+g.length+ +!!b>=c.most,D=e=>p.filter(hH).filter(t=>t!==e).map(_H),O=(e,t)=>{let n=e=>{let{x:n,z:r}=S(e);return Math.hypot(n-t.x,r-t.z)},r=p.filter(t=>t.kind===e),i=r.length?r:p.filter(t=>hH(t)===mH(e)),a=(i.length?i:p).filter(e=>e.sinceAnswer>dH);if(!a.length)return;let o=a.reduce((e,t)=>n(t)<n(e)?t:e);o.sinceAnswer=0,s(o.kind===`flock`?`birds`:o.kind)},k=e=>{let t=p.filter(t=>t.kind===e).map(e=>e.look),n=Array.from({length:pH[e]},(t,n)=>(x[e]+1+n)%pH[e]);return x[e]=n.find(e=>!t.includes(e))??n[0]},A=(e,t)=>{let n=mH(e)?CL[e].bodies.map(iR):[];p.push({kind:e,...t,sincePlanned:0,look:k(e),age:0,clock:0,sinceAnswer:1/0,floats:n,rides:n.map(e=>e.ride)}),s(e)},j=(e,t,n,r)=>{if(b&&e!==`flock`)return!1;let i=p.filter(e=>!hH(e)).map(e=>({...e,behind:d[e.kind].behind})),a=u[e],o=l[e](t,n,r).find(t=>yz({...t,seconds:a,age:0,behind:d[e].behind},i));return o&&A(e,{...o,seconds:a,timetable:null}),!!o},M=t=>y<e.visitorWaits.calm&&t<e.visitorWaits.most,N=()=>{let[e]=g;if(!e||M(e.since))return;let{kind:t,from:r,size:i,reach:o,land:s}=e;if(!mH(t)){g.shift(),j(t,r,i,o)||O(t,r);return}e.search??=EV(CL[t],r,i,o,s,D,n);let c=a()+gH;do{let{done:n,value:a}=e.search.next();if(n){g.shift(),a&&F(t,a)?A(t,a):l.instead&&j(`birds`,r,i,o)||O(t,r);return}}while(a()<c)},P=(e=0)=>p.filter(hH).flatMap(t=>yH(t,e)),F=(e,t)=>!l.instead||o(n=>[...P(n),...yH({kind:e,...t,age:0,sincePlanned:0},n)],t.seconds),ee=()=>{for(;_.length;){let e=_.shift(),t=_H(e);if(!p.includes(e)||!rH(t,v.land))continue;let r=C(e);return Object.assign(e,cH(CL[e.kind],t,v.reach,v.land,D(e),n),{sincePlanned:0}),C(e).forEach((t,n)=>e.floats[n].shifted(t.y-r[n].y)),!0}return!1},I=t=>{if(!b)return!1;b.left-=t;let n=!T()&&p.length<c.most&&y>=e.flockWaits.calm&&j(`flock`,b.from,b.reach,b.reach);return(n||b.left<=0)&&(b=null),n};return{count:w,where:e=>p.filter(t=>t.kind===e).map(S),hulls:P,send(e,t,n,r,i=[]){if(!E()){if(mH(e)||M(0))return g.push({kind:e,since:0,from:t,size:n,reach:r,land:i,search:null}),`sent`;if(j(e,t,n,r))return`sent`}return O(e,t),`answered`},flock(t,n){g.length=0,p=p.filter(e=>e.age>fH),b={from:t,reach:n,left:e.flockWaits.most},I(0)||O(`flock`,t)},landRose(e,t){for(let t of g)Object.assign(t,{land:e,search:null});v={land:e,reach:t},_=p.filter(hH),y=0},update(e){y+=e,m+=e;for(let t of g)t.since+=e;ee()||N(),I(e);let t=p.length>0;for(let t of p)t.clock+=e,t.sincePlanned+=e,t.age=t.timetable?aB(t,t.sincePlanned):t.age+e,t.sinceAnswer+=e,hH(t)&&C(t).forEach((n,a)=>t.floats[a].update(e,n,CL[t.kind].bodies[a].within*t.size,r,i));if(p=p.filter(e=>e.age<e.seconds+Math.max(...d[e.kind].behind)),t&&!p.length&&(m=0),p.length||h){h=p.length>0;for(let e of f)e.count=0;for(let e of p)d[e.kind].draw(e);for(let e of f)e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}}}}(iK.scene,{sea:rK,heightAt:lK.heightAt,windAt:sK.at,toysGiveWay:cK.toysGiveWay,heard:e=>e===`flock`?SK.flock():SK.visit(e)}),xK=function(){let t=[],n=-1/0;return{press(r,i){if(t=[...t.filter(t=>i-t.at<=e.palmSeconds),{place:r,at:i}],t.length<e.palmKeys||i-n<e.palmGapSeconds)return null;n=i;let a=e=>t.reduce((t,n)=>t+e(n.place),0)/t.length;return{u:a(e=>e.u),v:a(e=>e.v)}}}}(),SK=function(t=()=>new AudioContext,n=Math.floor(Math.random()*2**32),r=h){let i=null,a,o,s=!1,c=ue(n),l=null,u=!1,d=[],f=new Map,p=[],m,g,y=null,b=()=>s?0:e.masterVolume,x=()=>{let n=t();a=n.createGain(),a.gain.value=b(),a.connect(n.destination),o=n.createDynamicsCompressor(),o.threshold.value=-20,o.knee.value=12,o.ratio.value=16,o.attack.value=.003,o.release.value=.2,o.connect(a);let r=e=>{let t=n.createBuffer(1,e.length,n.sampleRate);return t.getChannelData(0).set(e),t};m=r(he(ct*n.sampleRate)),g=r(ge(e.clouds.rainSeconds*n.sampleRate,n.sampleRate)),i=n},S=async e=>{l||u||(u=!0,l=await r(e).catch(()=>null),u=!1)},C=async e=>{e.state!==`running`&&await e.resume()},w=e=>(p=p.filter(t=>t>e.currentTime-1)).length,T=e=>d=d.filter(t=>t.ends>e.currentTime),E=e=>T(e).filter(t=>t.kind===`note`&&t.matters>e.currentTime).length,D=(t,n,r=e.callGapSeconds)=>t.currentTime-(f.get(n)??-1/0)<r||E(t)>=e.maxVoices||w(t)>e.calmNotes&&t.currentTime-Math.max(-1/0,...f.values())<e.mashingCallGapSeconds?!1:(f.set(n,t.currentTime),!0),O=e=>d.filter(t=>t.starts<=e&&t.ends>e),k=(e,t)=>{e.out.gain.setTargetAtTime(0,t,z),e.ends=t},A=e=>{for(let t of e)t.out.disconnect();d=d.filter(t=>!e.includes(t))},j=(t,n,r,{after:i=0,matters:a=r,midi:s}={})=>{T(t);let c=t.currentTime+i,l=e=>e.matters<=c?-1:_e.indexOf(e.kind),u=O(c).sort((e,t)=>l(e)-l(t)),f=u.length+1-e.maxVoices;u.forEach((e,t)=>{(t<f||s!==void 0&&e.midi!==void 0&&v(e.midi,s))&&k(e,c)});let p=t.createGain();p.connect(o),d.push({kind:n,out:p,starts:c,matters:c+a,ends:c+r,midi:s});for(let n of d.filter(e=>e.starts>t.currentTime))O(n.starts).length>e.maxVoices&&A([n]);return p},M=(e,t,n,r,i,a)=>{let o=e.createOscillator();return t.length>1&&o.setPeriodicWave(e.createPeriodicWave(new Float32Array(t.length+1),Float32Array.of(0,...t))),o.frequency.setValueAtTime(n,i),o.connect(r),o.start(i),o.stop(i+a),o},N=(e,t,n,r,i,{after:a=0,starts:o=xe[n],rings:s=_[n]}={})=>{let{recorded:c,madeUp:u,overtones:d,left:f}=be[n],p=e.currentTime+a,m=p+s*.75,h=s*1.25,g=e.createGain(),v=i*(l?c:u);if(g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(v,p+o),l||g.gain.exponentialRampToValueAtTime(v*f,m),g.gain.setTargetAtTime(0,m,s*.1),g.connect(t),!l)return void M(e,d,mt(r),g,p,h);let y=l[n].reduce((e,t)=>Math.abs(t.midi-r)<Math.abs(e.midi-r)?t:e),b=e.createBufferSource();b.buffer=y.buffer,b.playbackRate.value=2**((r-y.midi)/12),b.connect(g),b.start(p,y.from),b.stop(p+h)},P=(e,{from:t,sings:n,overtones:r,mouth:i,wobble:a,volume:o},s=0)=>{let l=e.currentTime+s,u=n.at(-1)[0],d=j(e,`extra`,s+u+.1),f=e.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(o,l+lt),f.gain.setValueAtTime(o,l+u*.6),f.gain.linearRampToValueAtTime(1e-4,l+u),f.connect(d);let p=e.createBiquadFilter();p.type=`lowpass`,p.Q.value=2,p.frequency.setValueAtTime(i[0],l),p.frequency.linearRampToValueAtTime(i[1],l+u*.35),p.frequency.linearRampToValueAtTime(i[0],l+u);let m=e.createGain();if(m.connect(p),p.connect(f),a){let t=e.createGain();t.gain.value=a[1]/2,m.gain.value=1-a[1]/2,M(e,[1],a[0],t,l,u),t.connect(m.gain)}let h=c.climb(t,3,e.currentTime),[g,..._]=n.map(([e,t,n])=>({at:e,hz:mt(h[t]+n)})),v=M(e,r,g.hz,m,l,u);for(let{at:e,hz:t}of _)v.frequency.linearRampToValueAtTime(t,l+e)},F=(e,{from:t,apart:n,swell:r,ring:i,volume:a})=>{let o=c.climb(t,4,e.currentTime,!0),s=j(e,`extra`,o.length*n+i);o.forEach((t,o)=>N(e,s,`vibraphone`,t,a,{after:o*n,starts:r,rings:i}))},ee=(e,t,n,r=0)=>{let i=e.createBufferSource();return i.buffer=t,i.connect(n),i.start(e.currentTime+r),i},I=(e,t)=>{let n=e.createBiquadFilter();return n.type=`lowpass`,n.Q.value=.5,n.frequency.setValueAtTime(t,e.currentTime),n},te=(e,{seconds:t,rise:n,fall:r,mouth:i,volume:a},o=0)=>{let s=e.currentTime+o,c=e.createGain();c.gain.setValueAtTime(1e-4,e.currentTime),c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(a,s+n),c.gain.setValueAtTime(a,s+t-r),c.gain.linearRampToValueAtTime(1e-4,s+t),c.connect(j(e,`extra`,o+t));let l=I(e,i[0]);l.frequency.setValueAtTime(i[0],s),l.frequency.linearRampToValueAtTime(i[1],s+t*.4),l.frequency.linearRampToValueAtTime(i[0],s+t),l.connect(c),ee(e,m,l,o).stop(s+t)},ne=e=>{let t=e.createGain();t.gain.setValueAtTime(0,e.currentTime),t.connect(o);let n=I(e,st);return n.connect(t),ee(e,m,n).loop=!0,{out:t,filter:n,listens:0,volume:0}};return{async unlock(){try{i||x(),S(i),await C(i)}catch{}},wake:()=>void(i&&C(i).catch(()=>{})),pause:()=>void i?.suspend(),setMuted(e){s=e,i&&(a.gain.value=b())},poke(t,n,r=!1){if(!i)return;p.push(i.currentTime);let a=Math.min(1,e.calmNotes/w(i))*(r?e.gentleNote:1),o=i.currentTime;A(d.filter(e=>e.starts>o));for(let{instrument:r,midi:s,after:l,share:u}of c.press(t,o)){let t=r===`vibraphone`;if(!t&&O(o+l).filter(e=>e.kind!==`along`&&e.matters>o+l).length>=e.maxVoices)continue;let c=Se+(xe[r]-Se)*a,d=j(i,t?`note`:`along`,_[r],{after:l,matters:t?ye:void 0,midi:s}),f=ve*u*a**Ce;N(i,d,r,s,f,{after:l,starts:c}),t&&n>1&&N(i,d,r,s+12,f*R*(n-1),{after:l,starts:c})}},call(e){i&&D(i,e)&&P(i,ut[e])},visit(e){let t=ft[e];i&&t&&D(i,e)&&P(i,t,dt)},flock(){i&&D(i,`flock`)&&P(i,pt,dt)},bell(){if(!i||!D(i,`bell`))return;let{from:e,volume:t,below:n,ring:r}=V,[a]=c.climb(e,1,i.currentTime),o=j(i,`extra`,r);N(i,o,`vibraphone`,a,t,{rings:r}),N(i,o,`vibraphone`,a-12,t*n,{rings:r})},join(){i&&D(i,`join`)&&F(i,we)},weather(e){if(!i)return;y??=ne(i);let t=i.currentTime;if(t<y.listens)return;y.listens=t+it;let n=Math.min(1,Math.max(0,e)),r=nt*(.6+.4*n)*(1-Math.min(1,w(i)/rt));y.out.gain.setTargetAtTime(r,t,r<y.volume?at:ot),y.filter.frequency.setTargetAtTime(st+200*n,t,ot),y.volume=r},rain(){let t=e.clouds.rainSeconds;if(!i||!D(i,`rain`,t))return;let n=j(i,`extra`,t),r=i.createGain();r.gain.value=tt,r.connect(n),ee(i,g,r).playbackRate.value=2**(c.key/12)},puff(){i&&D(i,`puff`,Te.seconds)&&te(i,Te)},overflow(){i&&D(i,`overflow`,et+Ee.seconds)&&(F(i,B),te(i,Ee,et))},activeVoices:()=>i?O(i.currentTime).length:0}}(),CK=function(t){let n=e.detail,r=0,i=0,a=n.slowest,o=0,s=!1,c=n.settleSeconds,l=0,u=0,d=0,f=e=>{r=e,c=n.settleSeconds,l=0,t(r)};return{get level(){return r},frame(e){if(e>n.pauseSeconds)return;if(c>0){c-=e;return}if(u+=e,d++,u<n.judgeSeconds)return;let t=d/u;t>=n.slowest&&(a=n.slowest),r===0&&(o=t);let p=t<a;l=p?0:l+u,u=0,d=0,p?(s&&(i=r+1),s=!1,r<CH?f(r+1):t<o*n.helps&&(a=t*n.nearly,i=0,f(0))):(s=!1,r>i&&l>=n.tryAfterSeconds&&(f(r-1),s=!0))}}}(t=>{iK.setSharpness(t>0?e.detail.sharpness:1),uK.show(t<2),cK.ripples.setCells(t>2?e.ripples.fewCells:e.ripples.cells),lK.setCoarse(t>2)}),wK=function(e,t){if(!new URLSearchParams(t).has(`speed`))return()=>{};let n=document.createElement(`div`);n.style.cssText=`position:fixed;left:max(8px,env(safe-area-inset-left));bottom:8px;z-index:5;pointer-events:none;font:14px system-ui,sans-serif;color:#1d4a63`,e.append(n);let r=0,i=0;return(e,t)=>{r+=e,i++,r<tU||(n.textContent=`${Math.round(i/r)} fps, detail ${t}`,r=0,i=0)}}(document.body,location.search),TK=1.2,EK=.5;function eq(t){if(t.kind!==`poke`)return;let n=oK.poke(t.place),{x:r,z:i,r:a}=cK.press(t.place,n);lK.pressed(r*e.oceanRadius,i*e.oceanRadius);let o=n[0].kind===`splashed`;yK.ring(r*e.oceanRadius,i*e.oceanRadius,a*e.oceanRadius,!o&&cK.isOpen(r,i,0)),pK.reveal(r*e.oceanRadius,0,i*e.oceanRadius,EK),SK.poke(t.place,n[0].spot.stage,o);for(let t of n){if(t.kind===`splashed`){yK.dab(r*e.oceanRadius,i*e.oceanRadius,a*e.oceanRadius);continue}for(let{x:n,z:r}of t.kind===`joined`?[t.join.a,t.join.b]:[t.spot])pK.reveal(n*e.spotSpread,TK,r*e.spotSpread);let n=_K.react(t);if(yK.splash(t.spot.x*e.spotSpread,t.spot.z*e.spotSpread),t.kind===`joined`){let{a:n,b:r}=t.join;yK.splash((n.x+r.x)/2*e.spotSpread,(n.z+r.z)/2*e.spotSpread),SK.join()}if(t.kind===`cheered`){let e=uH(t.spot,t.land),n=_K.leavingFrom(t.spot);pK.reveal(n.x,TK,n.z),bK.send(e,n,t.spot.size,1,_K.shores())}else bK.landRose(_K.shores(),1);n&&SK.call(n),t.kind!==`grew`&&t.spot.character===`home`&&SK.bell()}let{seen:s}=t.place;fK.rain([{x:r,z:i},...n.map(e=>f4(e.spot))],s&&pK.touched(...iK.onScreen(s.x,s.y)))?.answer===`rained`&&SK.rain();let c=xK.press(t.place,performance.now()/1e3);if(c){let{x:t,z:n}=i7(c,rK);bK.flock({x:t*e.spotSpread,z:n*e.spotSpread},1);let r=f4({x:t,z:n});sK.puff(r.x,r.z),SK.puff()}}var tq=(e,t)=>{let n=iK.pointedAt(e,t,_K.standing());return{...o7(n,rK),at:n,seen:{x:e,y:t}}},nq=new Map;function rq(t,n=``){let r=cK.swipe(t),i=e.oceanRadius;if(r&&lK.wake(t.x*i,t.z*i,t.dx*i,t.dz*i,r),t.over===`sea`)return;let a=Math.min(1,t.speed/e.swipe.fullSpeed);sK.follow(t.dx,t.dz,a),fK.slide(t.dx,t.dz,a,nq.get(n)),gK.blow(t.x,t.z,t.dx,t.dz,a,t.over)}var iq=function(t){let n=new Map;return{start(e,t,r,i,a){n.set(e,{x:t,z:r,over:i,seconds:a})},move(r,i,a,o,s){let c=n.get(r);if(!c)return;let[l,u]=[i-c.x,a-c.z];if(o===c.over){let n=Math.hypot(l,u);if(n<e.swipe.step)return;t({x:i,z:a,dx:l,dz:u,speed:n/Math.max(s-c.seconds,.001),over:o},r)}n.set(r,{x:i,z:a,over:o,seconds:s})},end(e){n.delete(e)}}}(rq),aq=function(t){let{sweepKeys:n,sweepLeast:r,sweepMost:i,sweepTravel:a,sweepSteady:o,sweepNarrow:s}=e.swipe,c=[];return{key(e,l,u){c.push({x:e,z:l,seconds:u}),c=c.filter(e=>u-e.seconds<=i);let d=u-c[0].seconds;if(d<r||new Set(c.map(e=>`${e.x},${e.z}`)).size<n)return;let f=e=>c.reduce((t,n)=>t+e(n),0)/c.length,[p,m,h]=[f(e=>e.x),f(e=>e.z),f(e=>e.seconds)],g=f(e=>(e.seconds-h)**2),_=f(e=>(e.x-p)*(e.seconds-h))/g,v=f(e=>(e.z-m)*(e.seconds-h))/g,y=Math.hypot(_,v);if(y*d<a)return;let b=y*y*g,x=f(e=>(((e.x-p)*_+(e.z-m)*v)/y)**2),S=f(e=>(e.x-p)**2+(e.z-m)**2);b<x*o||b<S*s||(c=[],t({x:e,z:l,dx:_*d,dz:v*d,speed:y,over:`both`}))}}}(rq);function oq(e){if(eq(e),e.kind!==`poke`)return;let{x:t,z:n}=f4(i7(e.place,rK));aq.key(t,n,performance.now()/1e3)}function sq(e,t,n,r,i){if(e!==`move`&&nq.delete(t),e===`end`)return iq.end(t);let a=e===`start`&&pK.touched(...iK.onScreen(n,r));a&&nq.set(t,a);let o=iK.swipedAt(n,r,nq.has(t));iq[e](t,o.x,o.z,o.over,i)}var cq=null;async function lq(){if(cq)return;dq.hide(),document.body.classList.add(`playing`);let e=[St(window,oq),Ct(nK,tq,eq,sq),function(e){let t=e=>e.preventDefault();return e.addEventListener(`wheel`,t,{passive:!1}),e.addEventListener(`contextmenu`,t),e.addEventListener(`gesturestart`,t),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`contextmenu`,t),e.removeEventListener(`gesturestart`,t)}}(window),eU(window,uq),TH(window,SK.wake)];cq=()=>e.forEach(e=>e()),await Promise.all([wH(document.documentElement),SK.unlock()])}function uq(){cq?.(),cq=null,SK.pause(),document.body.classList.remove(`playing`),dq.show()}var dq=function(e,{onStart:t,onMute:n}){let r=document.createElement(`main`);r.id=`start`,r.innerHTML=`
    <h1>Splashland</h1>
    <button type="button">Start</button>
    <label><input type="checkbox" role="switch" checked /> Sound</label>
    <p>Hold Esc to leave</p>
  `,e.append(r);let i=r.querySelector(`button`),a=r.querySelector(`input`);i.addEventListener(`click`,t),a.addEventListener(`change`,()=>n(!a.checked));let o=!1;return i.addEventListener(`click`,()=>o=!0),{show(){r.hidden=!1,o||i.focus()},hide(){i.blur(),r.hidden=!0}}}(document.body,{onStart:()=>void lq(),onMute:e=>SK.setMuted(e)});dq.show(),function(e){let t=()=>{document.fullscreenElement||e()};return document.addEventListener(`fullscreenchange`,t),()=>document.removeEventListener(`fullscreenchange`,t)}(uq);var fq=0;window.addEventListener(`pointermove`,()=>{document.body.classList.remove(`pointer-idle`),clearTimeout(fq),fq=window.setTimeout(()=>document.body.classList.add(`pointer-idle`),e.pointerHideSeconds*1e3)}),iK.onFrame((e,t,n)=>{sK.update(e);let r=sK.at(0,0);SK.weather(Math.hypot(r.x,r.z)),fK.update(e,sK.at),pK.update(e,bK.where(`plane`)),mK.update(e),gK.update(e),hK.update(e,fK.clouds.some(e=>e.raining)),cK.update(e,bK.hulls),lK.update(e,t),uK.update(e),dK.update(e),vK.update(e),_K.update(e,t,sK.at),yK.update(e),bK.update(e),CK.frame(n),wK(n,CK.level)}),iK.start();