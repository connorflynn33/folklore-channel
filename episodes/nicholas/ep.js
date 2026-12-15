// Saint Nicholas of Myra and the three innocents (Praxis de stratelatis): lit 3D cartoon
import * as K from './kit3d.js';const{T,W,H,PI,V,clamp,lerp,ss,rnd,M,TX,tex,mesh,box,sph,cyl,G,limb,ink}=K;
const vo=await(await fetch('vo.json')).json(),L=vo.lines,P=(i,j=0)=>L[i].parts[j];
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
await Promise.all([900,800,700].map(w=>document.fonts.load(`${w} 80px Mont`)));
const cam=new T.PerspectiveCamera(38,W/H,.05,300);
const look=(p,q,f=38)=>{cam.position.set(...p);cam.fov=f;cam.up.set(0,1,0);cam.lookAt(...q);cam.updateProjectionMatrix()};
const sh=(t,a=.012)=>[a*Math.sin(t*1.3)+a*.5*Math.sin(t*2.9),a*Math.sin(t*1.7+1)];
const dirL=(s,p,i=2.2,c='#fff',r=9,tg=[0,0,0])=>{const l=new T.DirectionalLight(c,i);l.position.set(...p);l.target.position.set(...tg);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const k=l.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=.5;k.far=120;l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=3;s.add(l,l.target);return l};
const st=i=>L[i].start-.22;
const soft=(c)=>tex(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64)});
const glow=(c,sz)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.scale.setScalar(sz);return s};
// key moments
const GRAB=P(6,0).s+.25,THROW=P(6,2).s+.2,HOOKGRAB=P(0,3).s-.05,APP=P(14,3).s+.1,OPEN=P(16,0).s-.1;
// ======== textures
const lime=(c='#e8dcc0',rx=6,ry=6)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.globalAlpha=.18;x.fillStyle=['#c8b898','#fff6e0','#b8a480','#d8c8a8'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,4+rnd(i+.2)*30,3+rnd(i+.3)*14,rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='rgba(90,70,40,.35)';for(let r=0;r<6;r++){x.lineWidth=2;x.beginPath();x.moveTo(0,r*86+20);x.lineTo(w,r*86+20+rnd(r)*10);x.stroke();for(let i=0;i<4;i++){const a=rnd(r*7+i)*w;x.beginPath();x.moveTo(a,r*86+20);x.lineTo(a+4,r*86+106);x.stroke()}}},rx,ry);
const rock=(rx=4,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle='#c8a878';x.fillRect(0,0,w,h);for(let i=0;i<1400;i++){x.globalAlpha=.25;x.fillStyle=['#a88458','#e0c8a0','#8a6a48','#d8b888','#b89468'][i%5];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,6+rnd(i+.2)*40,2+rnd(i+.3)*8,(rnd(i+.4)-.5)*.4,0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='rgba(60,40,20,.4)';x.lineWidth=2;for(let i=0;i<30;i++){const a=rnd(i+3)*w,b=rnd(i+4)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd(i)-.5)*30,b+40+rnd(i+1)*60);x.stroke()}},rx,ry);
const stoneT=(c='#b8a88a',rx=2,ry=2,mort='#4a4034')=>tex(512,512,(x,w,h)=>{x.fillStyle=mort;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.7+rnd(a+r)*.3;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,6);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const banded=(rx=10,ry=1)=>tex(512,512,(x,w,h)=>{x.fillStyle='#5a3426';x.fillRect(0,0,w,h);for(let r=0;r<24;r++){const stn=(r%8)<3;for(let i=0;i<9;i++){x.fillStyle=stn?['#d8ccb0','#c8bca0'][(rnd(r*9+i)*2)|0]:['#a05a3a','#8a4a30','#b06a48'][(rnd(r*9+i)*3)|0];x.fillRect(i*58+(r%2)*29-29,r*21.3+2,54,17)}}},rx,ry);
const marble=(c='#ece6dc',v='#a89a90',rx=4)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.strokeStyle=v;for(let i=0;i<22;i++){x.globalAlpha=.25+rnd(i)*.3;x.lineWidth=1+rnd(i+.3)*2.5;let a=rnd(i)*w,b=0;x.beginPath();x.moveTo(a,b);while(b<h){a+=(rnd(a+b+i)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}x.globalAlpha=1;x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.moveTo(0,i*128);x.lineTo(w,i*128);x.stroke()}},rx,rx);
const waterN=(rx=10)=>{const n=256,t=tex(n,n,(x,w,h)=>{const d=x.createImageData(w,h),hh=(a,b)=>Math.sin(a*.098+b*.04)*.6+Math.sin(a*.05-b*.11)*.5+Math.sin((a+b)*.21)*.25+Math.sin(a*.37-b*.29)*.12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=hh(i+1,j)-hh(i-1,j),dy=hh(i,j+1)-hh(i,j-1),k=(j*w+i)*4;d.data[k]=128+dx*90;d.data[k+1]=128+dy*90;d.data[k+2]=255;d.data[k+3]=255}x.putImageData(d,0,0)},rx,rx);t.colorSpace=T.NoColorSpace;return t};
// cross pattern of an icon bishop's robe (polystavrion)
const crosses=(bg,fg,rx=5,ry=4)=>tex(256,256,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.06)';x.fillRect(i,0,1.5,h)}x.fillStyle=fg;for(let r=0;r<4;r++)for(let c=0;c<4;c++){const a=c*64+(r%2)*32+32,b=r*64+32;x.fillRect(a-4,b-14,8,28);x.fillRect(a-12,b-4,24,8)}},rx,ry);
// ======== cast
function person(o={}){const{robe='#e8e0cc',skin='#e0b090',hair='#1a1410',beard=0,seed=0,robeMap}=o;const g=G(),sk=M({color:skin}),cl=M({map:robeMap||TX.cloth(robe,6,6),roughness:.9});
 const wd=o.wide||1;const pts=[[.36,0],[.35,.1],[.29,.5],[.24*wd,.9],[.26*wd,1.12],[.27*wd,1.34],[.19,1.47],[.08,1.52]].map(p=>new T.Vector2(p[0],p[1]));const body=mesh(new T.LatheGeometry(pts,40),cl,[0,0,0],[0,0,0],[1,1,.8]);g.add(body);
 if(o.belt)g.add(mesh(new T.TorusGeometry(.24*wd,.022,8,30),M({color:o.belt,metalness:o.beltM||0,roughness:.5}),[0,.95,0],[PI/2,0,0],[1,.8,1]));
 g.add(cyl(.07,.075,.14,sk,[0,1.56,0]));
 const hd=G();hd.position.y=1.82;g.add(hd);
 hd.add(sph(.24,sk,[0,0,0],[1,1.05,.88]),sph(o.ns||.045,M({color:o.nose||'#c88a6a'}),[0,-.03,.215],[1,.9,1.1]),sph(.045,sk,[-.23,-.01,0],[.5,1,.8]),sph(.045,sk,[.23,-.01,0],[.5,1,.8]));
 const hm=M({color:hair,roughness:.85,map:o.scarf?TX.cloth(hair,3,3):null});
 if(o.bald)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.5),hm,[0,-.01,-.03],[-2.0,0,0],[1.03,1.04,.98]));
 else if(o.scarf)hd.add(mesh(new T.SphereGeometry(.275,36,20,0,PI*2,0,1.75),hm,[0,.0,-.04],[-1.25,0,0],[1.04,1.06,1.0]),mesh(new T.CylinderGeometry(.2,.3,.45,24,1,true),Object.assign(hm.clone(),{side:2}),[0,-.32,-.08],[.15,0,0]));
 else if(hair&&!o.nohair)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.6),hm,[0,.02,-.03],[-1.05,0,0],[1.03,1.04,.98]),sph(.245,hm,[0,-.04,-.07],[1.03,.92,.82]));
 if(o.curls)for(let i=0;i<14;i++){const a=i/14*PI*2;if(Math.cos(a)>.35)continue;hd.add(sph(.06,hm,[Math.sin(a)*.22,.1+.06*Math.cos(a*2),Math.cos(a)*.2-.03]))}
 const bm=M({color:o.beardC||hair,roughness:.85});
 if(beard==1)hd.add(sph(.2,bm,[0,-.17,.05],[1.03,.8,.82]),mesh(new T.TorusGeometry(.06,.022,8,16,PI),bm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==2)hd.add(mesh(new T.TorusGeometry(.085,.016,8,16,PI),bm,[0,-.075,.205],[0,0,PI],[1.05,.5,1]),sph(.035,bm,[0,-.24,.14],[1,1.4,.8]));
 if(beard==3)hd.add(sph(.21,bm,[0,-.19,.05],[1.02,1.0,.8]),mesh(new T.TorusGeometry(.065,.024,8,16,PI),bm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==5)hd.add(sph(.215,M({color:o.beardC||hair,roughness:1,transparent:true,opacity:.45}),[0,-.1,.02],[1.0,.9,.86]));
 const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.08,.04,.185);const w=sph(.064,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.42]);const p=G(mesh(new T.CircleGeometry(.03,24),new T.MeshBasicMaterial({color:o.iris||'#24160e'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#fff'}),[.01,.011,.001],[0,0,0],1,{c:0}));p.position.z=.028;const lid=mesh(new T.SphereGeometry(.068,24,12,0,PI*2,0,PI/2),sk,[0,0,0],[0,0,0],[1,1.1,.48]);e.add(w,p,lid);hd.add(e);const bw=box(.09,o.bh||.022,.02,M({color:o.brow||'#1a120c'}),[s*.08,.14,.205]);hd.add(bw);return{w,p,lid,bw,s,e}});
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const am=o.bareArms?sk:cl;const aR=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hR),aL=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hL);
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,cl,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
const hw=(p,h)=>{p.g.updateMatrixWorld(true);return(h||p.hR).getWorldPosition(V())};
// Nicholas: blue under-robe, a pale robe covered with small crosses, a white omophorion with large crosses, grey beard, a bishop's staff
function nicholas(o={}){const p=person({robe:'#2e4a7a',skin:'#e0b08a',hair:'#c8c4bc',beard:3,bald:1,seed:.1,nose:'#c89070',brow:'#a8a49c',iris:'#2a1a10',beardC:'#d8d4cc'});
 const ph=M({map:crosses('#e8e0cc','#2a2226',4,3),side:2});p.g.add(mesh(new T.CylinderGeometry(.25,.44,1.12,36,1,true),ph,[0,.9,0],[0,0,0],[1,1,.85]),mesh(new T.TorusGeometry(.2,.06,10,28),ph,[0,1.45,-.01],[PI/2,0,0],[1,.85,1]));
 const om=M({map:tex(64,512,(x,w,h)=>{x.fillStyle='#f8f4ea';x.fillRect(0,0,w,h);x.fillStyle='#b8202a';x.fillRect(0,0,6,h);x.fillRect(w-6,0,6,h);x.fillStyle='#14101a';for(const y of[60,200,340,460]){x.fillRect(24,y,16,56);x.fillRect(10,y+16,44,14)}})});
 p.g.add(mesh(new T.TorusGeometry(.22,.05,8,30),om,[0,1.42,.02],[PI/2-.15,0,0],[1,.85,1]),box(.13,.85,.03,om,[.06,1.0,.29],[-.1,0,.12]));
 const gm=M({color:'#d8b450',metalness:.7,roughness:.35});const staff=G(cyl(.022,.026,2.0,M({map:TX.wood('#5a3a22',2)}),[0,0,0]),mesh(new T.TorusGeometry(.08,.022,8,16,PI*1.2),gm,[.05,1.08,0],[0,0,PI*.1]),sph(.04,gm,[0,1.0,0]));p.g.add(staff);ink(p.g);
 p.staff=(on=1)=>{staff.visible=on;const h=p.hL.position;staff.position.set(h.x+.02,h.y+.05,h.z);staff.rotation.set(0,0,-.04)};
 p.halo=glow('rgba(255,236,180,.9)',1.2);p.halo.visible=false;p.g.add(p.halo);
 if(o.vision){p.g.traverse(m=>{if(m.isMesh&&m.material.type=='MeshStandardMaterial'){m.material=m.material.clone();m.material.emissive=new T.Color('#ffe0a0');m.material.emissiveIntensity=.35}});p.aura=glow('rgba(255,225,160,.55)',4.0);p.aura.position.y=1.3;p.g.add(p.aura)}
 return p}
// executioner: big, bare arms, dark tunic and leather apron
function executioner(){const p=person({robe:'#3a2a22',skin:'#c89068',hair:'#1a120c',bald:1,beard:5,beardC:'#2a1a10',seed:.6,wide:1.25,bareArms:1,armW:1.35,brow:'#1a120c',bh:.03,belt:'#6a4a2a',nose:'#b07858'});
 p.g.add(box(.36,.7,.03,M({color:'#5a3a22'}),[0,.75,.27],[-.12,0,0]));ink(p.g);return p}
function sword(){const g=G(box(.07,.95,.012,M({color:'#d8dce4',metalness:.9,roughness:.25}),[0,.6,0]),mesh(new T.ConeGeometry(.035,.1,4),M({color:'#d8dce4',metalness:.9,roughness:.25}),[0,1.12,0],[0,PI/4,0],[1,1,.2]),box(.26,.04,.05,M({color:'#6a4a2a',metalness:.4,roughness:.5}),[0,.11,0]),cyl(.024,.024,.16,M({color:'#3a2414'}),[0,.02,0]),sph(.035,M({color:'#8a6a3a',metalness:.6,roughness:.4}),[0,-.07,0]));return ink(g)}
// the three innocents: plain tunics, blindfolds
function innocent(i){const p=person({robe:['#8a6a3a','#5a6a4a','#7a4a3a'][i],skin:['#d8a880','#c89470','#e0b48c'][i],hair:['#2a1a10','#4a3020','#1a1410'][i],beard:[2,0,1][i],seed:i*.3+.2,belt:'#3a2a1a'});
 const bf=mesh(new T.TorusGeometry(.245,.045,8,30),M({map:TX.cloth('#efe8d8',2,1)}),[0,.045,-.01],[PI/2,0,0],[1.02,.98,1]);p.hd.add(bf);p.bf=bf;ink(p.g);
 p.blind=on=>{bf.visible=on;p.ey.forEach(e=>e.e.visible=!on)};p.bound=()=>p.arms([-.12,1.0,-.24],[.12,1.0,-.24]);return p}
// the governor: broad, white toga with a red border, gold chain
function governor(){const p=person({robe:'#efe8d8',skin:'#e0aa88',hair:'#3a2a1a',curls:1,seed:.45,wide:1.35,nose:'#d08868',ns:.055,belt:'#c8a040',beltM:.7});
 p.g.add(mesh(new T.CylinderGeometry(.3,.44,1.05,30,1,true,PI*.1,PI*.8),M({map:TX.cloth('#efe8d8',5,5,(x,w,h)=>{x.fillStyle='#a02030';x.fillRect(w-36,0,22,h)}),side:2}),[0,.92,0],[0,0,-.12],[1,1,.85]),mesh(new T.TorusGeometry(.2,.02,8,24),M({color:'#e0c050',metalness:.8,roughness:.3}),[0,1.47,.04],[PI/2-.3,0,0]));ink(p.g);return p}
// officers: bronze cuirass, red cloak, crested helmet
function officer(i,armour=1){const p=person({robe:'#b8a888',skin:['#d8a07a','#e0b090','#c89068'][i],hair:['#2a1a10','#4a3020','#1a1410'][i],beard:[2,0,1][i],seed:i*.27+.3,belt:armour?'#6a4a2a':'#3a2a1a',brow:'#1a120c'});
 if(armour){const br=M({color:'#c08a3a',metalness:.75,roughness:.35});p.g.add(mesh(new T.CylinderGeometry(.27,.25,.5,28),br,[0,1.18,0],[0,0,0],[1,1,.82]));for(let k=0;k<7;k++)p.g.add(box(.1,.22,.03,M({color:'#6a3a22'}),[(k-3)*.075,.82,.22],[-.1,0,0]));
  p.g.add(mesh(new T.CylinderGeometry(.28,.45,1.15,30,1,true,PI*.55,PI*.9),M({map:TX.cloth('#a02420',4,4),side:2}),[0,.88,-.03],[0,0,0],[1,1,.85]));
  const hl=G(mesh(new T.SphereGeometry(.27,28,16,0,PI*2,0,PI*.55),br,[0,.04,-.02]),box(.04,.16,.42,M({color:'#b82020'}),[0,.34,-.04]),mesh(new T.TorusGeometry(.27,.02,6,28),br,[0,.06,-.02],[PI/2,0,0]));for(const s of[-1,1])hl.add(box(.03,.14,.1,br,[s*.265,-.06,-.04]));hl.position.y=.07;p.hd.add(hl);p.helm=hl}
 ink(p.g);return p}
function townsman(i){const sc=i%3==1;return ink(person({robe:['#b85a3a','#4a6a8a','#c8b070','#6a4a6a','#7a8a5a','#a87a4a','#e0d4b8','#5a5a6a'][i%8],skin:['#e0b090','#c89068','#d8a880','#b88060','#e8c0a0'][i%5],hair:sc?['#7a3a4a','#3a5a6a','#d8c8a0'][i%3]:['#1a1410','#4a3020','#2a1a10','#8a8070'][i%4],scarf:sc,beard:sc?0:[0,2,1,3][i%4],seed:i*.13,belt:['#5a3a1a','#3a2a1a'][i%2]}).g)}
function constantine(){const p=person({robe:'#5a1a5a',skin:'#e0b090',hair:'#3a2a1a',seed:.33,iris:'#3a2a1a',belt:'#d8b040',beltM:.7});
 p.g.add(mesh(new T.CylinderGeometry(.28,.45,1.1,30,1,true,PI*.2,PI*1.5),M({map:TX.cloth('#6a1e6a',4,4,(x,w,h)=>{x.fillStyle='#d8b040';x.fillRect(0,h*.88,w,10)}),side:2}),[0,.9,-.02],[0,0,0],[1,1,.85]),sph(.06,M({color:'#e0c050',metalness:.8,roughness:.3}),[-.18,1.45,.13]));
 const dia=G(mesh(new T.TorusGeometry(.25,.025,8,32),M({color:'#e0c050',metalness:.85,roughness:.25}),[0,0,0],[PI/2,0,0]));for(let k=0;k<8;k++){const a=k/8*PI*2;dia.add(sph(.025,M({color:k%2?'#f8f4f0':'#c02040',roughness:.2}),[Math.sin(a)*.25,0,Math.cos(a)*.25]))}dia.position.set(0,.1,-.01);dia.rotation.x=-.1;p.hd.add(dia);ink(p.g);return p}
function bag(){const m=M({color:'#6a4a2a'});return ink(G(sph(.12,m,[0,0,0],[1,1.1,1]),cyl(.03,.05,.08,m,[0,.13,0]),mesh(new T.TorusGeometry(.04,.01,6,12),M({color:'#c8a040'}),[0,.12,0],[PI/2,0,0])))}
// ======== SETS
const S={};
// Myra: a limestone terrace below a cliff of rock-cut tombs, the sea far below to the east
const hfM=(x,z)=>{const e=ss(7,9.5,x);return lerp(.03*Math.sin(x*.7+z*.4)+.02*Math.sin(x*2.1-z*1.7)+Math.max(0,-z-9)*.06,-7,e)+ss(-9,-13,z)*2};
S.myra=(mode='day')=>{const s=new T.Scene(),gold=mode=='gold';
 const skc=gold?['#3a3a7a','#f08a5a','#ffd090']:['#2a78c8','#8ac8f0','#f0e8d0'];s.fog=new T.FogExp2(gold?'#f0b090':'#cfe0f0',gold?.012:.009);
 const sk=K.sky(...skc,{stars:gold?30:0});s.add(sk);const pm=new T.PMREMGenerator(R),envS=new T.Scene();envS.add(K.sky(...skc,{stars:0}));const env=pm.fromScene(envS,.02).texture;
 if(gold){const sun=glow('rgba(255,200,130,1)',40);sun.position.set(60,6,30);s.add(sun);s.add(mesh(new T.CircleGeometry(2.6,40),new T.MeshBasicMaterial({color:'#ffe8b0',fog:false,toneMapped:false}),[70,6,35],[0,-PI/2-.45,0],1,{c:0,r:0}))}
 s.add(K.ground(160,280,M({map:lime(gold?'#d8b890':'#d4c4a4',40,40)}),hfM));
 // the sea and the harbour
 const wn=waterN(40);s.add(mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:gold?'#2a3a5a':'#1a6a8a',roughness:.08,metalness:.5,envMap:env,envMapIntensity:1,normalMap:wn,normalScale:new T.Vector2(.18,.18)}),[100,-6.2,0],[-PI/2,0,0],1,{c:0}));s.wn=wn;
 const ship=(i)=>{const g=G(),hm=M({map:TX.wood(['#6a3a22','#4a2a1a','#7a4a2a'][i%3],6)});g.add(mesh(new T.CylinderGeometry(.9,.6,7,16,1,false,0,PI),hm,[0,0,0],[0,0,PI/2],[1,1,.8]),cyl(.08,.1,6,M({color:'#4a3020'}),[0,3,0]),box(.1,.1,4.2,M({color:'#4a3020'}),[0,5.4,0]),mesh(new T.PlaneGeometry(4,3.6),M({map:TX.cloth(['#e8dcc0','#c86a40','#e8dcc0'][i%3],2,2,(x,w,h)=>{x.fillStyle='rgba(120,40,30,.6)';x.fillRect(0,h*.4,w,24)}),side:2}),[0,3.6,.12],[0,PI/2,0]));for(let k=0;k<9;k++)g.add(box(.05,.05,2.2,M({color:'#3a2414'}),[(k-4)*.7,-.25,0],[.6,0,0]));g.rotation.y=PI/2;return ink(g)};
 for(let i=0;i<5;i++){const q=ship(i);q.position.set(22+rnd(i)*24,-6.2,-10+i*7+rnd(i+.3)*4);q.rotation.y=PI/2+(rnd(i+.5)-.5)*.5;s.add(q)}
 const lm=M({map:rock(14,5)});
 // the cliff with temple-fronted rock tombs
 const cl=new T.PlaneGeometry(90,34,90,34);const cp=cl.attributes.position;for(let i=0;i<cp.count;i++){const x=cp.getX(i),y=cp.getY(i);cp.setZ(i,1.4*Math.sin(x*.21+y*.13)+.7*Math.sin(x*.63-y*.41)+.3*Math.sin(x*1.7+y*1.3))}cl.computeVertexNormals();s.add(mesh(cl,lm,[0,7,-18],[0,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(90,30),lm,[0,24,-30],[-PI/2.6,0,0],1,{c:0}));
 const tomb=(w=1.6,h=2.2)=>{const g=G(),c=M({map:rock(1,1),color:'#f0dcc0'});g.add(box(w+.5,h+.4,.5,c,[0,h/2,-.2]),box(w,h,.3,M({color:'#3a2a1e'}),[0,h/2-.05,.02]));for(const s_ of[-1,1])g.add(cyl(.1,.12,h,c,[s_*(w/2-.08),h/2,.16]),box(.3,.12,.3,c,[s_*(w/2-.08),h+.05,.16]));g.add(box(w+.8,.22,.55,c,[0,h+.2,.05]));const tr=new T.Shape([[-w/2-.4,0],[w/2+.4,0],[0,.75]].map(q=>new T.Vector2(...q)));g.add(mesh(new T.ExtrudeGeometry(tr,{depth:.45,bevelEnabled:false}),c,[0,h+.31,-.15]));g.add(box(w*.4,h*.5,.06,M({color:'#8a7058'}),[0,h*.3,.18]));return ink(g)};
 [[-9,3,1.6],[-6,6.5,1.2],[-2.5,4,1.5],[1,7.5,1.1],[3.5,3.2,1.7],[7,6,1.3],[-12,8,1.1],[10,9,1],[-4,10.5,1],[5,11,1.2],[13,4,1.4]].forEach(([x,y,sc],i)=>{const t=tomb(1.5,2.1);t.position.set(x,y,-17.2+Math.sin(x*.21+y*.13)*1.4+.3);t.scale.setScalar(sc);s.add(t)});
 // town houses and olive trees between
 const rf=M({color:'#b85a34',roughness:.8});for(let i=0;i<26;i++){const x=(rnd(i+5)-.5)*34,z=-9-rnd(i+.4)*7;if(Math.abs(x)<5&&z>-11)continue;const w=1.6+rnd(i)*1.6,h=1.4+rnd(i+.2)*1.4;const b=G(box(w,h,w*.8,M({map:lime(['#f4ecdc','#ecdcc0','#f0e4cc'][i%3],1,1)}),[0,h/2,0]),mesh(new T.ConeGeometry(w*.75,.7,4),rf,[0,h+.35,0],[0,PI/4,0],[1,1,.8]),box(.3,.5,.05,M({color:'#3a2a20'}),[0,.3,w*.4+.01]));b.position.set(x,hfM(x,z),z);b.rotation.y=(rnd(i+.7)-.5)*.4;s.add(ink(b))}
 const olive=i=>{const g=G(cyl(.08,.14,1.2,M({color:'#5a4a3a'}),[0,.6,0],[.1*(rnd(i)-.5),0,.2*(rnd(i+1)-.5)]));for(let k=0;k<5;k++)g.add(sph(.45+rnd(i+k)*.25,M({color:gold?'#6a7a4a':'#7a8a5a'}),[(rnd(i*3+k)-.5)*1,1.4+rnd(i+k*.3)*.5,(rnd(i*5+k)-.5)*.8],[1,.7,1]));return ink(g)};
 for(let i=0;i<22;i++){const x=(rnd(i+9)-.5)*30,z=(rnd(i+.6)-.5)*24;if(Math.abs(x)<7.5&&z>-8.5&&z<9)continue;if(x>7)continue;const o=olive(i);o.position.set(x,hfM(x,z),z);o.scale.setScalar(.9+rnd(i)*.5);s.add(o)}
 // parapet along the terrace edge
 for(let i=0;i<14;i++){const z=-8+i*1.5;s.add(box(.5,.6,1.45,M({map:stoneT('#e0d0b0',1,1)}),[7.6,.3,z]))}
 // the governor's dais with a red awning
 const DA=G(box(2.6,.5,2.0,M({map:stoneT('#ece0c8',2,1)}),[0,.25,0]),box(.9,1.0,.7,M({color:'#8a6a3a'}),[0,1.0,-.5]),box(1.0,.12,.8,M({color:'#a02030'}),[0,.82,-.45]));for(const x of[-1.2,1.2])for(const z of[-.9,.9])DA.add(cyl(.05,.05,2.8,M({color:'#d8c8a0'}),[x,1.9,z]));DA.add(mesh(new T.PlaneGeometry(2.6,2.0),M({map:TX.cloth('#b02a2a',3,2,(x,w,h)=>{x.fillStyle='#e0c050';x.fillRect(0,0,w,10);x.fillRect(0,h-10,w,10)}),side:2}),[0,3.3,0],[-PI/2,0,0]));DA.position.set(-4.2,0,-3.6);DA.rotation.y=.7;s.add(ink(DA));s.dais=DA;
 // the execution block
 s.add(ink(G(cyl(.35,.38,.45,M({map:TX.wood('#6a4a2a',3)}),[0,.22,-1.6],[0,0,0],{n:16}))));
 // lights
 s.add(new T.HemisphereLight(gold?'#ffd0b0':'#cfe8ff',gold?'#6a4a3a':'#b89a70',gold?1.0:1.25));
 s.sun=dirL(s,gold?[30,6,14]:[9,14,9],gold?2.8:3.0,gold?'#ffb070':'#fff0d8',13,[0,0,-1]);
 const fl=new T.DirectionalLight(gold?'#a08ad0':'#a8c8ff',.7);fl.position.set(-6,4,10);s.add(fl);
 // cast
 s.nic=nicholas();s.nic.staff=()=>{};s.nic.g.children.forEach(o=>{if(o.isGroup&&o.children.length==3&&o.children[0].geometry&&o.children[0].geometry.type=='CylinderGeometry'&&o.children[0].geometry.parameters.height==2)o.visible=false});s.ex=executioner();s.ex.g.scale.setScalar(1.1);s.inn=[0,1,2].map(innocent);s.gov=governor();s.off=[0,1,2].map(i=>officer(i));s.sw=sword();s.bribe=person({robe:'#3a5a3a',skin:'#d8a07a',hair:'#3a5a3a',scarf:1,seed:.9});ink(s.bribe.g);s.bag=bag();
 [s.nic.g,s.ex.g,...s.inn.map(p=>p.g),s.gov.g,...s.off.map(p=>p.g),s.sw,s.bribe.g,s.bag].forEach(o=>s.add(o));
 s.crowd=[];for(let i=0;i<16;i++){const c=townsman(i);const a=-1.25+i/15*2.5,r=4.4+(i%3)*.8+rnd(i)*.3;c.position.set(Math.sin(a)*r*.95,0,-1.6+Math.cos(a)*r);c.rotation.y=PI+a+(rnd(i+.3)-.5)*.3;s.add(c);s.crowd.push(c)}
 s.tick=t=>{sk.tick(t);wn.offset.set(t*.01,t*.004)};return s};
