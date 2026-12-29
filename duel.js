// Duel de potagers : règles du mode en temps réel, sans affichage. On plante, ça pousse, on lance ; la clôture dit qui gagne.
const AR={T:150,L:10,W:10,inc:.6,x:[-5.6,0,5.6],pz:14,at:[0,4.5,12,17],m:[.92,1,1.13,.5],sc:[.72,1,1.5,.8],v:.9,f:3.5};
const AMOD={...BASE,rs:.62};
// c = eau, n = soldats par graine, g = lenteur de pousse
const CARD={car:{c:2,n:3,g:.8},poi:{c:3,n:3,g:1},pat:{c:3,n:1,g:1},oig:{c:3,n:1,g:.9},bro:{c:5,n:1,g:1.2},pim:{c:2,n:2,g:.9},mai:{c:4,n:1,g:1.1},cha:{c:2,n:1,g:.9},
lap:{c:2,n:3,g:.8},arc:{c:3,n:3,g:1},gro:{c:3,n:1,g:1},her:{c:3,n:1,g:1},coc:{c:3,n:1,g:.9},tau:{c:3,n:1,g:1},mag:{c:4,n:1,g:1.1}};
const PWR={car:0.76,poi:0.94,pat:0.81,oig:0.75,bro:0.9,pim:1.23,mai:1.58,cha:0.99,lap:0.79,arc:0.97,gro:0.81,her:0.98,coc:1.14,tau:1.22,mag:1.09};
// Effets d'atterrissage. r = rayon, d = dégâts, kb = poussée, s = durée du contrôle, h = soin.
// PF : réglage de force des formes dans le Duel, trouvé par simulation.
const PF={bro1:1.03,bro2:0.74,car1:1.09,car2:0.79,cha1:1.18,cha2:0.94,mai1:1.18,mai2:0.6,oig1:1.02,oig2:1.41,pat1:1.06,pat2:0.87,pim1:1.46,pim2:0.58,poi1:0.96,poi2:1.01};
const IMP={car:{r:1.5,d:34,kb:2},poi:{r:1.6,d:5,kb:1,s:.8},pat:{r:2.8,d:14,kb:17},oig:{r:2.6,d:4,kb:1,s:2},bro:{r:3.2,d:26,kb:3,s:1.1},pim:{r:3,f:.35},mai:{r:2.6,d:15,kb:3,n:6},cha:{r:3.2,h:75}};
// Selon le stade [pousse, mûr, géant, pourri] : r = rayon, p = puissance et durée. IMC = « Pile à point ! ».
const IMS={r:[.85,1,1.2,.5],p:[.8,1,1.2,.2]},IMC={r:1.15,p:1.25},PERF={a:-.15,b:.65};
const perfect=p=>{const e=p.a-AR.at[2]*CARD[p.t].g;return e>=PERF.a&&e<=PERF.b};
const reach=(t,q,c)=>IMP[t]?IMP[t].r*IMS.r[q]*(c?IMC.r:1):0;
for(const t of FORMS){const b=U[t].f0;CARD[t]=CARD[b];IMP[t]=IMP[b];PWR[t]=(PF[t]||1)*PWR[b]}
function impact(w,u){const T=bt(u.t),I=IMP[u.t],c=u.crit,R=reach(u.t,u.q,c),p=IMS.p[u.q]*(c?IMC.p:1),pw=u.pw*p;u.fly=null;u.y=0;u.vx=u.vz=0;const E=w.u.filter(v=>v.s!==u.s&&!v.dead&&!v.dig&&!v.fly&&Math.hypot(v.x-u.x,v.z-u.z)<R+v.k.r*.5),far=v=>Math.hypot(v.x-u.x,v.z-u.z),hit=(v,d,kb)=>hurt(w,u,v,d,kb,v.x-u.x+.01,v.z-u.z);
 w.ev.push({e:'imp',u,R,q:u.q,c,n:E.length});
 if(T==='car'){const v=E.sort((a,b)=>far(a)-far(b))[0];if(v)hit(v,I.d*pw+(v.k.arm||0),I.kb);u.stun=u.stick=.35}
 else if(T==='poi'||T==='bro')for(const v of E){hit(v,I.d*pw,I.kb);const s=I.s*p*(v.k.m>4?.6:1);v.stun=Math.max(v.stun||0,s);v.trip=T==='poi'}
 else if(T==='pat')for(const v of E)hit(v,I.d*pw,I.kb*Math.sqrt(p));
 else if(T==='oig'){for(const v of E)hit(v,I.d*pw,I.kb);(w.fx??=[]).push({k:'oig',s:u.s,x:u.x,z:u.z,r:R,t:I.s*p})}
 else if(T==='mai')(w.fx??=[]).push({k:'mai',u,s:u.s,x:u.x,z:u.z,r:R,n:Math.max(1,Math.round(I.n*(u.q===3?.2:p))),t:9,nx:0,pw:u.pw});
 else if(T==='cha'){for(const v of w.u)if(v.s===u.s&&v!==u&&!v.dead&&!v.fly&&far(v)<R)v.hp=Math.min(v.mx,v.hp+I.h*p)}
 else if(T==='pim'){if(u.k.bomb){u.pw*=p;blast(w,u,u.x,u.z,R)}else for(const v of E)hit(v,45*pw,9);w.D.F+=(u.s===1?-1:1)*I.f*p}
 w.ev.push({e:'land',u,n:T==='cha'||T==='oig'?0:T==='car'?Math.min(1,E.length):E.length})}
