// ======== Pope Saint Sylvester and the dragon of Rome: skies, textures, props
SKY.rn={top:'#050918',mid:'#121c40',bot:'#24345a',cd:'#0c1226',cl:'#2e4066',sun:'#a8bcff',sd:[-.45,.5,-.75],cov:.35,brk:.3,speed:.15};
LT.rn={sun:['#9ab0ff',1.15],hemi:['#4a5a96','#1a1622',.9],fog:['#121a32',.02]};
SKY.rd={top:'#34558f',mid:'#f0a47e',bot:'#ffd6a0',cd:'#a07488',cl:'#ffd0b0',sun:'#ffb070',sd:[.72,.2,-.6],cov:.4,brk:.9,speed:.25};
LT.rd={sun:['#ffc088',2.4],hemi:['#c0b0d0','#6a4a38',1.1],fog:['#e8c0a0',.010]};
SKY.ry={top:'#3e7cc4',mid:'#a8cce8',bot:'#f2ead8',cd:'#c8ccd8',cl:'#ffffff',sun:'#fff4d8',sd:[.4,.8,.5],cov:.3,brk:.6,speed:.35};
LT.ry={sun:['#fff0d8',2.6],hemi:['#bcd4f0','#8a6a48',1.15],fog:['#e4dcca',.009]};
SKY.rk={top:'#1c2254',mid:'#c86a6a',bot:'#ffb070',cd:'#5a3a5a',cl:'#ffa080',sun:'#ff9050',sd:[-.62,.1,-.78],cov:.45,brk:.9,speed:.2};
LT.rk={sun:['#ff9a60',1.9],hemi:['#8a78b8','#4a3040',1.15],fog:['#9a6070',.013]};
const marbleT=(c='#ece6da',rx=4,ry=4,v='rgba(120,110,100,.35)')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.12)','rgba(140,120,100,.06)']);for(let i=0;i<14;i++){x.strokeStyle=v;x.lineWidth=1+rnd(i)*2.5;x.beginPath();let a=rnd(i+.2)*w,b=0;x.moveTo(a,b);while(b<h){a+=(rnd(a+b)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=2;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.moveTo(0,i*128);x.lineTo(w,i*128);x.stroke()}},rx,ry);
const fluteT=(c='#e8e0d0')=>tex(256,64,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<20;i++){const g=x.createLinearGradient(i*12.8,0,i*12.8+12.8,0);g.addColorStop(0,'rgba(0,0,0,.22)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.05)');x.fillStyle=g;x.fillRect(i*12.8,0,12.8,h)}},1,3);
const rockT=(c='#4a4440',rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,220,.07)','rgba(0,0,0,.18)','rgba(90,110,90,.08)']);x.strokeStyle='rgba(0,0,0,.4)';for(let i=0;i<30;i++){x.lineWidth=1+rnd(i)*3;x.beginPath();let a=rnd(i)*w,b=rnd(i+.5)*h;x.moveTo(a,b);for(let k=0;k<6;k++){a+=(rnd(i*7+k)-.5)*70;b+=(rnd(i*3+k)-.3)*50;x.lineTo(a,b)}x.stroke()}for(let i=0;i<1600;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,245,225'},.15)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}},rx,ry);
const fire=(s,pos,sz=1,li=0)=>{const g=G();g.position.set(...pos);const f1=glow('rgba(255,170,70,1)',.9*sz),f2=glow('rgba(255,230,160,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ff9a50',li,12*sz,1.7);l.position.y=.3*sz;g.add(l)}g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k);f2.scale.set(.45*sz*k,.6*sz*k,1);if(l)l.intensity=li*k};g.f1=f1;g.f2=f2;g.l=l;g.li=li;g.set=o=>{f1.material.opacity=o;f2.material.opacity=o;if(l)l.intensity=li*o};s.add(g);return g};
// ======== people
const halo=(p,y=.04)=>{p.halo=mesh(new T.TorusGeometry(.34,.022,10,48),goldM,[0,y,-.16],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(.33,40),new T.MeshBasicMaterial({color:'#ffd870',transparent:true,opacity:.28,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function roman(o={}){const sk=o.skin||'#d8a882';const p=person({robe:o.robe||'#c8a878',skin:sk,hair:o.hair||'#2a1a10',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#5a3a20':o.belt,iris:o.iris||'#2a1a10',brow:o.brow||'#1a120c',nose:o.nose});
 feetOf(p,o.shoe||'#6a4a2a',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;p.barefoot(false);p.g.rotation.order='XYZ'};return p}
function sylvester(){const p=roman({robe:'#f2ecdc',skin:'#ecbc9a',hair:'#e6e2da',beard:3,beardC:'#f4f1ea',bald:1,brow:'#dcd8d0',seed:.41,nose:'#d89c7c',iris:'#3a4a5a',belt:0});
 const pm=cloak(p,'#9a2a24',{a0:.62,span:1.76,border:'#e0b040'});
 const pal=M({map:TX.cloth('#f8f4ea',2,1,(x,w,h)=>{x.fillStyle='#1a1418';for(let i=0;i<4;i++){x.fillRect(i*64+24,h*.3,16,h*.4);x.fillRect(i*64+16,h*.44,32,h*.12)}})});
 p.g.add(mesh(new T.TorusGeometry(.25,.035,8,36),pal,[0,1.42,0],[PI/2+.08,0,0],[1.05,.95,1]));p.g.add(box(.09,.62,.02,M({map:tex(64,256,(x,w,h)=>{x.fillStyle='#f8f4ea';x.fillRect(0,0,w,h);x.fillStyle='#1a1418';for(const y of[.2,.62]){x.fillRect(22,y*h,20,46);x.fillRect(8,y*h+14,48,16)}})}),[0,1.12,.255],[-.08,0,0]));
 halo(p);return p}
function priestY(i){const C=[['#6a5a48','#d8a47e','#2a1a10',1],['#5a4a3a','#e4b490','#4a3020',0]][i];const p=roman({robe:C[0],skin:C[1],hair:C[2],beard:C[3],seed:.2+i*.4,belt:'#2a1a10'});p.g.add(mesh(new T.TorusGeometry(.2,.03,8,30),M({color:'#ece4d0'}),[0,1.45,0],[PI/2,0,0]));return p}
function sorcerer(i){const C=[['#2a2238','#3e2a52','#d0a07a','#1a1410',2],['#22302a','#2e4a3a','#c89474','#3a2a1a',0]][i];const p=roman({robe:C[0],skin:C[2],hair:C[3],beard:C[4],seed:.6+i*.3,belt:'#b89040'});p.hood=hood(p,C[1]);
 p.g.add(mesh(new T.TorusGeometry(.23,.014,6,30),M({color:'#d8b040',metalness:.6,roughness:.35}),[0,1.38,.02],[PI/2-.3,0,0]));const am=mesh(new T.CircleGeometry(.05,6),M({color:'#d8b040',metalness:.6,roughness:.3}),[0,1.16,.24],[-.1,0,0]);p.g.add(am);return p}
function constantine(){const p=roman({robe:'#5a1a5a',skin:'#e0ac88',hair:'#3a2414',seed:.55,belt:'#e0b040',brow:'#2a1810',nose:'#c88a6a'});cloak(p,'#7a2470',{border:'#f0c040',a0:.55,span:1.9});
 const dia=G(mesh(new T.TorusGeometry(.25,.02,8,40),goldM,[0,0,0],[PI/2,0,0]));for(let i=0;i<14;i++){const a=i/14*PI*2;dia.add(mesh(new T.SphereGeometry(.035,8,6),M({color:'#e8b830',metalness:.5,roughness:.35}),[Math.sin(a)*.25,.02,Math.cos(a)*.25],[0,a,.6],[1,.5,1.6]))}dia.position.set(0,.1,-.01);dia.rotation.x=-.1;p.hd.add(dia);return p}
function idolPriest(i){const p=roman({robe:'#f0ead8',skin:['#d8a47e','#e8b898','#c89474'][i],hair:['#1a1410','#7a6a5a','#3a2a1a'][i],beard:[1,3,0][i],bald:i==2,seed:.15+i*.3,belt:0});cloak(p,'#f4eee0',{border:'#b02a2a',a0:.5,span:1.6});
 const wr=G(mesh(new T.TorusGeometry(.245,.025,8,36),M({color:'#3a6a2a'}),[0,0,0],[PI/2,0,0]));for(let k=0;k<16;k++){const a=k/16*PI*2;wr.add(mesh(new T.SphereGeometry(.04,8,6),M({color:'#4a7a34'}),[Math.sin(a)*.25,.015,Math.cos(a)*.25],[0,a,.8],[1,.4,1.8]))}wr.position.set(0,.12,-.02);p.hd.add(wr);return p}
const RF=[['#a8482a','#d8a47e','#2a1a10',1],['#3a5a7a','#e8b898','#5a3a20',0],['#c89a3a','#c89474','#1a1410',3],['#5a6a3a','#f0c4a4','#3a2a1a',0],['#7a3a5a','#dcae8a','#8a6a4a',3],['#3a6a6a','#c08a6a','#1a1410',1],['#b07a4a','#e0b090','#aaa49a',3],['#8a4a3a','#e8b898','#4a3020',0]];
function citizen(i){const[c,sk,h,b]=RF[i];const p=roman({robe:c,skin:sk,hair:h,beard:b,seed:.13+i*.29,wide:i%3==0?1.15:1,brow:h=='#aaa49a'?'#8a847a':'#1a1210'});if(i%4==1){p.hood=hood(p,['#e8dcc0','#d8c8a0'][i%2])}return p}
function peterFig(){const p=roman({robe:'#6a8ab8',skin:'#f0c8a8',hair:'#f4f2ec',beard:3,beardC:'#f6f4ee',seed:.77,belt:0,brow:'#e8e4dc',iris:'#3a4a6a'});cloak(p,'#e0b058',{a0:.6,span:1.7});
 p.hd.add(...[0,1,2,3,4,5,6].map(k=>{const a=(k/6-.5)*2.6;return sph(.06,M({color:'#f4f2ec'}),[Math.sin(a)*.2,.16+.04*Math.cos(a*2),Math.cos(a)*.1-.04],[1,.8,1])}));
 const km=M({color:'#ffd24a',metalness:.6,roughness:.25,emissive:'#a86a00',emissiveIntensity:.8});const key=r=>{const k=G(mesh(new T.TorusGeometry(.05,.014,8,20),km,[0,.12,0]),box(.022,.22,.022,km,[0,-.02,0]),box(.06,.02,.022,km,[.03,-.1,0]),box(.04,.02,.022,km,[.02,-.06,0]));k.rotation.z=r;return k};p.keys=G(key(.4),key(-.4));p.g.add(p.keys);
 p.g.traverse(o=>{if(o.isMesh&&o.material.type=='MeshStandardMaterial'&&!o.userData.noink){o.material=o.material.clone();o.material.emissive=new T.Color('#fff0d0');o.material.emissiveIntensity=.1}});halo(p);p.halo.visible=true;p.re=()=>{reset(p);p.halo.visible=true};return p}
// lantern held in a hand
function lantern(sh=0){const fm=M({color:'#3a2a1a',metalness:.5,roughness:.5});const g=G();for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.add(box(.02,.26,.02,fm,[x*.08,0,z*.08]));g.add(box(.2,.03,.2,fm,[0,-.14,0]),mesh(new T.ConeGeometry(.15,.1,4),fm,[0,.18,0],[0,PI/4,0]),mesh(new T.TorusGeometry(.04,.008,6,16),fm,[0,.27,0]));
 g.add(mesh(new T.BoxGeometry(.16,.24,.16),new T.MeshBasicMaterial({color:'#ffce7a',transparent:true,opacity:.35,depthWrite:false}),[0,0,0],[0,0,0],1,{c:0,r:0}));const f=mesh(new T.SphereGeometry(.025,12,10),new T.MeshBasicMaterial({color:'#fff2c0'}),[0,-.02,0],[0,0,0],[1,2,1],{c:0,r:0});g.add(f);const gl=glow('rgba(255,190,100,1)',.9);g.add(gl);
 const l=new T.PointLight('#ffb060',7,14,1.5);l.position.y=.02;if(sh){l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.004;l.shadow.radius=3}g.add(l);g.l=l;g.tick=t=>{const k=1+.08*Math.sin(t*11)+.05*Math.sin(t*23.3);l.intensity=g.li*k;f.scale.set(1,2*k,1);gl.scale.setScalar(.9*k)};g.li=7;return ink(g)}
function staff(){const w=M({map:TX.wood('#6a4a2a',1)});return ink(G(cyl(.022,.025,1.9,w,[0,0,0]),box(.04,.34,.04,goldM,[0,1.1,0]),box(.24,.04,.04,goldM,[0,1.16,0])))}
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
// ======== the dragon (faces +z in its own frame; lies coiled on the floor)
const scaleT=()=>tex(512,512,(x,w,h)=>{x.fillStyle='#0e1e16';x.fillRect(0,0,w,h);for(let r=-1;r<17;r++)for(let i=-1;i<17;i++){const cx=i*32+(r%2?16:0),cy=r*32;const g=x.createRadialGradient(cx,cy+6,2,cx,cy+6,22);g.addColorStop(0,['#5a8a52','#3e7050','#6a8c48','#4a7a5a'][(rnd(r*17+i+40)*4)|0]);g.addColorStop(1,'#0c1a12');x.fillStyle=g;x.beginPath();x.arc(cx,cy,19,0,PI);x.fill();x.strokeStyle='rgba(210,190,100,.4)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,18,.25,PI-.25);x.stroke()}},4,3);
const bellyT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#b89a5a';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle='rgba(60,40,10,.45)';x.fillRect(0,i*32,w,4);x.fillStyle='rgba(255,240,190,.18)';x.fillRect(0,i*32+6,w,8)}},1,2);
function dragon(){const g=G(),sT=scaleT(),sm=M({map:sT,bumpMap:sT,bumpScale:3,roughness:.5,metalness:.12}),spM=M({color:'#2e2a1a',roughness:.55}),bm=M({map:bellyT(),roughness:.6}),ivory=M({color:'#efe6c8',roughness:.4});
 const sg=new T.SphereGeometry(1,22,14),cg=new T.ConeGeometry(.3,1,6);cg.translate(0,.5,0);const N=60,NK=18,B=[],K_=[];
 for(let i=0;i<N;i++){const m=mesh(sg,sm),sp=i%2?null:mesh(cg,spM);g.add(m);if(sp)g.add(sp);B.push({m,sp})}
 for(let i=0;i<NK;i++){const m=mesh(sg,sm),sp=mesh(cg,spM),bl=mesh(sg,bm);g.add(m,sp,bl);K_.push({m,sp,bl})}
 const hd=G();g.add(hd);const hm=G();hm.scale.setScalar(1.35);hd.add(hm);
 hm.add(sph(.45,sm,[0,0,0],[1,.72,1.05]),sph(.32,sm,[0,-.04,.56],[.86,.58,1.55]),...[-1,1].map(s=>sph(.15,sm,[s*.22,.2,.26],[1.15,.45,1.5])),...[-1,1].map(s=>sph(.13,sm,[s*.24,-.1,.12],[.9,.9,1.4])));
 for(const s of[-1,1]){const h=mesh(new T.ConeGeometry(.085,.85,10),M({color:'#d8ccaa',roughness:.5}),[s*.24,.28,-.38],[-2.15,0,s*.28]);hm.add(h);const h2=mesh(new T.ConeGeometry(.05,.4,8),M({color:'#c8bc98'}),[s*.38,.08,-.3],[-2.0,0,s*.9]);hm.add(h2)}
 for(let k=0;k<5;k++)hm.add(mesh(cg,spM,[0,.3-k*.03,-.18-k*.14],[-.6,0,0],[.5,.55-.06*k,.5]));
 const nos=[-1,1].map(s=>{const n=sph(.05,new T.MeshBasicMaterial({color:'#0a0606'}),[s*.1,.06,1.02],[1,.7,1],[0,0,0],{c:0});hm.add(n);return n});
 for(const s of[-1,1])for(let k=0;k<6;k++)hm.add(mesh(new T.ConeGeometry(.028,.12,6),ivory,[s*(.21-k*.012),-.22,.3+k*.12],[PI,0,0]));
 const mouth=sph(.25,new T.MeshBasicMaterial({color:'#4a0e12'}),[0,-.2,.45],[.72,.28,1.4],[0,0,0],{c:0});hm.add(mouth);
 const jaw=G();jaw.position.set(0,-.16,.0);hm.add(jaw);jaw.add(sph(.3,sm,[0,-.08,.48],[.78,.3,1.6]),sph(.24,bm,[0,-.15,.42],[.72,.2,1.4]));for(const s of[-1,1])for(let k=0;k<5;k++)jaw.add(mesh(new T.ConeGeometry(.024,.1,6),ivory,[s*(.17-k*.012),-.02,.32+k*.12]));
 const eM=new T.MeshBasicMaterial({color:'#ffc22a'});const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.27,.12,.36);e.rotation.y=s*.7;const w=sph(.1,eM,[0,0,0],[1,1,.8],[0,0,0],{c:0});const pu=box(.028,.15,.02,new T.MeshBasicMaterial({color:'#100806'}),[0,0,.082],[0,0,0],{c:0});const lid=mesh(new T.SphereGeometry(.112,20,10,0,PI*2,0,PI/2),sm,[0,0,0],[0,0,0],[1,1,.85]);const gl=glow('rgba(255,190,60,1)',.6);gl.position.z=.06;e.add(w,pu,lid,gl);hm.add(e);return{e,w,pu,lid,gl}});
 // the thread and the seal
 const thM=M({color:'#f4ead0',roughness:.4,emissive:'#ffe0a0',emissiveIntensity:.15});const loops=[.5,.66,.82].map(z=>{const l=mesh(new T.TorusGeometry(.3,.014,6,48),thM,[0,-.15,z],[0,0,0],[.98,.82,1],{c:0});l.userData.noink=1;hm.add(l);return l});
 const knot=sph(.035,thM,[0,.09,.68],1,[0,0,0],{c:0});hm.add(knot);const seal=G(cyl(.1,.105,.035,M({color:'#a81a1a',roughness:.35}),[0,0,0]),box(.03,.012,.13,goldM,[0,.022,0]),box(.1,.012,.03,goldM,[0,.022,-.015]));seal.position.set(0,.115,.7);seal.rotation.x=.12;hm.add(seal);const flash=glow('rgba(255,230,150,1)',1.6);flash.position.set(0,.25,.7);hm.add(flash);
 ink(g);
 const rad=u=>.58*Math.pow(1-u,.75)+.05;
 const path=(u,t,w)=>{const a=u*PI*3.3+.45+w*.07*Math.sin(t*.9+u*7);const R=lerp(2.6,.45,u);return V(Math.sin(a)*R,0,Math.cos(a)*R)};
 const D={g,hd,hm,jaw,ey,loops,knot,seal,flash,nos,mouth,
  pose(t,o={}){const{lift=0,tgt=V(3,1.5,6),open=0,eye=0,br=1,thread=0,seal:se=0,shake=0,wig=1,pitch=0}=o;const b=1+.035*br*Math.sin(t*1.7);
   for(let i=0;i<N;i++){const u=i/(N-1),p=path(u,t,wig),r=rad(u)*(i<6?1:b);const q=B[i];q.m.position.set(p.x,r*.86,p.z);q.m.scale.set(r,r*.9,r);if(q.sp){q.sp.position.set(p.x,r*1.6,p.z);q.sp.scale.set(r*.6,r*.9,r*.6)}}
   const B0=path(0,t,wig);B0.y=rad(0)*.86;const d=V(tgt.x-B0.x,0,tgt.z-B0.z).normalize();const H0=B0.clone().addScaledVector(d,1.25);H0.y=.42;const H1=B0.clone().addScaledVector(d,1.3);H1.y=3.0;const H=H0.clone().lerp(H1,lift);H.x+=.06*Math.sin(t*1.1)*wig+shake*.06*Math.sin(t*41);H.y+=.05*Math.sin(t*.9)*wig;
   const C=B0.clone().addScaledVector(d,-.5);C.y=lerp(.6,2.6,lift);
   for(let i=0;i<NK;i++){const v=(i+1)/(NK+1),a=(1-v)*(1-v),bb=2*(1-v)*v,c=v*v;const p=V(B0.x*a+C.x*bb+H.x*c,B0.y*a+C.y*bb+H.y*c,B0.z*a+C.z*bb+H.z*c);const r=lerp(.56,.34,v)*b;const q=K_[i];q.m.position.copy(p);q.m.scale.set(r,r,r);const tn=V(2*(1-v)*(C.x-B0.x)+2*v*(H.x-C.x),2*(1-v)*(C.y-B0.y)+2*v*(H.y-C.y),2*(1-v)*(C.z-B0.z)+2*v*(H.z-C.z)).normalize();const up=V(0,1,0).addScaledVector(tn,-tn.y).normalize();q.sp.position.copy(p).addScaledVector(up,r*.8);q.sp.quaternion.setFromUnitVectors(V(0,1,0),up);q.sp.scale.set(r*.55,r*.85,r*.55);q.bl.position.copy(p).addScaledVector(up,-r*.25);q.bl.scale.set(r*.9,r*.8,r*.95)}
   hd.position.copy(H);g.updateMatrixWorld(true);hd.lookAt(g.localToWorld(tgt.clone()));hd.rotateX(pitch-.08*open);jaw.rotation.x=open*.62;mouth.visible=open>.05;
   ey.forEach(e=>{e.lid.rotation.x=lerp(1.65,-.55,eye);e.gl.material.opacity=eye*.85;e.w.material.color.setRGB(lerp(.25,1,eye),lerp(.18,.76,eye),lerp(.05,.16,eye))});
   loops.forEach((l,i)=>{const k=clamp(thread*3-i);l.visible=k>0;l.scale.set(.98*lerp(1.7,1,E3(k)),.82*lerp(1.7,1,E3(k)),1)});knot.visible=thread>.98;
   seal.visible=se>0;seal.scale.setScalar(lerp(1.6,1,E3(clamp(se*3))));flash.visible=se>0&&se<1;flash.material.opacity=Math.sin(PI*clamp(se))*.95;flash.scale.setScalar(lerp(.5,2.6,se));thM.emissiveIntensity=.15+1.4*Math.sin(PI*clamp(se))+(se>=1?.25:0)}};
 D.pose(0);D.snout=z=>{hd.updateMatrixWorld(true);return hm.localToWorld(V(0,-.05,z==null?.65:z))};D.nostril=k=>{hd.updateMatrixWorld(true);return nos[k].getWorldPosition(V())};return D}
// smoke: drifting soft particles (stateless)
function smoke(s,n,col,size,op=.35){const o=points(n,col,size,soft('rgba(255,255,255,1)'));o.material.opacity=op;o.material.blending=T.NormalBlending;o.renderOrder=4;s.add(o);o.run=(t,src,o2={})=>{const{life=4,vel=V(0,.6,0),spread=.6,grow=1,amt=1,drift=V(0,0,0)}=o2;for(let i=0;i<n;i++){const ph=rnd(i+.13),a=((t/life+ph)%1),q=i*3;if(rnd(i+.77)>amt){o.p[q+1]=-99;continue}const S0=typeof src=='function'?src(i):src;o.p[q]=S0.x+(rnd(i+.3)-.5)*spread*(1+a*grow)+vel.x*a*life+drift.x*a*a*life+.2*Math.sin(t*.7+i);o.p[q+1]=S0.y+(rnd(i+.5)-.5)*spread*.4+vel.y*a*life+drift.y*a*a*life;o.p[q+2]=S0.z+(rnd(i+.7)-.5)*spread*(1+a*grow)+vel.z*a*life+drift.z*a*a*life}o.geo.attributes.position.needsUpdate=true};return o}
// interior scenes
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
// ======== the city of Rome: a square with the stair down to the pit, a temple, the Lateran basilica, houses
const PX=0,PZ=-1.5; // centre of the opening to the pit
S.city=(mode='rd')=>{const s=new T.Scene();light(s,mode,16);const night=mode=='rn';
 const gs=new T.Shape([[-45,-45],[45,-45],[45,45],[-45,45]].map(p=>new T.Vector2(...p)));const hole=new T.Path([[PX-1.1,-(PZ-1.5)],[PX+1.1,-(PZ-1.5)],[PX+1.1,-(PZ+1.5)],[PX-1.1,-(PZ+1.5)]].map(p=>new T.Vector2(...p)));gs.holes.push(hole);const gg=new T.ShapeGeometry(gs);gg.rotateX(-PI/2);
 const uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4);s.add(mesh(gg,M({map:paveT(1,1),color:night?'#b8b0a8':'#d8ccb4'}),[0,0,0],[0,0,0],1,{c:0}));
 const stn=M({map:stoneT('#cfc4ac',1,1,'#7a705c')}),dk=new T.MeshBasicMaterial({color:'#020203'});
 // the stair well: low wall around, steps going down into black
 const wl=G();[[0,-1.6,2.6,.2],[0,1.6,2.6,.2]].forEach(([x,z,w,d])=>wl.add(box(w,.7,d,stn,[x,.35,z])));wl.add(box(.2,.7,3.0,stn,[-1.2,.35,0]),box(.2,.7,3.0,stn,[1.2,.35,0]));wl.add(box(.2,.25,3.2,stn,[1.2,.82,0]),box(.2,.25,3.2,stn,[-1.2,.82,0]));for(let i=0;i<9;i++)wl.add(box(2.2,.22,.36,stn,[0,-.11-i*.22,1.3-i*.32]));wl.add(box(2.2,4,3,dk,[0,-4.2,0]),box(2.6,2.6,.1,dk,[0,-1.3,-1.4]));wl.position.set(PX,0,PZ);s.add(ink(wl));
 s.mouth=V(PX,-.5,PZ-.6);
 // houses (insulae) round the square
 const tm=M({map:tileT(3,2)}),PC=['#e0a870','#d88a64','#ecd8b0','#c87a50','#e8c48a','#d8a888','#c89870'];
 const house=(x,z,ry,w,h,i)=>{const g=G();g.add(box(w,h,4,M({map:plasterT(PC[i%7])}),[0,h/2,-2]));const r=roofP(w+.5,1.1,4.6,tm);r.position.set(0,h,-2);g.add(r);
  const na=Math.max(1,Math.floor(w/1.7));for(let k=0;k<na;k++){const ax=(k-(na-1)/2)*1.7;const as=new T.Shape();as.moveTo(-.55,0);as.lineTo(-.55,1.3);as.absarc(0,1.3,.55,PI,0,true);as.lineTo(.55,0);g.add(mesh(new T.ShapeGeometry(as),new T.MeshBasicMaterial({color:night&&rnd(i*7+k)>.55?'#ff9a48':'#1a120c'}),[ax,0,.012],[0,0,0],1,{c:0,r:0}));
   for(const fy of[2.6,3.9])if(fy<h-.6)g.add(mesh(new T.PlaneGeometry(.5,.65),new T.MeshBasicMaterial({color:night&&rnd(i*5+k+fy)>.5?'#ffb060':'#2a2018'}),[ax,fy,.011],[0,0,0],1,{c:0,r:0}),box(.62,.06,.12,stn,[ax,fy-.35,.05]))}
  if(h>4.2)g.add(box(w*.8,.08,.6,M({map:TX.wood('#5a3a22',4)}),[0,2.1,.3]),...[-1,1].map(q=>box(.06,.5,.06,M({color:'#4a2c18'}),[q*w*.38,2.35,.58])));
  g.position.set(x,0,z);g.rotation.y=ry;s.add(ink(g));return g};
 house(-8,-9,0,4.4,5.4,0);house(-3.5,-11,0,4.2,6.4,1);[-5.2,-.6,4].forEach((z,i)=>house(-7,z,PI/2,4.2,4.6+i*.6,i+2));house(-6,8.5,PI*.85,4,4.8,5);
 // the temple of the old gods, on its podium
 const tp=G(box(7,1.6,9,stn,[0,.8,-4.5]));for(let i=0;i<6;i++)tp.add(cyl(.32,.36,5,M({map:fluteT('#ece4d2')}),[-2.75+i*1.1,4.1,-.6],[0,0,0],{n:20}),box(.8,.25,.8,stn,[-2.75+i*1.1,1.72,-.6]),box(.85,.3,.85,stn,[-2.75+i*1.1,6.7,-.6]));
 tp.add(box(7.2,.7,1.4,stn,[0,7.15,-.6]),box(6.4,5.2,7,M({map:plasterT('#e4d8be')}),[0,4.2,-5.2]));const pd=roofP(7.6,2,9.5,M({map:tileT(2,2)}));pd.position.set(0,7.5,-4.6);tp.add(pd);const pf=roofP(7.2,1.8,.3,stn);pf.position.set(0,7.5,.15);tp.add(pf);
 for(let i=0;i<6;i++)tp.add(box(7-i*.0,.2,.4,stn,[0,1.5-i*.27,.4+i*.4]));tp.add(mesh(new T.PlaneGeometry(1.6,3),new T.MeshBasicMaterial({color:'#1a120c'}),[0,3.1,-1.69],[0,0,0],1,{c:0,r:0}));
 tp.add(box(.9,1.0,.9,stn,[2.2,.5,3.4]));s.altar=fire(tp,[2.2,1.3,3.4],1.8,0);s.altar.f1.material.opacity=1;tp.position.set(-1.5,0,-16);tp.rotation.y=.12;s.add(ink(tp));s.temple=tp;
 // the Lateran: brick basilica with arched windows; the octagonal baptistery font in front
 const bm=M({map:brickT('#b8653e',4,3)}),bas=G(box(9,8,16,bm,[0,4,-8]));const gb=roofP(9.6,2.8,16.6,tm);gb.position.set(0,8,-8);bas.add(gb);const gw=roofP(9,2.6,.5,bm);gw.position.set(0,8,.0);bas.add(gw);
 for(let k=0;k<3;k++){const as=new T.Shape();as.moveTo(-.6,0);as.lineTo(-.6,1.6);as.absarc(0,1.6,.6,PI,0,true);as.lineTo(.6,0);bas.add(mesh(new T.ShapeGeometry(as),new T.MeshBasicMaterial({color:night?'#ffae58':'#2a1a10'}),[(k-1)*2.4,4.4,.012],[0,0,0],1,{c:0,r:0}))}
 const ds=new T.Shape();ds.moveTo(-1,0);ds.lineTo(-1,2.2);ds.absarc(0,2.2,1,PI,0,true);ds.lineTo(1,0);bas.add(mesh(new T.ShapeGeometry(ds),new T.MeshBasicMaterial({color:night?'#ffa040':'#ffc070'}),[0,0,.013],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(1.15,.14,8,30,PI),stn,[0,2.2,.06]));
 bas.add(mesh(new T.PlaneGeometry(1.4,1.4),new T.MeshBasicMaterial({map:tex(128,128,(x,w,h)=>{x.fillStyle='#e8c050';x.fillRect(0,0,w,h);x.strokeStyle='#7a1a1a';x.lineWidth=12;x.beginPath();x.moveTo(64,10);x.lineTo(64,118);x.moveTo(30,30);x.lineTo(98,98);x.moveTo(98,30);x.lineTo(30,98);x.stroke();x.beginPath();x.arc(80,40,22,PI*.6,PI*2.2);x.stroke()}),transparent:false}),[0,6.6,.02],[0,0,0],1,{c:0,r:0}));
 bas.position.set(9.5,0,-3);bas.rotation.y=-PI/2+.15;s.add(ink(bas));s.basDoor=V(9.5-.3,0,-3);
 const font=G(cyl(1.4,1.5,.8,M({map:marbleT('#f0ece4',2,1)}),[0,.4,0],[0,0,0],{n:8}),cyl(1.2,1.2,.04,new T.MeshStandardMaterial({color:'#5aa8c8',roughness:.05,metalness:.3,transparent:true,opacity:.85}),[0,.78,0],[0,0,0],{n:8}));font.position.set(5.2,0,2.2);s.add(ink(font));s.FONT=[5.2,2.2];
 // umbrella pines and a cypress
 const pm=M({color:'#2e4a2a'}),tw=M({map:TX.wood('#5a4434',1)});[[-11,-4],[12,6],[-12,4],[3,-20],[13,-12]].forEach(([x,z],i)=>{s.add(ink(G(cyl(.18,.26,5,tw,[x,2.5,z]),sph(2.4,pm,[x,5.6,z],[1,.38,1]),sph(1.7,pm,[x+.8,5.9,z+.5],[1,.35,1]))))});
 // the Colosseum in the distance, and the hills
 const cT=tex(512,128,(x,w,h)=>{x.fillStyle='#d8c4a0';x.fillRect(0,0,w,h);for(let r=0;r<3;r++)for(let i=0;i<16;i++){x.fillStyle='#4a3a2a';x.beginPath();x.moveTo(i*32+8,r*40+38);x.lineTo(i*32+8,r*40+16);x.arc(i*32+16,r*40+16,8,PI,0);x.lineTo(i*32+24,r*40+38);x.fill()}x.fillStyle='rgba(0,0,0,.15)';x.fillRect(0,120,w,8)},6,1);
 const col=mesh(new T.CylinderGeometry(9,9,7,64,1,true),M({map:cT,side:2}),[-22,3.5,-44],[0,0,0],[1,1,.8],{c:0});s.add(col);
 s.add(K.mountains(80,10,night?'#1a2240':'#9a8aa0',3,300).rotateY(PI),K.mountains(-70,8,night?'#141c34':'#a898a8',7,300));
 // night: torches on the walls
 s.torch=[];if(night){[[-4.9,-1.2],[-4.9,3.2],[7.3,-6]].forEach(([x,z],i)=>{s.add(box(.08,.5,.08,M({color:'#3a2a1a'}),[x,2.4,z]));s.torch.push(fire(s,[x,2.75,z],.8,i==0?3:0))})}
 s.smk=smoke(s,night?300:1,'#8aa890',2.6,.2);
 // cast
 s.SY=sylvester();s.pr=[0,1].map(priestY);s.so=[0,1].map(sorcerer);s.cz=[0,1,2,3,4,5,6,7].map(citizen);[s.SY,...s.pr,...s.so,...s.cz].forEach(p=>s.add(p.g));s.st=staff();s.add(s.st);s.ln=[lantern(0),lantern(0)];s.ln.forEach(l=>s.add(l));
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.torch.forEach(f=>{f.tick(t);f.set(o.torch==null?1:o.torch)});s.altar.tick(t);s.altar.set(o.altar==null?1:o.altar);s.ln.forEach(l=>l.tick(t));
  if(night)s.smk.run(t,i=>V(PX+(rnd(i+.4)-.5)*1.6,-.3,PZ+(rnd(i+.9)-.5)*2.2),{life:6,vel:V(0,.35,0),drift:V(.15,.05,.55),spread:1.2,grow:3,amt:o.smoke==null?1:o.smoke});else s.smk.visible=false};
 s.reset=()=>{[s.SY,...s.pr,...s.so,...s.cz].forEach(p=>{p.re();p.g.visible=false});s.st.visible=false;s.ln.forEach(l=>{l.visible=false;l.li=7})};return s};
// ======== the emperor's hall
S.hall=()=>{const s=new T.Scene();inside(s,['#d8c8e8','#4a3020',.75],['#2a1a14',.03]);
 s.add(mesh(new T.PlaneGeometry(30,40),M({map:marbleT('#e8e0d0',6,8),roughness:.35}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const fl=M({map:fluteT('#efe6d6')}),cap=M({color:'#e6dcc8'});for(const x of[-3.6,3.6])for(let i=0;i<6;i++){const z=2-i*3;s.add(ink(G(cyl(.34,.38,7,fl,[x,3.5,z],[0,0,0],{n:20}),box(.9,.3,.9,cap,[x,.15,z]),box(1,.4,1,cap,[x,7.2,z]))))}
 s.add(box(30,.6,40,M({color:'#3a2a24'}),[0,7.8,-5]),box(.4,9,40,M({map:plasterT('#8a4a3a',4,1)}),[-6.5,4,-5]),box(.4,9,40,M({map:plasterT('#8a4a3a',4,1)}),[6.5,4,-5]));
 const ap=mesh(new T.CylinderGeometry(4.2,4.2,8,40,1,true,PI/2,PI),M({map:tex(512,256,(x,w,h)=>{x.fillStyle='#6a2a3a';x.fillRect(0,0,w,h);x.fillStyle='#d8a838';x.fillRect(0,h*.7,w,8);x.fillRect(0,h*.2,w,6);for(let i=0;i<12;i++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*43,0,14,h)}},2,1),side:2}),[0,4,-12.5],[0,0,0],1,{c:0});s.add(ap);
 [[3,.25,2.6],[2.4,.25,2.0],[1.8,.25,1.4]].forEach(([w,h,d],i)=>s.add(box(w*1.5,h,d,M({map:marbleT('#d8ccb8',1,1)}),[0,.125+i*.25,-11.2+i*.25])));
 const th=G(box(1.3,.6,.9,goldM,[0,.3,0]),box(1.3,1.5,.18,M({color:'#5a1a4a'}),[0,1.2,-.38]),box(1.4,.18,.24,goldM,[0,1.95,-.38]),box(.14,.75,.9,goldM,[-.62,.75,0]),box(.14,.75,.9,goldM,[.62,.75,0]),box(1.1,.15,.8,M({color:'#8a2a6a'}),[0,.65,.02]));th.position.set(0,.75,-11.4);s.add(ink(th));s.THR=[0,.75,-11.0];
 // purple hangings
 for(const x of[-5.2,5.2])s.add(mesh(new T.PlaneGeometry(2,6,8,1),M({map:TX.cloth('#5a1a5a',2,2,(x,w,h)=>{x.fillStyle='#e0b040';x.fillRect(0,h-20,w,14)}),side:2}),[x,4.2,-9],[0,x<0?.5:-.5,0],1,{c:0}));
 s.br=[[-2.2,-9.6],[2.2,-9.6]].map(([x,z],i)=>{s.add(ink(G(cyl(.35,.12,.4,M({color:'#8a6a35',metalness:.7,roughness:.4}),[x,1.2,z]),cyl(.05,.08,1.0,M({color:'#5a4425',metalness:.6}),[x,.5,z]))));return fire(s,[x,1.55,z],1.4,5)});
 s.ray=rays(6,V(.5,.8,.6),V(0,0,-6),24,'255,220,170',5);s.add(s.ray);const sun=dirL(s,[12,20,10],1.6,'#ffd8a8',12,[0,0,-6]);
 s.dust=points(140,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.4;s.add(s.dust);
 s.C=constantine();s.ip=[0,1,2].map(idolPriest);s.SY=sylvester();[s.C,...s.ip,s.SY].forEach(p=>s.add(p.g));
 s.tick=(t,o={})=>{s.br.forEach(f=>f.tick(t));s.ray.set(.8,t);const p=s.dust.p;for(let i=0;i<140;i++){p[i*3]=-4+rnd(i)*8+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*6+t*.05*(rnd(i+.7)-.4))%6+6)%6;p[i*3+2]=-11+rnd(i+.8)*12}s.dust.geo.attributes.position.needsUpdate=true};
 s.reset=()=>{[s.C,...s.ip,s.SY].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== Sylvester's room at night
S.room=()=>{const s=new T.Scene();inside(s,['#3a4a7a','#1a1210',.45],['#0a0c14',.03]);
 const sw=M({map:stoneT('#9a8a74',3,2,'#5a4a3a')});s.add(mesh(new T.PlaneGeometry(14,14),M({map:tileT(5,5),color:'#9a8070'}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(10,6,.3,sw,[0,3,-3.2]),box(.3,6,10,sw,[-3.6,3,0]),box(.3,6,10,sw,[3.6,3,0]),box(10,.3,10,M({map:TX.wood('#3a2a1a',6,2,2)}),[0,5.4,0]));
 for(let i=-3;i<=3;i++)s.add(ink(G(box(.24,.24,9,M({map:TX.wood('#4a3020',1)}),[i*1.1,5.15,0]))));
 // window with moonlight
 s.add(mesh(new T.PlaneGeometry(1,1.5),new T.MeshBasicMaterial({color:'#2a3a6a'}),[-3.44,3.2,-1.0],[0,PI/2,0],1,{c:0,r:0}),box(.35,.12,1.2,sw,[-3.42,2.4,-1.0]));const moon=dirL(s,[-14,9,-4],.9,'#8aa8ff',8,[0,0,0]);
 // wall painting: the chi-rho in a wreath
 s.add(mesh(new T.PlaneGeometry(1.2,1.2),new T.MeshStandardMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#d8c8a8';x.fillRect(0,0,w,h);x.strokeStyle='#3a6a2a';x.lineWidth=16;x.beginPath();x.arc(128,128,100,0,7);x.stroke();x.strokeStyle='#8a1a1a';x.lineWidth=18;x.beginPath();x.moveTo(128,40);x.lineTo(128,216);x.moveTo(66,66);x.lineTo(190,190);x.moveTo(190,66);x.lineTo(66,190);x.stroke();x.lineWidth=14;x.beginPath();x.arc(150,72,30,PI*.55,PI*2.35);x.stroke()}),roughness:.9}),[.6,3.0,-3.04],[0,0,0],1,{c:0}));
 // table, lamp, scroll, mat
 const wd=M({map:TX.wood('#5a3a22',3)});s.add(ink(G(box(1.4,.08,.8,wd,[2.2,.9,-1.8]),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>box(.08,.9,.08,wd,[2.2+a*.6,.45,-1.8+b*.32])),cyl(.06,.06,.6,M({color:'#e8dcb8'}),[2.0,1.0,-1.7],[0,0,PI/2]))));
 const lamp=G(sph(.12,M({color:'#b86a3a'}),[0,0,0],[1,.5,1.4]),cyl(.03,.03,.1,M({color:'#b86a3a'}),[0,0,.18],[PI/2,0,0]));lamp.position.set(2.5,1.0,-1.7);s.add(ink(lamp));s.lamp=fire(s,[2.5,1.08,-1.52],.55,0);const ll=new T.PointLight('#ffa860',5,9,1.5);ll.position.set(2.5,1.3,-1.4);ll.castShadow=true;ll.shadow.mapSize.set(1024,1024);ll.shadow.bias=-.004;s.add(ll);
 s.add(box(1,.12,2.2,M({map:TX.cloth('#8a7a5a',2,3)}),[-1.9,.06,-.4]));
 s.SY=sylvester();s.PE=peterFig();[s.SY,s.PE].forEach(p=>s.add(p.g));s.pg=glow('rgba(255,236,190,1)',3);s.add(s.pg);s.pl=new T.PointLight('#ffe8c0',0,10,1.4);s.add(s.pl);s.ray=rays(7,V(-.2,1,.15),V(-.6,0,-.4),18,'255,240,200',2.2);s.add(s.ray);
 s.sp=points(120,'#fff6d8',.04,soft('rgba(255,250,230,1)'));s.sp.material.blending=T.AdditiveBlending;s.add(s.sp);
 s.tick=(t,o={})=>{s.lamp.tick(t);ll.intensity=5*(1+.08*Math.sin(t*11));const k=o.peter||0;s.pg.material.opacity=.35*k;s.pl.intensity=3*k;s.ray.set(k,t);s.sp.material.opacity=.8*k;const P_=s.sp.p,c=s.PE.g.position;for(let i=0;i<120;i++){const a=((t*.15+rnd(i))%1);P_[i*3]=c.x+(rnd(i+.2)-.5)*1.6+.2*Math.sin(t+i);P_[i*3+1]=.2+a*3;P_[i*3+2]=c.z+(rnd(i+.5)-.5)*1.4}s.sp.geo.attributes.position.needsUpdate=true;s.pg.position.set(c.x,1.6,c.z-.25);s.pl.position.set(c.x+.6,2.2,c.z+.8)};
 s.reset=()=>{[s.SY,s.PE].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== the pit: a stair winding down the wall of a cavern to the dragon's floor
const SR=7.4,A0=3.75,DA=.068,NS=48,STY=i=>13.6-i*.283;
const stepP=i=>{const a=A0-i*DA;return[Math.sin(a)*SR,STY(i),Math.cos(a)*SR,a]};
const DC=[-.6,0,-1.2]; // dragon's centre
S.pit=()=>{const s=new T.Scene();inside(s,['#4a6478','#141a1e',1.1],['#070b0e',.022]);s.fl.intensity=.35;s.fl.color.set('#a8c0d8');
 const rT=rockT('#4a4440',6,3);const wg=new T.CylinderGeometry(9,8.4,20,72,24,true),wp=wg.attributes.position;for(let i=0;i<wp.count;i++){const x=wp.getX(i),y=wp.getY(i),z=wp.getZ(i),a=Math.atan2(x,z),k=1+.06*Math.sin(a*7+y*.8)+.04*Math.sin(a*17-y*1.7)+.03*Math.sin(y*3.1+a*3);wp.setXYZ(i,x*k,y,z*k)}wg.computeVertexNormals();s.add(mesh(wg,M({map:rT,bumpMap:rT,bumpScale:4,side:2,roughness:.95}),[0,9.5,0],[0,0,0],1,{c:0}));
 const fT=rockT('#3a3632',8,8);s.add(mesh(new T.CircleGeometry(10,64),M({map:fT,bumpMap:fT,bumpScale:3}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const stn=M({map:stoneT('#7a7064',1,1,'#3a342c')});for(let i=0;i<NS;i++){const[x,y,z,a]=stepP(i);s.add(mesh(new T.BoxGeometry(1.5,.283,.62),stn,[x,y-.14,z],[0,a+PI/2,0]))}
 // under the stair: rough rock ledge
 for(let i=0;i<NS;i+=2){const[x,y,z,a]=stepP(i);s.add(mesh(new T.BoxGeometry(1.4,1.2,.7),M({map:rT}),[x*1.03,y-.9,z*1.03],[0,a+PI/2,0],1,{c:0}))}
 // the opening far above: a hole of grey light
 s.add(mesh(new T.CircleGeometry(2.2,40),new T.MeshBasicMaterial({color:'#8a9aa8',fog:false}),[-3.6,19.4,-4.6],[PI/2,0,0],1,{c:0,r:0}));const top=new T.SpotLight('#a8b8d0',90,40,.45,.6,1.2);top.position.set(-3.6,19,-4.6);top.target.position.set(-3.2,10,-4.4);s.add(top,top.target);
 // stalagmites and fallen rocks
 for(let i=0;i<22;i++){const a=rnd(i)*PI*2,r=4.6+rnd(i+.4)*3.4,h=.4+rnd(i+.7)*1.6;s.add(ink(G(mesh(new T.ConeGeometry(.25+rnd(i+.2)*.3,h,7),M({map:rT}),[Math.sin(a)*r,h/2,Math.cos(a)*r],[0,0,(rnd(i+.9)-.5)*.2]))))}
 for(let i=0;i<14;i++){const a=rnd(i+3)*PI*2,r=3.8+rnd(i+.4)*4.5;s.add(ink(G(mesh(new T.IcosahedronGeometry(.25+rnd(i+.6)*.35,1),M({map:rT}),[Math.sin(a)*r,.15,Math.cos(a)*r],[rnd(i),rnd(i+1),0],[1,.6,1]))))}
 s.D=dragon();s.D.g.position.set(...DC);s.add(s.D.g);
 s.gl=new T.PointLight('#5aba7a',5,14,1.3);s.gl.position.set(DC[0],2.4,DC[2]+.5);s.add(s.gl);
 s.aux=new T.PointLight('#9ab8e0',0,10,1.4);s.add(s.aux);s.mist=smoke(s,160,'#6a9a78',3.4,.13);s.breath=smoke(s,160,'#9ab8a0',1.3,.3);
 s.SY=sylvester();s.pr=[0,1].map(priestY);s.so=[0,1].map(sorcerer);[s.SY,...s.pr,...s.so].forEach(p=>s.add(p.g));s.st=staff();s.add(s.st);s.ln=[lantern(1),lantern(0)];s.ln.forEach(l=>s.add(l));
 s.tick=(t,o={})=>{const D=s.D;const dd={...(o.d||{})};dd.tgt=V(...(dd.tgt||[3.4,1.6,4.6])).sub(V(...DC));D.pose(t,dd);s.gl.intensity=o.gl==null?3:o.gl;
  s.mist.run(t,i=>V(DC[0]+(rnd(i+.3)-.5)*9,.2,DC[2]+(rnd(i+.6)-.5)*9),{life:9,vel:V(.08,.06,.05),spread:1,grow:1,amt:o.mist==null?1:o.mist});
  const bk=o.breath||0;s.breath.visible=bk>0;if(bk>0){D.g.updateMatrixWorld(true);const n0=D.nostril(0),n1=D.nostril(1),dir=V(0,0,1).applyQuaternion(D.hd.getWorldQuaternion(new T.Quaternion()));s.breath.run(t,i=>i%2?n0:n1,{life:2.2,vel:dir.multiplyScalar(1.2).add(V(0,.25,0)),spread:.15,grow:5,amt:bk});s.breath.material.opacity=.3*Math.min(1,bk*1.5)}
  s.ln.forEach(l=>l.tick(t))};
 s.reset=()=>{[s.SY,...s.pr,...s.so].forEach(p=>{p.re();p.g.visible=false});s.st.visible=false;s.ln.forEach(l=>{l.visible=false});s.aux.intensity=0};
 s.onStep=(p,i,ry,dy=0)=>{const k=Math.floor(i),f=i-k,a=stepP(Math.min(k,NS-1)),b=stepP(Math.min(k+1,NS-1));const x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f),z=lerp(a[2],b[2],f);const r=.94;s.at(p,x*r,z*r,ry==null?lerp(a[3],b[3],f)-PI/2:ry,y+dy);return[x*r,y,z*r]};return s};
