// Répliques, noms, gazette et exploits : tout le texte drôle est ici.
const LINES={go:['À l\'attaque !','Pour le potager !','On va les mettre au régime !','Chargez ! Enfin, marchez vite !'],
car:['Je suis bio, moi !','Jamais râpée !','Touche pas à mes fanes !','C\'est bon pour tes yeux, ça !'],poi:['Petit, mais costaud !','Mille pois de mille pois !','Je vise… à peu près !'],pat:['J\'ai la patate !','Même pas purée !','Qui a dit frite ?'],oig:['Je pleure de joie !','Snif… en garde !','C\'est vous qui allez pleurer !'],bro:['MANGE TES LÉGUMES !','BROCOLI PAS CONTENT','MOI ARBRE'],pim:['Ça va chauffer !','Tout feu tout flamme !','Adieu, salade cruelle !'],mai:['Ça va éclater !','Tir de maïs !','Salé ou sucré ?'],cha:['Respirez par le chapeau.','Deux spores et au lit !','Ce n\'est qu\'une épluchure !'],
lap:['À table !','Miam !','Quoi de neuf ?','J\'ai faim, moi !'],arc:['Vise la salade !','Oups, pardon !'],coc:['GROIN !','Freins ? Quels freins ?'],gro:['C\'est du muscle.','Je suis juste poilu.'],her:['Câlin ?','Approche, pour voir…'],tau:['Coucou !','J\'ai raté la sortie !'],mag:['Abracada-lapin !','Rien dans les manches !'],roi:['À GENOUX, LES ENTRÉES !','MON GOÛTER !'],epo:['BOUH.','CROÂ, disent-ils.'],
fling:['Wiiiii !','Je vole !','J\'avais dit NON !','Maman !','Attention dessous !','Pas la tête !'],hold:['Hé ! Lâche-moi !','Euh… chef ?','On va où, là ?','J\'ai le vertige !']};
Object.assign(LINES,{bcoc:['GROIN D\'ACIER !','JE NE SUIS PAS UNE TIRELIRE !'],btau:['QUI A ÉTEINT ?','MES GALERIES !'],bher:['UN GROS CÂLIN ?'],bmag:['ABRACADA-BOUM !','ET UN LAPIN, UN !']});
const WHO={car:['Jeanne Fane','Karl Otte','Julienne la Brave'],poi:['Petit Paul','Guy Cosse','Pois Lent'],pat:['Dame Purée','Pat Ate','Comtesse Raclette'],oig:['Léo Nion','Sire Larmes','Échalote II'],bro:['Gros Colin','Brock Oli','Bouquet le Grand'],pim:['Félix Plosif','Ray Chauffe','Pim Pam'],mai:['Popeline Corne','Épi Curien','Max Maïs'],cha:['Docteur Spore','Paris Blond','Chantal Erelle']};
const UNE={car:'une carotte',poi:'un petit pois',pat:'une patate',oig:'un oignon',bro:'un brocoli',pim:'un piment',mai:'un maïs',cha:'un champignon'};
const pickOne=a=>a[Math.random()*a.length|0],cap1=s=>s[0].toUpperCase()+s.slice(1);
// r : { won, a survivants, n1 départ, b ennemis restants, t durée, fl lancers, strike, mvp }
function headline(r){const m=r.mvp,q=m&&UNE[m.t],k=m&&m.kl,o=[];
if(r.won){if(r.a===1)o.push(`Un seul survivant : « J'étais aux toilettes »`,'Victoire à un légume près');if(r.a===r.n1)o.push('Pas une épluchure : les légumes gagnent sans perte','Les lapins repartent le ventre vide');
if(r.strike>=5)o.push(`${cap1(q||'un légume')} volant renverse ${r.strike} ennemis, le bowling porte plainte`,`${r.strike} soldats à terre d'un seul lancer : « Je cherchais des fraises »`);if(k>=6)o.push(`${cap1(q)} corrige ${k} lapins avant le goûter`,`${k} lapins au tapis : ${q} demande une augmentation`);
if(r.t<9)o.push(`Guerre éclair : ${Math.round(r.t)} secondes, le temps d'éplucher une carotte`);if(r.fl>=5)o.push(`${r.fl} légumes jetés en l'air, la compagnie aérienne s'inquiète`);
if(!o.length)o.push('Les lapins se mettent officiellement au foin','Le potager résiste, la soupe attendra',`${cap1(q||'un légume')} héros du jour : « C'est dans ma nature »`)}
else{if(r.b===1)o.push('Défaite d\'un poil : il ne restait qu\'un lapin');if(r.b>12)o.push('Désastre au potager : ratatouille générale','Les lapins demandent s\'il y a du dessert');if(!r.fl)o.push('Personne n\'a pensé à lancer un légume');o.push('Les légumes finissent en salade, sans vinaigrette','Le général jure que c\'était une ruse')}
return pickOne(o)}
const EXPL=[
{id:'fl',n:'Livraison express',d:'Lancer 10 légumes',g:10,r:40,v:s=>s.fl},{id:'fl2',n:'Compagnie aérienne',d:'Lancer 100 légumes',g:100,r:200,v:s=>s.fl},
{id:'st',n:'Strike !',d:'Renverser 5 ennemis d\'un seul lancer',g:5,r:80,v:s=>s.st},{id:'st2',n:'Bowling royal',d:'Renverser 8 ennemis d\'un seul lancer',g:8,r:200,v:s=>s.st},
{id:'k',n:'Pas de quartier',d:'Battre 100 ennemis',g:100,r:60,v:s=>s.k},{id:'k2',n:'Terreur des terriers',d:'Battre 1 000 ennemis',g:1000,r:300,v:s=>s.k},
{id:'co',n:'Casseur de tirelires',d:'Battre 25 cochons de guerre',g:25,r:100,v:s=>s.co},{id:'mo',n:'Cent pour cent carotte',d:'Gagner avec seulement des carottes',g:1,r:60,v:s=>s.mo},
{id:'so',n:'Ouf…',d:'Gagner avec un seul survivant',g:1,r:100,v:s=>s.so},{id:'np',n:'Pas une épluchure',d:'Gagner sans perdre un légume',g:1,r:100,v:s=>s.np},
{id:'dj',n:'Abonné à la Gazette',d:'Gagner 5 batailles du jour',g:5,r:150,v:s=>s.dj},{id:'et',n:'Ciel étoilé',d:'Obtenir 30 étoiles',g:30,r:250,v:(s,v)=>v.stars.reduce((a,b)=>a+(b||0),0)}];
