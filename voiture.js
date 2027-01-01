// Voiture electrique originale, construite par sections (aucune marque). Longueur 4,7 m, avant = +z, conducteur a gauche = +x.
{
const T=THREE,L=2.36,ROUES=[[.8,1.42],[-.8,1.42],[.8,-1.4],[-.8,-1.4]],RR=.345,RA=.42;
const lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const courbe=(P,x)=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]||i===P.length-1){const[a,b]=[P[i-1],P[i]];return lerp(a[1],b[1],sm(a[0],b[0],x))}};
const HAUT=[[-2.36,.98],[-1.9,1.03],[-.5,.97],[.9,.93],[1.7,.82],[2.36,.66]];
const bord=z=>Math.pow(Math.max(0,1-Math.pow(Math.abs(z/L),9)),.36);
function section(z,t){ // t : -1 (dessous) .. 1 (milieu du capot)
  const k=bord(z),w=.93*(z>0?lerp(1,.93,sm(.8,2.3,z)):lerp(1,.95,sm(-.8,-2.3,z)))*lerp(.72,1,k),h=courbe(HAUT,z),m=.56;
  const a=t*Math.PI/2,c=Math.pow(Math.max(0,Math.cos(a)),t>0?.30:.24);
  let x=w*c*lerp(.0,1,Math.min(1,k*1.02)),y=t>0?m+(h-m)*Math.pow(Math.sin(a),1.15)*lerp(.55,1,k):m-(m-.2)*Math.pow(Math.sin(-a),1.1)*lerp(.6,1,k);
  x-=.028*Math.min(1,c*3)*Math.exp(-Math.pow((y-.47)/.1,2))*k;x+=.012*Math.min(1,c*3)*Math.exp(-Math.pow((y-.78)/.045,2))*k;
  return[x,y];
}
function grille(us,vs,f,groupe){ // surface symetrique gauche/droite, triangles ranges par groupe de materiau
  const P=[],G={};
  for(const s of[1,-1]){const b=P.length/3;us.forEach(u=>vs.forEach(v=>{const p=f(u,v);P.push(p[0]*s,p[1],p[2])}));
    const n=vs.length;for(let i=0;i<us.length-1;i++)for(let j=0;j<n-1;j++){const g=groupe((us[i]+us[i+1])/2,(vs[j]+vs[j+1])/2,f((us[i]+us[i+1])/2,(vs[j]+vs[j+1])/2));if(g==null)continue;
      const a=b+i*n+j,c=a+n;(G[g]=G[g]||[]).push(...(s>0?[a,a+1,c,a+1,c+1,c]:[a,c,a+1,a+1,c,c+1]))}}
  const tout=new T.BufferGeometry();tout.setAttribute('position',new T.Float32BufferAttribute(P,3));tout.setIndex(Object.values(G).flat());tout.computeVertexNormals();
  // bord commun au milieu : normale sans composante laterale
  const N=tout.attributes.normal;for(let i=0;i<N.count;i++)if(Math.abs(P[i*3])<1e-4){const y=N.getY(i),z=N.getZ(i),l=Math.hypot(y,z)||1;N.setXYZ(i,0,y/l,z/l)}
  const R={};for(const g in G){const q=new T.BufferGeometry();q.setAttribute('position',tout.attributes.position);q.setAttribute('normal',N);q.setIndex(G[g]);R[g]=q}return R;
}
const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
// passages de roues : dans l'arche, le flanc commence au bord du cercle
const ARC=[1.42,-1.4],EP=.0008,zs=[...seq(-2.36,-2.1,8),...ARC.flatMap(w=>[w-RA-EP,w+RA+EP,...seq(0,1,26).map(t=>w-Math.cos(t*Math.PI)*RA)]),...seq(-2.02,-1.86,2),...seq(-.96,.98,30),...seq(1.86,2.08,3),...seq(2.1,2.36,8)].sort((a,b)=>a-b);
const arche=z=>ARC.find(w=>Math.abs(z-w)<=RA+1e-6);
const tDe=(z,y)=>{let a=-1,b=1;for(let i=0;i<26;i++){const m=(a+b)/2;section(z,m)[1]<y?a=m:b=m}return a};
const memo={},t0=z=>memo[z]??(memo[z]=(w=>w===undefined?-1:tDe(z,RR+Math.sqrt(Math.max(0,RA*RA-(z-w)**2))))(arche(z)));
const flanc=(z,t)=>{const a=t0(z),[x,y]=section(z,a+(t+1)/2*(1-a));return[x,y,z]};
const coque=grille(zs,[...seq(-1,0,18).slice(0,-1),...seq(0,1,20)],flanc,(z,t,p)=>ARC.some(w=>Math.abs(Math.abs(z-w)-RA-EP/2)<EP*.6)?null:p[1]<.285&&arche(z)===undefined?'noir':'peint');
// habitacle : pare-brise, arche peinte, toit vitre, lunette
const TOIT=[[-1.95,0],[-1.45,.27],[-.75,.455],[-.15,.5],[.3,.44],[.75,.22],[1.12,0]];
const hab=(z,v)=>{const h=(()=>{for(let i=1;i<TOIT.length;i++)if(z<=TOIT[i][0]){const p=TOIT,a=p[i-1],b=p[i],t=(z-a[0])/(b[0]-a[0]),m=(p[i+1]||b),l=(p[i-2]||a),s0=(b[1]-l[1])/(b[0]-l[0]),s1=(m[1]-a[1])/(m[0]-a[0]),d=b[0]-a[0];return(2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*d*s0+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*d*s1}return 0})();
  const a=v*Math.PI/2,y0=courbe(HAUT,z)-.03,w=lerp(.84,.60,Math.min(1,Math.pow(Math.sin(a),1.3)))*lerp(.86,1,sm(1.12,.3,z))*lerp(.8,1,sm(-1.95,-.9,z));
  return[w*Math.pow(Math.max(0,Math.cos(a)),.42),y0+Math.max(0,h)*Math.pow(Math.sin(a),.8)+.03*Math.sin(a),z]};
const vA=.50,vB=.60;
const cab=grille([...seq(-1.95,-1.02,16).slice(0,-1),-1.02,...seq(-.95,-.5,7),-.43,-.36,...seq(-.3,1.12,24)],[...seq(0,vA,8),...seq(vA,vB,3).slice(1),...seq(vB,1,12).slice(1)],hab,
  (z,v)=>{if(v>vA&&v<vB)return'peint';if(v<vA)return z<-1.25?'peint':z>-.43&&z<-.36||z<-.98&&z>-1.04?'noir':v<.04?'noir':'vitre';return z<.34&&z>-.98?'toit':z<-1.9||z>1.08?'noir':'vitre'});
const M={
  noir:new T.MeshStandardMaterial({color:0x0d0e10,roughness:.55,metalness:.2}),
  vitre:new T.MeshStandardMaterial({color:0x10191d,roughness:.04,metalness:.3,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false}),
  fonce:new T.MeshStandardMaterial({color:0x0b1114,roughness:.05,metalness:.5}),
  toit:new T.MeshStandardMaterial({color:0x07090b,roughness:.05,metalness:.6}),
  pneu:new T.MeshStandardMaterial({color:0x17181a,roughness:.9}),
  jante:new T.MeshStandardMaterial({color:0xb9bec4,roughness:.25,metalness:.9}),
  cuir:new T.MeshStandardMaterial({color:0xd9d2c6,roughness:.7}),
  blanc:new T.MeshStandardMaterial({color:0xffffff,emissive:0xf2f8ff,emissiveIntensity:1.6}),
  rouge:new T.MeshStandardMaterial({color:0x7c0610,emissive:0xff1626,emissiveIntensity:.7}),
  ecran:new T.MeshStandardMaterial({color:0x08131a,emissive:0x2c8fb5,emissiveIntensity:.7})};
// bandeau lumineux qui epouse la caisse
function bandeau(av,y,e,large){const P=[],I=[],n=48,R=4,s=av?1:-1;
  const zDe=(x,yy)=>{let a=1.2,b=2.3599;for(let k=0;k<24;k++){const m=(a+b)/2,z=s*m;section(z,tDe(z,yy))[0]>=x?a=m:b=m}return s*a};
  for(let i=0;i<=n;i++){const a=lerp(-1,1,i/n)*large;for(let r=0;r<=R;r++){const yy=y-e+2*e*r/R;P.push(a*1.006,yy,zDe(Math.max(.12,Math.abs(a)),yy)+s*.014)}
    if(i<n)for(let r=0;r<R;r++){const q=i*(R+1)+r,w=q+R+1;I.push(...(av?[q,w,q+1,q+1,w,w+1]:[q,q+1,w,q+1,w+1,w]))}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
const phare=bandeau(true,.655,.016,.80),feu=bandeau(false,.80,.022,.82);
const fus=(...l)=>THREE.mergeGeometries(l.map(g=>{g=g.index?g.toNonIndexed():g;return g}));
const box=(w,h,d,x,y,z,rx=0)=>new T.BoxGeometry(w,h,d).rotateX(rx).translate(x,y,z);
const pneu=new T.TorusGeometry(.262,.088,10,30).rotateY(Math.PI/2).scale(1.25,1,1);
const jante=(()=>{const l=[new T.CylinderGeometry(.06,.06,.17,14).rotateZ(Math.PI/2),new T.TorusGeometry(.222,.016,6,30).rotateY(Math.PI/2).translate(.075,0,0),new T.TorusGeometry(.222,.016,6,30).rotateY(Math.PI/2).translate(-.075,0,0)];
  for(let i=0;i<5;i++)for(const d of[-.17,.17])l.push(new T.BoxGeometry(.03,.2,.032).translate(.07,.125,0).rotateX(i*Math.PI*.4+d),new T.BoxGeometry(.03,.2,.032).translate(-.07,.125,0).rotateX(i*Math.PI*.4+d));return fus(...l)})();
const fondR=new T.CylinderGeometry(.2,.2,.05,20).rotateZ(Math.PI/2);
const puits=fus(...ROUES.map(([x,z])=>new T.CylinderGeometry(RA+.01,RA+.01,.38,26,1,true,-.05,Math.PI+.1).rotateZ(Math.PI/2).translate(Math.sign(x)*.712,RR,z)),...ROUES.map(([x,z])=>new T.CircleGeometry(RA+.01,24,-.33,Math.PI+.66).rotateY(Math.sign(x)*Math.PI/2).translate(Math.sign(x)*.56,RR,z)),box(1.1,.06,4.1,0,.24,0));
M.puits=new T.MeshStandardMaterial({color:0x050506,roughness:1,side:T.DoubleSide});
const inter=fus(box(1.3,.05,2.5,0,.36,-.35),box(1.42,.16,.34,0,.84,.78),box(.3,.16,1.1,0,.46,.05),box(.07,.2,.09,.36,.86,.6));
const sieges=fus(...[.37,-.37].flatMap(x=>[box(.48,.14,.5,x,.45,-.05),box(.46,.56,.13,x,.77,-.36,-.2),box(.25,.15,.1,x,1.13,-.45,-.2)]),box(1.06,.14,.5,0,.48,-.95),box(1.06,.5,.13,0,.8,-1.24,-.28));
const volant=new T.TorusGeometry(.17,.016,8,26).rotateX(-.35).translate(.37,.9,.47);
const retros=fus(...[1,-1].map(s=>new T.SphereGeometry(.1,14,10).scale(1.05,.68,.62).translate(s*1.0,1.0,.66))),brasR=fus(...[1,-1].map(s=>box(.14,.03,.05,s*.88,.96,.66)));
const joints=fus(...[1,-1].flatMap(s=>[box(.006,.42,.008,s*.934,.64,-.4),box(.006,.42,.008,s*.934,.64,.74),box(.006,.34,.008,s*.93,.68,-1.02)]));
const poig=fus(...[1,-1].flatMap(s=>[box(.012,.026,.2,s*.932,.8,-.18),box(.012,.026,.2,s*.93,.81,-.86)]));
const plaque=fus(box(.5,.11,.01,0,.5,2.372),box(.5,.11,.01,0,.56,-2.372));
// inscription : enseigne lumineuse sur le toit (avant et arriere) et lettres collees sur la vitre du toit
const TEXTE='For Hannaoui',PLAQUE='H.S ww 2027';
function ecrit(w,h,lignes,fond,encre){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  const f=()=>{x.clearRect(0,0,w,h);if(fond){x.fillStyle=fond;x.fillRect(0,0,w,h)}x.fillStyle=encre;x.textAlign='center';x.textBaseline='middle';const e=h/lignes.length;lignes.forEach((l,i)=>{let s=e*.78;do{x.font=`700 ${s}px Rubik,Arial,sans-serif`;s-=2}while(x.measureText(l).width>w*.92);x.fillText(l,w/2,e*(i+.53))});t.needsUpdate=true};f();document.fonts?.load('700 40px Rubik').then(f).catch(()=>{});return t}
function enseigne(g){const te=ecrit(1024,200,[TEXTE],'#fff8ea','#6d0012'),m=new T.MeshStandardMaterial({map:te,emissive:0xffffff,emissiveMap:te,emissiveIntensity:.16,roughness:.6}),y=hab(.12,1)[1]+.135;
  const b=new T.Mesh(new T.BoxGeometry(1.16,.25,.13).translate(0,y,.12),M.noir);b.castShadow=true;g.add(b,new T.Mesh(new T.PlaneGeometry(1.1,.215).rotateY(Math.PI).translate(0,y,.053),m),new T.Mesh(new T.PlaneGeometry(1.1,.215).translate(0,y,.187),m));
  g.add(new T.Mesh(new T.BoxGeometry(.66,.17,.012).translate(0,.56,-2.376),M.noir),new T.Mesh(new T.PlaneGeometry(.63,.142).rotateY(Math.PI).translate(0,.56,-2.3835),new T.MeshStandardMaterial({map:ecrit(1024,230,[PLAQUE],'#f7f7f2','#0c0d10'),roughness:.5})));
  const P=[],U=[],I=[],n=16,k=10;for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){const x=lerp(-.5,.5,i/n),z=lerp(-.93,-.13,j/k);let a=0,c=1;for(let q=0;q<22;q++){const o=(a+c)/2;hab(z,o)[0]>Math.abs(x)?a=o:c=o}P.push(x,hab(z,a)[1]+.01,z);U.push(1-i/n,j/k);if(i<n&&j<k){const q=i*(k+1)+j,w=q+k+1;I.push(q,q+1,w,q+1,w+1,w)}}
  const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(P,3));s.setAttribute('uv',new T.Float32BufferAttribute(U,2));s.setIndex(I);s.computeVertexNormals();g.add(new T.Mesh(s,new T.MeshStandardMaterial({map:ecrit(512,410,TEXTE.split(' '),null,'#fff8ea'),transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2})))}
window.creerVoiture=function(couleur,detail=true){
  const g=new T.Group(),peint=new T.MeshPhysicalMaterial({color:couleur,roughness:.32,metalness:.55,clearcoat:1,clearcoatRoughness:.06,shadowSide:T.FrontSide});
  const add=(geo,m,ombre)=>{const o=new T.Mesh(geo,m);o.castShadow=!!ombre;g.add(o);return o};
  for(const c of[coque,cab])for(const k in c)add(c[k],k==='peint'?peint:k==='vitre'&&!detail?M.fonce:M[k],k!=='vitre');
  add(puits,M.puits);add(inter,M.noir);add(sieges,M.cuir);add(phare,M.blanc);const feux=add(feu,M.rouge.clone());add(joints,M.noir);
  if(detail){enseigne(g);add(volant,M.noir);add(box(.36,.21,.015,0,1.0,.58,-.15),M.ecran);add(retros,peint);add(brasR,M.noir);add(poig,M.jante);add(plaque,M.cuir)}
  const roues=ROUES.map(([x,z])=>{const p=new T.Group(),r=new T.Group();p.position.set(x+Math.sign(x)*.005,RR,z);p.add(r);r.add(new T.Mesh(pneu,M.pneu),new T.Mesh(jante,M.jante),new T.Mesh(fondR,M.noir));r.children[0].castShadow=true;g.add(p);return{p,r,av:z>0}});
  return{g,peint,feux,roues,rouler(d,braq=0){for(const r of roues){r.r.rotation.x+=d/RR;if(r.av)r.p.rotation.y=braq}}};
};
}
