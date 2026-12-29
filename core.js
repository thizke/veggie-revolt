// Règles du combat, sans affichage : utilisable par le jeu et par les simulations.
const U={
car:{n:'Carotte',s:1,c:10,hp:92,d:12,cd:.9,rg:1.8,v:2.6,r:.45,m:1,tip:'Lancier. Embroche les cochons de guerre.'},
poi:{n:'Petit pois',s:1,c:12,hp:62,d:19,cd:1.4,rg:11,v:2.1,r:.42,m:.8,shot:1,tip:'Archer. Fragile, à placer derrière.'},
pat:{n:'Patate',s:1,c:35,hp:400,d:19,cd:1.2,rg:1.6,v:1.8,r:.7,m:3,arm:6,tip:'Chevalier. Les flèches rebondissent dessus.'},
oig:{n:'Oignon',s:1,c:25,hp:230,d:9,cd:1,rg:1.4,v:2.3,r:.5,m:1.2,aura:4,tip:'Fait pleurer les lapins : ils ralentissent et frappent moins fort.'},
bro:{n:'Brocoli',s:1,c:60,hp:640,d:32,cd:1.6,rg:2.4,v:1.7,r:.95,m:5,cl:2.4,kb:9,tip:'Géant. Balaie plusieurs lapins à la fois.'},
pim:{n:'Piment',s:1,c:20,hp:75,d:95,cd:.3,rg:1.3,v:4.2,r:.4,m:.8,bomb:2.7,tip:'Fonce et explose au milieu des lapins.'},
mai:{n:'Maïs',s:1,c:45,hp:110,d:30,cd:2.2,rg:13,v:1.6,r:.5,m:1.5,shot:1,sp:1.9,tip:'Artilleur. Son pop-corn éclate et touche tout un groupe.'},
cha:{n:'Champignon',s:1,c:30,hp:150,d:6,cd:1.2,rg:1.4,v:2.2,r:.5,m:1.2,heal:9,tip:'Soigne les légumes proches de lui.'},
lap:{n:'Lapin',s:2,c:10,g:1,tip:'Le fantassin de base.',hp:92,d:12,cd:.9,rg:1.4,v:2.9,r:.45,m:1},
arc:{n:'Archer',s:2,c:12,g:1,tip:'Tire de loin, tombe vite.',hp:58,d:13,cd:1.6,rg:10.5,v:2.2,r:.42,m:.8,shot:1},
coc:{n:'Cochon de guerre',s:2,c:30,g:5,tip:'Charge brutale. C\'est aussi une tirelire !',hp:210,d:18,cd:1.1,rg:1.7,v:5.5,r:.75,m:2.5,charge:3,cav:1},
gro:{n:'Gros lapin',s:2,c:35,g:3,tip:'Armure lourde et grosse hache.',hp:440,d:22,cd:1.4,rg:1.8,v:1.7,r:.8,m:3.5,arm:6},
her:{n:'Hérisson',s:2,c:35,g:3,tip:'Qui s\'y frotte s\'y pique. À abattre de loin.',hp:300,d:14,cd:1.2,rg:1.5,v:2,r:.65,m:2.5,thorn:9},
tau:{n:'Taupe',s:2,c:30,g:3,tip:'Passe sous terre et surgit chez les tireurs.',hp:170,d:20,cd:1,rg:1.5,v:3.4,r:.6,m:1.8,dig:1},
mag:{n:'Lapin magicien',s:2,c:50,g:4,tip:'Sort des lapins de son chapeau.',hp:130,d:9,cd:1.8,rg:9,v:1.6,r:.5,m:1,shot:1,call:5.5},
epo:{n:'Épouvantail',s:2,c:350,g:40,tip:'Le grand méchant du potager.',hp:3000,d:52,cd:1.9,rg:3.4,v:1.3,r:1.5,m:15,cl:3.3,kb:14,arm:6},
roi:{n:'Roi Lapin',s:2,c:250,g:25,tip:'Son marteau fait voler tout le monde.',hp:2300,d:45,cd:1.8,rg:3.2,v:1.4,r:1.6,m:14,cl:3,kb:13,arm:5}};
// Boss de région : un méchant connu, en géant. vs = taille affichée, m0 = modèle utilisé.
const giant=(t,n,o)=>U['b'+t]={...U[t],n,boss:1,m0:t,c:300,g:40,arm:5,...o};
giant('coc','Le Cochon d\'acier',{hp:2300,d:42,r:1.7,m:14,rg:2.6,v:3,cl:2.6,kb:12,vs:2.4,charge:2});
giant('tau','La Mère Taupe',{hp:2400,d:44,r:1.5,m:13,rg:2.6,v:3,cl:2.6,kb:11,vs:2.7});
giant('her','Le Hérisson de feu',{hp:2700,d:36,r:1.6,m:13,rg:2.6,v:1.6,cl:2.6,kb:9,thorn:16,vs:2.6});
giant('mag','Le Grand Magicien',{hp:2100,d:34,r:1.3,m:12,rg:9,v:1.3,sp:2,call:2.6,vs:2.7});
// e : [type, nombre, distance, écart]
const LV=[
{n:'La patrouille',b:110,w:0,a:['car'],e:[['lap',10,6,1.5]],t:'Des lapins ! À vos lances, les carottes !'},
{n:'Pluie de petits pois',b:180,w:0,a:['car','poi'],e:[['lap',10,5,1.5],['lap',7,8,2]],t:'Les petits pois tirent de loin. Gardez-les derrière.'},
{n:'Les archers du terrier',b:160,w:1,a:['car','poi','pat'],e:[['lap',9,5,1.6],['arc',9,11,1.6]],t:'Leurs flèches rebondissent sur les patates.'},
{n:'La charge des cochons',b:230,w:2,a:['car','poi','pat'],e:[['coc',7,8,2.2],['lap',9,5,1.6]],t:'Cochons en vue ! Les lances des carottes les arrêtent net.'},
{n:'Larmes de guerre',b:200,w:2,a:['car','poi','pat','oig'],e:[['lap',12,5,1.3],['gro',3,8,3],['arc',5,12,1.8]],t:'Mettez un oignon au milieu : ils vont pleurer.'},
{n:'Le mur de fourrure',b:270,w:2,a:['car','poi','pat','oig'],e:[['gro',6,5,2.2],['arc',9,11,1.6]],t:'Ils sont gros. Très gros.'},
{n:'La grande invasion',b:380,w:2,a:['car','poi','pat','oig','bro'],e:[['lap',15,4,1.3],['lap',15,6,1.3],['gro',3,8,4],['coc',6,10,3],['arc',9,13,2]],t:'Le brocoli est de sortie. Visez le tas !'},
{n:'Le Roi Lapin',b:340,w:3,a:['car','poi','pat','oig','bro'],e:[['roi',1,9,0],['gro',4,5,3],['arc',8,13,1.8],['coc',4,11,5]],t:'Le voilà. Pour le potager !'},
{n:'Ça pique !',b:230,w:1,a:['car','poi','pat','oig','bro','pim'],e:[['her',7,5,2.4],['lap',12,7,1.4],['arc',6,12,2]],t:'Les hérissons piquent au corps à corps. Envoyez les piments !'},
{n:'Sous nos pieds',b:300,w:1,a:['car','poi','pat','oig','bro','pim','mai'],e:[['tau',8,7,2.2],['gro',4,5,3],['arc',7,12,2]],t:'Des taupes ! Elles visent vos tireurs : gardez-leur une escorte.'},
{n:'Abracadabra',b:290,w:1,a:['car','poi','pat','oig','bro','pim','mai'],e:[['mag',4,12,4],['lap',14,5,1.4],['gro',3,7,4]],t:'Les magiciens sortent des lapins sans fin. Faites vite !'},
{n:'L\'hôpital de campagne',b:380,w:1,a:['car','poi','pat','oig','bro','pim','mai','cha'],e:[['gro',7,5,2.4],['her',4,7,4],['arc',12,12,1.6]],t:'Un champignon derrière la ligne soigne tout le monde.'},
{n:'La cavalerie complète',b:280,w:1,a:['car','poi','pat','oig','bro','pim','mai','cha'],e:[['coc',9,6,2.2],['coc',6,9,3],['lap',12,4,1.5]],t:'Quinze tirelires au galop. À la soupe !'},
{n:'Les deux magiciens et le roi',b:380,w:1,a:['car','poi','pat','oig','bro','pim','mai','cha'],e:[['roi',1,8,0],['mag',2,13,12],['her',6,5,2.8],['tau',4,10,4]],t:'Le roi est revenu. Il est vexé.'},
{n:'Tout le terrier',b:470,w:1,a:['car','poi','pat','oig','bro','pim','mai','cha'],e:[['lap',15,4,1.3],['gro',7,6,2.6],['coc',5,9,4],['arc',10,13,1.9],['tau',5,11,3.6],['mag',2,14,10]],t:'Ils sont tous là. Même les cousins.'},
{n:'L\'Épouvantail',b:510,w:1,a:['car','poi','pat','oig','bro','pim','mai','cha'],e:[['epo',1,9,0],['her',5,5,3.4],['gro',4,7,4.5],['arc',9,13,2],['mag',2,14,12]],t:'Celui que même les corbeaux évitent. Courage !'}];
// Règles spéciales de la bataille du jour. MOD vaut BASE le reste du temps.
const BASE={g:20,kb:1,v:1,fr:7,ex:0,a:1,b:1,rs:1,mud:0,ap:0,gate:0},MODS=[
{n:'Gravité de lune',t:'Tout le monde vole au moindre coup.',m:{g:5,kb:1.7},k:0.58},
{n:'Légumes géants',t:'Trop d\'engrais. Vos légumes sont énormes, les lapins sont nombreux.',m:{a:1.5},k:0.39},
{n:'Lapins de poche',t:'Ils ont rétréci au lavage. Mais il y en a partout.',m:{b:.68},k:0.48},
{n:'Tout explose',t:'Chaque soldat explose en tombant. Gardez vos distances.',m:{ex:1},k:0.54},
{n:'Café pour tous',t:'Double expresso général : tout va deux fois plus vite.',m:{v:1.8},k:0.54},
{n:'Sol savonneux',t:'Quelqu\'un a ciré le potager. Ça glisse.',m:{fr:.9,kb:1.3},k:0.5}];
const GZ=-1;let MOD=BASE,RND=Math.random;
const big=(u,s=1)=>{if(s!==1){u.sc=s;u.hp*=s*s;u.mx*=s*s;u.pw*=s}return u},off=v=>v.dig||v.fly;
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// KX : légumes améliorés par l'arbre (campagne). Vide partout ailleurs.
let KX=null;
function unit(t,x,z,lv=1){const k=KX&&KX[t]||U[t],pw=1+.12*(lv-1);return{t,k,lv,pw,dig:!!k.dig,call:k.call?2:0,s:k.s,x,z,y:0,vx:0,vy:0,vz:0,hp:k.hp*pw,mx:k.hp*pw,cd:Math.random()*.4,tg:null,rt:Math.random()*.3,h:k.s===1?Math.PI:0,a:0,hit:0,ch:!!k.charge,mv:0,ph:Math.random()*6.3,slow:0}}
const foes=l=>l.g?fresh(l.g):l.e.flatMap(([t,n,z,g])=>[...Array(n).keys()].map(i=>unit(t,(i-(n-1)/2)*g,-z-(i%2)*.4)));
const world=u=>({u,sh:[],ev:[],t:0});
function hurt(w,a,b,d,kb,dx,dz){if(b.dead)return;const k=b.k;let q=d;if(k.cav&&a&&(a.k.f0||a.t)==='car')q*=2.5;if(a&&a.slow>0)q*=.6;q=Math.max(q*.3,q-(k.arm||0));b.hp-=q;b.hit=1;if(a&&a.k.vamp&&!a.dead)a.hp=Math.min(a.mx,a.hp+q*a.k.vamp);if(a&&a.k.stn&&k.m<7&&kb>0&&Math.random()<a.k.stn)b.stun=Math.max(b.stun||0,.8);if(b.hp<=0&&!b.dead&&k.life&&!b.re){b.re=1;b.hp=b.mx*k.life;w.ev.push({e:'renait',u:b});return}const l=Math.hypot(dx,dz)||1,f=kb/k.m*MOD.kb;b.vx+=dx/l*f;b.vz+=dz/l*f;if(f>2.5&&b.y<=0)b.vy=Math.min(7,f*.9);
 if(b.hp<=0&&!b.dead){b.dead=true;if(a)a.kl=(a.kl||0)+1;if(MOD.ex){w.ev.push({e:'fire',u:b});for(const v of w.u)if(v!==b&&!v.dead&&!off(v)&&Math.hypot(v.x-b.x,v.z-b.z)<2)hurt(w,a,v,15,4,v.x-b.x+.01,v.z-b.z)}w.ev.push({e:'die',u:b,dx:dx/l,dz:dz/l,f:Math.max(3,Math.min(9,f+3))})}else w.ev.push({e:'hit',u:b,q,a})}