// Constantinople at dusk from the sea: banded walls, towers, domes, the porphyry column
S.city=()=>{const s=new T.Scene(),skc=['#1a1a4a','#c85a6a','#ffb070'];s.fog=new T.FogExp2('#b06a6a',.012);const sk=K.sky(...skc,{stars:120});s.add(sk);const pm=new T.PMREMGenerator(R),envS=new T.Scene();envS.add(K.sky(...skc,{stars:0}));const env=pm.fromScene(envS,.02).texture;
 const sg=glow('rgba(255,180,120,1)',40);sg.position.set(-30,4,-80);s.add(sg);
 const wn=waterN(40);s.add(mesh(new T.PlaneGeometry(300,300),new T.MeshStandardMaterial({color:'#2a2a4a',roughness:.06,metalness:.6,envMap:env,envMapIntensity:1.1,normalMap:wn,normalScale:new T.Vector2(.2,.2)}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(200,60),M({color:'#6a5a4a'}),[0,2,-40],[-PI/2+.15,0,0],1,{c:0}));
 const bm=M({map:banded(14,1)}),WZ=-12;s.add(box(80,4,1.5,bm,[0,2,WZ]));for(let i=0;i<12;i++){const x=-33+i*6;s.add(ink(G(box(2.2,6,2.2,bm,[x,3,WZ+.3]),box(2.5,.3,2.5,M({color:'#c8b898'}),[x,6.1,WZ+.3]))));for(let k=0;k<4;k++)s.add(box(.5,.5,.3,bm,[x-1.5+k*1.2+.6,4.3,WZ+.8]))}
 const wl=M({map:stoneT('#d8c4a8',1,1)}),rf=M({color:'#a8502e'});for(let i=0;i<60;i++){const x=(rnd(i+5)-.5)*70,z=WZ-3-rnd(i+.4)*24;const w=2+rnd(i)*3,h=2+rnd(i+.2)*5+(-z-15)*.25;const b=G(box(w,h,w*.8,wl,[0,h/2,0]),mesh(new T.ConeGeometry(w*.75,1,4),rf,[0,h+.5,0],[0,PI/4,0],[1,1,.8]));for(let k=0;k<2;k++)b.add(box(.3,.5,.05,new T.MeshBasicMaterial({color:rnd(i*3+k)>.4?'#ffb860':'#2a1a18'}),[(k-.5)*w*.4,h*.6,w*.4+.01]));b.position.set(x,0,z);s.add(b)}
 for(const [x,z,r] of[[-8,-24,4],[10,-30,5],[24,-22,3]]){s.add(ink(G(cyl(r,r,r*1.2,wl,[x,r*.6+4,z]),mesh(new T.SphereGeometry(r*.95,32,16,0,PI*2,0,PI/2),M({color:'#8a8a98'}),[x,r*1.2+4,z]))))}
 s.add(ink(G(cyl(.9,1,14,M({color:'#7a2a3a',roughness:.4}),[2,11,-20]),box(2.4,2,2.4,wl,[2,3.5,-20]),cyl(1.2,1.2,.5,M({color:'#d8c8a0'}),[2,18.2,-20]))));const statue=person({robe:'#d8b450',skin:'#d8b450',hair:'#d8b450'});statue.g.position.set(2,18.4,-20);statue.g.scale.setScalar(.9);statue.arms([-.5,1.9,.3],[.32,.8,.1]);s.add(statue.g);
 const ship=G(mesh(new T.CylinderGeometry(.9,.6,7,16,1,false,0,PI),M({map:TX.wood('#4a2a1a',6)}),[0,0,0],[0,0,PI/2],[1,1,.8]),cyl(.08,.1,6,M({color:'#3a2a1a'}),[0,3,0]),mesh(new T.PlaneGeometry(3.6,3.2),M({color:'#d8c8a8',side:2}),[0,3.6,.12],[0,0,0]));ship.position.set(-7,0,-4);s.add(ink(ship));s.ship=ship;
 s.add(new T.HemisphereLight('#ffc0b0','#3a2a3a',1.0));dirL(s,[-20,8,-20],2.2,'#ffa070',20,[0,0,-12]);const fl=new T.DirectionalLight('#8a80d0',.8);fl.position.set(5,6,12);s.add(fl);
 s.tick=t=>{sk.tick(t);wn.offset.set(t*.01,t*.005);ship.position.y=.05*Math.sin(t*1.2);ship.rotation.z=.02*Math.sin(t*.9)};return s};
// a prison cell in Constantinople
S.cell=(mode='night')=>{const s=new T.Scene(),dawn=mode=='dawn';const sm=M({map:stoneT('#6a6a70',3,2,'#2a2a30')}),fm=M({map:stoneT('#5a5550',3,3,'#201e1c')});
 s.add(box(8,.2,8,fm,[0,-.1,0]),box(8,5,.3,sm,[0,2.5,-3]),box(.3,5,8,sm,[-3.2,2.5,0]),box(.3,5,8,sm,[3.2,2.5,0]),box(8,.3,8,sm,[0,4.6,0]));
 // barred window high on the back wall, with moonlight (or morning)
 s.add(box(1.1,.8,.32,new T.MeshBasicMaterial({color:dawn?'#ffd8a0':'#5a78b8'}),[.6,3.6,-3.0]));for(let i=0;i<4;i++)s.add(cyl(.025,.025,.8,M({color:'#2a2a2a',metalness:.6}),[.2+i*.27,3.6,-2.84]));
 s.moon=new T.SpotLight(dawn?'#ffd0a0':'#7a98e8',dawn?30:22,14,.32,.5,1.2);s.moon.position.set(.6,3.6,-2.9);s.moon.target.position.set(-.3,0,1.2);s.moon.castShadow=true;s.moon.shadow.mapSize.set(1024,1024);s.add(s.moon,s.moon.target);
 const beam=mesh(new T.ConeGeometry(1.0,4.6,24,1,true),new T.MeshBasicMaterial({color:dawn?'#ffd8a0':'#8aa8ff',transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:2}),[.15,1.6,-.9],[-.48,0,.2],1,{c:0,r:0});s.add(beam);
 // straw, chains, the door with bars (front-left wall)
 for(let i=0;i<120;i++)s.add(box(.3,.01,.015,M({color:'#a88a48'}),[(rnd(i)-.5)*3.2-.5,.02,(rnd(i+.3)-.5)*2.5-.8],[0,rnd(i+.6)*3,0],{c:0}));
 for(const x of[-1.8,-.2,1.6]){for(let k=0;k<5;k++)s.add(mesh(new T.TorusGeometry(.05,.012,6,12),M({color:'#3a3a3a',metalness:.7,roughness:.5}),[x,2.2-k*.09,-2.82],[0,k%2?PI/2:0,0]))}
 s.door=G(box(1.2,2.3,.12,M({map:TX.wood('#3a2a20',4)}),[.6,1.15,0]));for(let i=0;i<3;i++)s.door.add(cyl(.02,.02,.5,M({color:'#2a2a2a'}),[.35+i*.25,1.8,.07]));s.door.position.set(-3.05,0,.4);s.door.rotation.y=PI/2;s.add(ink(s.door));
 s.dl=new T.PointLight('#ffb060',0,10,1.4);s.dl.position.set(-3.6,1.6,1.0);s.add(s.dl);s.add(mesh(new T.PlaneGeometry(1.2,2.3),new T.MeshBasicMaterial({color:'#ffcc80',toneMapped:false}),[-3.3,1.15,1.0],[0,PI/2,0],1,{c:0,r:0}));
 s.add(new T.HemisphereLight(dawn?'#806a58':'#3a4a68','#0a0808',dawn?1.1:.9));{const f=new T.DirectionalLight(dawn?'#ffd0a0':'#c89060',.6);f.position.set(2,3,6);s.add(f)}
 s.tor=new T.PointLight('#ff9a48',dawn?0:6,9,1.4);s.tor.position.set(2.6,2.6,2.4);s.add(s.tor);
 s.off=[0,1,2].map(i=>officer(i,0));s.off.forEach(p=>s.add(p.g));s.warm=glow('rgba(255,210,140,.9)',3);s.warm.visible=false;s.add(s.warm);
 s.tick=t=>{s.tor.intensity=(dawn?0:6)*(1+.12*Math.sin(t*11)+.06*Math.sin(t*23))};return s};
// the palace: a bedchamber with purple hangings, and a hall with a throne
S.palace=(mode='night')=>{const s=new T.Scene(),dawn=mode=='dawn';
 s.add(box(24,.2,24,M({map:marble('#e8e0d4','#9a8a80',6)}),[0,-.1,0]),box(24,7,.3,M({map:marble('#d8ccbc','#8a7a70',3)}),[0,3.5,-5]),box(.3,7,24,M({map:marble('#d8ccbc','#8a7a70',3)}),[-5,3.5,0]),box(.3,7,24,M({map:marble('#d8ccbc','#8a7a70',3)}),[7,3.5,0]),box(24,.3,24,M({color:'#4a3a2a'}),[0,6.8,0]));
 const pur=M({map:TX.cloth('#5a1a5a',3,4,(x,w,h)=>{x.fillStyle='#d8b040';x.fillRect(0,h-14,w,8);for(let i=0;i<4;i++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*64,0,20,h)}}),side:2});
 for(const x of[-3.6,-1.2,1.2,3.6])s.add(ink(G(cyl(.28,.3,6.6,M({color:'#7a2a3a',roughness:.35}),[x,3.3,-4.4]),box(.8,.3,.8,M({color:'#e0c070',metalness:.6,roughness:.4}),[x,6.5,-4.4]),box(.8,.3,.8,M({color:'#e0c070',metalness:.6,roughness:.4}),[x,.15,-4.4]))));
 for(const x of[-2.4,2.4])s.add(mesh(new T.PlaneGeometry(1.8,6),pur,[x,3.3,-4.7]));
 // the window
 s.add(mesh(new T.PlaneGeometry(1.4,2.6),new T.MeshBasicMaterial({color:dawn?'#ffd8a8':'#3a5890'}),[0,3.0,-4.83]));
 s.win=new T.SpotLight(dawn?'#ffd0a0':'#7a90d8',dawn?40:16,22,.5,.6,1.1);s.win.position.set(0,3.4,-4.6);s.win.target.position.set(-1,0,2);s.win.castShadow=true;s.win.shadow.mapSize.set(1024,1024);s.add(s.win,s.win.target);
 // the bed (left) with gold frame and a purple cover
 const bed=G(box(1.6,.5,2.6,M({color:'#c8a040',metalness:.6,roughness:.4}),[0,.25,0]),box(1.5,.25,2.5,M({color:'#efe8dc'}),[0,.6,0]),box(1.7,1.4,.12,M({color:'#c8a040',metalness:.6,roughness:.4}),[0,.9,-1.3]),sph(.4,M({color:'#f4eee4'}),[0,.82,-.9],[1.5,.4,.8]));bed.position.set(-2.6,0,-1.4);s.add(ink(bed));s.bed=bed;
 s.cover=mesh(new T.BoxGeometry(1.62,.2,1.5),M({map:TX.cloth('#5a1a5a',3,3,(x,w,h)=>{x.fillStyle='#d8b040';x.fillRect(0,h-16,w,10)})}),[-2.6,1.08,-.9]);s.add(s.cover);
 // the throne (right)
 const th=G(box(1.3,.5,1.1,M({color:'#c8a040',metalness:.65,roughness:.35}),[0,.25,0]),box(1.2,.2,1.0,M({color:'#6a1e6a'}),[0,.75,0]),box(1.3,1.8,.15,M({color:'#c8a040',metalness:.65,roughness:.35}),[0,1.5,-.5]),box(1.0,1.4,.05,M({color:'#6a1e6a'}),[0,1.5,-.4]));th.position.set(3.4,0,-2.4);s.add(ink(th));
 s.add(box(2.4,.2,2,M({map:marble('#c8bca8','#7a6a60',1)}),[3.4,.0,-2.2]));
 // oil lamps on stands
 s.lamps=[[-4.2,-3.2],[-.6,-3.2],[1.9,-3],[4.9,-3]].map(([x,z])=>{const g=G(cyl(.03,.05,1.4,M({color:'#c8a040',metalness:.7,roughness:.4}),[0,.7,0]),sph(.12,M({color:'#c8a040',metalness:.7,roughness:.4}),[0,1.45,0],[1.4,.5,1]));const f=mesh(new T.SphereGeometry(.04,12,8),new T.MeshBasicMaterial({color:'#fff0b8'}),[.1,1.56,0],[0,0,0],[1,2,1],{c:0});const gw=glow('rgba(255,170,80,.9)',.9);gw.position.set(.1,1.56,0);const l=new T.PointLight('#ffa860',dawn?1:4.5,9,1.5);l.position.set(.1,1.7,.2);g.add(f,gw,l);g.position.set(x,0,z);g.l=l;g.f=f;s.add(ink(g));return g});
 s.add(new T.HemisphereLight(dawn?'#ffe0c8':'#4a4a7a',dawn?'#6a4a3a':'#201418',dawn?1.2:.8));{const f=new T.DirectionalLight(dawn?'#ffe0c0':'#d8a070',dawn?.9:1.1);f.position.set(3,4,9);s.add(f)}
 s.con=constantine();s.add(s.con.g);s.vis=nicholas({vision:1});s.add(s.vis.g);s.pre=person({robe:'#4a5a7a',skin:'#d8a880',hair:'#5a4a3a',beard:2,seed:.6,belt:'#c8a040'});s.riv=person({robe:'#2a4a2a',skin:'#c89068',hair:'#1a1410',beard:1,seed:.2,belt:'#8a6a2a'});ink(s.pre.g);ink(s.riv.g);s.add(s.pre.g,s.riv.g);s.bag=bag();s.add(s.bag);
 s.off=[0,1,2].map(i=>officer(i,0));s.off.forEach(p=>s.add(p.g));
 s.tick=t=>{s.lamps.forEach((g,i)=>{const k=1+.1*Math.sin(t*11+i*2)+.06*Math.sin(t*23+i);g.l.intensity=(dawn?1:4.5)*k;g.f.scale.set(1,2*k,1)})};return s};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
