// Les villes du jeu. Noms de rues dans l'ordre : x = -120, -60, 0, 60, 120 puis z = -120 ... 120 (le monument est du cote z = 168).
{
const volets=['#3f7d8c','#4b7a5b','#8a5a3a','#3f7d8c'];
const casa=[['مخبزة','Boulangerie','#a8481f'],['مقهى','Café','#0f6b57'],['حانوت','Épicerie','#c8102e'],['صيدلية','Pharmacie','#12794b'],['حلاق','Coiffeur','#1d4f7c'],['عصير','Jus frais','#d0761a'],['كتب','Librairie','#5a3a6b'],['زليج','Zellige','#136a7a']];
const VILLES={
casa:{toit:28,nom:'Casablanca',pays:'Maroc',mot:'Yalla, Yassine!',devise:'DH',cle:'casaDH',graine:7,zenith:[.16,.42,.72],horizon:[.78,.88,.92],brume:0xcfe3ea,soleil:0xfff0d2,force:3.1,murs:['#fbf6ea','#f5ecd9','#efe3cc','#ffffff','#f3dcc3','#e9d6c0'],volets,et:[3,4],balcons:.2,arbre:'palmier',feuille:0x3f7040,trottoir:'#c9b9a0',trottoir2:'#b8553d22',pelouse:0x6c9a4b,esplanade:0xded2ba,ligne:0xe8e6de,zellige:true,autos:[0xe9eaec,0x1f4e79,0x3a3d42,0xd8c9a6,0x0f5f4e,0xf4f4f2],carte:['#4fa3bd','#1d7f68'],enseignes:casa,
 x:['Bd Mohammed V','Bd Hassan II','Bd Moulay Youssef',"Bd d'Anfa",'Bd Zerktouni'],z:['Bd Ghandi','Bd Abdelmoumen','Bd de Paris','Avenue des FAR','Bd des Almohades']},
caire:{toit:35,nom:'Le Caire',pays:'Égypte',mot:'Ahlan, Le Caire!',devise:'EGP',cle:'caireEGP',graine:91,zenith:[.30,.50,.70],horizon:[.93,.85,.70],brume:0xe9dcc0,soleil:0xffe2ae,force:3.4,murs:['#e3cda6','#d9bd92','#cdb08a','#e8d9ba','#c9a27a','#dccbb0'],volets:['#7a5232','#5d6b4a','#8a6a4a'],et:[4,5],balcons:.13,arbre:'palmier',feuille:0x5a7a3c,trottoir:'#cdb78f',trottoir2:'#8a6a3a1c',pelouse:0x8a9a55,esplanade:0xdcc08a,ligne:0xe8e6de,zellige:true,autos:[0xf4f4f2,0x1c1c1e,0xf4f4f2,0xb5332b,0x5d7c93,0xd8c9a6],carte:['#dcc08a','#b8935a'],
 enseignes:[['كشري','Koshari','#b5332b'],['قهوة','Coffee','#5d3a1e'],['بقالة','Market','#12794b'],['صيدلية','Pharmacy','#1d7a4b'],['ذهب','Gold','#a67c1a'],['عصير','Juice','#d0761a'],['كتب','Books','#274d73'],['بهارات','Spices','#8f3f1c']],
 x:['Corniche du Nil','Rue Talaat Harb','Avenue Al-Haram','Rue Ramsès','Rue Kasr El Aini'],z:['Rue El Geish','Rue du 26 Juillet','Rue Kasr El Nil','Rue El Tahrir','Rue Faisal']},
ottawa:{toit:36,nom:'Ottawa',pays:'Canada',mot:'Bienvenue à Ottawa!',devise:'$ CA',cle:'ottawaCAD',graine:43,zenith:[.30,.48,.70],horizon:[.86,.90,.94],brume:0xe2eaf0,soleil:0xfff3e0,force:2.6,murs:['#a8604a','#b9a88e','#8f5040','#c8bda8','#9a8f86','#d6cdbd'],volets:null,brique:true,neige:true,et:[3,6],balcons:.04,arbre:'sapin',feuille:0x2f5a45,trottoir:'#e6ebee',trottoir2:'#9fb4c01c',pelouse:0xf3f6f8,esplanade:0xeef2f5,ligne:0xe8c23a,autos:[0xf4f4f2,0x8b1e24,0x2c3138,0x4b6a86,0xb9bec4,0x2f5a45],carte:['#dfe8ee','#5f8f7c'],
 enseignes:[['Bakery','Boulangerie','#a8481f'],['Coffee','Café','#5d3a1e'],['Grocery','Épicerie','#12794b'],['Drugs','Pharmacie','#1d4f7c'],['Skates','Patins','#8b1e24'],['Maple','Érable','#b5501c'],['Books','Librairie','#3c3f6b'],['Poutine','Poutine','#7a2a1c']],
 x:['Colonel By Drive','Elgin Street','Metcalfe Street',"O'Connor Street",'Bank Street'],z:['Slater Street','Albert Street','Queen Street','Sparks Street','Wellington Street']},
newyork:{toit:62,nom:'New York',pays:'États-Unis',mot:'Welcome to New York!',devise:'$ US',cle:'newyorkUSD',graine:57,zenith:[.18,.36,.66],horizon:[.80,.86,.92],brume:0xcddbe6,soleil:0xfff0dc,force:3,murs:['#9a5a44','#7d4636','#b59a7c','#8d8a86','#c7b9a0','#6f5a50'],volets:null,brique:true,et:[6,11],balcons:0,arbre:'erable',feuille:0x4b7a3c,trottoir:'#b4b4b0',trottoir2:'#00000010',pelouse:0x5f8f47,esplanade:0xbdb8ac,ligne:0xe8b92a,citernes:true,autos:[0xf2b705,0xf2b705,0x1c1c1e,0xf2b705,0xe9eaec,0xf2b705],carte:['#3f7f9c','#6fae96'],
 enseignes:[['24/7','Deli','#12794b'],['Fresh','Bagels','#b5501c'],['Slice','Pizza','#c8102e'],['Open','Diner','#1d4f7c'],['Rx','Drugstore','#8b1e24'],['Used','Books','#3c3f6b'],['Live','Jazz Club','#3a2a5c'],['Hot','Coffee','#5d3a1e']],
 x:['7th Avenue','6th Avenue','5th Avenue','Madison Avenue','Park Avenue'],z:['59th Street','57th Street','50th Street','42nd Street','34th Street']}
};
let id='casa';try{if(VILLES[localStorage.casaVille])id=localStorage.casaVille}catch(e){}
window.VILLES=VILLES;window.VILLE={id,...VILLES[id]};

// ---------- monuments ----------
window.MONUMENT={
caire({T,S,bte,fusion,mat,murs,dessin}){
 const pierre=dessin(512,512,(x,w)=>{x.fillStyle='#d8b67c';x.fillRect(0,0,w,w);for(let j=0;j<32;j++)for(let i=-1;i<12;i++){const k=(i*7+j*13)%5;x.fillStyle=['#caa468','#dcbd86','#c49c60','#e2c792','#d2ae73'][k<0?k+5:k];x.fillRect(i*46+(j%2)*23,j*16,45,14)}},true);pierre.repeat.set(5,4);
 const m=new T.MeshStandardMaterial({map:pierre,roughness:1,flatShading:true});
 for(const[x,z,r,h]of[[-38,292,62,78],[62,352,58,74],[142,402,40,50],[-120,330,16,20],[-146,352,14,17]]){const p=new T.Mesh(new T.ConeGeometry(r,h,4).rotateY(Math.PI/4),m);p.position.set(x,h/2-.3,z);S.add(p)}
 fusion([bte(900,.1,500,0,-.1,470)],mat(0xdcc08a),false,false);
 const q=mat(0xcfa768,{roughness:1}),tete=new T.SphereGeometry(2.7,14,12).scale(1,1.15,1).translate(34,9.6,189);
 fusion([bte(8,5,24,34,2.7,203),bte(6.6,3,20,34,6,204),bte(2.4,2,13,31,1.2,188),bte(2.4,2,13,37,1.2,188),bte(5,5,5,34,6,192),new T.CylinderGeometry(2.4,4.4,5.4,4).rotateY(Math.PI/4).translate(34,9.2,191.2),tete],q);murs.push([29,181,39,216]);
 const o=mat(0xe2d0a6),v=mat(0xb98f4a,{metalness:.5,roughness:.4}),cy=(a,b,h,x,y,z,n=10)=>new T.CylinderGeometry(a,b,h,n).translate(x,y,z);
 fusion([bte(22,11,18,-36,5.5,196),cy(1.7,2.1,30,-22,15,188),cy(2.6,1.7,1.6,-22,27,188),cy(1.1,1.3,9,-22,34,188),cy(1.7,1.1,1,-22,35,188)],o);fusion([new T.SphereGeometry(7.4,20,12,0,Math.PI*2,0,Math.PI/2).scale(1,1.1,1).translate(-36,11,196),new T.SphereGeometry(1.4,12,10).scale(1,1.5,1).translate(-22,39.6,188)],v);murs.push([-47,186,-25,205]);
},
ottawa({T,S,bte,fusion,mat,murs,dessin}){
 const g=mat(0xb7a488),c=mat(0x6f9c86,{roughness:.6}),n=mat(0xf7fafb),toit=(w,h,d,x,y,z)=>new T.CylinderGeometry(.55,1,1,4,1).rotateY(Math.PI/4).scale(w*.72,h,d*.72).translate(x,y+h/2,z);
 fusion([bte(78,15,18,0,7.5,200),bte(14,19,22,-34,9.5,200),bte(14,19,22,34,9.5,200),bte(18,20,20,0,10,199),bte(9,52,9,0,26,189),...[-1,1].flatMap(a=>[-1,1].map(b=>bte(1.6,58,1.6,a*4.6,29,189+b*4.6)))],g);
 fusion([toit(80,7,18,0,15,200),toit(15,10,23,-34,19,200),toit(15,10,23,34,19,200),toit(10.5,8,10.5,0,58,189),new T.ConeGeometry(3.6,11,4).rotateY(Math.PI/4).translate(0,70,189),...[-1,1].flatMap(a=>[-1,1].map(b=>new T.ConeGeometry(1.5,5,4).rotateY(Math.PI/4).translate(a*4.6,60.5,189+b*4.6)))],c);
 const f=[],arc=(x,y,z,w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h);s.quadraticCurveTo(-w/2,h+w*.7,0,h+w*1.1);s.quadraticCurveTo(w/2,h+w*.7,w/2,h);s.lineTo(w/2,0);return new T.ShapeGeometry(s,6).rotateY(Math.PI).translate(x,y,z)};
 for(let k=-8;k<=8;k++)if(Math.abs(k)>2)for(const y of[2,8])f.push(arc(k*3.1,y,190.9,1.4,2.6));for(const x of[-38,-34,-30,30,34,38])for(const y of[2,8,14])f.push(arc(x,y,188.9,1.5,2.4));for(const x of[-6.8,6.8])for(const y of[3,11])f.push(arc(x,y,188.9,1.6,3.4));f.push(arc(0,.2,184.4,4.4,6));for(const y of[14,23,32])f.push(arc(-1.6,y,184.4,1.6,4.4),arc(1.6,y,184.4,1.6,4.4));fusion(f,mat(0x2b3138,{roughness:.3}),false);
 const h=new T.Mesh(new T.CircleGeometry(3.1,28).rotateY(Math.PI),new T.MeshStandardMaterial({map:dessin(256,256,(x,w)=>{x.fillStyle='#f6f2e6';x.fillRect(0,0,w,w);x.translate(128,128);x.fillStyle='#22262b';for(let k=0;k<12;k++){x.fillRect(-4,-118,8,24);x.rotate(Math.PI/6)}x.fillRect(-5,-96,10,104);x.rotate(2);x.fillRect(-6,-66,12,74)})}));h.position.set(0,45,184.35);S.add(h);
 const dr=new T.Mesh(new T.PlaneGeometry(6,3).rotateY(Math.PI),new T.MeshStandardMaterial({side:T.DoubleSide,map:dessin(256,128,(x)=>{x.fillStyle='#fff';x.fillRect(0,0,256,128);x.fillStyle='#d52b1e';x.fillRect(0,0,64,128);x.fillRect(192,0,64,128);x.beginPath();[[128,18],[138,40],[152,34],[148,62],[166,52],[170,66],[186,70],[162,90],[132,92],[132,112],[124,112],[124,92],[94,90],[70,70],[86,66],[90,52],[108,62],[104,34],[118,40]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()})}));dr.position.set(-3.2,80,189);S.add(dr);fusion([bte(.16,8,.16,0,78,189)],mat(0xdddddd));
 murs.push([-41,189,41,211],[-5.4,184.4,5.4,194]);fusion([bte(900,.1,500,0,-.1,470)],n,false,false);
 // le canal Rideau gele
 fusion([bte(18,.06,84,-82,.2,173)],mat(0xa9cfe0,{roughness:.08,metalness:.1}),false);fusion([bte(1,.7,84,-92,.4,173),bte(1,.7,84,-72,.4,173)],g);murs.push([-92.5,131,-91.5,215],[-72.5,131,-71.5,215]);
 const N=700,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=Math.random()*60-30;p[i*3+1]=Math.random()*24;p[i*3+2]=Math.random()*60-30}const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));const fl=new T.Points(G,new T.PointsMaterial({color:0xffffff,size:.11,transparent:true,opacity:.85,depthWrite:false}));fl.frustumCulled=false;S.add(fl);
 return(dt,cam)=>{for(let i=0;i<N;i++){let y=p[i*3+1]-dt*(1.3+(i%5)*.25);if(y<0)y+=24;p[i*3+1]=y;p[i*3]+=dt*.35;const dx=p[i*3]-cam.x,dz=p[i*3+2]-cam.z;if(dx>30)p[i*3]-=60;else if(dx<-30)p[i*3]+=60;if(dz>30)p[i*3+2]-=60;else if(dz<-30)p[i*3+2]+=60}G.attributes.position.needsUpdate=true}
},
newyork({T,S,bte,fusion,mat,murs,dessin}){
 fusion([bte(900,.1,500,0,-.2,466)],mat(0x3f7f9c,{roughness:.14,metalness:.1}),false,false);
 const v=mat(0x6fae96,{roughness:.6,flatShading:true}),g=mat(0xb9ab92),or=mat(0xf0b93a,{metalness:.7,roughness:.25,emissive:0x6a4300}),X=-14,Z=252,cy=(a,b,h,x,y,z,n=14)=>new T.CylinderGeometry(a,b,h,n).translate(x,y,z);
 fusion([cy(24,26,2,X,.6,Z,20),cy(15,17,5,X,4,Z,10),bte(13,5,13,X,8.8,Z),bte(9,13,9,X,17.5,Z),bte(10.4,1.2,10.4,X,24.4,Z)],g);
 const bras=new T.CylinderGeometry(.75,1.15,11,8).rotateZ(.16).translate(X-4,47,Z);
 const c=[];for(let k=0;k<7;k++){const a=(k-3)*.42;c.push(new T.ConeGeometry(.28,3.4,5).translate(0,3.1,0).rotateZ(a).translate(X,51.4,Z-.2))}
 fusion([cy(2.5,4.5,15,X,32.5,Z,12),cy(2.1,2.6,5,X,42,Z,12),new T.SphereGeometry(1.65,14,12).scale(1,1.2,1).translate(X,47.4,Z),new T.SphereGeometry(2.1,12,8).scale(1.5,.7,1).translate(X,44.2,Z),cy(1.8,1.6,.9,X,49.2,Z),...c,bras,cy(1.2,.6,1.4,X-4.9,53,Z),bte(2.6,4,.7,X+3.4,40.6,Z-2),new T.CylinderGeometry(.7,.9,5,8).rotateZ(-.7).translate(X+2.8,42.4,Z-.8)],v);
 fusion([new T.SphereGeometry(1.15,10,8).scale(1,1.5,1).translate(X-4.9,54.9,Z)],or,false);
 const t=dessin(256,512,(x,w,h)=>{x.fillStyle='#a9b4bd';x.fillRect(0,0,w,h);for(let j=0;j<32;j++)for(let i=0;i<12;i++){x.fillStyle=(i*7+j*5)%9<2?'#f6dfa4':(i+j)%3?'#4f6676':'#5f7888';x.fillRect(i*21.3+4,j*16+4,13,9)}},true),l=[],R=(()=>{let s=77;return()=>(s=s*16807%2147483647)/2147483647})(),tour=(x,z,w,h,d)=>{const b=bte(w,h,d,x,h/2-1,z),u=b.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*Math.round(w/12),u.getY(i)*h/50);l.push(b)};
 for(let k=0;k<46;k++){const x=-330+k*14.6;if(Math.abs(x-X)<46)continue;tour(x,372+R()*70,15+R()*13,34+R()*96,16+R()*12)}
 tour(92,386,34,70,30);tour(92,386,25,112,22);tour(92,386,16,142,15);fusion(l,new T.MeshStandardMaterial({map:t,roughness:.5}),false,false);fusion([cy(.4,1.6,34,92,157,386,8)],mat(0xd9dee2,{metalness:.5}),false,false);
 // garde-corps du bord de l'eau
 const b=[bte(190,.12,.12,0,1.2,175)];for(let x=-94;x<=94;x+=4)b.push(bte(.1,1.1,.1,x,.7,175));fusion(b,mat(0x24302f,{metalness:.5,roughness:.5}));
}};
}
