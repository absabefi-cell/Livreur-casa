// Radio de la voiture : musiques originales style annees 80, et les chansons du joueur (elles restent sur son telephone).
{
const $=i=>document.getElementById(i),CASA=[['Corniche 84','musique/corniche-84.mp3'],['Autoroute de nuit','musique/autoroute-de-nuit.mp3'],['Dernier été','musique/dernier-ete.mp3']];
const lit=(k,d)=>{try{return localStorage[k]??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage[k]=v}catch(e){}};
const au=new Audio();au.preload='none';
let marche=lit('casaRadio','1')==='1',st=0,no=0,perso=[],permis=false,url=null,rates=0;
au.volume=Math.min(1,Math.max(0,+lit('casaRadioVol','.6')||0));
const base=f=>new Promise((ok,non)=>{const r=indexedDB.open('casa-radio',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onerror=()=>non(r.error);r.onsuccess=()=>{const t=r.result.transaction('c','readwrite'),q=f(t.objectStore('c'));t.oncomplete=()=>{ok(q.result);r.result.close()};t.onerror=t.onabort=()=>{non(t.error);r.result.close()}}});
const liste=()=>st?perso.map(f=>[f.name.replace(/\.[^.]+$/,''),f]):CASA;
function affiche(t){const l=liste();$('rtitre').textContent=t||(l[no]?l[no][0]:'Aucune chanson');$('rstation').textContent=st?'Mes chansons':'Casa 80';$('rmarche').textContent=marche?'Éteindre':'Allumer';$('radio').textContent='Radio : '+(marche?'oui':'non')}
function charge(n){const l=liste();if(url){URL.revokeObjectURL(url);url=null}if(!l.length){au.removeAttribute('src');au.load();return affiche()}no=(n+l.length)%l.length;const s=l[no][1];au.src=typeof s==='string'?s:(url=URL.createObjectURL(s));affiche();joue()}
function joue(){if(marche&&permis&&!document.hidden&&au.getAttribute('src')){const p=au.play();if(p)p.catch(()=>{})}else au.pause()}
function station(s){st=s;rates=0;charge(0)}
au.onended=()=>charge(no+1);au.onplaying=()=>{rates=0};
au.onerror=()=>{if(!au.getAttribute('src'))return;if(++rates<liste().length)charge(no+1);else affiche('Lecture impossible')};
document.addEventListener('visibilitychange',joue);
$('radio').onclick=()=>{$('poste').hidden=!$('poste').hidden};
$('rmarche').onclick=()=>{marche=!marche;ecrit('casaRadio',marche?1:0);affiche();joue()};
$('rprec').onclick=()=>charge(no-1);$('rsuiv').onclick=()=>charge(no+1);
$('rstation').onclick=()=>{if(!st&&!perso.length)return $('rfichiers').click();station(st?0:1)};
$('rchoix').onclick=()=>$('rfichiers').click();
$('rfichiers').onchange=e=>{const l=[...e.target.files];e.target.value='';if(!l.length)return;perso=l;marche=true;ecrit('casaRadio',1);station(1);base(c=>c.put(l,'l')).catch(()=>{})};
$('rvol').value=au.volume;$('rvol').oninput=e=>{au.volume=+e.target.value;ecrit('casaRadioVol',e.target.value)};
try{base(c=>c.get('l')).then(l=>{if(l&&!perso.length)perso=l}).catch(()=>{})}catch(e){}
affiche();
window.RADIO={au,regle(v){if(v===permis)return;permis=v;if(v&&!au.getAttribute('src'))charge(Math.random()*CASA.length|0);else joue()}};
}
