// Radio de la voiture : musiques originales style annees 80, et les chansons du joueur (elles restent sur son telephone).
{
const $=i=>document.getElementById(i),CASA=[['Corniche 84','musique/corniche-84.mp3'],['Autoroute de nuit','musique/autoroute-de-nuit.mp3'],['Dernier été','musique/dernier-ete.mp3']],
MAROC=[['Nhar lkhmis (chaabi)','musique/nhar-lkhmis.mp3'],['Lila f derb (gnaoua)','musique/lila-f-derb.mp3'],['Jnan lward (andalou)','musique/jnan-lward.mp3']],
// Radios en direct : le telephone du joueur ecoute directement le serveur de la radio. Rien n'est copie dans le jeu.
DIRECT=[['Hit Radio','https://hitradio-maroc.ice.infomaniak.ch/hitradio-maroc-128.mp3'],['Medi 1','https://live.medi1.com/medi1/playlist.m3u8'],['Radio Aswat','https://aswat.ice.infomaniak.ch/aswat-high.mp3'],['Coran : Omar Al Kazabri','https://backup.qurango.net/radio/omar_alqazabri'],['Coran : Laayoun El Kouchi','https://backup.qurango.net/radio/aloyoon_alkoshi']];
const lit=(k,d)=>{try{return localStorage[k]??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage[k]=v}catch(e){}};
const au=new Audio();au.preload='none';
let marche=lit('casaRadio','1')==='1',st=[1,3,4,5,6,7].includes(+lit('casaStation','0'))?+lit('casaStation','0'):0,no=0,perso=[],permis=false,url=null,rates=0;
let vol=Math.min(1,Math.max(0,+lit('casaRadioVol','.6')||0)),bas=1;au.volume=vol;
const base=f=>new Promise((ok,non)=>{const r=indexedDB.open('casa-radio',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onerror=()=>non(r.error);r.onsuccess=()=>{const t=r.result.transaction('c','readwrite'),q=f(t.objectStore('c'));t.oncomplete=()=>{ok(q.result);r.result.close()};t.onerror=t.onabort=()=>{non(t.error);r.result.close()}}});
const liste=()=>st===2?perso.map(f=>[f.name.replace(/\.[^.]+$/,''),f]):st===1?MAROC:st>2?[]:CASA;
function affiche(t){const l=liste(),d=DIRECT[st-3];$('rtitre').textContent=t||(d?d[0]:l[no]?l[no][0]:'Aucune chanson');$('rstation').value=st;$('rmarche').textContent=marche?'Éteindre':'Allumer';$('radio').textContent='Radio : '+(marche?'oui':'non')}
function charge(n){if(st>2){if(url){URL.revokeObjectURL(url);url=null}no=0;au.pause();au.removeAttribute('src');affiche(marche?DIRECT[st-3][0]+'…':'');return joue()}const l=liste();if(url){URL.revokeObjectURL(url);url=null}if(!l.length){au.removeAttribute('src');au.load();return affiche()}no=(n+l.length)%l.length;const s=l[no][1];au.src=typeof s==='string'?s:(url=URL.createObjectURL(s));affiche();joue()}
function joue(){const d=DIRECT[st-3];if(d){if(marche&&permis&&!document.hidden){if(au.getAttribute('src')!==d[1])au.src=d[1];const p=au.play();if(p)p.catch(()=>{})}else if(au.getAttribute('src')){au.pause();au.removeAttribute('src');au.load()}return}if(marche&&permis&&!document.hidden&&au.getAttribute('src')){const p=au.play();if(p)p.catch(()=>{})}else au.pause()}
function station(s){st=s;rates=0;ecrit('casaStation',s);charge(0)}
const saute=k=>st>2?station(3+(st-3+k+DIRECT.length)%DIRECT.length):charge(no+k);
au.onended=()=>st>2?charge(0):charge(no+1);au.onplaying=()=>{rates=0;affiche()};
au.onerror=()=>{if(!au.getAttribute('src'))return;if(st>2)return affiche('Pas de signal');if(++rates<liste().length)charge(no+1);else affiche('Lecture impossible')};
document.addEventListener('visibilitychange',joue);
$('radio').onclick=()=>{$('reglage').hidden=true;$('poste').hidden=!$('poste').hidden;if(!$('poste').hidden&&!marche)$('rmarche').onclick()};
$('rmarche').onclick=()=>{marche=!marche;ecrit('casaRadio',marche?1:0);affiche();joue()};
$('rprec').onclick=()=>saute(-1);$('rsuiv').onclick=()=>saute(1);
$('rstation').onchange=e=>{const s=+e.target.value;e.target.blur();marche=true;ecrit('casaRadio',1);station(s);if(s===2&&!perso.length)affiche('Touche Choisir mes chansons')};
$('rchoix').onclick=()=>$('rfichiers').click();
$('rfichiers').onchange=e=>{const l=[...e.target.files];e.target.value='';if(!l.length)return;perso=l;marche=true;ecrit('casaRadio',1);station(2);base(c=>c.put(l,'l')).catch(()=>{})};
$('rvol').value=vol;$('rvol').oninput=e=>{vol=+e.target.value;au.volume=vol*bas;ecrit('casaRadioVol',e.target.value)};
try{base(c=>c.get('l')).then(l=>{if(l&&!perso.length)perso=l}).catch(()=>{})}catch(e){}
affiche();
window.RADIO={au,baisse(k){bas=k;au.volume=vol*k},regle(v){if(v===permis)return;permis=v;if(v&&!au.getAttribute('src'))charge(st===2?0:Math.random()*3|0);else joue()}};
}