function boom(w,x,z,p=1){w.ev.push({e:'boom',x,z});for(const u of w.u)if(u.s===2&&!u.dead&&!u.dig){const d=Math.hypot(u.x-x,u.z-z);if(d<4)hurt(w,null,u,150*p*(1-d/6),16,u.x-x+.01,u.z-z)}}
function blast(w,u,x,z,R=u.k.bomb){const k=u.k;u.dead=true;w.ev.push({e:'fire',u});for(const v of w.u)if(v.s!==u.s&&!v.dead&&!v.dig){const q=Math.hypot(v.x-x,v.z-z);if(q<R)hurt(w,u,v,k.d*u.pw*(1-q/R*.4),w.D?15:9,v.x-u.x,v.z-u.z)}w.ev.push({e:'die',u,dx:0,dz:0,f:8})}
const TR=k=>1.5+.3*Math.sqrt(k.m);
// Lancer un légume : il retombe sur la cible et écrase ce qui s'y trouve, selon son poids.
function fling(w,u,x,z){const d=Math.hypot(x-u.x,z-u.z);u.held=false;u.fly={x0:u.x,z0:u.z,x,z,t:0,T:.42+d/26,h:2+d*.28};w.ev.push({e:'fling',u})}
function land(w,u){if(w.D&&IMP[u.t])return impact(w,u);const k=u.k,cr=u.crit?IMC:{r:1,p:1},R0=k.bomb||TR(k),n=w.u.filter(v=>v.s!==u.s&&!v.dead&&!v.dig&&Math.hypot(v.x-u.x,v.z-u.z)<R0).length,m=w.u.filter(v=>v.s!==u.s&&!v.dead&&!v.dig).length;u.fly=null;u.y=0;u.vx=u.vz=0;if(k.bomb){u.pw*=.6;blast(w,u,u.x,u.z)}else{const R=TR(k)*cr.r;for(const v of w.u)if(v.s!==u.s&&!v.dead&&!v.dig&&Math.hypot(v.x-u.x,v.z-u.z)<R)hurt(w,u,v,(12+6*k.m)*u.pw*(w.D?u.sc:1)*cr.p,6+k.m,v.x-u.x+.01,v.z-u.z);if(!w.D)u.hp=Math.max(1,u.hp-u.mx*.2)}w.ev.push({e:'land',u,n,m})}
function step(w,dt){w.t+=dt;const L=w.u=w.u.filter(u=>!u.dead);
 for(const o of L)if(o.k.aura)for(const u of L)if(u.s!==o.s&&(u.x-o.x)**2+(u.z-o.z)**2<o.k.aura**2)u.slow=.3;
 for(const o of L)if(o.k.heal)for(const u of L)if(u.s===o.s&&u!==o&&u.hp<u.mx&&(u.x-o.x)**2+(u.z-o.z)**2<16)u.hp=Math.min(u.mx,u.hp+o.k.heal*o.pw*dt);
 w.tx=(w.tx||0)-dt;if(w.tx<0){w.tx=.5;for(const o of L)if(o.k.tox&&!o.dead&&!o.fly)for(const v of L)if(v.s!==o.s&&!v.dead&&!v.dig&&!v.fly&&Math.hypot(v.x-o.x,v.z-o.z)<(o.k.tr||3.4))hurt(w,o,v,o.k.tox*.5*o.pw+(v.k.arm||0)*.7,0,.01,0)}
 for(const u of L){const k=u.k;if(u.dead)continue;if(u.held){u.y=2.4;u.vy=0;u.hit=0;continue}if(u.fly){const f=u.fly;f.t+=dt;const q=Math.min(1,f.t/f.T);u.x=f.x0+(f.x-f.x0)*q;u.z=f.z0+(f.z-f.z0)*q;u.y=Math.sin(q*3.1416)*f.h;if(q>=1)land(w,u);continue}if(k.reg)u.hp=Math.min(u.mx,u.hp+u.mx*k.reg*dt);u.slow-=dt;u.hit=Math.max(0,u.hit-dt*6);u.a=Math.max(0,u.a-dt*3.2);u.cd-=dt*MOD.v*(u.slow>0?.6:1);u.mv=0;
  if(u.y>0||u.vy>0){u.vy-=MOD.g*dt;u.y+=u.vy*dt;if(u.y<=0){u.y=0;u.vy=0}}
  const fr=u.y>0?.6:MOD.fr;u.x+=u.vx*dt;u.z+=u.vz*dt;u.vx-=u.vx*Math.min(1,fr*dt);u.vz-=u.vz*Math.min(1,fr*dt);
  if(k.call&&(u.call-=dt)<0&&!u.dead){u.call=k.call;if(L.filter(v=>v.s===u.s).length<50){const n=unit('lap',u.x+Math.random()*2-1,u.z+(u.s===2?1.4:-1.4));n.vy=6;n.y=.1;L.push(n);w.ev.push({e:'magic',u:n})}}
  if(u.stun>0){u.stun-=dt;continue}
  u.rt-=dt;if(!u.tg||u.tg.dead||u.rt<0){u.rt=.3;let b=1e9;u.tg=null;for(const v of L)if(v.s!==u.s&&!v.dead){if(off(v))continue;let d=(v.x-u.x)**2+(v.z-u.z)**2;if((u.dig||u.k.hunt)&&v.k.shot)d*=.05;if(d<b){b=d;u.tg=v}}}
  const g=u.tg;if(!g||u.dead||u.y>0)continue;const dx=g.x-u.x,dz=g.z-u.z,d=Math.hypot(dx,dz)||.01,rg=k.rg*(k.shot?MOD.rs:1)+(k.shot?0:g.k.r+u.k.r-.6);
  let dh=Math.atan2(dx,dz)-u.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));u.h+=dh*Math.min(1,9*dt);
  if(d>rg){const v=k.v*MOD.v*(u.slow>0?.5:1)*(MOD.mud&&Math.abs(u.z)<MOD.mud&&!u.dig?.45:1);let ex=dx,ez=dz,ed=d;if(MOD.gate&&!u.dig&&(u.z-GZ)*(g.z-GZ)<0&&Math.abs(u.x)>MOD.gate-.8){ex=Math.sign(u.x)*(MOD.gate-1.6)-u.x;ez=GZ+Math.sign(u.z-GZ)*1.1-u.z;ed=Math.hypot(ex,ez)||.01}u.x+=ex/ed*v*dt;u.z+=ez/ed*v*dt;u.mv=v}
  else if(u.dig){u.dig=false;u.cd=.35;u.vy=5;u.y=.1;w.ev.push({e:'slam',u});hurt(w,u,g,15,9,dx,dz)}
  else if(k.bomb)blast(w,u,g.x,g.z);
  else if(u.cd<=0){u.cd=k.cd*(.9+Math.random()*.2);u.a=1;
   if(k.shot){const T=.35+d/16,N=k.multi||1,J=N>1?1.8:.7;for(let n=0;n<N;n++)w.sh.push({s:u.s,a:u,g,x0:u.x,z0:u.z,x:g.x+(Math.random()-.5)*J,z:g.z+(Math.random()-.5)*J,t:-n*.09,T});w.ev.push({e:'shot',u})}
   else{const q=k.d*u.pw*(u.ch?k.charge:1),kb=(k.kb||2)*(u.ch?3:1);u.ch=false;if(k.cl){w.ev.push({e:'slam',u:g});for(const v of L)if(v.s!==u.s&&!v.dead&&!off(v)&&Math.hypot(v.x-g.x,v.z-g.z)<k.cl)hurt(w,u,v,q,kb,v.x-u.x,v.z-u.z)}else{hurt(w,u,g,q,kb,dx,dz);if(g.k.thorn&&!u.dead)hurt(w,null,u,g.k.thorn,2,-dx,-dz)}}}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.dig!==b.dig||a.fly||b.fly||a.held||b.held)continue;const dx=b.x-a.x,dz=b.z-a.z,R=a.k.r+b.k.r,q=dx*dx+dz*dz;if(q<R*R&&q>1e-6){const d=Math.sqrt(q),o=(R-d)*.4/d,M=a.k.m+b.k.m;a.x-=dx*o*b.k.m/M;a.z-=dz*o*b.k.m/M;b.x+=dx*o*a.k.m/M;b.z+=dz*o*a.k.m/M}}
 for(const u of L){u.x=Math.max(-11.5,Math.min(11.5,u.x));u.z=Math.max(-17,Math.min(17,u.z));if(MOD.gate&&!u.fly&&!u.held&&!u.dig){const q=u.z-GZ;if(Math.abs(q)>=.75){u.gs=Math.sign(q);u.gp=false}else if(u.gp||Math.abs(u.x)<MOD.gate-.3){u.gp=true;u.x=Math.max(-MOD.gate+.3,Math.min(MOD.gate-.3,u.x))}else u.z=GZ+(u.gs||Math.sign(q)||1)*.75}}
 if(MOD.ap){w.apn=(w.apn??2.5)-dt;if(w.apn<0&&L.length){w.apn=MOD.ap;const v=L[Math.random()*L.length|0];(w.apl??=[]).push({x:v.x+Math.random()*3-1.5,z:v.z+Math.random()*3-1.5,t:0})}if(w.apl)w.apl=w.apl.filter(a=>{a.t+=dt;if(a.t<.9)return true;w.ev.push({e:'apple',x:a.x,z:a.z});for(const v of L)if(!v.dead&&!off(v)&&Math.hypot(v.x-a.x,v.z-a.z)<1.7+v.k.r)hurt(w,null,v,Math.min(80,v.mx*.35),8,v.x-a.x+.01,v.z-a.z);return false})}
 w.sh=w.sh.filter(p=>{p.t+=dt;if(p.t<p.T)return true;const K=p.a.k;if(K.sp){w.ev.push({e:K.fire?'flam':'pop',x:p.x,z:p.z});for(const v of L)if(v.s!==p.s&&!v.dead&&!v.dig&&Math.hypot(v.x-p.x,v.z-p.z)<K.sp+v.k.r)hurt(w,p.a,v,K.d*p.a.pw,3.5,v.x-p.x+.01,v.z-p.z);return false}let b=null,m=.9;for(const v of L)if(v.s!==p.s&&!v.dead&&!v.dig){const d=Math.hypot(v.x-p.x,v.z-p.z)-v.k.r;if(d<m){m=d;b=v}}if(b)hurt(w,p.a,b,p.a.k.d*p.a.pw,p.a.k.skb||1.2,p.x-p.x0,p.z-p.z0);return false});
}
const alive=(w,s)=>w.u.reduce((n,u)=>n+(u.s===s&&!u.dead),0);

