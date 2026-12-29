// Tout le son est synthétisé : bruitages, voix de légumes et musique. Aucun fichier audio.
const SND=(()=>{let c,out,mus,fx,noise,on=true,musOn=true,seq=null,nt=0,st=0,busy=0,pub=false;const last={};
function init(ctx){c=ctx;const k=c.createDynamicsCompressor();k.threshold.value=-12;k.ratio.value=12;k.attack.value=.003;k.release.value=.18;out=c.createGain();out.gain.value=.72;k.connect(out).connect(c.destination);fx=c.createGain();fx.gain.value=2.7;mus=c.createGain();mus.gain.value=.34;fx.connect(k);mus.connect(k);
 noise=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
function wake(){if(!c){try{init(new(window.AudioContext||window.webkitAudioContext)())}catch{return}}if(c.state==='suspended'&&!pub)c.resume?.().catch(()=>{})}
const env=(t,d,v,a=.004)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);return g};
const to=(g,p,bus=fx)=>{if(p&&c.createStereoPanner){const s=c.createStereoPanner();s.pan.value=Math.max(-.8,Math.min(.8,p));g.connect(s).connect(bus)}else g.connect(bus)};
const run=(o,t,d)=>{busy++;o.onended=()=>busy--;o.start(t);o.stop(t+d+.03)};
function tone(w,f0,f1,d,v,t=0,p=0,bus=fx,a){t+=c.currentTime;const o=c.createOscillator(),g=env(t,d,v,a);o.type=w;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+d);o.connect(g);to(g,p,bus);run(o,t,d)}
function hiss(ft,f0,f1,q,d,v,t=0,p=0,bus=fx,a){t+=c.currentTime;const o=c.createBufferSource(),b=c.createBiquadFilter(),g=env(t,d,v,a);o.buffer=noise;o.loop=true;b.type=ft;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);o.connect(b).connect(g);to(g,p,bus);run(o,t,d)}
// Voix : une source riche passée dans deux formants, ce qui donne de vraies voyelles
const VO={a:[850,1300],e:[480,1950],i:[300,2500],o:[450,850],u:[330,720],w:[640,1650]};
function say(f,syl,v=.3,t=0,p=0,o={}){let x=t+c.currentTime;for(const s of syl){const d=(o.d||.13)*(s===s.toUpperCase()?2.6:1),[a,b]=VO[s.toLowerCase()],n=f*(.92+Math.random()*.16),q=c.createOscillator(),g=env(x,d,v,.012);q.type=o.w||'sawtooth';q.frequency.setValueAtTime(n*(o.from||1.15),x);q.frequency.exponentialRampToValueAtTime(n*(o.to||.9),x+d);
 if(o.vib){const l=c.createOscillator(),m=c.createGain();l.frequency.value=o.vib;m.gain.value=n*.07;l.connect(m).connect(q.frequency);l.start(x);l.stop(x+d)}
 for(const[h,k]of[[a,1],[b,.55]]){const l=c.createBiquadFilter(),m=c.createGain();l.type='bandpass';l.frequency.value=h*(f>500?1.25:1);l.Q.value=5;m.gain.value=k*3.4;q.connect(l).connect(m).connect(g)}to(g,p);run(q,x,d);x+=d*.82}}