// ======== SCENES
const sc=[];let cache={};const get=k=>cache[k]||(cache[k]=k=='myra'?S.myra():k=='gold'?S.myra('gold'):k=='city'?S.city():k=='cell'?S.cell():k=='celld'?S.cell('dawn'):k=='palace'?S.palace():S.palace('dawn'));
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
const run=(p,t)=>{const w=Math.sin(t*9);p.arms([-.3,1.05+.1*w,.25+.3*w],[.3,1.05-.1*w,.25-.3*w]);return Math.abs(w)*.06};
const NB=V(1.55,0,-2.0);// where Nicholas stands beside the executioner
const EX=V(.55,0,-2.2),INN=[-1.15,0,1.15].map(x=>V(x,-.62,-1.0)),GOV=V(-4.2,.5,-3.9),OFF=[V(5.0,0,-.6),V(5.6,0,.4),V(5.2,0,1.4)];
// executioner holding the sword: raise 0..1
const exPose=(s,t,raise=1,hold=1)=>{const e=s.ex;e.g.position.copy(EX);e.g.rotation.set(0,0,0);const y=lerp(.95,1.75,raise),z=lerp(.35,.12,raise);e.arms([lerp(-.08,-.24,raise),y,lerp(z,.28,raise)],[lerp(.08,-.06,raise),y-.05,lerp(z,.28,raise)]);e.face(t,{open:.7,stern:.8});e.hd.rotation.set(-.1*raise,0,0);if(hold){const h=hw(e);s.sw.position.copy(h);s.sw.rotation.set(lerp(1.4,-.25,raise),0,0)}};
// Myra: everyone in place
function mbase(s,t,o={}){s.tick(t);const n=s.nic;n.g.visible=!!o.nic;n.g.position.copy(NB);n.g.rotation.set(0,-PI/2+.3,0);n.hd.rotation.set(0,0,0);n.arms([-.3,.85,.15],[.3,1.0,.2]);n.staff();n.face(t,{open:.85});n.halo.visible=false;
 exPose(s,t,o.raise==null?1:o.raise);s.ex.g.visible=o.ex!==0;
 s.inn.forEach((p,i)=>{p.g.visible=o.inn!==0;p.g.position.copy(INN[i]);p.g.rotation.set(0,(i-1)*-.15,0);p.hd.rotation.set(.35,0,0);p.bound();p.blind(o.blind!==0);p.face(t+i,{open:.5,fear:.3})});
 const gv=s.gov;gv.g.position.copy(GOV);gv.g.rotation.set(0,.7,0);gv.hd.rotation.set(0,0,0);gv.arms([-.32,.95,.25],[.32,.95,.25]);gv.face(t,{open:.7,smile:.2});
 s.off.forEach((p,i)=>{p.g.position.copy(OFF[i]);p.g.rotation.set(0,-PI/2-.25,0);p.hd.rotation.set(0,0,0);p.arms([-.3,.8,.1],[.3,.8,.1]);p.face(t+i,{open:.85,stern:.3})});
 s.bribe.g.visible=false;s.bag.visible=false;s.crowd.forEach(c=>c.visible=true)}