// Formations : répartition du budget par rôle, puis placement. f = distance derrière la ligne de front.
const ROLE={pat:'T',bro:'T',gro:'T',her:'T',car:'M',lap:'M',oig:'S',cha:'S',mag:'S',poi:'R',mai:'R',arc:'R',pim:'F',coc:'F',tau:'F'};
const FORM={mur:{n:'Le mur',d:'Costauds devant, tireurs à l\'abri derrière.',w:{T:4,M:3,S:1.2,R:4,F:.5}},
coin:{n:'Le fer de lance',d:'Une pointe qui perce le centre.',w:{T:3,M:5,S:1,R:1.5,F:2}},
ten:{n:'La tenaille',d:'Deux groupes attaquent par les côtés.',w:{T:3,M:4,S:1,R:3,F:3}},
tor:{n:'La tortue',d:'Un cercle de costauds protège le milieu.',w:{T:6,M:1.5,S:2,R:4,F:.3}},
vag:{n:'Les trois vagues',d:'Les rapides, puis les lourds, puis les tireurs.',w:{T:2,M:5,S:1,R:4,F:3}}};
function formation(f,types,budget,side,max=58,lv=()=>1){const F=FORM[f],sp={T:0,M:0,S:0,R:0,F:0},G={T:[],M:[],S:[],R:[],F:[]};let b=budget,n=0;
 while(n<max){const c=types.filter(t=>ROLE[t]&&U[t].c<=b);if(!c.length)break;const rs=[...new Set(c.map(t=>ROLE[t]))].sort((x,y)=>sp[x]/F.w[x]-sp[y]/F.w[y]),o=c.filter(t=>ROLE[t]===rs[0]),t=o[RND()*o.length|0];sp[rs[0]]+=U[t].c;b-=U[t].c;G[rs[0]].push(t);n++}
 const P=[],line=(l,f0,g=1.7)=>l.forEach((t,i)=>{const r=i/12|0,m=Math.min(12,l.length-r*12);P.push([t,(i%12-(m-1)/2)*g,f0+r*1.6])});
 if(f==='mur'){line(G.T,.8,2);line([...G.M,...G.F],2.6);line(G.S,4.6,3);line(G.R,7)}
 else if(f==='vag'){line([...G.F,...G.M],.8);line([...G.T,...G.S],4.8,2.1);line(G.R,8.4)}
 else if(f==='coin'){[...G.T,...G.M,...G.F,...G.S].forEach((t,i)=>{const l=i/11|0,j=i%11,x=Math.ceil(j/2)*(j%2?1:-1)*1.6;P.push([t,x,.6+Math.abs(x)*.75+l*2])});line(G.R,10.4)}
 else if(f==='ten'){[...G.T,...G.M,...G.F].forEach((t,i)=>{const j=i/2|0;P.push([t,(i%2?1:-1)*(9.6-(j%3)*1.8),.8+(j/3|0)*1.8])});line(G.S,6.5,2.5);line(G.R,8.6,1.5)}
 else{const o=[...G.T,...G.M,...G.F],R=Math.max(3,Math.min(5.4,o.length*1.8/6.28));o.forEach((t,i)=>{const a=i/o.length*6.283+3.14;P.push([t,Math.sin(a)*R*1.25,6+Math.cos(a)*R])});[...G.S,...G.R].forEach((t,i)=>{const q=Math.sqrt(i)*.95,a=i*2.4;P.push([t,Math.sin(a)*q,6+Math.cos(a)*q])})}
 for(let k=0;k<60;k++)for(let i=0;i<P.length;i++){const p=P[i];for(let j=i+1;j<P.length;j++){const q=P[j],dx=q[1]-p[1]||.01,dz=q[2]-p[2],d=Math.hypot(dx,dz)||.01,m=(U[p[0]].r+U[q[0]].r)*1.15;if(d<m){const o=(m-d)/2/d;p[1]-=dx*o;p[2]-=dz*o;q[1]+=dx*o;q[2]+=dz*o}}p[1]=Math.max(-10.6,Math.min(10.6,p[1]));p[2]=Math.max(.2,Math.min(12.2,p[2]))}
 return P.map(([t,x,z])=>unit(t,x,(side===1?1:-1)*(3.1+z),side===1?lv(t):1))}
