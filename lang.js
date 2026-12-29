// Applique la langue choisie : noms du jeu, puis textes fixes de la page. À charger après les règles et avant game.js.
const TX={...LANGUES.fr,...LANGUES[LANG]};
{const E=LANGUES[LANG];document.documentElement.lang=LANG;document.title=document.getElementById('lt').textContent=TX.titre;document.getElementById('lm').textContent=TX.load;
if(E.donnees)E.donnees();
if(E.page){const n=s=>s.replace(/\s+/g,' ').trim(),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode())L.push(w.currentNode);
 for(const t of L){if(t.parentElement.tagName==='SCRIPT')continue;const k=n(t.data);if(k&&k in E.page)t.data=(/^\s/.test(t.data)?' ':'')+E.page[k]+(/\s$/.test(t.data)?' ':'')}
 for(const e of document.querySelectorAll('[aria-label]')){const k=e.getAttribute('aria-label');if(k in E.page)e.setAttribute('aria-label',E.page[k])}}
document.getElementById('lang').textContent=TX.autreLangue}