const reach=(n,p,k,rest=[-.3,.9,.2])=>{n.g.updateMatrixWorld(true);const q=n.g.worldToLocal(p.clone());n.arms([lerp(rest[0],q.x,k),lerp(rest[1],q.y,k),lerp(rest[2],q.z,k)],[.3,1.0,.2])};
const clear=(s,c,r=1.7,tg)=>s.crowd.forEach(m=>{const px=m.position.x,pz=m.position.z;if(Math.hypot(px-c[0],pz-c[2])<r)m.visible=false;if(tg){const dx=tg[0]-c[0],dz=tg[2]-c[2],l=dx*dx+dz*dz,q=clamp(((px-c[0])*dx+(pz-c[2])*dz)/l);if(Math.hypot(c[0]+dx*q-px,c[2]+dz*q-pz)<.8&&q<.9)m.visible=false}});
const hide=(s,...k)=>k.forEach(x=>{const o=s[x];(Array.isArray(o)?o:[o]).forEach(p=>(p.g||p).visible=false)});
// 0 hook: the raised sword against the sky, low angle
add(0,P(0,2).s-.15,'myra',(s,t,u)=>{mbase(s,t);hide(s,'crowd','inn');const c=sh(t,.008);look([lerp(3.0,2.6,u)+c[0],.5+c[1],lerp(1.2,.8,u)],[.55,2.1,-2.2],lerp(42,38,u))});
// 1 then a bishop grabbed the blade (flash forward)
add(P(0,2).s-.15,st(1),'myra',(s,t,u)=>{mbase(s,t,{nic:1});hide(s,'crowd');const k=ss(HOOKGRAB-.45,HOOKGRAB+.1,t);const n=s.nic;reach(n,hw(s.ex).add(V(.04,.04,0)),k);n.staff();n.face(t,{open:.95,stern:.8,ly:.5});n.hd.rotation.set(-.2*k,0,0);s.ex.face(t,{open:lerp(.7,1,k),fear:.5*k,stern:.8*(1-k)});const c=sh(t,.006);look([lerp(2.6,2.3,u)+c[0],1.55+c[1],lerp(1.9,1.6,u)],[1.05,1.75,-2.1],lerp(34,31,u))});
// 2 Myra, on the coast of Lycia (title)
add(st(1),st(2),'myra',(s,t,u)=>{mbase(s,t,{ex:0,inn:0});s.sw.visible=false;look([lerp(16,13,u),lerp(9,7.5,u),lerp(16,13,u)],[-2,3,-10],44)});
// 3 three men of the town condemned
add(st(2),P(2,2).s-.15,'myra',(s,t,u)=>{mbase(s,t,{raise:0,blind:0});s.sw.visible=true;s.inn.forEach((p,i)=>{p.g.position.y=0;p.g.position.z=-1.0;p.hd.rotation.set(.15,0,0);p.face(t+i,{open:.85,fear:.4,ly:-.3})});const cp=[lerp(-1,1,u),1.9,6.6];clear(s,cp,1.7,[0,0,-1.2]);look(cp,[0,1.3,-1.2],38)});
// 4 they had done nothing wrong: close on a face
add(P(2,2).s-.15,st(3),'myra',(s,t,u)=>{mbase(s,t,{raise:0,blind:0});s.inn.forEach((p,i)=>{p.g.position.y=0;p.hd.rotation.set(.05,0,0);p.face(t+i,{open:.9,fear:.5,ly:.2,lx:-.3})});const[c,h]=front(s.inn[1],lerp(1.9,1.5,u),.3,-.05);look(c,h,30)});
// 5 the governor takes bribes
add(st(3),st(4),'myra',(s,t,u)=>{mbase(s,t,{raise:0,blind:0});const gv=s.gov,b=s.bribe;b.g.visible=true;b.g.position.set(GOV.x+.85,GOV.y,GOV.z-.15);b.g.rotation.set(0,-PI/2-.5,0);b.face(t,{open:.7,smile:.3,lx:-.3});const k=ss(P(3,1).s,P(3,1).s+.8,t);b.arms([-.3,lerp(.9,1.25,k),lerp(.2,.45,k)],[.3,.85,.1]);const h=hw(b);s.bag.visible=true;s.bag.position.set(h.x,h.y-.1,h.z);gv.arms([-.32,.95,.25],[lerp(.32,.25,k),lerp(.95,1.15,k),lerp(.25,.55,k)]);gv.face(t,{open:.65,smile:.5*k,lx:.3});gv.hd.rotation.set(0,.2,0);look([GOV.x+lerp(2.2,1.9,u),GOV.y+1.6,GOV.z+lerp(3.2,2.8,u)],[GOV.x+.45,GOV.y+1.4,GOV.z-.1],lerp(34,30,u))});
// 6 they knelt, eyes bound; the sword goes up
add(st(4),st(5),'myra',(s,t,u)=>{const k=ss(P(4,2).s-.2,P(4,2).e+.3,t);mbase(s,t,{raise:k});const cp=[lerp(-.6,-.2,u),lerp(1.6,1.8,u),lerp(6.6,5.8,u)];clear(s,cp,1.7,[0,0,-1.8]);look(cp,[.2,1.3,-1.8],40)});
// 7 a man came running through the crowd
add(st(5),P(5,2).s-.15,'myra',(s,t,u)=>{mbase(s,t,{nic:1});const n=s.nic,z=lerp(9,3.0,u),x=lerp(1.5,.8,u);n.g.position.set(x,0,z);n.g.rotation.set(0,PI,0);n.g.position.y+=run(n,t);n.staff();n.face(t,{open:.95,stern:.7});s.crowd.forEach((c,i)=>{const d=c.position.x-x;if(Math.abs(c.position.z-z)<1.6&&Math.abs(d)<1.4)c.position.x+=Math.sign(d||1)*.01});const cp=[x+.25,2.2,z+2.7];clear(s,cp,1.8,[x*.3,0,z-4]);look(cp,[x*.3,1.2,z-4],40)});
// 8 Nicholas, the bishop of Myra
add(P(5,2).s-.15,st(6),'myra',(s,t,u)=>{mbase(s,t,{nic:1});const n=s.nic;const z=lerp(1.6,.8,u);n.g.position.set(.7,0,z);n.g.rotation.set(0,PI,0);n.g.position.y+=walk(n,t,5);n.staff();n.face(t,{open:.95,stern:.8,ly:.2});n.g.updateMatrixWorld(true);const h=n.hd.getWorldPosition(V());look([h.x-.6,h.y-.15,h.z-2.0],[h.x,h.y-.1,h.z],lerp(34,28,u))});
// 9 he took the sword from the executioner's hand
add(st(6),P(6,2).s-.15,'myra',(s,t,u)=>{mbase(s,t,{nic:1});const n=s.nic,k=ss(GRAB-.6,GRAB,t),q=ss(GRAB+.1,GRAB+1.0,t);n.g.position.copy(NB);const e=s.ex;const y=lerp(1.97,1.3,q);e.arms([lerp(-.08,-.3,q),y,lerp(0,.1,q)],[lerp(.08,.3,q),y,lerp(0,.1,q)]);reach(n,hw(e).add(V(.04,.04,0)),k*(1-q));if(q>0)n.arms([-.3,lerp(1.9,1.6,q),lerp(.25,.35,q)],[.3,1.0,.2]);n.staff();n.face(t,{open:.95,stern:.9,ly:.4});n.hd.rotation.set(-.2*k,0,0);
 e.face(t,{open:lerp(.7,1,q),fear:.6*q,stern:.8*(1-q),mouth:.4*q});if(q>.01){const h=hw(n);s.sw.position.copy(h);s.sw.rotation.set(-.25,0,lerp(0,.5,q))}
 const c=sh(t,.005);look([1.5+c[0],2.05+c[1],2.5],[1.05,1.6,-2.1],lerp(32,30,u))});