function effects(w,dt){if(!w.fx)return;w.fx=w.fx.filter(f=>{f.t-=dt;if(f.k==='oig'){for(const v of w.u)if(v.s!==f.s&&!v.dead&&!v.fly&&Math.hypot(v.x-f.x,v.z-f.z)<f.r)v.slow=.3;return f.t>0}
 if((f.nx-=dt)<=0){f.nx=.17;f.n--;const a=Math.random()*6.283,q=Math.sqrt(Math.random())*f.r,x=f.x+Math.cos(a)*q,z=f.z+Math.sin(a)*q;w.ev.push({e:'pop',x,z});for(const v of w.u)if(v.s!==f.s&&!v.dead&&!v.dig&&!v.fly&&Math.hypot(v.x-x,v.z-z)<1.35+v.k.r)hurt(w,f.u,v,IMP.mai.d*f.pw,IMP.mai.kb,v.x-x+.01,v.z-z)}return f.n>0})}
const stage=p=>{const a=p.a/CARD[p.t].g;return a<AR.at[1]?0:a<AR.at[2]?1:a<AR.at[3]?2:3};
function arena(d1,d2,lieu=0){const w=world([]);w.D={lieu,cu:{t:CUI.t0,on:false,x:0,d:1,n:0,av:false},F:0,win:0,pr:[0,0,0],s:[0,d1,d2].map(d=>d&&{w:5,p:[null,null,null],d,st:{n:0,rot:0,yg:0,big:0,full:0}})};return w}
function plant(w,s,t){const d=w.D.s[s],c=CARD[t].c,i=[1,0,2].find(i=>!d.p[i]);if(i===undefined||d.w<c)return-1;d.w-=c;d.p[i]={t,a:0,o:0};return i}
// Endroit conseillé : les tireurs restent derrière la clôture, les autres tombent devant.
function spot(w,s,t){const g=s===1?1:-1,F=w.D.F,e=w.u.filter(u=>u.s!==s&&!u.dead&&!u.dig&&(u.z-F)*g>-4),k=U[t],b=k.shot||k.heal;if(bt(t)==='cha'){const a=w.u.filter(u=>u.s===s&&!u.dead&&!u.fly);if(a.length){const m=a.reduce((a,u)=>u.mx-u.hp>a.mx-a.hp?u:a);return[m.x,m.z]}}if(!e.length)return[0,F+g*(b?4:1)];const R=IMP[t]&&bt(t)!=='car'&&!b?IMP[t].r:0,near=v=>R?e.reduce((n,u)=>n+(Math.hypot(u.x-v.x,u.z-v.z)<R?u.val||.4:0),0):0;let m=e[0],bs=-99;for(const v of e){const k=near(v)*2+v.z*g*(R?.15:1);if(k>bs){bs=k;m=v}}return[m.x,b?F+g*4.5:m.z]}
function harvest(w,s,i,x,z){const d=w.D.s[s],p=d.p[i];if(!p)return 0;const g=s===1?1:-1,cr=perfect(p),q=cr?2:stage(p),c=CARD[p.t],m=AR.m[q]*(PWR[p.t]||1);d.p[i]=null;d.st.n++;if(cr)d.st.pf=(d.st.pf||0)+1;d.st[['yg','x','big','rot'][q]]++;x=Math.max(-7.6,Math.min(7.6,x));z=g*Math.max(w.D.F*g-2.6,Math.min(10.6,z*g));
 for(let j=0;j<c.n;j++){const o=j-(c.n-1)/2,u=unit(p.t,AR.x[i]+o*.6,g*AR.pz);u.s=s;u.sc=AR.sc[q];u.hp=u.mx*=m;u.pw*=m;u.val=c.c/c.n*m*m;u.big=q===2;u.q=q;u.crit=cr;w.u.push(u);fling(w,u,Math.max(-8,Math.min(8,x+o*1.3)),z+g*Math.abs(o)*.5);if(cr)u.fly.T*=.6}return 1}
