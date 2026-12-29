// Arbre du potager : chaque légume a deux branches. Une forme change la façon de se battre, pas le prix ni l'effet de lancer.
const TREE={
car:[{n:'Piquier',tip:'Longue pique : frappe avant d\'être touché.',hp:95,d:15,cd:1.1,rg:3.3,v:1.9},{n:'Ninja',tip:'Ultra rapide, court vers les tireurs.',hp:62,d:15,cd:.5,rg:1.6,v:5.2,hunt:1}],
poi:[{n:'Arbalétrier',tip:'Tire très loin, un gros coup à la fois.',hp:58,d:46,cd:2.9,rg:18,v:1.7},{n:'Mitraille',tip:'Tire sans arrêt, mais de près.',hp:88,d:8,cd:.42,rg:7.5,v:2.4}],
pat:[{n:'Forteresse',tip:'Un mur qui marche, très lentement.',hp:640,d:12,cd:1.5,rg:1.6,v:1,arm:9,m:6,r:.85},{n:'Boulet',tip:'Roule et percute tout.',hp:300,d:22,cd:1.3,rg:1.6,v:5,charge:3,kb:9,arm:3}],
oig:[{n:'Fontaine',tip:'Fait pleurer encore plus loin.',hp:170,d:4,cd:1.3,rg:1.4,v:2.2,aura:6},{n:'Barbare',tip:'Ne pleure plus. Il cogne.',hp:250,d:30,cd:1.2,rg:1.9,v:2.9,cl:1.7,kb:4,aura:0}],
bro:[{n:'Bûcheron',tip:'Une hache énorme, coups très larges.',hp:470,d:52,cd:1.8,rg:2.8,v:2,cl:3.1,kb:10},{n:'Vieux chêne',tip:'Presque impossible à abattre. Il pique.',hp:920,d:16,cd:1.8,rg:2.2,v:1.2,cl:2,kb:5,thorn:12}],
pim:[{n:'Tonneau de poudre',tip:'Lent, mais l\'explosion est énorme.',hp:120,d:150,cd:.3,rg:1.4,v:2.5,bomb:3.7},{n:'Dragon',tip:'Ne meurt plus en explosant : il crache du feu.',hp:115,d:9,cd:.38,rg:5.2,v:2.8,bomb:0,shot:1,sp:1.1,fire:1}],
mai:[{n:'Catapulte',tip:'Bombarde tout le champ, de très loin.',hp:110,d:62,cd:3.9,rg:21,v:.9,sp:2.7,r:.8,m:3},{n:'Tank',tip:'Blindé. Avance et mitraille de près.',hp:400,d:11,cd:.5,rg:6.5,v:1.5,arm:5,sp:0,r:.8,m:4}],
cha:[{n:'Docteur',tip:'Soigne deux fois mieux, ne se bat pas.',hp:130,d:2,cd:1.6,rg:1.4,v:2.2,heal:19},{n:'Vénéneux',tip:'Ne soigne plus : empoisonne autour de lui.',hp:220,d:6,cd:1.2,rg:1.4,v:2.4,heal:0,tox:13}]};
// CF : réglage de force pour la campagne, trouvé par simulation.
const CF={bro1:0.74,bro2:1.29,car1:0.81,car2:1.1,cha1:0.79,cha2:0.69,mai1:0.6,mai2:1.5,oig1:0.95,oig2:0.77,pat1:0.7,pat2:1.2,pim1:0.47,pim2:0.82,poi1:0.9,poi2:0.89};
const FORMS=[];for(const b in TREE)TREE[b].forEach((o,i)=>{const t=b+(i+1),c=CF[t]||1,k={...U[b],...o,f0:b};k.hp*=c;k.d*=c;if(k.heal)k.heal*=c;if(k.tox)k.tox*=c;U[t]=k;ROLE[t]=ROLE[b];FORMS.push(t)});
const bt=t=>U[t]&&U[t].f0||t;
// Forme prêtée par la bataille du jour : [ennemis contre qui elle brille, conseil affiché].
const ESSAI={car1:[['coc'],'Le Piquier arrête les cochons en pleine charge.'],car2:[['arc','mag'],'Le Ninja file droit sur les tireurs.'],
poi1:[['gro','her'],'L\'Arbalétrier perce les gros de très loin : gardez-le au fond.'],poi2:[['arc'],'La Mitraille tire de près : placez-la juste derrière vos costauds.'],
pat1:[['arc'],'La Forteresse va devant : les flèches rebondissent dessus.'],pat2:[['arc'],'Le Boulet renverse les rangs : laissez-lui de l\'élan.'],
oig1:[['gro'],'La Fontaine ralentit tous les lapins autour : placez-la au milieu.'],oig2:[['tau'],'Le Barbare vole la vie en cognant : mettez-le devant.'],
bro1:[['gro'],'Le Bûcheron touche tout un groupe : mettez-le au centre.'],bro2:[['coc'],'Qui frappe le Vieux chêne se blesse : mettez-le devant.'],
pim1:[['gro'],'Le Tonneau fait une explosion énorme : lancez-le dans le tas.'],pim2:[['her'],'Le Dragon brûle tout un groupe : gardez-le près du front.'],
mai1:[['gro','arc'],'La Catapulte bombarde de très loin : placez-la tout au fond.'],mai2:[['her'],'Le Tank est blindé et tire de près : mettez-le devant.'],
cha1:[['gro'],'Le Docteur soigne sans arrêt : placez-le derrière vos costauds.'],cha2:[['gro','her'],'Le Vénéneux empoisonne même les armures : envoyez-le dans la mêlée.']};