// 10 and threw it to the ground
add(P(6,2).s-.15,st(7),'myra',(s,t,u)=>{mbase(s,t,{nic:1});const n=s.nic,e=s.ex,k=ss(THROW-.3,THROW+.35,t);e.arms([-.3,1.3,.1],[.3,1.3,.1]);e.face(t,{open:1,fear:.6,mouth:.3});n.arms([lerp(-.3,-.55,k),lerp(1.6,.9,k),lerp(.35,.5,k)],[.3,1.0,.2]);n.staff();n.face(t,{open:.95,stern:.9});const f=ss(THROW,THROW+.35,t);const h=hw(n);s.sw.position.set(lerp(h.x,2.2,f),lerp(h.y,.12,f)+Math.sin(f*PI)*.3,lerp(h.z,-.1,f));s.sw.rotation.set(lerp(-.25,PI/2,f),lerp(0,.8,f),lerp(.5,0,f));
 if(t<THROW+.15)look([1.6,1.3,2.8],[1.1,1.4,-1.8],34);else{const c=sh(t,.004);look([3.0+c[0],.35,.9],[2.2,.05,-.1],lerp(30,26,u))}});
// 11 he untied the three men
add(st(7),st(8),'myra',(s,t,u)=>{mbase(s,t,{nic:1});s.sw.position.set(2.2,.12,-.1);s.sw.rotation.set(PI/2,.8,0);const e=s.ex;e.g.position.set(1.6,0,-3.2);e.arms([-.3,.85,.1],[.3,.85,.1]);e.face(t,{open:.9,fear:.4});const n=s.nic;n.g.position.set(-.55,0,-1.85);n.g.rotation.set(0,0,0);n.arms([-.2,1.05,.45],[.2,1.05,.5]);n.face(t,{open:.85,smile:.4,ly:-.4});n.hd.rotation.set(.3,0,0);
 s.inn.forEach((p,i)=>{const k=ss(P(7,0).s+.4*i,P(7,0).s+.4*i+.7,t);p.blind(k<.5);p.hd.rotation.set(lerp(.35,-.05,k),0,0);p.face(t+i,{open:.95,awe:.3*k,smile:.5*k,ly:.3*k});if(k>.5)p.arms([-.3,.85,.2],[.3,.85,.2])});const cp=[lerp(-.6,-.2,u),1.6,3.6];clear(s,cp,1.5,[-.3,0,-1.2]);look(cp,[-.3,1.25,-1.2],38)});
