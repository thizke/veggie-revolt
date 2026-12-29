// Gestionnaire unique des publicités et des signaux de jeu, version Poki. Le jeu ne parle qu'à ADM, jamais directement au portail.
// La balise du SDK est en tout premier dans index.html. Si le SDK est bloqué, le jeu marche sans pub et les boutons de récompense restent cachés.
const ADM=(()=>{
const S=window.PokiSDK;
let pret=false,joue=false,pub=false,charge=false,son=()=>{};
const log=[],note=e=>{log.push(e);if(log.length>200)log.shift()};
// Un portail bloqué ou en panne ne doit jamais empêcher de jouer.
const essaie=f=>{try{const r=f();if(r&&r.catch)r.catch(()=>{});return r}catch{}};
const signal=n=>{if(!pret||!charge)return;note(n);essaie(()=>S[n]())};
const fini=()=>{if(!pret||!charge)return;signal('gameLoadingFinished');if(joue)signal('gameplayStart')};
// Pastille Poki sur téléphone : au milieu du bord en hauteur, sous la barre du haut en largeur, pour ne couvrir aucun bouton.
const pastille=()=>{if(pret)essaie(()=>innerWidth<innerHeight?S.movePill(50,-100):S.movePill(0,96))};
const debutSDK=(async()=>{if(!S)return;try{await S.init();pret=true;fini();pastille();addEventListener('resize',pastille)}catch{note('portail indisponible')}})();
// Jamais deux signaux identiques de suite, jamais de signal pendant une pub.
function gameplayStart(){if(joue||pub)return;joue=true;signal('gameplayStart')}
function gameplayStop(){if(!joue||pub)return;joue=false;signal('gameplayStop')}
const voile=()=>{let v=document.getElementById('adv');if(!v){v=document.createElement('div');v.id='adv';document.body.append(v)}return v};
// Lance une pub : le jeu est arrêté et muet du début à la fin, quoi qu'il arrive.
function montre(genre){return new Promise(ok=>{let clos=false,garde=0;const v=voile();
 const fin=r=>{if(clos)return;clos=true;clearTimeout(garde);pub=false;v.hidden=true;son(false);note(genre+' fin '+r);ok(r)},debut=()=>clearTimeout(garde);
 gameplayStop();pub=true;v.hidden=false;son(true);note(genre);
 garde=setTimeout(()=>fin(false),15000); // rien n'est venu : on rend la main au joueur
 try{const p=genre==='rewarded'?S.rewardedBreak({size:'small',onStart:debut}):S.commercialBreak(debut);p.then(r=>fin(genre==='rewarded'&&r===true),()=>fin(false))}catch{fin(false)}})}
return{gameplayStart,gameplayStop,
// Le jeu appelle ceci à chaque image : vrai quand on joue vraiment, faux dans un menu, une fin de bataille ou une pause.
sync(v){v?gameplayStart():gameplayStop()},
// À appeler une fois, quand le jeu est affiché et jouable.
loadingFinished(){if(charge)return;charge=true;fini()},
// Entre deux parties seulement. La fréquence est décidée par Poki.
commercialBreak(){return pret&&!pub?montre('commercial'):Promise.resolve(false)},
// Renvoie vrai seulement si la récompense est gagnée.
rewardedBreak(){return pret&&!pub?montre('rewarded'):Promise.resolve(false)},
// Lien de défi : renvoie une adresse, ou '' si Poki n'est pas là.
async lien(p){if(!pret)return'';try{return await S.shareableURL(p)||''}catch{return''}},
param(k){return pret&&essaie(()=>S.getURLParam(k))||''},
get attente(){return debutSDK},muet(f){son=f},get dispo(){return pret},get enPub(){return pub},get log(){return log}}})();