const fresh=l=>l.map(u=>{const n=big(unit(u.t,u.x,u.z,u.lv),u.sc);n.s=u.s;n.h=u.h;return n});
// Combat éclair sans affichage. Renvoie une note : 1 et plus = victoire.
function quick(a,b){const w=world([...fresh(a),...fresh(b)]),h=b.reduce((n,u)=>n+u.mx,0);let nx=3;while(w.t<110){step(w,1/25);w.ev.length=0;
 if(w.t>nx){nx+=7;const m=w.u.filter(u=>u.s===1&&!u.dead&&!off(u)&&!u.k.shot),e=w.u.filter(u=>u.s===2&&!u.dead&&!u.dig);if(m.length&&e.length){const t=e[Math.random()*e.length|0];fling(w,m[Math.random()*m.length|0],t.x,t.z)}}
 if(!alive(w,2))return 1+alive(w,1)/a.length;if(!alive(w,1))break}return 1-Math.min(1,w.u.reduce((n,u)=>n+(u.s===2&&!u.dead?u.hp:0),0)/h)}
// Bataille du jour : la même pour tout le monde, tirée de la date.
const VEG=Object.keys(U).filter(t=>U[t].s===1),RAB=Object.keys(U).filter(t=>U[t].s===2&&!U[t].boss);
// Chaque jour prête un légume dans sa version Légende (ESSAI, dans forms.js), face à des ennemis contre qui son pouvoir sert vraiment.
// Le tour complet dure 96 jours. NJ : niveau des lapins de chaque jour, réglé par simulation.
const NJ=[10.4,5.9,5.5,6.6,4.9,5,2.8,15.5,11.9,15.7,4,9.1,1.4,11.9,10.5,11.2,6.7,1.4,5.5,8.5,7.8,12.4,-0.1,3.6,4.2,15.3,8.3,6.9,1.9,5,4.9,15.9,11.7,2.6,4.2,4,5.2,18.1,7.6,8.3,5.9,12.4,13.3,9.8,4.7,7.8,2.3,3.5,5.9,8.5,1.8,3,4.7,11.2,5.5,9.3,9.8,16.7,3,7.3,6.4,6.2,9.1,4.2,4.5,7.6,5.7,6.2,3.5,14,3.3,3.1,4.7,28.2,9.8,6.1,2.3,4,0.4,10.9,16.9,7.1,3,3.1,5.2,20.8,5.2,4.9,10.5,14.6,5.7,18.3,3.8,5.7,1.8,4.2];
function daily(d){const q=(d-1)%96;RND=seeded(q*7919+17);const M=MODS[q%MODS.length],f=FORMS[q*5%16],bs=bt(f),no=+f.slice(-1),mx=[...VEG].sort(()=>RND()-.5),a=[bs];
 for(const r of['T','R','MF'])if(!a.some(t=>r.includes(ROLE[t])))a.push(mx.find(t=>r.includes(ROLE[t])));for(const t of mx)if(a.length<5&&!a.includes(t))a.push(t);
 const eb=380+RND()*140|0,ks=Object.keys(FORM),e=formation(ks[RND()*5|0],RAB.filter(t=>!CAPB.includes(t)&&RND()<.2||t==='lap'||ESSAI[f][0].includes(t)),eb*(M.m.b?1.9:M.m.a?1.5:1),2,M.m.b?60:50).map(u=>big(unit(u.t,u.x,u.z,NJ[q]??1),M.m.b)),b=Math.round(23+RND()*8)*10;RND=Math.random;
 const i0=no===1?3:7;return{n:'Bataille du jour',b,a:[bs,...VEG.filter(t=>t!==bs&&a.includes(t))],foe:e,t:M.t+' '+ESSAI[f][1],mod:{...BASE,...M.m},M,f,bs,i0,kx:{[f]:force(bs,[i0+1,i0+2,i0+3],no)}}}