// 12 he went to the governor: injustice, bribery
add(st(8),P(8,3).s-.15,'myra',(s,t,u)=>{mbase(s,t,{nic:1,raise:0,blind:0});s.sw.visible=false;hide(s,'inn');const n=s.nic;n.g.position.set(GOV.x+1.4,0,GOV.z+1.5);n.g.rotation.set(0,PI+.75,0);const k=ss(P(8,1).s-.3,P(8,1).s,t);n.arms([lerp(-.3,-.25,k),lerp(.9,1.55,k),lerp(.15,.55,k)],[.3,1.0,.2]);n.staff();n.face(t,{open:.95,stern:1,mouth:(t>P(8,1).s&&t<P(8,2).e)?.25:.1});const gv=s.gov;gv.g.rotation.y=.7+.15;gv.face(t,{open:1,fear:.5*k});gv.hd.rotation.set(0,0,0);
 if(t<P(8,1).s-.15)look([GOV.x+3.8,1.9,GOV.z+.2],[GOV.x+.9,1.6,GOV.z+.9],36);else{const c=sh(t,.006);look([GOV.x-.3+c[0],2.35+c[1],GOV.z-.9],[GOV.x+1.4,1.7,GOV.z+1.5],32)}});
// 13 he named every crime: the crowd watching
add(P(8,3).s-.15,st(9),'myra',(s,t,u)=>{mbase(s,t,{nic:1,raise:0,blind:0});s.sw.visible=false;hide(s,'inn');const n=s.nic;n.g.position.set(GOV.x+1.4,0,GOV.z+1.5);n.g.rotation.set(0,PI+.75,0);n.arms([-.25,1.55,.55],[.3,1.0,.2]);n.staff();s.gov.face(t,{open:1,fear:.6});const cp=[lerp(3,1.6,u),2.4,6.4];clear(s,cp,1.8,[-2.2,0,-2.4]);look(cp,[-2.2,1.4,-2.4],40)});
// 14 Eustathius begs forgiveness and is forgiven
add(st(9),st(10),'myra',(s,t,u)=>{mbase(s,t,{nic:1,raise:0,blind:0});s.sw.visible=false;hide(s,'inn');const gv=s.gov,k=ss(P(9,2).s-.4,P(9,2).s+.3,t),f=ss(P(9,3).s,P(9,3).s+.6,t);gv.g.position.set(GOV.x+1.0,lerp(0,-.45,k),GOV.z+1.0);gv.g.rotation.y=.75;gv.hd.rotation.set(.4*k,0,0);gv.arms([-.15,lerp(.95,1.35,k),lerp(.25,.4,k)],[.15,lerp(.95,1.35,k),lerp(.25,.4,k)]);gv.face(t,{open:.5,fear:.5*(1-f),ly:-.4});
 const n=s.nic;n.g.position.set(GOV.x+1.75,0,GOV.z+1.85);n.g.rotation.set(0,PI+.75,0);n.arms([lerp(-.3,-.15,f),lerp(.9,1.45,f),lerp(.15,.55,f)],[.3,1.0,.2]);n.staff();n.face(t,{open:.85,smile:.45*f,stern:.6*(1-f),ly:-.4});const cp=[GOV.x-1.1,1.75,GOV.z+4.9];clear(s,cp,1.5,[GOV.x+1.4,0,GOV.z+1.4]);look(cp,[GOV.x+1.35,1.1,GOV.z+1.4],36)});
