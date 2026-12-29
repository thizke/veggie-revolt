// Un arbre par légume : 3 racines, puis 2 branches de 4 cases (la forme, deux améliorations, la légende). 11 cases, 88 en tout.
// Case : [effet en 4 mots maximum, icône, multiplications, ajouts ou valeurs fixes]. Valable en campagne seulement, jamais en Duel.
const LEG={hp:1.35,d:1.35,heal:1.35,tox:1.35};
const ARB={
car:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Repousse les lapins','pous',{},{kb:5}]],
 1:[['Pique plus longue','por',{},{rg:1.2}],['Embroche un groupe','zone',{},{cl:1.1}],['Garde royale en armure','roi',LEG,{arm:4}]],
 2:[['Frappe plus vite','cad',{cd:.72}],['Vole de la vie','sang',{},{vamp:.18}],['Maître ninja : étourdit','roi',LEG,{stn:.22}]]},
poi:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Tire de plus loin','por',{},{rg:2.5}]],
 1:[['Recharge plus vite','cad',{cd:.75}],['Carreaux qui étourdissent','etoi',{},{stn:.5}],['Tireur d\'élite : double tir','roi',{hp:1.3},{multi:2}]],
 2:[['Casque et armure','arm',{hp:1.3},{arm:4}],['Balles plus grosses','dmg',{d:1.35}],['Tempête : triple tir','roi',{hp:1.3,d:.75},{multi:3}]]},
pat:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Peau qui pique','epin',{},{thorn:7}]],
 1:[['Murs plus épais','arm',{},{arm:4}],['Se répare seule','soin',{},{reg:.012}],['Château : renaît une fois','roi',{hp:1.15,d:1.35},{life:.5}]],
 2:[['Charge plus fort','vit',{charge:1.6,v:1.15}],['Percute un groupe','zone',{},{cl:1.4}],['Météore : étourdit tout','roi',LEG,{stn:.35}]]},
oig:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Pelures plus épaisses','arm',{},{arm:3}]],
 1:[['Soigne ses voisins','soin',{},{heal:7}],['Larmes qui brûlent','pois',{},{tox:7}],['Fontaine géante','roi',{hp:1.4,heal:1.6,tox:1.6},{aura:2}]],
 2:[['Coups plus larges','zone',{},{cl:.7}],['Frappe plus vite','cad',{cd:.72}],['Chef : vole la vie','roi',LEG,{vamp:.3}]]},
bro:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Repousse plus fort','pous',{kb:1.5}]],
 1:[['Hache plus large','zone',{},{cl:.7}],['Frappe plus vite','cad',{cd:.75}],['Roi des bois : étourdit','roi',LEG,{stn:.3}]],
 2:[['Écorce plus dure','arm',{},{arm:5}],['Ronces plus longues','epin',{},{thorn:18}],['Millénaire : renaît une fois','roi',{hp:1.15,d:1.35},{life:.5}]]},
pim:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Court plus vite','vit',{v:1.25}]],
 1:[['Explosion plus large','zone',{},{bomb:.7}],['Tonneau blindé','arm',{hp:1.3},{arm:6}],['Feu d\'artifice énorme','roi',{hp:1.35,d:1.5},{bomb:.6}]],
 2:[['Souffle plus long','por',{},{rg:1.4}],['Flammes plus larges','feu',{},{sp:.4}],['Dragon : double flamme','roi',{hp:1.4},{multi:2}]]},
mai:{r:[['+50 % de vie','vie',{hp:1.5}],['+50 % de dégâts','dmg',{d:1.5}],['Tire plus vite','cad',{cd:.8}]],
 1:[['Plus gros cailloux','zone',{},{sp:.6}],['Cailloux qui étourdissent','etoi',{},{stn:.4}],['Trébuchet : double tir','roi',{hp:1.4,d:.8},{multi:2}]],
 2:[['Blindage plus épais','arm',{hp:1.2},{arm:4}],['Obus explosifs','feu',{},{sp:1.2}],['Char royal : double canon','roi',{hp:1.4},{multi:2}]]},
cha:{r:[['+50 % de vie','vie',{hp:1.5}],['Pouvoir +50 %','soin',{heal:1.5,tox:1.5}],['Chapeau blindé','arm',{},{arm:4}]],
 1:[['Soigne encore plus','soin',{heal:1.35}],['Se soigne aussi','vie',{},{reg:.02}],['Sauveur : renaît une fois','roi',{hp:1.2,heal:1.35},{life:.6}]],
 2:[['Nuage plus large','zone',{},{tr:1.1}],['Poison plus fort','pois',{tox:1.4}],['Roi vénéneux','roi',{hp:1.4,tox:1.4},{tr:.6}]]}};
// Cases 0 à 2 : racines. 3 et 7 : formes. 4 à 6 et 8 à 10 : la suite de chaque branche.
const APX=[40,60,90,120,350,800,1600,120,350,800,1600];
const cas=(t,i)=>i<3?ARB[t].r[i]:i===3||i===7?[U[t+(i>3?2:1)].n,'forme']:ARB[t][i>6?2:1][(i-4)%4];
// Une case s'ouvre si celle d'avant est achetée. Les formes demandent une racine.
const ouv=(o,i)=>i<3||(i===3||i===7?o.length>0:o.includes(i-1));
const bra=i=>i<3?0:i<7?1:2;
const BASEV={rg:0,aura:0,sp:0,bomb:0,cl:0,arm:0,thorn:0,tr:3.4};
function force(t,own,f){const k={...U[f?t+f:t]};if(f)for(const x of['hp','d','heal','tox'])if(k[x])k[x]*=1.2;for(const i of own){const b=bra(i);if((b&&b!==f)||i===3||i===7)continue;const[,,m,a={}]=cas(t,i);for(const x in m)if(k[x])k[x]*=m[x];
 for(const x in a)if(x==='cl'?k.cl:x in BASEV&&(x!=='aura'||k.aura||f===1))k[x]=(k[x]??BASEV[x])+a[x];else if(x==='kb')k.kb=Math.max(k.kb||2,a.kb);else if(x==='heal'||x==='tox')k[x]=(k[x]||0)+a[x];else if(x!=='aura')k[x]=a[x];if(i===6||i===10)k.leg=1}return k}
// Table des légumes améliorés pour la campagne, à donner à KX.
const forces=(arb,form)=>{const o={};for(const t in ARB){const own=arb[t]||[],f=form[t]||0;if(own.length)o[f?t+f:t]=force(t,own,f)}return o};
// Les lapins montent aussi : niveaux ajoutés selon la bataille, réglés par simulation avec les pépins qu'on gagne vraiment.
const RXP=[[0,0],[6,.3],[10,3.4],[28,4.8],[40,6.6],[50,7.2],[60,7.8],[75,8.3],[95,9.2]];
const RX=i=>{let a=RXP[0];for(const b of RXP){if(i<=b[0])return b[0]===a[0]?b[1]:a[1]+(b[1]-a[1])*(i-a[0])/(b[0]-a[0]);a=b}return a[1]};
const RB=.85,rx=i=>LV[i].boss||i===15?RX(i)*RB:RX(i);
const foesC=i=>foes(LV[i]).map(u=>{const n=big(unit(u.t,u.x,u.z,u.lv+rx(i)),u.sc);n.s=u.s;n.h=u.h;return n});
LV.forEach((l,i)=>{if(l.elv)l.t=l.t.replace(/niveau \d+/,'niveau '+Math.round(l.elv+rx(i)))});