const CAPB=['roi','epo'];
const prize=(i,first)=>(20+5*i)*(first?2:1),bounty=l=>l.g?l.g.reduce((n,u)=>n+loot1(u),0):l.e.reduce((n,[t,c])=>n+U[t].g*c,0);
const UPC=[40,80,140,220,300,390,490,600,720];
// Régions : la première est la campagne d'origine, les autres sont générées, toujours à l'identique.
const ELV=.085;
const REG=[{n:'Le potager',t:'Là où tout a commencé.',c:'#7cbd48',m:{}},
{n:'Le verger',t:'Des pommes tombent sur tout le monde.',c:'#d8433a',m:{ap:3.2},f:['lap','arc','coc','gro'],b:'bcoc'},
{n:'La mare',t:'La boue du milieu ralentit ceux qui la traversent.',c:'#4a8fa8',m:{mud:3},f:['lap','arc','gro','tau','her'],b:'btau'},
{n:'La serre',t:'Il fait si chaud que tout va plus vite.',c:'#e8a01c',m:{v:1.45},f:['lap','coc','her','mag','arc'],b:'bher'},
{n:'La cave',t:'Il fait noir : les tireurs voient moins loin.',c:'#5b4a8a',m:{rs:.55},f:['lap','arc','tau','gro','mag','her'],b:'bmag'},
{n:'Le château',t:'Un rempart, une seule porte.',c:'#8d8684',m:{gate:4},f:['lap','arc','coc','gro','tau','mag','her'],b:'roi'}];
const BUD=[210,260,220,290,250,290,290,330,270,330,290,340,280,400,290,440,230,260,250,200,160,270,220,320,280,250,280,280,340,310,230,430,180,210,250,190,230,250,220,210,200,260,240,280,250,300,250,360,280,200,220,230,200,260,280,230,290,290,240,290,290,310,310,330,200,190,230,190,290,240,270,310,230,290,260,350,270,290,290,850];
for(let i=16;i<96;i++){const R=REG[i/16|0],j=i%16,boss=j===15,q=seeded(i*977+5);RND=q;const ks=Object.keys(FORM),n=3+(j>4)+(j>9),f=[...R.f].sort(()=>q()-.5).slice(0,Math.min(R.f.length,n));if(!f.includes('lap')&&q()<.7)f.push('lap');const elv=+(2.3+(i-16)*ELV).toFixed(2);
 const g=formation(ks[q()*5|0],f,boss?300:300+j*17+(q()*90|0),2,boss?26:46).map(u=>unit(u.t,u.x,u.z,elv));if(boss){const add=t=>{for(const u of g)if(Math.hypot(u.x,u.z+9)<3.4)u.z=-Math.min(15.3,14.2+q());g.push(unit(t,0,-9,elv))};add(R.b);if(R.b==='roi')g.push(unit('epo',-6,-13,elv))}RND=Math.random;
 const w=boss?(R.b==='roi'?'Le Roi et l\'Épouvantail':U[R.b].n):`${R.n} ${j+1}`;LV.push({n:w,b:BUD[i-16]||400,w:1,a:VEG,g,elv,boss,mod:{...BASE,...R.m},t:j?boss?'Le chef de la région. Tenez bon !':`Lapins de niveau ${Math.round(elv)}. ${R.t}`:R.t})}
const loot1=u=>Math.round((u.k.g||0)*(1+(u.lv-1)*.12));

// Défi entre amis : une armée tient dans un code court (type, x, z = trois caractères par soldat).
const DUEL=400,AB='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',chk=s=>AB[[...s].reduce((n,c)=>(n*31+c.charCodeAt(0))%62,7)];
const encode=a=>{const s=a.map(u=>AB[VEG.indexOf(u.t)]+AB[Math.round((u.x+10.8)/.4)]+AB[Math.round((u.z-3)/.4)]).join('');return'CHOU'+chk(s)+s};
function decode(txt){const m=/CHOU([0-9A-Za-z])((?:[0-9A-Za-z]{3})+)/.exec(txt);if(!m||chk(m[2])!==m[1])return null;const o=[];let c=0;for(let i=0;i<m[2].length;i+=3){const t=VEG[AB.indexOf(m[2][i])],x=AB.indexOf(m[2][i+1])*.4-10.8,z=AB.indexOf(m[2][i+2])*.4+3;if(!t||x>11||z>15.6)return null;c+=U[t].c;const u=unit(t,-x,-z,3);u.s=2;u.h=0;o.push(u)}return c<=DUEL&&o.length?o:null}
