// Skins et arènes du Duel. Un skin change l'allure, jamais la force. Tout est fait de formes simples, comme les personnages.
// VICT : victoires à remporter dans une arène pour gagner son prochain skin. b : bataille de Campagne à gagner pour ouvrir l'arène.
const VICT=3,LIEUX=[{b:0,sk:['car','poi','pat']},{b:5,sk:['oig','pim','mai']},{b:10,sk:['bro','cha']}],SKINS=LIEUX.flatMap(l=>l.sk);
const SKIN=(()=>{
const etoile=(x,y,z,r,c)=>[...[0,1,2,3,4].map(i=>[geo.c(0,r*.42,r,4),c,[x+Math.sin(i*1.2566)*r*.55,y+Math.cos(i*1.2566)*r*.55,z],[0,0,-i*1.2566],[1,1,.3]]),[geo.s(r*.42,8),c,[x,y,z],[0,0,0],[1,1,.4]]];
const crane=(y,z)=>[[geo.s(.17),WH,[0,y,z],[0,0,0],[1,1,.5]],[geo.b(.17,.12,.09),WH,[0,y-.15,z]],...[-1,1].map(q=>[geo.s(.05,6),BK,[q*.065,y+.01,z*1.17]]),...[-1,1].map(q=>[geo.b(.62,.06,.05),WH,[0,y-.13,z*.97],[0,0,q*.5]])];
return{
// Pirate : bicorne à tête de mort (visible aussi de dos) et bandeau sur l'œil.
car:[[geo.c(.6,.6,.08,20),BK,[0,1.24,0],[0,0,0],[1.1,1,.8]],[geo.h(.46),BK,[0,1.26,0]],...[-1,1].flatMap(q=>[[geo.s(.62,16),BK,[0,1.44,q*.33],[q*-.12,0,0],[1.2,.62,.14]],[geo.t(.62,.045,3.14),GO,[0,1.44,q*.33],[q*-.12,0,0],[1.2,.62,1]],...crane(1.55,q*.44)]),[geo.s(.12,8),BK,[.13,1,.33],[0,0,0],[1,1,.5]],[geo.t(.33,.02),BK,[0,1.05,0],[1.57,.25,0]]],
// Cupidon : grandes ailes et auréole.
poi:[...[-1,1].flatMap(q=>[[geo.s(.42),'#fff4f6',[q*.5,1.12,-.36],[0,0,-q*.75],[.55,1.35,.22]],[geo.s(.34),'#ffd9e2',[q*.62,.82,-.36],[0,0,-q*1.15],[.5,1.25,.22]],[geo.s(.24),'#ffc2d0',[q*.5,.56,-.34],[0,0,-q*1.6],[.5,1.2,.22]]]),[geo.t(.32,.05),GO,[0,1.98,-.1],[1.4,0,0]],...[-1,1].map(q=>[geo.s(.12,10),'#e8486a',[q*.08,.86,-.4]]),[geo.c(.17,0,.24,10),'#e8486a',[0,.72,-.4],[0,0,0],[1,1,.6]]],
// Super Patate : cape, masque et étoile.
pat:[[geo.b(1.05,.95,.07),'#c8323c',[0,.72,-.6],[.16,0,0]],[geo.b(1.3,.3,.07),'#a8242e',[0,.2,-.72],[.3,0,0]],[geo.t(.53,.09),'#c8323c',[0,1.12,-.03],[1.57,0,0]],...etoile(0,.78,-.68,.32,GO),...[-1,1].map(q=>[geo.s(.2),'#c8323c',[q*.18,.98,.43],[0,0,q*-.12],[1.15,.8,.4]]),...etoile(0,.42,.53,.2,GO)],
// Grand chef : toque géante, foulard et nœud de tablier.
oig:[[geo.c(.36,.33,.62,16),WH,[0,1.42,0]],[geo.t(.35,.05),'#e6dccb',[0,1.16,0],[1.57,0,0]],[geo.s(.38),WH,[0,1.92,0]],...[0,1,2,3,4,5].map(i=>[geo.s(.29),i%2?WH:'#f5eee2',[Math.sin(i*1.047)*.34,1.84,Math.cos(i*1.047)*.34]]),[geo.t(.34,.09),'#c8323c',[0,.9,0],[1.57,0,0]],...[-1,1].map(q=>[geo.s(.2),WH,[q*.2,.5,-.5],[0,0,q*.5],[1.2,.6,.4]]),[geo.s(.09,8),'#e6dccb',[0,.5,-.52]]],
// Tête de casserole.
pim:[[geo.c(.45,.42,.5,18),SD,[0,1.32,0]],[geo.c(.45,.45,.05,18),ST,[0,1.58,0]],[geo.t(.44,.05),ST,[0,1.09,0],[1.57,0,0]],[geo.t(.45,.025),'#c8323c',[0,1.4,0],[1.57,0,0]],[geo.c(.07,.05,1,8),BK,[0,1.4,-.88],[1.42,0,0]],[geo.t(.08,.03),ST,[0,1.46,-1.42],[1.4,0,0]]],
// Popcorn : le seau rayé du cinéma.
mai:[[geo.c(.6,.42,.85,16),WH,[0,1.8,0]],...[...Array(8).keys()].map(i=>[geo.b(.21,.86,.06),'#c8323c',[Math.sin(i*.785)*.51,1.8,Math.cos(i*.785)*.51],new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromAxisAngle(new V3(0,1,0),i*.785).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(1,0,0),.21))).toArray().slice(0,3)]),...[...Array(15).keys()].map(i=>{const r=i<8?.46:i<13?.26:.08,a=i*2.4;return[geo.s(.18,8),i%3?'#fff3cf':'#ffdf80',[Math.sin(a)*r,2.24+(i<8?0:i<13?.17:.3),Math.cos(a)*r]]})],
// Mineur : casque géant, lampe allumée et pioche dans le dos.
bro:[[geo.h(1),'#e0a32e',[0,2.12,-.02],[0,0,0],[1.02,.9,1.02]],[geo.c(1.12,1.12,.1,20),'#c98a1c',[0,2.12,0]],[geo.b(.2,.16,1.9),'#c98a1c',[0,2.98,0],[0,0,0],[1,1,.62]],[geo.c(.26,.3,.24,14),SD,[0,2.5,.98],[1.3,0,0]],[geo.s(.23),'#fff6c8',[0,2.53,1.1],[0,0,0],[1,1,.5]],[geo.c(.06,.06,1.9,6),WD,[0,1,-.66],[0,0,.7]],[geo.t(.62,.09,1.7),ST,[.1,1.06,-.7],[0,0,1.42]]],
// Disco : boule à facettes et lunettes noires.
cha:[[geo.s(.52,16),'#8c9ac0',[0,1.78,0]],...[...Array(64).keys()].map(i=>{const y=1-(i+.5)/32,r=Math.sqrt(1-y*y),a=i*2.4,d=new V3(Math.sin(a)*r,y,Math.cos(a)*r);return[geo.b(.14,.14,.05),['#ffffff','#e58ac0','#7fc8e0','#c9b2f0','#f0d080'][i%5],[d.x*.52,1.78+d.y*.52,d.z*.52],new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,0,1),d)).toArray().slice(0,3)]}),[geo.c(.06,.06,.2,6),SD,[0,1.36,0]],...[-1,1].map(q=>[geo.b(.21,.15,.06),BK,[q*.13,.63,.34]]),[geo.b(.12,.04,.05),BK,[0,.66,.34]]]}})();
// Réglage par forme : [taille, hauteur, profondeur]. Le reste garde la place du légume de départ.
const SKP={mai1:[.72,.55,-.35],mai2:[.85,.42,-.05],pat1:[1.12,.05,-.42],pat2:[1.2,-.12,-.16],oig1:[1,.55,0],bro:[.84,.36,0],bro2:[.94,.36,0]};
// Fabrique le décor d'une arène à la première visite. m = fonction du jeu qui ajoute un maillage à la scène. Couleurs volontairement douces.
function batirLieu(i,m){const p=[],add=(...a)=>p.push(...a),R=(a,b)=>a+Math.random()*(b-a);
 if(i===1){
  // La Cuisine : on se bat sur la table.
  add([geo.b(76,1.4,66),'#a87a4c',[0,-.85,-2]]);for(let k=0;k<9;k++)add([geo.b(8.1,.05,65.8),k%2?'#b08253':'#a07245',[-33.6+k*8.4,-.13,-2]]);
  add([geo.b(27,.06,37.4),'#a9524c',[0,-.09,0]]);for(let x=0;x<8;x++)for(let z=0;z<11;z++)add([geo.b(3.2,.06,3.3),(x+z)%2?'#cfbf9d':'#9fb0ac',[-11.2+x*3.2,-.05,-16.5+z*3.3]]);
  for(const s of[-1,1])for(let z=-16;z<=16;z+=2)add([geo.c(.16,.05,.9,6),'#a9524c',[s*13.9,-.05,z],[0,0,s*1.5]]);
  const marmite=(x,z,r,h,c,c2)=>add([geo.c(r,r*.94,h,24),c,[x,h/2-.1,z]],[geo.t(r,.18),c2,[x,h-.1,z],[1.57,0,0]],[geo.c(r*.95,r*.95,.1,24),'#6a4a34',[x,h-.35,z]],...[-1,1].map(q=>[geo.t(.7,.17),c2,[x+q*(r+.35),h*.72,z],[1.57,0,0]]));
  marmite(20,-9,4.2,5,'#7d8f99','#5f7079');marmite(-20.500,8,3.300,3.600,'#a4574b','#7e3f37');
  add(...[0,1,2,3].map(k=>[geo.c(3.3-k*.12,2.1,.45,24),k%2?'#d9cfbb':'#c3b69c',[-20,.2+k*.42,-8]]));
  // Planche à découper et couteau
  add([geo.b(8,.6,12),'#c39a63',[21,.2,8]],[geo.b(1.5,.12,6.5),'#c5ced4',[20,.62,6.5],[0,.25,0]],[geo.b(.9,.5,3.2),'#4a3428',[18.800,.75,11],[0,.25,0]]);for(const[x,z]of[[23,6],[23.300,7.300],[22.900,8.700]])add([geo.c(.8,.8,.3,14),'#d98a45',[x,.65,z]]);
  // Moulins à lapins : l'entrée de l'ennemi
  for(const s of[-1,1]){add([geo.l([[0,0],[1.7,0],[1.7,.5],[1.1,1.2],[1.4,3],[1,4.300],[1.500,5],[1.300,6],[0,6.500]]),s<0?'#d8cdb8':'#5c4030',[s*7.5,-.1,-20.5]],[geo.s(.45),GO,[s*7.5,6.700,-20.5]]);for(const e of[-1,1])add([geo.s(.3),'#efe4d6',[s*7.5+e*.45,7.700,-20.5],[0,0,-e*.2],[1,3.4,.7]])}
  add([geo.c(5,4.200,4.600,28),'#8a979d',[0,2.200,-25]],[geo.t(5,.25),'#6d7b82',[0,4.500,-25],[1.57,0,0]],[geo.c(1.800,1.800,.4,20),'#2a1f1c',[0,1.700,-20.55],[1.57,0,0]],[geo.t(1.850,.22),'#6d7b82',[0,1.700,-20.400]]);
  // Mur du fond, fenêtre et étagère
  add([geo.b(190,70,1),'#8fa79c',[0,14,-62]]);for(let x=-12;x<=12;x++)for(let y=0;y<4;y++)add([geo.b(7.200,7.200,.3),(x+y)%2?'#c2ccc0':'#b3c0b4',[x*7.600,-6+y*7.600,-61.3]]);
  add([geo.b(120,1.200,7),'#8a6240',[0,30,-58]]);for(let k=0;k<9;k++)add([geo.c(2.400,2.400,6+k%3*1.500,14),['#a4574b','#c39a63','#6f8f86'][k%3],[-44+k*11,34+k%3*.7,-58]]);
 }else{
  // Le Terrier : sous la terre, à la lanterne.
  add([geo.b(170,.3,170),'#5a4030',[0,-.24,0]]);for(let k=0;k<9;k++)add([geo.b(24.5,.08,3.9),k%2?'#a5825a':'#99774f',[0,-.03,-16+k*4]]);
  for(const s of[-1,1])for(let k=0;k<8;k++){const z=-19+k*5.6;add([geo.s(R(3,3.900),10),k%2?'#6b4b36':'#745440',[s*R(17,18),.2,z],[0,R(0,3),0],[1,1.100,1]],[geo.s(R(5,6.500),10),'#4e3629',[s*R(24,26),2.500,z],[0,R(0,3),0],[1,1.300,1]])}
  for(let k=0;k<13;k++)add([geo.s(R(7,10),10),k%2?'#4e3629':'#583d2d',[-48+k*8,4,R(-42,-37)],[0,0,0],[1,1.500,1]]);
  // Racines qui pendent au fond et champignons
  for(let k=0;k<12;k++){const x=-34+k*6.2,h=R(6,13);add([geo.c(.5,.08,h,7),k%2?'#8a6848':'#77583d',[x,17-h/2,-31],[R(-.15,.15),0,R(-.3,.3)]])}
  for(const[x,z,c]of[[-15,-12,'#7f9db0'],[15.200,3,'#9a7fb0'],[-15.300,9,'#9a7fb0'],[15,-13.500,'#7f9db0'],[14.900,14,'#7f9db0']])add([geo.c(.28,.4,1.300,8),'#d9cbb0',[x,.6,z]],[geo.h(1),c,[x,1.150,z]],[geo.h(.55),c,[x+.9,.5,z+.7]],[geo.c(.14,.2,.6,6),'#d9cbb0',[x+.9,.25,z+.7]]);
  // Lanternes
  for(const s of[-1,1])for(const z of[-15,-4,7])add([geo.c(.16,.2,4.400,7),'#6b4a30',[s*13.8,2.100,z]],[geo.b(1.500,.16,.16),'#6b4a30',[s*13.2,4.200,z]],[geo.c(.42,.42,.9,8),'#ffdc8a',[s*12.600,3.400,z]],[geo.c(.1,.55,.4,8),'#54433a',[s*12.600,4,z]],[geo.c(.5,.5,.14,8),'#54433a',[s*12.600,2.900,z]]);
  // Porte des lapins
  add([geo.s(7,16),'#6b4b36',[0,-.5,-24.5],[0,0,0],[1.500,1.100,.8]],[geo.c(2.100,2.100,.5,20),'#1d120e',[0,1.600,-18.700],[1.400,0,0]],[geo.t(2.200,.34),'#8d8079',[0,1.600,-18.600],[-.15,0,0]]);for(const s of[-1,1])for(const e of[-1,1])add([geo.s(.3),'#efe4d6',[s*4.800+e*.45,5.300,-21],[0,0,-e*.2],[1,3.4,.7]]);
  // Les deux trous qui communiquent
  for(const[x,z]of TROU)add([geo.t(1.450,.3),'#6b4a35',[x,.05,z],[1.57,0,0]],[geo.c(1.350,1.350,.05,24),'#1a100c',[x,.03,z]],[geo.t(1.100,.06),'#b79bd6',[x,.07,z],[1.57,0,0]],[geo.t(.62,.05),'#8f72b0',[x,.07,z],[1.57,0,0]]);
 }
 return m(p)}
// Cuillère en bois géante : couchée en travers du terrain, elle balaie tout sur son passage.
const CUILLERE=()=>[[geo.c(.34,.42,21,10),'#b98a55',[0,.95,1.500],[1.57,0,0]],[geo.s(2.100,16),'#c39a63',[0,.95,-10.500],[0,0,0],[.42,.75,1.300]],[geo.s(1.600,14),'#8f683c',[.42,1.050,-10.500],[0,0,0],[.35,.7,1.200]],[geo.t(.42,.1),'#a9524c',[0,.95,8.500]],[geo.t(.42,.1),'#a9524c',[0,.95,9.200]]];