const PI={bcoc:95,btau:110,bher:140,bmag:170,car:430,poi:680,pat:135,oig:340,bro:85,pim:720,mai:260,cha:230,lap:760,arc:850,coc:170,gro:190,her:520,tau:270,mag:440,roi:120,epo:72};
const cry=(t,s,p,v=.26,o={})=>t==='coc'?(hiss('bandpass',900,350,3,.2,.3,0,p),say(210,'wi',.26,.03,p,{to:1.7})):say(PI[t]||400,s,v,0,p,{vib:t==='oig'||t==='epo'?9:0,...o});
const any=a=>a[Math.random()*a.length|0];
const F={
put:(t,p)=>{tone('sine',260,520,.09,.3,0,p);hiss('lowpass',900,200,1,.08,.25,0,p);if(Math.random()<.35)cry(t,any(['o','e','a']),p,.15,{to:1.3})},
no:()=>{tone('triangle',240,120,.14,.3);tone('triangle',190,95,.16,.25,.09)},click:()=>tone('sine',700,900,.05,.18),
hit:(t,p)=>{hiss('bandpass',1500+Math.random()*900,500,1.2,.07,.42,0,p);tone('sine',170,70,.09,.4,0,p)},
clang:(t,p)=>{const f=1500+Math.random()*700;for(const k of[1,1.48,2.13,2.9])tone('triangle',f*k,f*k*.985,.22/k+.05,.2/k,0,p);hiss('highpass',4000,3000,1,.04,.16,0,p)},
heavy:(t,p)=>{tone('sine',120,34,.3,.7,0,p);hiss('lowpass',900,120,1,.22,.5,0,p)},
veg:(t,p)=>{hiss('lowpass',2400,260,3,.16,.42,0,p);hiss('bandpass',700,250,4,.14,.3,.05,p);cry(t,any(['aO','wa','Ea','oU','A']),p,.3,{from:1.4,to:.6})},
rab:(t,p)=>{tone('sine',500,1500,.09,.14,0,p);cry(t,any(['iI','wI','ie','aI']),p,.22,{from:.9,to:1.7,d:.09})},
boss:(t,p)=>{for(let i=0;i<4;i++)say(120-i*14,'O',.16,i*.22,p,{to:.6});tone('sine',90,25,1.4,.35,.3);hiss('lowpass',1200,60,1,1.4,.35,.3)},
bow:(t,p)=>{tone('triangle',620,150,.09,.3,0,p);hiss('bandpass',2600,900,2,.12,.25,0,p)},
pop:(t,p)=>{for(let i=0;i<7;i++){const d=Math.random()*.2;tone('sine',500+Math.random()*900,180,.035,.24,d,p);hiss('highpass',2500,2000,1,.02,.16,d,p)}},
magic:(t,p)=>{[0,4,7,11,16].forEach((n,i)=>tone('sine',780*2**(n/12),780*2**(n/12)*1.01,.2,.12,i*.045,p));hiss('highpass',6000,9000,1,.3,.05,0,p)},
fire:(t,p)=>{hiss('lowpass',3200,90,1,.55,.75,0,p);tone('sine',150,32,.4,.75,0,p);hiss('highpass',3000,1200,1,.12,.25,0,p)},
boom:(t,p)=>{hiss('lowpass',2600,60,1,1.1,.95,0,p);tone('sine',120,24,.8,.95,0,p);for(let i=0;i<6;i++)hiss('bandpass',900+Math.random()*900,300,4,.1,.28,.12+Math.random()*.4,p*(Math.random()*2-1))},
fall:()=>tone('sine',1700,320,.8,.17),
grab:(t,p)=>cry(t,any(['o','eE','w']),p,.2,{to:1.6}),
fling:(t,p)=>{tone('sine',380,1500,.42,.2,0,p);hiss('bandpass',700,2600,2,.35,.18,0,p);cry(t,any(['wiII','aAA','uIi','oAA']),p,.34,{from:.8,to:1.5,d:.11})},
land:(t,p)=>{tone('sine',210,45,.2,.75,0,p);tone('triangle',900,170,.16,.24,0,p);hiss('lowpass',1500,150,1,.18,.5,0,p)},
ciel:()=>{tone('sine',1700,520,1,.09)},
ting:()=>{for(const[f,d,v]of[[2637,.9,.13],[3951,1.1,.09],[5587,.7,.05],[7040,.4,.03]])tone('sine',f,f,d,v);tone('sine',5274,5274,.6,.05,.09)},
strike:()=>{for(let i=0;i<7;i++){tone('triangle',700+Math.random()*900,400,.09,.17,i*.028);hiss('bandpass',1500,900,3,.05,.22,i*.03)}F.coin();tone('square',784,784,.12,.07,.2);tone('square',1175,1175,.3,.07,.32)},
coin:(t,p)=>{tone('sine',1319,1319,.07,.17,0,p);tone('sine',1976,1976,.22,.17,.06,p);tone('sine',3951,3951,.12,.04,.06,p)},
ripe:(t,p)=>{tone('sine',660,660,.1,.2,0,p);tone('sine',990,990,.18,.18,.08,p)},
giant:(t,p)=>{[0,4,7,12].forEach((n,i)=>tone('triangle',523*2**(n/12),523*2**(n/12),.22,.2,i*.05,p));tone('sine',90,150,.3,.5,0,p);cry(t,'OA',p,.25,{to:1.3})},
flam:(t,p)=>{hiss('bandpass',900,2200,.8,.22,.14,0,p)},
rot:(t,p)=>{hiss('lowpass',900,120,5,.35,.4,0,p);tone('sawtooth',210,60,.4,.12,0,p);cry(t,'U',p,.2,{to:.5})},
perf:(t,p)=>{[0,7,12,19,24].forEach((n,i)=>{tone('triangle',660*2**(n/12),660*2**(n/12),.28,.24,i*.035,p);tone('sine',1320*2**(n/12),1320*2**(n/12),.3,.08,i*.035,p)});hiss('highpass',5000,9000,1,.35,.12,0,p)},
// Série de lancers réussis : une gamme qui monte d'une note à chaque fois.
ser:(n,p)=>{const b=[0,2,4,5,7,9,11,12,14,16,17,19][Math.min(11,Math.max(0,n-1))];[0,4,7,12].forEach((k,i)=>{const f=440*2**((b+k)/12);tone('triangle',f,f,.26,.26,i*.045,p);tone('sine',f*2,f*2,.3,.09,i*.045,p)});if(n>2)hiss('highpass',5000,9000,1,.35,.1,0,p)},
i_car:(t,p)=>{tone('triangle',900,140,.08,.45,0,p);for(let i=0;i<4;i++)tone('triangle',190,175,.05,.26-i*.05,.07+i*.055,p);hiss('lowpass',1800,300,1,.07,.35,0,p)},
i_poi:(t,p)=>{for(let i=0;i<8;i++)tone('sine',900+Math.random()*700,500,.045,.2,i*.045+Math.random()*.02,p)},
i_pat:(t,p)=>{tone('sine',150,32,.38,.95,0,p);hiss('lowpass',1100,90,1,.3,.7,0,p)},
i_oig:(t,p)=>{hiss('bandpass',2600,700,1.5,.7,.4,0,p);cry('oig','uI',p,.2,{to:.7})},
i_bro:(t,p)=>{tone('sine',95,24,.8,1,0,p);tone('triangle',392,380,.9,.2,0,p);tone('triangle',587,575,.8,.12,0,p);hiss('lowpass',700,60,1,.5,.6,0,p)},
i_pim:()=>{},
i_mai:(t,p)=>F.pop(t,p),
i_cha:(t,p)=>{[0,4,7,12,16].forEach((n,i)=>tone('sine',523*2**(n/12),523*2**(n/12),.35,.17,i*.06,p))},
warn:()=>{for(let i=0;i<3;i++){tone('square',520,520,.11,.09,i*.2);tone('square',390,390,.11,.09,i*.2+.1)}},
up:()=>[0,4,7,12,16].forEach((n,i)=>{tone('triangle',392*2**(n/12),392*2**(n/12),.18,.2,i*.07);tone('sine',784*2**(n/12),784*2**(n/12),.2,.08,i*.07)}),
horn:()=>{for(const[f,t,d]of[[147,0,.4],[220,.34,1]])for(const k of[1,1.005,1.5,2])say(f*k,d>.5?'O':'o',.12,t,0,{from:.97,to:1,d:d>.5?.38:.34})},
cheer:()=>{for(let i=0;i<9;i++)say(any([430,340,680,140,250]),any(['eAA','oUI','wAE']),.12,Math.random()*.25,Math.random()*1.2-.6,{to:1.2,d:.16})},
win:()=>{const m=[[0,0],[0,.14],[0,.28],[5,.42],[9,.72],[7,.92],[9,1.06],[12,1.3]];for(const[n,t]of m){const f=392*2**(n/12),d=t>1.2?.9:.2;for(const k of[1,.5,1.498])tone('sawtooth',f*k,f*k,d,.07,t);tone('triangle',f,f,d,.16,t)}for(let i=0;i<4;i++)hiss('lowpass',260,90,1,.14,.5,i*.14);F.cheer()},
lose:()=>{[[311,0,.32],[294,.36,.32],[277,.72,.32],[262,1.08,1.2]].forEach(([f,t,d])=>say(f,'W',.36,t,0,{d:d/2.6,from:1,to:d>1?.88:.97,vib:d>1?6:0}));for(let i=0;i<3;i++)say(780,'iai',.05,1.7+i*.22,.4,{to:1.3})}};
const GAP={hit:.045,clang:.07,veg:.07,rab:.06,bow:.05,coin:.06,pop:.08,heavy:.1};
function play(k,t,x=0){if(!on||pub||!c||c.state==='closed')return;const n=c.currentTime;if(n-(last[k]??-1)<(GAP[k]||.03)||busy>70)return;last[k]=n;try{F[k](t,x/14)}catch{}}
// Musique : petite danse médiévale en ré dorien, au luth et au tambourin
const ME=[62,65,69,67, 65,64,62,60, 62,64,65,69, 67,0,69,0, 72,71,69,67, 69,65,62,64, 65,64,60,64, 62,0,62,0, 74,72,69,72, 71,67,64,67, 69,67,65,64, 65,69,67,0, 65,67,69,65, 64,60,64,67, 65,64,62,60, 62,0,0,0],BA=[38,45,41,43, 36,43,38,38, 38,43,41,36, 38,36,38,38];
const hz=m=>440*2**((m-69)/12);function pluck(m,t,v){const f=hz(m),d=.42;tone('triangle',f,f,d,v,t,-.15,mus,.003);tone('sine',f*2,f*2,d*.5,v*.4,t,.15,mus,.002);tone('sawtooth',f,f,.05,v*.25,t,0,mus,.002)}
function tickMus(){if(!c||!seq||c.state!=='running')return;if(nt<c.currentTime)nt=c.currentTime+.06;const b=seq==='war',sp=b?.172:.232;while(nt<c.currentTime+.45){const t=nt-c.currentTime,i=st%64,m=ME[i];if(m){pluck(m,t,.3);if(b&&i%2===0)pluck(m+12,t,.09)}if(i%4===0){const r=BA[i/4|0];pluck(r+12,t,.26);tone('sine',hz(r),hz(r),sp*3.4,.3,t,0,mus,.02)}
 if(i%4===0||(b&&i%4===2)){tone('sine',130,55,.16,.5,t,0,mus);hiss('lowpass',500,150,1,.08,.22,t,0,mus)}if(i%4===2||(b&&i%2))hiss('highpass',5200,4500,1,.045,b?.15:.1,t,.3,mus);nt+=sp*(i%2?.92:1.08);st++}}
if(typeof window!=='undefined'){setInterval(tickMus,120);for(const e of['pointerdown','keydown'])addEventListener(e,wake,true);document.addEventListener('visibilitychange',()=>{if(c)document.hidden||pub?c.suspend():c.resume()})}
return{init,play,wake,pub(v){pub=v;if(c)(v||document.hidden?c.suspend():c.resume()).catch(()=>{})},get muet(){return pub},keys:Object.keys(F),music(m){if(!musOn)m=null;if(m!==seq){seq=m;st=0;nt=0}},set(a,b){on=a;musOn=b;if(!b)seq=null},duck(v){if(c)mus.gain.setTargetAtTime(v?.12:.34,c.currentTime,.1)},_tick:tickMus,_step(m){seq=m}}})();