// Pièges des arènes. Ils traitent les deux camps exactement pareil. 1 : la Cuisine et sa cuillère. 2 : le Terrier et ses deux trous.
const CUI={t0:14,p:19,av:1.8,v:11,f:13},TROU=[[-4.6,3.2],[4.6,-3.2]];
function piege(w,dt){const D=w.D,c=D.cu;if(D.lieu===1){if(!c.on){c.t-=dt;if(!c.av&&c.t<=CUI.av){c.av=true;w.ev.push({e:'cuiA',d:c.d})}if(c.t<=0){c.on=true;c.av=false;c.n++;c.x=-13*c.d;w.ev.push({e:'cui'})}return}
  c.x+=c.d*CUI.v*dt;for(const u of w.u){if(u.dead||u.fly||u.dig||u.cui===c.n||Math.abs(u.x-c.x)>.5+u.k.r)continue;u.cui=c.n;const f=CUI.f/Math.sqrt(u.k.m);u.vx=c.d*f;u.vy=Math.min(5,f*.5);u.y=Math.max(u.y,.05);u.trip=u.stick=0;u.stun=Math.max(u.stun||0,.6);w.ev.push({e:'cuiT',u})}
  if(Math.abs(c.x)>13.5){c.on=false;c.d*=-1;c.t=CUI.p}}
 else if(D.lieu===2)for(const u of w.u){u.tr=(u.tr||0)-dt;if(u.dead||u.fly||u.dig||u.tr>0||u.y>.6)continue;const i=TROU.findIndex(([x,z])=>Math.hypot(u.x-x,u.z-z)<1.25);if(i<0)continue;const[x,z]=TROU[1-i];w.ev.push({e:'trou',u,x0:u.x,z0:u.z,x,z});u.x=x+(Math.random()-.5);u.z=z+(Math.random()-.5);u.y=.1;u.vy=8;u.vx=0;u.vz=u.s===1?-4:4;u.stun=u.stick=0;u.tg=null;u.tr=7}}
function arenaStep(w,dt){const D=w.D,F0=D.F;for(const s of[1,2]){const d=D.s[s];d.w=Math.min(AR.W,d.w+AR.inc*(w.t>AR.T-30?2:1)*dt);if(d.w>=AR.W)d.st.full+=dt;d.p.forEach((p,i)=>{if(!p)return;const a=stage(p);p.a+=dt;const b=stage(p);if(a!==b)w.ev.push({e:'stage',s,i,q:b,t:p.t})})}
 effects(w,dt);piege(w,dt);step(w,dt);const P=[0,0,0];for(const u of w.u){if(u.dead)continue;u.x=Math.max(-8.3,Math.min(8.3,u.x));const g=u.s===1?1:-1;if(u.fly||u.dig||u.stun>0)continue;if(!u.tg&&u.y<=0&&(u.z-D.F)*g>-1.4){u.z-=g*u.k.v*dt;u.mv=u.k.v;u.h=u.s===1?Math.PI:0}if((u.z-D.F)*g<3.2)P[u.s]+=u.val||.4}
 D.pr=P;const k=(P[2]-P[1])/(P[1]+P[2]+AR.f);D.F+=k*AR.v*(1-.5*Math.max(0,D.F*Math.sign(k))/AR.L)*dt;
 if(!D.win){if(Math.abs(D.F)>=AR.L)D.win=D.F<0?1:2;else if(w.t>=AR.T)D.win=Math.abs(D.F)<.4?3:D.F<0?1:2}return D.F-F0}
// Adversaire : mêmes règles, même eau. Seule l'adresse q (0 à 1) change : réflexes, patience, visée.
function think(w,s,q,dt){const D=w.D,d=D.s[s],g=s===1?1:-1;d.th=(d.th??1.2)-dt;if(d.th>0)return;d.th=(2.6-2.2*q)*(.7+Math.random()*.6);const o=3-s,bad=D.F*g>3.5||D.pr[o]>D.pr[s]*1.5+2;
 for(let i=0;i<3;i++){const p=d.p[i];if(!p)continue;const a=stage(p);p.want??=d.pol??(Math.random()<q?(CARD[p.t].n>1?1:2):[0,0,1,1,3][Math.random()*5|0]);let n=p.want;if(d.pol===undefined&&bad&&Math.random()<q)n=D.F*g>5?0:n;if(d.pol===undefined&&q>.6&&Math.abs(D.F)>6)n=Math.min(n,1);if(D.F*g>6.5&&q>.3)n=0;if(a>=n){let[x,z]=spot(w,s,p.t);const e=(1-q)*6;x+=(Math.random()-.5)*e;z+=(Math.random()-.5)*e;return harvest(w,s,i,x,z)}}
 const c=d.d.filter(t=>CARD[t].c<=d.w);if(!c.length||!d.p.includes(null))return;const front=w.u.filter(u=>u.s===s&&!u.dead&&!u.k.shot).length;let b=c[0],bs=-9;for(const t of c){const k=U[t],v=Math.random()+q*((k.shot||k.heal)?(front>2?.45:-.5):0)+q*((bad&&CARD[t].c>3)?-.3:0);if(v>bs){bs=v;b=t}}plant(w,s,b)}
function bout(d1,d2,q1,q2,o={}){MOD=AMOD;const w=arena(d1,d2,o.lieu);if(o.p1!==undefined)w.D.s[1].pol=o.p1;if(o.p2!==undefined)w.D.s[2].pol=o.p2;while(!w.D.win){arenaStep(w,1/25);w.ev.length=0;think(w,1,q1,1/25);think(w,2,q2,1/25)}MOD=BASE;return w}