// 15 three army officers had watched it all
add(st(10),P(10,2).s-.15,'myra',(s,t,u)=>{mbase(s,t,{nic:1,ex:0,raise:0,blind:0});s.sw.visible=false;s.inn.forEach((p,i)=>{p.g.position.y=0});s.nic.g.position.set(.6,0,-.4);s.nic.g.rotation.set(0,PI/2,0);s.off.forEach((p,i)=>p.face(t+i,{open:.95,awe:.35,lx:-.3}));const cp=[lerp(1.3,1.6,u),1.85,lerp(1.4,1.1,u)];clear(s,cp,1.8,[5.3,0,.3]);s.gov.g.visible=false;look(cp,[5.3,1.65,.4],lerp(36,33,u))});
// 16 later, in Constantinople, betrayed
add(P(10,2).s-.15,st(11),'city',(s,t,u)=>{s.tick(t);look([lerp(-2,2,u),lerp(2.5,3.2,u),lerp(16,13,u)],[0,7,-16],44)});
// 17 jealous rivals bribe a prefect; the emperor believes the lie
add(st(11),P(11,1).s-.15,'palace',(s,t,u)=>{s.tick(t);[s.con,s.vis,...s.off].forEach(p=>p.g.visible=false);const p=s.pre,r=s.riv;p.g.visible=r.g.visible=true;p.g.position.set(.2,0,-.8);p.g.rotation.set(0,-.9,0);r.g.position.set(1.0,0,-.2);r.g.rotation.set(0,PI-.6+PI*.0,0);r.g.rotation.y=-2.2;const k=ss(P(11,0).s+.3,P(11,0).s+1.0,t);r.arms([-.3,lerp(.9,1.2,k),lerp(.2,.45,k)],[.3,.85,.1]);const h=hw(r);s.bag.visible=true;s.bag.position.set(h.x,h.y-.1,h.z);p.arms([-.3,lerp(.85,1.15,k),lerp(.1,.45,k)],[.3,.85,.1]);p.face(t,{open:.7,smile:.4*k,lx:.4});r.face(t,{open:.7,smile:.3,stern:.4,lx:-.4});look([-.4,1.75,2.4],[.6,1.5,-.5],34)});
add(P(11,1).s-.15,st(12),'palace',(s,t,u)=>{s.tick(t);[s.vis,s.riv,...s.off].forEach(p=>p.g.visible=false);s.bag.visible=false;const c=s.con,p=s.pre;c.g.visible=p.g.visible=true;c.g.position.set(3.4,.35,-2.45);c.g.rotation.set(0,0,0);c.arms([-.3,.95,.3],[.3,.95,.3]);c.face(t,{open:.7,stern:.7});p.g.position.set(2.5,0,-1.3);p.g.rotation.set(0,.9,0);p.arms([-.2,1.25,.35],[.3,.85,.1]);p.face(t,{open:.7,mouth:.25*Math.abs(Math.sin(t*8))});const k=ss(P(11,2).s,P(11,2).e,t);look([lerp(2.0,2.6,k),lerp(1.8,2.1,k),lerp(2.4,1.6,k)],[3.2,lerp(1.8,2.1,k),-2.3],lerp(36,30,k))});
// 18 in the dark of their cell, one of them remembered Myra
const cbase=(s,t)=>{s.tick(t);s.off.forEach((p,i)=>{p.g.visible=true;p.g.position.set([-1.4,-.1,1.2][i],-.55,[-1.6,-1.9,-1.5][i]);p.g.rotation.set(0,[.3,0,-.3][i],0);p.hd.rotation.set(.35,0,0);p.arms([-.15,.95,.35],[.15,.95,.35]);p.face(t+i,{open:.5,ly:-.6,fear:.3})});s.warm.visible=false};
add(st(12),st(13),'cell',(s,t,u)=>{cbase(s,t);const p=s.off[1],k=ss(P(12,2).s-.3,P(12,2).e,t);p.hd.rotation.set(lerp(.35,-.35,k),0,0);p.face(t,{open:lerp(.5,.95,k),ly:lerp(-.6,.8,k),awe:.3*k});if(t<P(12,1).s-.1)look([lerp(1.8,1.4,u),2.2,3.0],[0,.9,-1.6],40);else{const[c,h]=front(p,1.5,.35,-.15);look(c,h,30)}});
// 19 God of Saint Nicholas, have mercy on us
add(st(13),st(14),'cell',(s,t,u)=>{cbase(s,t);const k=ss(st(13),P(13,0).e,t);s.off.forEach((p,i)=>{const q=ss(st(13)+i*.3,st(13)+i*.3+.8,t);p.arms([-.04,lerp(.95,1.32,q),lerp(.35,.34,q)],[.04,lerp(.95,1.32,q),lerp(.35,.34,q)]);p.hd.rotation.set(lerp(.35,-.2,q),0,0);p.face(t+i,{open:.25,ly:.6,awe:.3*q})});s.warm.visible=true;s.warm.position.set(0,2.2,-1.2);s.warm.material.opacity=.4*ss(P(13,2).s,st(14),t);look([lerp(.5,.0,u),lerp(1.2,1.5,u),lerp(2.2,1.6,u)],[0,1.1,-1.9],lerp(40,36,u))});
// 20 that night the emperor sleeps
const lie=(c,sit=0)=>{c.g.visible=true;c.g.position.set(-2.6,lerp(.85,.8,sit),lerp(-.25,-.7,sit));c.g.rotation.set(lerp(-PI/2,-PI/2+.6,sit),0,0);c.hd.rotation.set(0,0,0);c.arms([-.3,.85,.25],[.3,.85,.25])};
add(st(14),P(14,3).s-.15,'palace',(s,t,u)=>{s.tick(t);[s.vis,s.pre,s.riv,...s.off].forEach(p=>p.g.visible=false);s.bag.visible=false;lie(s.con);s.con.face(t,{open:0});look([lerp(-.4,-.8,u),2.3,lerp(-.2,-.6,u)],[-2.6,1.0,-2.0],36)});
// 21 a bishop by his bed
const visAt=(s,t,k)=>{const v=s.vis;v.g.visible=k>.02;v.g.position.set(-1.25,.0,-1.0);v.g.rotation.set(0,-PI/2+.35,0);v.g.scale.setScalar(lerp(.8,1,k));v.aura.material.opacity=.7*k;v.arms([-.3,.85,.2],[.3,1.0,.2]);v.staff();v.face(t,{open:.85,stern:.5});v.g.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissiveIntensity=.18+.08*Math.sin(t*2)})};
add(P(14,3).s-.15,st(15),'palace',(s,t,u)=>{s.tick(t);[s.pre,s.riv,...s.off].forEach(p=>p.g.visible=false);s.bag.visible=false;lie(s.con);s.con.face(t,{open:0});const k=ss(APP,APP+1.0,t);visAt(s,t,k);look([-3.9,1.9,2.6],[-1.8,1.3,-.9],38)});
// 22 free the three men; the emperor wakes
add(st(15),st(16),'palace',(s,t,u)=>{s.tick(t);[s.pre,s.riv,...s.off].forEach(p=>p.g.visible=false);s.bag.visible=false;const w=ss(P(15,2).s,P(15,2).s+.8,t);lie(s.con,w);s.con.face(t,{open:lerp(0,1,w),fear:.5*w,awe:.4*w});visAt(s,t,1);const sp=(t>P(15,0).s&&t<P(15,1).e)||(t>P(15,2).s&&t<P(15,3).e);s.vis.face(t,{open:.9,stern:.6,mouth:sp?.15+.2*Math.abs(Math.sin(t*9)):.1});s.vis.arms([-.3,lerp(.85,1.3,ss(P(15,0).s,P(15,0).s+.5,t)),.45],[.3,1.0,.2]);s.vis.staff();
 if(t<P(15,2).s-.1){const[c,h]=front(s.vis,2.0,-.3,-.1);look(c,h,32)}else look([-.6,1.8,1.2],[-2.6,1.4,-1.5],36)});
