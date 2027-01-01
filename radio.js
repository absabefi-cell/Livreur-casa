// Radio de la voiture : musiques originales style annees 80, et les chansons du joueur (elles restent sur son telephone).
{
const $=i=>document.getElementById(i),CASA=[['Corniche 84','musique/corniche-84.mp3'],['Autoroute de nuit','musique/autoroute-de-nuit.mp3'],['Dernier été','musique/dernier-ete.mp3']],
MAROC=[['Nhar lkhmis (chaabi)','musique/nhar-lkhmis.mp3'],['Lila f derb (gnaoua)','musique/lila-f-derb.mp3'],['Jnan lward (andalou)','musique/jnan-lward.mp3']],
// Vraies radios : on ouvre leur site officiel, le jeu ne reprend pas leur flux.
DIRECT=[['Hit Radio','https://www.hitradio.ma/live'],['Medi 1','https://www.medi1.com/ar/live'],['Chada FM','https://chada.ma/fr'],['Radio Aswat','https://radioaswat.ma/']];
const lit=(k,d)=>{try{return localStorage[k]??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage[k]=v}catch(e){}};
const au=new Audio();au.preload='none';
let marche=lit('casaRadio','1')==='1',st=lit('casaStation','0')==='1'?1:0,no=0,perso=[],permis=false,url=null,rates=0;
au.volume=Math.min(1,Math.max(0,+lit('casaRadioVol','.6')||0));
const base=f=>new Promise((ok,non)=>{const r=indexedDB.open('casa-radio',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onerror=()=>non(r.error);r.onsuccess=()=>{const t=r.result.transaction('c','readwrite'),q=f(t.objectStore('c'));t.oncomplete=()=>{ok(q.result);r.result.close()};t.onerror=t.onabort=()=>{non(t.error);r.result.close()}}});
const liste=()=>st===2?perso.map(f=>[f.name.replace(/\.[^.]+$/,''),f]):st===1?MAROC:st>2?[]:CASA;
function affiche(t){const l=liste(),d=DIRECT[st-3];$('rtitre').textContent=t||(d?d[0]+' : touche Ouvrir':l[no]?l[no][0]:'Aucune chanson');$('rstation').value=st;$('rprec').disabled=$('rsuiv').disabled=!l.length;$('rmarche').textContent=d?'Ouvrir':marche?'Éteindre':'Allumer';$('radio').textContent='Radio : '+(marche?'oui':'non')}
function charge(n){const l=liste();if(url){URL.revokeObjectURL(url);url=null}if(!l.length){au.removeAttribute('src');au.load();return affiche()}no=(n+l.length)%l.length;const s=l[no][1];au.src=typeof s==='string'?s:(url=URL.createObjectURL(s));affiche();joue()}
function joue(){if(marche&&permis&&!document.hidden&&au.getAttribute('src')){const p=au.play();if(p)p.catch(()=>{})}else au.pause()}
function station(s){st=s;rates=0;if(s<3)ecrit('casaStation',s);charge(0)}
au.onended=()=>charge(no+1);au.onplaying=()=>{rates=0};
au.onerror=()=>{if(!au.getAttribute('src'))return;if(++rates<liste().length)charge(no+1);else affiche('Lecture impossible')};
document.addEventListener('visibilitychange',joue);
$('radio').onclick=()=>{$('poste').hidden=!$('poste').hidden;if(!$('poste').hidden&&!marche&&st<3)$('rmarche').onclick()};
$('rmarche').onclick=()=>{const d=DIRECT[st-3];if(d){window.open(d[1],'_blank','noopener');return}marche=!marche;ecrit('casaRadio',marche?1:0);affiche();joue()};
$('rprec').onclick=()=>charge(no-1);$('rsuiv').onclick=()=>charge(no+1);
$('rstation').onchange=e=>{const s=+e.target.value;e.target.blur();marche=true;ecrit('casaRadio',1);station(s);if(s===2&&!perso.length)affiche('Touche Choisir mes chansons')};
$('rchoix').onclick=()=>$('rfichiers').click();
$('rfichiers').onchange=e=>{const l=[...e.target.files];e.target.value='';if(!l.length)return;perso=l;marche=true;ecrit('casaRadio',1);station(2);base(c=>c.put(l,'l')).catch(()=>{})};
$('rvol').value=au.volume;$('rvol').oninput=e=>{au.volume=+e.target.value;ecrit('casaRadioVol',e.target.value)};
try{base(c=>c.get('l')).then(l=>{if(l&&!perso.length)perso=l}).catch(()=>{})}catch(e){}
affiche();
window.RADIO={au,regle(v){if(v===permis)return;permis=v;if(v&&!au.getAttribute('src'))charge(Math.random()*3|0);else joue()}};
}