// 23 at dawn the emperor set them free: the cell door opens
add(st(16),P(16,2).s-.15,'celld',(s,t,u)=>{s.tick(t);const k=ss(OPEN,OPEN+1.2,t);s.door.rotation.y=PI/2+k*1.4;s.dl.intensity=lerp(0,30,k);s.off.forEach((p,i)=>{p.g.visible=true;const q=ss(OPEN+.6+i*.25,OPEN+1.6+i*.25,t);p.g.position.set([-1.4,-.1,1.2][i],lerp(-.55,0,q),[-1.6,-1.9,-1.5][i]);p.g.rotation.set(0,lerp([.3,0,-.3][i],-PI/2-.4,q),0);p.hd.rotation.set(lerp(.35,0,q),0,0);p.arms([-.3,.85,.15],[.3,.85,.15]);p.face(t+i,{open:.95,awe:.4*q,smile:.3*q,lx:-.5*q})});look([-2.3,1.6,2.7],[0,1.1,-1.6],40)});
// 24 it is not I who frees you; it is Nicholas
add(P(16,2).s-.15,st(17),'dawn',(s,t,u)=>{s.tick(t);[s.vis,s.pre,s.riv].forEach(p=>p.g.visible=false);s.bag.visible=false;s.cover.visible=true;const c=s.con;c.g.visible=true;c.g.position.set(3.4,.35,-2.45);c.g.rotation.set(0,0,0);c.hd.rotation.set(0,0,0);c.arms([-.3,.95,.3],[.3,1.25,.5]);const sp=(t>P(16,2).s&&t<P(16,2).e)||(t>P(16,3).s&&t<P(16,3).e);c.face(t,{open:.9,smile:.3,mouth:sp?.15+.2*Math.abs(Math.sin(t*9)):.1});s.off.forEach((p,i)=>{p.g.visible=true;p.g.position.set(2.4+i*1.0,0,-.2+Math.abs(i-1)*.3);p.g.rotation.set(0,PI+(i-1)*.15,0);p.hd.rotation.set(-.05,0,0);p.arms([-.3,.85,.15],[.3,.85,.15]);p.face(t+i,{open:.95,awe:.3,smile:.3})});
 if(t<P(16,3).s-.15)look([2.0,2.2,3.0],[3.4,1.6,-2],34);else{const[q,h]=front(c,2.0,.3,-.1);look(q,h,30)}});
// 25 the oldest story: Myra at golden hour, wide
add(st(17),st(18),'gold',(s,t,u)=>{mbase(s,t,{ex:0,inn:0,raise:0});s.sw.visible=false;hide(s,'crowd','off','gov');look([lerp(14,10,u),lerp(7,5.5,u),lerp(12,15,u)],[-4,4,-14],42)});
// 26 long before gifts, he was known for this: the sword lying in the dust
add(st(18),st(19),'gold',(s,t,u)=>{mbase(s,t,{ex:0,raise:0,blind:0,nic:1});hide(s,'crowd','off','gov');s.sw.position.set(2.2,.12,-.1);s.sw.rotation.set(PI/2,.8,0);s.inn.forEach((p,i)=>{p.g.position.set(-1.3+i*1.1,0,-1.6);p.g.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.arms([-.3,.8,.1],[.3,.8,.1]);p.face(t+i,{open:.85,smile:.3})});s.nic.g.position.set(-.1,0,-.2);s.nic.g.rotation.set(0,0,0);look([lerp(3.7,3.9,u),lerp(.4,.6,u),lerp(.15,.3,u)],[2.0,lerp(.15,.45,u),-.15],lerp(30,34,u))});
// 27 he stood between the sword and the innocent
add(st(19),vo.total,'gold',(s,t,u)=>{mbase(s,t,{ex:0,raise:0,blind:0,nic:1});hide(s,'crowd','off','gov');s.sw.position.set(2.2,.12,-.1);s.sw.rotation.set(PI/2,.8,0);s.inn.forEach((p,i)=>{p.g.position.set(-1.3+i*1.1,0,-1.6);p.g.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.arms([-.3,.8,.1],[.3,.8,.1]);p.face(t+i,{open:.85,smile:.3})});const n=s.nic;n.g.position.set(-.1,0,-.2);n.g.rotation.set(0,0,0);n.face(t,{open:.85,smile:.3});n.halo.visible=true;n.halo.position.set(0,1.85,-.2);n.halo.material.opacity=.5;const k=ss(st(19),P(19,1).e+1.5,t);look([lerp(.4,1.2,k),lerp(1.4,4.2,k),lerp(4.0,9.5,k)],[0,lerp(1.4,1.6,k),-1],lerp(36,42,k))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(EXECUTIONER|SWORD|BLADE|CONDEMNED|DEATH|BRIBES|GUILTY|EXECUTION|INJUSTICE|BRIBERY|CRIME|BETRAYED|BRIBED|LIE|DIE|JEALOUS)$/,GOLD=/^(NICHOLAS|BISHOP|MYRA|LYCIA|INNOCENT|FREE|FORGAVE|FORGIVENESS|GOD|MERCY|CONSTANTINE|DAWN|LEGEND|GIFTS|ANCIENT|PRAYED|SAINT|400)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(8,4,10,.2)');g.addColorStop(1,'rgba(8,4,10,.75)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0e0604';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[GRAB,THROW,HOOKGRAB,APP,OPEN];window.total=vo.total;
const EXP={myra:.92,gold:1.05,city:1.15,cell:1.9,celld:1.5,palace:1.35,dawn:1.1};
const T0=P(1,0).s-.1;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.28;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const z of[HOOKGRAB,GRAB,APP]){const fz=t-z;if(fz>0&&fz<.8){x.fillStyle=`rgba(255,244,214,${(z==APP?.5:.3)*Math.exp(-fz*5)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<st(2)-.1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((st(2)-.1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.4*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0e0604';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT',-210,70,'#fff','rgba(255,255,255,.5)','14px');ln('NICHOLAS',-80,150,'#ffc93a','rgba(255,200,80,.8)','6px');ln('OF MYRA',40,74,'#ffc93a','rgba(255,200,80,.8)','8px');ln('AND THE SWORD',140,62,'#f03048','rgba(255,40,60,.7)','3px');ln('LYCIA · 4TH CENTURY',230,40,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(19,1).e+.9,P(19,1).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 const sw=Math.min(...[st(10),st(17),st(19)].map(z=>Math.abs(t-z)));void sw;return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
