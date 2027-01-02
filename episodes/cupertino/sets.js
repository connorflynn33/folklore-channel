// ======== Saint Joseph of Cupertino, the friar who flew: skies, textures, people, sets
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
SKY.td={top:'#3a78c8',mid:'#a8d0f0',bot:'#fff2d0',cd:'#e0e4ea',cl:'#ffffff',sun:'#fff0c0',sd:[.5,.55,.5],cov:.3,brk:.8,speed:.25};   // bright Apulian noon
LT.td={sun:['#fff0d4',2.8],hemi:['#c8e0ff','#a08050',1.15],fog:['#f0e8d8',.009]};
SKY.tg={top:'#2e4a9a',mid:'#f0a880',bot:'#ffd890',cd:'#b08090',cl:'#ffd8b0',sun:'#ffb060',sd:[-.2,.35,-.9],cov:.5,brk:1,speed:.3};  // golden evening
LT.tg={sun:['#ffc080',2.4],hemi:['#c0b0e0','#7a5030',1.1],fog:['#f0c8a0',.01]};
SKY.hn={top:'#02030c',mid:'#0c1434',bot:'#24305a',cd:'#080c1c',cl:'#2a3456',sun:'#c0ccff',sd:[.35,.45,-.8],cov:.3,brk:.2,speed:.25};
LT.hn={sun:['#9ab0ff',.8],hemi:['#2a3a7a','#0a0c16',.75],fog:['#0c1228',.018]};
SKY.hg={top:'#4a7ac8',mid:'#f8c8a0',bot:'#fff0c8',cd:'#f0c0b0',cl:'#fff8ee',sun:'#ffe0a0',sd:[.1,.5,-.85],cov:.55,brk:1,speed:.35};
LT.hg={sun:['#ffe0b0',2.6],hemi:['#d0d8ff','#8a6a50',1.2],fog:['#f8e0c8',.008]};
const limeT=(c='#f2ece0',rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.22)','rgba(160,140,110,.08)','rgba(200,180,150,.08)']);x.fillStyle='rgba(120,100,70,.18)';x.fillRect(0,h-18,w,18)},rx,ry);
const checkT=(a='#e8e0d0',b='#5a3a30',n=8,rx=4,ry=4)=>tex(512,512,(x,w,h)=>{const q=w/n;for(let r=0;r<n;r++)for(let i=0;i<n;i++){x.fillStyle=(r+i)%2?a:b;x.fillRect(i*q,r*q,q,q)}blotP(x,w,h,['rgba(255,255,255,.06)','rgba(0,0,0,.05)'])},rx,ry);
const damaskT=(c,d)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle=d;for(let r=0;r<4;r++)for(let i=0;i<4;i++){const a=i*64+(r%2)*32,b=r*64+32;x.beginPath();x.ellipse(a,b,12,24,0,0,7);x.fill();x.beginPath();x.ellipse(a,b,24,8,0,0,7);x.fill()}},4,3);
const fire=(s,pos,sz=1,li=0,col='rgba(255,170,70,1)')=>{const g=G();g.position.set(...pos);const f1=glow(col,.9*sz),f2=glow('rgba(255,236,170,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ffa050',li,10*sz+4,1.6);l.position.y=.3*sz;g.add(l)}g.o=1;g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k*g.o);f2.scale.set(.45*sz*k*g.o+.001,.6*sz*k*g.o+.001,1);if(l)l.intensity=li*k*g.o};g.set=o=>{g.o=o;g.visible=o>.01};s.add(g);return g};
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
const nightSky=(s,mode)=>{stars(s.dome,700);const d=V(...SKY[mode].sd).normalize().multiplyScalar(120);const mn=glow('rgba(230,236,255,1)',12);mn.position.copy(d);s.dome.add(mn);const m2=mesh(new T.CircleGeometry(2.6,40),new T.MeshBasicMaterial({color:'#f4f6ff',fog:false}),d.toArray());m2.lookAt(0,0,0);s.dome.add(m2)};
const halo=(p,y=.04,r=.36)=>{p.halo=mesh(new T.TorusGeometry(r,.03,10,48),goldM,[0,y,-.2],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(r*.92,40),new T.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:.38,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function folk(o={}){const sk=o.skin||'#e0aa86';const p=person({robe:o.robe||'#b89868',skin:sk,hair:o.hair||'#3a2414',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,tufts:o.tufts,nohair:o.nohair,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#4a3018':o.belt,beltW:o.beltW,beltM:o.beltM,iris:o.iris||'#2a1a10',brow:o.brow||'#2a1a0c',nose:o.nose,robeMap:o.robeMap,bh:o.bh,ns:o.ns,armW:o.armW});
 feetOf(p,o.shoe||'#5a3a22',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;if(p.aura)p.aura.visible=false;p.barefoot(!!o.bare);p.g.rotation.order='XYZ';p.g.rotation.z=0;p.g.scale.setScalar(o.sc||1)};return p}
const longBeard=(p,c,l=.34)=>{const m=M({color:c,roughness:.85});const b=mesh(new T.ConeGeometry(.15,l,18),m,[0,-.3-l*.32,.08],[PI+.18,0,0],[1,1,.6]);p.hd.add(b);return b};
const cord=(p,c='#f0ead8')=>{const m=M({color:c});p.g.add(mesh(new T.TorusGeometry(.245,.022,8,30),m,[0,.95,0],[PI/2,0,0],[1,.8,1]));p.g.add(cyl(.018,.018,.62,m,[.12,.62,.25],[.06,0,.05]));for(const y of[.5,.42,.36])p.g.add(sph(.03,m,[.13,y,.27]))};
const hoodBack=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});p.g.add(mesh(new T.SphereGeometry(.2,20,12,0,PI*2,0,PI*.5),m,[0,1.36,-.26],[-2.2,0,0],[1.1,.7,.6]));p.g.add(mesh(new T.CylinderGeometry(.2,.3,.12,26,1,true),m,[0,1.42,-.01],[0,0,0],[1,1,.86]))};
// Joseph: the grey-black habit of the Conventual friars, a white cord, tonsure, short dark beard, wide wondering eyes
function joseph(){const p=folk({robe:'#3a3a40',robeMap:habitT('#3a3a42'),skin:'#e2b08a',hair:'#2a1a10',bald:1,beard:0,beardC:'#2a1a10',seed:.42,wide:.96,belt:0,iris:'#3a2410',brow:'#2a160a',nose:'#cc8e6c',bare:1});
 {const bm=M({color:'#2a1a10',roughness:.9});p.hd.add(sph(.2,bm,[0,-.2,.03],[1.02,.62,.78]),mesh(new T.TorusGeometry(.05,.012,6,12,PI),bm,[0,-.075,.208],[0,0,PI],[1.2,.5,1]))}cord(p);hoodBack(p,'#3a3a42');
 p.aura=glow('rgba(255,226,150,1)',3.2);p.aura.position.y=1.2;p.aura.visible=false;p.g.add(p.aura);halo(p);ink(p.g);return p}
// Giuseppe as a boy: a patched brown tunic, a mop of hair
function boy(){const p=folk({robe:'#9a6a3a',skin:'#ecb890',hair:'#3a2210',seed:.2,wide:.9,belt:'#5a3a1a',iris:'#3a2410',tufts:1,shoe:'#5a3a1a',sc:.66,bare:1});
 p.g.add(box(.16,.14,.02,M({map:TX.cloth('#6a7a4a',1,1)}),[.12,.7,.33],[-.1,0,.2]));ink(p.g);return p}
// Capuchin friars: brown habit, a long pointed hood, long beards
function capuchin(i){const c=['#6a4428','#5e3c22','#73492a'][i%3];const p=folk({robe:c,robeMap:habitT(c),skin:['#d8a47e','#e0b08c','#c8946e'][i%3],hair:['#5a4030','#8a8070','#2a1a10'][i%3],bald:1,beard:1,beardC:['#5a4030','#a8a098','#2a1a10'][i%3],seed:.6+i*.3,wide:1.02,belt:0,bare:1});longBeard(p,['#5a4030','#a8a098','#2a1a10'][i%3],.28);cord(p,'#e8dcc0');
 const m=M({map:TX.cloth(c,2,2),side:2});p.g.add(mesh(new T.ConeGeometry(.2,.5,16,1,true),m,[0,1.7,-.26],[-.9,0,0]));ink(p.g);return p}
// Conventual brothers (grey-black, like Joseph)
function brother(i){const p=folk({robe:'#3e3e46',robeMap:habitT(['#3e3e46','#44424a','#38383e'][i%3]),skin:['#d8a47e','#ecbc9c','#c8946e','#e0b090'][i%4],hair:['#2a1a10','#6a5a4a','#4a2a18'][i%3],bald:1,beard:i%2?1:0,seed:.1+i*.37,wide:1.0+(i%3)*.05,belt:0,bare:1});cord(p);hoodBack(p,'#3e3e46');ink(p.g);return p}
// a bishop: violet choir dress, white rochet, a white mitre with gold bands, grey beard
function bishop(){const p=folk({robe:'#f0ebe0',skin:'#e0b090',hair:'#b8b0a8',bald:1,beard:3,beardC:'#c8c0b8',seed:.77,wide:1.12,belt:0,shoe:'#6a1a3a'});
 cloak(p,'#6a2a6a',{border:'#e0b850',a0:.35,span:1.95,w:1.12});p.g.add(mesh(new T.CylinderGeometry(.27,.36,.34,28,1,true),M({map:TX.cloth('#6a2a6a',2,2),side:2}),[0,1.32,0]));
 const mt=new T.Shape([[-.2,0],[.2,0],[.17,.3],[0,.48],[-.17,.3]].map(q=>new T.Vector2(...q)));const mm=M({color:'#f4efe2'});p.hd.add(mesh(new T.ExtrudeGeometry(mt,{depth:.3,bevelEnabled:false}),mm,[0,.14,-.15]),box(.05,.42,.31,goldM,[0,.36,0]),box(.42,.05,.31,goldM,[0,.17,0]));
 p.g.add(box(.02,.12,.01,goldM,[0,1.2,.3]),box(.07,.02,.01,goldM,[0,1.23,.3]));halo(p);ink(p.g);return p}
// Pope Urban VIII: white cassock, red mozzetta, red camauro, a pointed beard and curled moustache
function pope(){const p=folk({robe:'#f4f0e8',skin:'#e6b896',hair:'#6a5a4a',beard:2,beardC:'#5a4a3a',seed:.9,wide:1.05,belt:'#f8f4ec',beltW:.05,shoe:'#8a1a1a',nose:'#d09070',bh:.028});
 const rm=M({map:TX.cloth('#b01a22',2,2),side:2});p.g.add(mesh(new T.CylinderGeometry(.2,.42,.46,30,1,true),rm,[0,1.24,0],[0,0,0],[1,1,.9]));for(let k=0;k<5;k++)p.g.add(sph(.018,M({color:'#e8d0a0'}),[0,1.4-k*.08,.27-k*.025]));
 p.hd.add(mesh(new T.SphereGeometry(.262,30,16,0,PI*2,0,1.25),rm,[0,.02,-.01],[-.25,0,0]),mesh(new T.TorusGeometry(.25,.035,8,30),M({color:'#f4f0e8'}),[0,-.04,-.08],[PI/2-.25,0,0]));
 p.g.add(cyl(.01,.01,.2,goldM,[0,1.25,.33]),box(.07,.015,.01,goldM,[0,1.3,.335]));ink(p.g);return p}
// a Dominican of the Holy Office: white habit, black cloak and hood
function inquisitor(i){const p=folk({robe:'#eeeae0',skin:['#d8a47e','#e6b896','#c8946e'][i%3],hair:['#2a1a10','#8a8070','#4a2a18'][i%3],bald:1,beard:i==1?3:0,beardC:'#8a8070',seed:.3+i*.4,wide:1.05,belt:'#1a1414',shoe:'#1a1414',brow:'#1a100a'});cloak(p,'#1a1a1e',{a0:.5,span:1.5,w:1.1});hoodBack(p,'#1a1a1e');ink(p.g);return p}
const VF=[['#8a3a2a','#e0aa86','#2a1a10',1,0],['#3a5a7a','#ecbc9c','#3a2414',0,1],['#6a7a3a','#c8946e','#1a1410',2,0],['#a86a2a','#f0c4a4','#7a4a20',0,1],['#5a3a5a','#dcae8a','#8a8070',3,0],['#2a4a4a','#c08a6a','#1a1410',0,1],['#b89a5a','#e0b090','#5a3a20',1,0],['#7a2a3a','#e8b898','#3a2010',0,1],['#4a5a8a','#d09a74','#2a1a10',2,0],['#8a6a4a','#d8a47e','#c0a070',0,1]];
const veil=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});p.hd.add(mesh(new T.SphereGeometry(.29,26,16,0,PI*2,0,PI*.62),m,[0,.02,-.07],[-.98,0,0],[1.04,1.06,1.06]));p.g.add(mesh(new T.CylinderGeometry(.17,.34,.5,26,1,true,PI*.42,PI*1.16),m,[0,1.36,-.03],[0,0,0],[1,1,.86]))};
function villager(i){const[c,sk,h,b,w]=VF[i%VF.length];const p=folk({robe:c,skin:sk,hair:h,beard:w?0:b,seed:.17+i*.31,wide:w?.92:(i%3==0?1.12:1.0),brow:'#2a1a0c',tufts:!w&&i%4==0,belt:w?0:(i%2?'#4a3018':'#2a1a10')});
 if(w){veil(p,['#f0e8d8','#c8a060','#7a3a2a','#e0d8c8'][i%4]);p.g.add(mesh(new T.CylinderGeometry(.27,.37,.5,26,1,true),M({map:TX.cloth('#f0e8d8',2,2),side:2}),[0,.55,.02],[0,0,0],[1,1,.86]))}
 else if(i%3==1)p.hd.add(mesh(new T.CylinderGeometry(.2,.26,.16,20),M({color:['#3a2a1a','#6a2a1a','#2a3a2a'][i%3]}),[0,.2,-.02],[-.1,0,0]));ink(p.g);return p}
function kid(i){const p=folk({robe:['#c06a3a','#4a7a9a','#8a9a4a'][i%3],skin:['#ecbc9c','#d8a47e','#f0c8a8'][i%3],hair:['#2a1a10','#6a3a18','#1a1410'][i%3],seed:.5+i*.2,wide:.9,tufts:1,sc:.62,bare:1});ink(p.g);return p}
// the statue of Our Lady: painted wood, a blue mantle with stars, a gold crown, a soft glow
function madonna(){const p=person({robe:'#f4ece0',skin:'#f2dcc8',hair:'#5a3a20',seed:.01,wide:.95,belt:'#d8b060',iris:'#3a3040',brow:'#5a3a20',nose:'#e8c0a8'});veil(p,'#2a4aa0');cloak(p,'#2a4aa0',{border:'#e8c060',a0:.5,span:1.05});
 p.hd.add(mesh(new T.CylinderGeometry(.19,.15,.14,12,1,true),goldM,[0,.27,-.02]),...[0,1,2,3,4,5].map(k=>mesh(new T.ConeGeometry(.03,.09,6),goldM,[Math.sin(k*PI/3)*.18,.38,Math.cos(k*PI/3)*.18-.02])));
 p.face(0,{open:.4,ly:-.35,smile:.25});p.arms([-.14,1.1,.36],[.14,1.1,.36]);p.g.add(box(.9,.5,.9,M({map:TX.wood('#c8a050',3),metalness:.3,roughness:.4}),[0,-.25,0]));halo(p,.04,.42);p.halo.visible=true;ink(p.g);return p}
const olive=(seed)=>{const tm=M({map:TX.wood('#5a4a3a',2),roughness:1}),lm=M({color:'#7a8a5a',roughness:.95}),lm2=M({color:'#5a6a44',roughness:.95});const g=G();
 for(let k=0;k<3;k++){const a=k*2.1+seed;g.add(cyl(.09,.16,1.6,tm,[Math.sin(a)*.12,.75,Math.cos(a)*.12],[Math.sin(a)*.25,0,Math.cos(a)*.25]))}
 for(let i=0;i<8;i++){const a=rnd(seed+i)*PI*2,r=.4+rnd(seed+i+.3)*.6;g.add(sph(.45+rnd(seed+i+.6)*.3,i%2?lm:lm2,[Math.cos(a)*r,1.7+rnd(seed+i+.9)*.6,Math.sin(a)*r],[1,.65,1]))}return ink(g)};
const plate=()=>mesh(new T.CylinderGeometry(.16,.12,.025,20),M({color:'#f0ece0',roughness:.35}),[0,0,0]);
const book=(w=.5,d=.36)=>{const g=G(box(w,.04,d,M({color:'#6a2418'}),[0,0,0]));const pg=tex(256,192,(x,ww,hh)=>{x.fillStyle='#f4ead0';x.fillRect(0,0,ww,hh);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(ww/2-2,0,4,hh);x.fillStyle='#a82a1a';x.font='bold 34px serif';x.fillText('B',14,40);x.fillText('L',ww/2+14,40);x.fillStyle='#2a1a10';for(let i=0;i<9;i++){x.fillRect(i<1?44:14,22+i*18,ww/2-28-(i<1?30:0)-rnd(i)*20,5);x.fillRect(ww/2+(i<1?44:14),22+i*18,ww/2-28-(i<1?30:0)-rnd(i+4)*20,5)}});g.pg=mesh(new T.PlaneGeometry(w*.96,d*.94),M({map:pg,roughness:.8}),[0,.024,0],[-PI/2,0,0],1,{c:0});g.add(g.pg);return g};
const verseGlow=()=>{const g=glow('rgba(255,220,120,1)',.5);g.visible=false;return g};
// ======== Copertino: white lime-washed houses with flat roofs, a baroque church, olive groves, a stone street
S.town=(mode='td')=>{const s=new T.Scene();light(s,mode,16);if(mode=='tn')nightSky(s,mode);
 s.add(K.ground(300,80,M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#a88a5a';x.fillRect(0,0,w,h);blotP(x,w,h,['#b89a68aa','#8a6a42aa','#c8aa78aa','#7a7a4a88'])},24,24),roughness:1}),(x,z)=>Math.abs(x)<9&&z>-24&&z<16?0:.4*Math.sin(x*.05+z*.07)+.2*Math.sin(x*.13-z*.11)));
 s.add(mesh(new T.PlaneGeometry(6,40),M({map:paveT(2,12),color:'#e8dcc0'}),[0,.02,-4],[-PI/2,0,0],1,{c:0}));
 const HC=['#f4efe4','#f0e6d4','#f8f2e8','#ece0cc','#f2ead8'],SH=['#3a7a6a','#4a6a9a','#7a4a2a','#3a6a4a'];
 const house=(w,h,d,i)=>{const g=G(box(w,h,d,M({map:limeT(HC[i%5],1,1)}),[0,h/2,0]),box(w+.1,.22,d+.1,M({map:limeT('#e8dcc8',1,1)}),[0,h+.11,0]));
  const dm=new T.Shape();dm.moveTo(-.5,0);dm.lineTo(-.5,1.3);dm.absarc(0,1.3,.5,PI,0,true);dm.lineTo(.5,0);g.add(mesh(new T.ShapeGeometry(dm),M({color:'#3a2616'}),[w*.18,0,d/2+.02],[0,0,0],1,{c:0}));
  for(let k=0;k<2;k++){const x=(k-.5)*w*.5-w*.05;if(Math.abs(x-w*.18)<.7&&h<3.6)continue;g.add(mesh(new T.PlaneGeometry(.5,.7),new T.MeshBasicMaterial({color:mode=='tn'?'#ffb050':'#2a2420'}),[x,h*.7,d/2+.02],[0,0,0],1,{c:0,r:0}),box(.26,.72,.04,M({color:SH[(i+k)%4]}),[x-.38,h*.7,d/2+.04]),box(.26,.72,.04,M({color:SH[(i+k)%4]}),[x+.38,h*.7,d/2+.04]))}
  if(i%4==1)g.add(mesh(new T.SphereGeometry(.9,20,10,0,PI*2,0,PI/2),M({map:limeT('#f4efe4',1,1)}),[-w*.2,h+.2,0]));
  if(i%3==0)for(let k=0;k<3;k++)g.add(mesh(new T.CylinderGeometry(.12,.09,.2,10),M({color:'#b8683a'}),[(k-1)*.35,h+.32,d/2-.2]),sph(.14,M({color:'#4a8a3a'}),[(k-1)*.35,h+.5,d/2-.2]));return ink(g)};
 for(const sd of[-1,1])for(let i=0;i<5;i++){const z=10-i*4.4;const hh=house(3.8,3+rnd(i*3+sd)*1.8,4,i+(sd>0?2:0));hh.position.set(sd*5.4,0,z);hh.rotation.y=-sd*PI/2;s.add(hh)}
 for(let i=0;i<26;i++){const a=rnd(i*5.1)*PI*2,r=10+rnd(i*2.3)*8;const x=Math.sin(a)*r,z=-2+Math.cos(a)*r;if(Math.abs(x)<8.5&&z<14&&z>-24)continue;const hh=house(3+rnd(i)*2,2.6+rnd(i+.5)*2,3.4,i);hh.position.set(x,0,z);hh.rotation.y=a;s.add(hh)}
 // the church at the end of the street: a baroque front in honey-coloured stone, a bell tower
 const cs=M({map:stoneT('#d8b880',3,3,'#a88a5a')});const cf=G(box(8,9,1.2,cs,[0,4.5,0]),box(8.6,.5,1.5,cs,[0,9.2,0]));const pd=roofP(6,2.2,1.3,cs);pd.position.set(0,9.4,0);cf.add(pd);
 for(const x of[-2.6,-1.6,1.6,2.6])cf.add(cyl(.28,.3,6.5,M({map:stoneT('#e8c890',1,2,'#b89a68')}),[x,3.25,.75]));
 cf.add(mesh(new T.ShapeGeometry(archShape(2.2,4.2,2.6,1.0)),M({color:'#2a1a10'}),[0,0,.61],[0,0,0],1,{c:0}));
 const dd=M({map:TX.wood('#4a2a16',4)});s.door=box(1.9,3.4,.1,dd,[0,1.7,.66]);cf.add(s.door);
 cf.add(mesh(new T.CircleGeometry(.75,30),new T.MeshBasicMaterial({color:mode=='tn'?'#ffc060':'#3a4a6a'}),[0,6.6,.61],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(.8,.1,8,30),cs,[0,6.6,.62]));
 cf.add(box(.14,1.1,.14,goldM,[0,11.9,0]),box(.6,.14,.14,goldM,[0,12.1,0]));
 const tw=G(box(2.6,13,2.6,cs,[0,6.5,0]),box(2.9,.4,2.9,cs,[0,13.2,0]),mesh(new T.ConeGeometry(1.5,2.6,8),M({map:tileT(2,2)}),[0,14.6,0]));for(const sd of[-1,1])tw.add(mesh(new T.ShapeGeometry(archShape(.9,1.6,1.1,.4)),M({color:'#2a1a10'}),[0,11.2,sd*1.31],[0,sd<0?PI:0,0],1,{c:0}));tw.position.set(5.6,0,-.6);cf.add(tw);
 cf.position.set(0,0,-20);s.add(ink(cf));
 // the olive groves and dry-stone walls around the town
 for(let i=0;i<60;i++){const a=rnd(i+.7)*PI*2,r=26+rnd(i*1.9)*40;const o=olive(i);o.position.set(Math.sin(a)*r,0,Math.cos(a)*r-4);o.scale.setScalar(1.1+rnd(i)*.6);s.add(o)}
 for(const sd of[-1,1]){const o=olive(sd*7);o.position.set(sd*3.2,0,13);s.add(o)}
 const wm=M({map:stoneT('#c8b898',8,1,'#8a7a5a')});for(let i=0;i<8;i++){const a=i/8*PI*2;s.add(box(18,1,.7,wm,[Math.sin(a)*34,.5,Math.cos(a)*34-4],[0,a,0]))}
 s.add(K.mountains(-140,6,mode=='tn'?'#0c1430':mode=='tg'?'#b890a0':'#a8b8c8',11,500));
 // people
 s.J=joseph();s.B=boy();s.kids=[0,1,2].map(kid);s.V=[0,1,2,3,4,5,6,7,8,9].map(villager);s.C=capuchin(0);[s.J,s.B,s.C,...s.kids,...s.V].forEach(p=>s.add(p.g));
 s.bund=ink(G(sph(.16,M({map:TX.cloth('#c8b088',1,1)}),[0,0,0],[1,.8,1]),cyl(.012,.012,.7,M({map:TX.wood('#5a3a1e',1)}),[0,.2,-.15],[.9,0,0])));s.add(s.bund);s.bund.visible=false;
 s.gr=rays(6,V(-.15,.95,-.3),V(0,0,-2),40,'255,228,170',5);s.add(s.gr);
 s.birds=[0,1,2,3,4,5].map(i=>{const m=M({color:'#2a2420'});const b=G(box(.08,.04,.2,m),mesh(new T.PlaneGeometry(.5,.12),m,[-.25,0,0],[-PI/2,0,0],1,{c:0}),mesh(new T.PlaneGeometry(.5,.12),m,[.25,0,0],[-PI/2,0,0],1,{c:0}));b.children[1].material=new T.MeshBasicMaterial({color:'#2a2420',side:2});b.children[2].material=b.children[1].material;s.add(b);return b});
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.gr.set(o.ray||0,t);s.birds.forEach((b,i)=>{const a=t*.3+i*1.1;b.position.set(Math.sin(a)*(9+i)-2,12+i*.8+Math.sin(t+i),-14+Math.cos(a)*(6+i*.5));b.rotation.y=a+PI/2;const f=Math.sin(t*9+i)*.5;b.children[1].rotation.z=f;b.children[2].rotation.z=-f})};
 s.reset=()=>{[s.J,s.B,s.C,...s.kids,...s.V].forEach(p=>{p.re();p.g.visible=false});s.bund.visible=false};return s};
// ======== the friary kitchen: a low stone vault, a hearth, copper pans, a table of stacked plates
S.kit=()=>{const s=new T.Scene();inside(s,['#c8b8a8','#3a2a20',.55],['#1a1210',.03]);
 s.add(mesh(new T.PlaneGeometry(12,12),M({map:tileT(6,6),roughness:.6}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:limeT('#d8ccb4',3,1),side:2});s.add(mesh(new T.CylinderGeometry(3.6,3.6,12,24,1,true,PI/2,PI),wl,[0,2.4,0],[PI/2,0,0],[1,1,.9],{c:0}));s.add(box(7.4,6,.3,wl,[0,3,-5]),box(7.4,6,.3,wl,[0,3,5.6]));
 s.add(box(.3,2.2,12,wl,[-3.5,1.1,0]),box(.3,2.2,12,wl,[3.5,1.1,0]));
 // the hearth with a fire and a pot
 const st=M({map:stoneT('#8a7a64',2,1)});s.add(ink(G(box(2.6,.6,1.2,st,[0,.3,-4.3]),box(.4,2.2,1.2,st,[-1.3,1.1,-4.3]),box(.4,2.2,1.2,st,[1.3,1.1,-4.3]),box(3,.5,1.4,st,[0,2.3,-4.25]))));
 s.fires=[fire(s,[0,.75,-4.3],1.1,6)];s.add(ink(G(sph(.35,M({color:'#2a2624',metalness:.5,roughness:.5}),[0,1.2,-4.3],[1,.8,1]))));
 const cu=M({color:'#c8703a',metalness:.75,roughness:.3});for(let k=0;k<5;k++)s.add(ink(G(cyl(.22-k*.02,.2-k*.02,.16,cu,[-3.2,1.5+k*.05,-3+k*.75],[0,0,PI/2]),cyl(.015,.015,.3,cu,[-3.2,1.65,-3+k*.75]))));
 s.add(ink(G(box(2.8,.08,1.1,M({map:TX.wood('#7a5230',5)}),[0,.95,-.6]),...[[-1.3,-.2],[1.3,-.2],[-1.3,-1],[1.3,-1]].map(([x,z])=>box(.1,.95,.1,M({map:TX.wood('#5a3a20',1)}),[x,.47,z-.0])))));
 s.add(ink(G(box(.08,2.2,2.6,M({map:TX.wood('#6a4a2a',3)}),[3.2,1.1,-2.5]),...[.7,1.3,1.9].map(y=>box(.5,.05,2.6,M({map:TX.wood('#6a4a2a',3)}),[3.0,y,-2.5])))));
 for(let k=0;k<6;k++)s.add(mesh(new T.CylinderGeometry(.12,.1,.24,14),M({color:['#c8a070','#a86a3a','#e0d4b8'][k%3]}),[3.0,.87+(k%2)*.6,-3.4+k*.35]));
 s.pl=[];for(let k=0;k<8;k++){const p=plate();s.add(p);s.pl.push(p)}
 s.shards=[];for(let k=0;k<14;k++){const m=mesh(new T.CircleGeometry(.07+rnd(k)*.05,3),M({color:'#f0ece0',side:2,roughness:.35}),[0,0,0],[-PI/2,0,rnd(k)*6]);s.add(m);s.shards.push(m)}
 s.win=mesh(new T.PlaneGeometry(1,1.4),new T.MeshBasicMaterial({color:'#fff4d8'}),[3.33,3.2,1.2],[0,-PI/2,0],1,{c:0,r:0});s.add(s.win);
 dirL(s,[10,8,2],1.2,'#fff0d8',8,[0,0,0]);s.ray=rays(3,V(1,.7,0),V(0,0,1),14,'255,236,200',1.5);s.add(s.ray);
 s.J=joseph();s.Cs=[0,1].map(capuchin);[s.J,...s.Cs].forEach(p=>s.add(p.g));
 s.tick=t=>{s.fires.forEach(f=>f.tick(t));s.ray.set(.8,t)};
 s.stack=(p,drop=0)=>{p.g.updateMatrixWorld(true);const h=hw(p,p.hR).lerp(hw(p,p.hL),.5);s.pl.forEach((q,k)=>{const d=clamp(drop*1.6-k*.06),ph=1-d;q.visible=d<.98;const dz=k*.06;q.position.set(h.x+(rnd(k)-.5)*d*1.4,lerp(h.y+.05+k*.03,.02,d*d),h.z+.2+(rnd(k+.5)-.2)*d*1.1);q.rotation.set(d*rnd(k+.2)*4,0,d*rnd(k+.4)*3)});s.shards.forEach((m,k)=>{m.visible=drop>.6;m.position.set(h.x+(rnd(k+.1)-.5)*1.8,.01,h.z+.2+(rnd(k+.3)-.3)*1.5)})};
 s.reset=()=>{[s.J,...s.Cs].forEach(p=>{p.re();p.g.visible=false});s.pl.forEach(q=>q.visible=false);s.shards.forEach(m=>m.visible=false)};return s};
// ======== the halls: the bishop's study (b), the Pope's audience room (p), the Holy Office (i)
S.hall=(mode='b')=>{const s=new T.Scene();const pp=mode=='p',iq=mode=='i';inside(s,iq?['#6a7090','#1a1414',.45]:['#d0c0b0','#3a2a20',.6],iq?['#0a0a12',.04]:['#1a1210',.025]);
 s.add(mesh(new T.PlaneGeometry(16,16),M({map:checkT(pp?'#f0e8dc':'#d8d0c0',pp?'#8a2a2a':'#4a4a4a',8,5,5),roughness:.3}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const wall=M({map:pp?damaskT('#8a1a22','#a8323a'):iq?stoneT('#5a5650',4,2,'#2a2624'):damaskT('#3a5a4a','#4a6a58'),side:2});
 s.add(box(14,7,.3,wall,[0,3.5,-5]),box(.3,7,12,wall,[-6,3.5,0]),box(.3,7,12,wall,[6,3.5,0]),box(14,.5,12,M({map:TX.wood('#4a2a18',8)}),[0,7,0]));
 s.add(box(14,.4,.34,goldM,[0,6.7,-4.9]),box(14,.5,.34,M({map:TX.wood('#5a3420',6)}),[0,.25,-4.9]));
 s.win=[];for(const x of[-3.6,3.6]){s.add(ink(G(box(1.6,3.2,.1,M({color:'#2a1a10'}),[x,3.6,-4.8]))));const w=mesh(new T.PlaneGeometry(1.4,3),new T.MeshBasicMaterial({color:iq?'#8a9ac0':'#fff0d0'}),[x,3.6,-4.72],[0,0,0],1,{c:0,r:0});s.add(w)}
 dirL(s,[-4,9,8],iq?.5:1.0,iq?'#9ab0ff':'#fff0d8',8,[0,0,0]);s.ray=rays(4,V(0,.8,.6),V(0,0,-1),14,iq?'180,200,255':'255,236,200',3);s.add(s.ray);
 s.fires=[];
 if(mode=='b'){s.add(ink(G(box(2.6,.08,1.3,M({map:TX.wood('#6a3a20',5)}),[0,1.0,-1.5]),box(2.4,.9,1.1,M({map:TX.wood('#4a2a18',4)}),[0,.5,-1.5]))));s.bk=book(.56,.4);s.bk.position.set(0,1.07,-1.2);s.add(ink(s.bk));s.vg=verseGlow();s.add(s.vg);
  const bc=G(box(3,4,.5,M({map:TX.wood('#4a2a18',4)}),[0,2,0]));for(let r=0;r<4;r++)for(let k=0;k<12;k++)bc.add(box(.18,.7,.36,M({color:['#7a2a1a','#2a4a3a','#8a6a2a','#3a2a4a'][(r+k)%4]}),[-1.3+k*.22,.6+r*.95,.12]));bc.position.set(-3.6,0,-4.5);s.add(ink(bc));
  for(const x of[-.9,.9]){const c=K.candle();c.position.set(x,1.05,-1.8);c.scale.setScalar(1.6);s.add(c);s.fires.push(fire(s,[x,1.5,-1.8],.35,1.4))}
  s.chair=ink(G(box(.9,.1,.8,M({color:'#6a2a6a'}),[0,.6,0]),box(.9,1.6,.1,M({map:TX.wood('#4a2a18',2)}),[0,1.3,-.4])));s.chair.position.set(0,0,-2.6);s.add(s.chair)}
 if(pp){const dz=G(box(3.4,.4,2.4,M({color:'#8a1a22'}),[0,.2,0]),box(3.6,.2,2.6,goldM,[0,.02,0]));dz.position.set(0,0,-3.4);s.add(ink(dz));
  s.add(ink(G(box(1.2,.12,1,M({color:'#c8283a'}),[0,1.0,0]),box(1.2,2.0,.14,goldM,[0,1.9,-.45]),box(1.0,1.7,.02,M({color:'#c8283a'}),[0,1.85,-.37]),box(.14,.6,1,goldM,[-.6,1.2,0]),box(.14,.6,1,goldM,[.6,1.2,0]))).translateZ(-3.6).translateY(.4));
  const cn=G(box(2.8,.3,1.8,goldM,[0,0,0]),mesh(new T.PlaneGeometry(2.8,5),M({map:damaskT('#b01a22','#c83a3a'),side:2}),[0,-2.4,-.9],[0,0,0],1,{c:0}));cn.position.set(0,5.8,-3.6);s.add(ink(cn));
  for(const x of[-2.9,2.9]){const c=K.candle();c.position.set(x,0,-3.4);c.scale.setScalar(5);s.add(c);s.fires.push(fire(s,[x,1.25,-3.4],.55,2))}}
 if(iq){s.add(ink(G(box(4.4,.08,1.3,M({color:'#1a1a1e'}),[0,1.0,-2.6]),box(4.4,.95,1.2,M({color:'#1e1c20'}),[0,.5,-2.6]))));const cr=K.cross(1.6,'#2a1a10');cr.position.set(0,3,-4.7);s.add(ink(cr));s.bk=book(.5,.36);s.bk.position.set(-.9,1.07,-2.4);s.add(ink(s.bk));
  for(const x of[-1.9,1.9]){const c=K.candle();c.position.set(x,1.05,-2.3);c.scale.setScalar(1.6);s.add(c);s.fires.push(fire(s,[x,1.5,-2.3],.35,1.6))}}
 s.J=joseph();s.Bi=bishop();s.P=pope();s.I=[0,1,2].map(inquisitor);s.Bs=[0,1,2,3].map(brother);[s.J,s.Bi,s.P,...s.I,...s.Bs].forEach(p=>s.add(p.g));
 s.gold=rays(5,V(0,1,.15),V(0,0,0),16,'255,226,160',1.2);s.add(s.gold);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.6:o.ray,t);s.gold.set(o.gold||0,t);if(o.gold&&o.gp)s.gold.position.set(o.gp[0],0,o.gp[2])};
 s.reset=()=>{[s.J,s.Bi,s.P,...s.I,...s.Bs].forEach(p=>{p.re();p.g.visible=false});if(s.vg)s.vg.visible=false};return s};
// ======== the church: a nave of white and gold, columns, a gilded altarpiece, the statue of Our Lady above the altar
S.church=(mode='m')=>{const s=new T.Scene();inside(s,['#d8d0e0','#4a3420',.55],['#1a1418',.022]);
 s.add(mesh(new T.PlaneGeometry(14,34),M({map:checkT('#ece4d4','#8a6a5a',8,4,10),roughness:.3}),[0,0,-4],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:limeT('#f2ead8',2,1),side:2});s.add(box(.4,10,34,wl,[-6,5,-4]),box(.4,10,34,wl,[6,5,-4]),box(12,10,.4,wl,[0,5,12]));
 s.add(mesh(new T.CylinderGeometry(6,6,34,30,1,true,PI/2,PI),M({map:limeT('#f4eee2',4,1),side:2,emissive:'#3a3028',emissiveIntensity:.5}),[0,10,-4],[PI/2,0,0],[1,.55,1],{c:0,r:0}));
 for(let k=0;k<6;k++)s.add(mesh(new T.TorusGeometry(6,.16,8,30,PI),goldM,[0,10,8-k*4],[0,0,0],[1,.55,1],{c:0}));
 for(let k=0;k<5;k++)for(const x of[-3.8,3.8])s.add(ink(G(cyl(.32,.36,6.4,M({map:stoneT('#e8dcc4',1,2,'#c8b89a')}),[x,3.2,6-k*4]),box(.9,.5,.9,goldM,[x,6.6,6-k*4]),box(.9,.5,.9,M({color:'#e8dcc4'}),[x,.25,6-k*4]))));
 s.win=[];for(let k=0;k<4;k++)for(const x of[-5.78,5.78]){s.add(mesh(new T.PlaneGeometry(1.2,2.6),new T.MeshBasicMaterial({color:'#fff0d0'}),[x,7.4,5-k*4],[0,x<0?PI/2:-PI/2,0],1,{c:0,r:0}))}
 // the apse: an altar, a gilded altarpiece with a painting, the statue above it
 s.add(box(12,10,.4,M({map:limeT('#ece2cc',1,1)}),[0,5,-14]));
 const alt=G(box(3,1.1,1.1,M({map:stoneT('#e8dcc8',2,1,'#c8b898')}),[0,.55,0]),box(3.2,.08,1.2,M({color:'#f8f4ec'}),[0,1.12,0]),box(3.1,.5,.02,M({map:TX.cloth('#c8a040',4,1)}),[0,.8,.57]),box(1.6,.3,.4,goldM,[0,1.3,-.3]));alt.position.set(0,.3,-11);s.add(ink(alt));
 s.add(box(5,.3,3.2,M({map:stoneT('#d8ccb8',2,1)}),[0,.15,-11.2]));
 const ret=G(box(5.4,6.5,.4,goldM,[0,4.2,0]),box(2.6,3.2,.1,M({map:tex(256,320,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2a3a6a');q.addColorStop(1,'#6a4a3a');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='#f0d890';x.beginPath();x.arc(w/2,h*.3,50,0,7);x.fill();x.fillStyle='#e8e0d0';x.fillRect(w/2-6,h*.3-36,12,200);x.fillRect(w/2-40,h*.3,80,12)})}),[0,3.6,.22]));
 for(const x of[-2.2,2.2])ret.add(cyl(.2,.2,5.5,M({color:'#6a2a2a',metalness:.2,roughness:.4}),[x,3.8,.3]));const rp=roofP(5.6,1.2,.5,goldM);rp.position.y=7.4;ret.add(rp);ret.position.set(0,0,-13.4);s.add(ink(ret));
 s.mad=madonna();s.mad.g.position.set(0,6.1,-12.9);s.mad.g.scale.setScalar(1.15);s.add(s.mad.g);
 s.fires=[];for(const x of[-1.3,-.7,.7,1.3]){const c=K.candle();c.position.set(x,1.42,-11.2);c.scale.setScalar(2);s.add(c);s.fires.push(fire(s,[x,1.95,-11.2],.32,x==-1.3||x==1.3?1.8:0))}
 for(let k=0;k<4;k++){const z=4-k*4,x=k%2?2.6:-2.6;s.add(cyl(.008,.008,3,M({color:'#2a2220'}),[x,8.1,z]),mesh(new T.CylinderGeometry(.3,.13,.22,12),M({color:'#c8983a',metalness:.6,roughness:.35}),[x,6.6,z]));s.fires.push(fire(s,[x,6.82,z],.42,2.2))}
 // benches
 for(let k=0;k<5;k++)for(const x of[-2,2])s.add(ink(G(box(2.6,.08,.5,M({map:TX.wood('#5a3a20',4)}),[x,.55,6-k*1.7]),box(2.6,.7,.06,M({map:TX.wood('#4a2a18',4)}),[x,.8,6.24-k*1.7]))));
 dirL(s,[-10,12,4],1.4,'#fff0d8',10,[0,0,-4]);s.ray=rays(5,V(-.6,.7,.15),V(0,0,-4),24,'255,236,200',6);s.add(s.ray);s.gold=rays(6,V(0,1,-.1),V(0,0,-11),20,'255,226,160',1.5);s.add(s.gold);
 s.J=joseph();s.Bs=[0,1,2,3,4,5].map(brother);s.Bi=bishop();s.V=[0,1,2,3,4,5,6,7,8,9].map(villager);[s.J,s.Bi,...s.Bs,...s.V].forEach(p=>s.add(p.g));
 s.dust=points(160,'#fff4d8',.035,soft('rgba(255,244,216,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.5;s.add(s.dust);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.8:o.ray,t);s.gold.set(o.gold||0,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-5+rnd(i)*10+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*8+t*.05*(rnd(i+.7)-.4))%8+8)%8;p[i*3+2]=-12+rnd(i+.8)*18}s.dust.geo.attributes.position.needsUpdate=true};
 s.crowd=(t,f={},z0=3.2)=>s.V.forEach((v,i)=>{const x=(i%5-2)*.95+(rnd(i)-.5)*.3,z=z0+Math.floor(i/5)*1.2;s.at(v,x,z,PI+x*.06);v.face(t+i,{open:.85,ly:.35,...f})});
 s.choir=(t,f={})=>s.Bs.forEach((b,i)=>{const sd=i%2?1:-1,z=-8.8+Math.floor(i/2)*1.1;s.at(b,sd*2.4,z,-sd*PI/2+sd*.25);b.face(t+i,{open:.5,ly:-.2,...f})});
 s.reset=()=>{[s.J,s.Bi,...s.Bs,...s.V].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== a friar's cell: whitewashed walls, a small window, a crucifix, a plank bed, a desk with a candle
S.cell=(mode='n')=>{const s=new T.Scene();inside(s,mode=='n'?['#4a5a9a','#1a1418',.45]:['#c8b8a8','#3a2a20',.55],['#0a0a12',.03]);
 s.add(mesh(new T.PlaneGeometry(8,8),M({map:tileT(5,5),roughness:.7}),[0,0,0],[-PI/2,0,0],1,{c:0}));const wl=M({map:limeT('#e8e0d0',2,1),side:2});
 s.add(box(6,4.2,.2,wl,[0,2.1,-2.2]),box(.2,4.2,6,wl,[-2.4,2.1,0]),box(.2,4.2,6,wl,[2.4,2.1,0]),mesh(new T.PlaneGeometry(6,6),M({map:TX.wood('#4a3a2a',8)}),[0,4.1,0],[PI/2,0,0],1,{c:0}));
 s.win=mesh(new T.PlaneGeometry(.8,1),new T.MeshBasicMaterial({color:mode=='n'?'#3a4a8a':'#fff0d0'}),[2.29,2.6,-.6],[0,-PI/2,0],1,{c:0,r:0});s.add(s.win);s.add(ink(G(box(.1,1.1,.1,M({map:TX.wood('#4a2a18',1)}),[2.28,2.6,-.6]),box(.1,.1,.9,M({map:TX.wood('#4a2a18',1)}),[2.28,2.6,-.6]))));
 const cr=K.cross(1.0,'#3a2414');cr.position.set(0,1.9,-2.08);s.add(ink(cr));s.add(ink(G(box(.08,.34,.04,M({color:'#e8c8a0'}),[0,2.5,-2.02]),box(.5,.06,.04,M({color:'#e8c8a0'}),[0,2.62,-2.02]))));
 s.add(ink(G(box(.9,.35,2.1,M({map:TX.wood('#5a3a20',4)}),[-1.8,.18,.2]),box(.8,.06,2,M({map:TX.cloth('#8a7a5a',2,2)}),[-1.8,.38,.2]))));
 s.add(ink(G(box(1.3,.06,.7,M({map:TX.wood('#6a4a2a',4)}),[1.4,.9,-1.5]),...[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].map(([x,z])=>box(.07,.9,.07,M({map:TX.wood('#4a2a18',1)}),[1.4+x,.45,-1.5+z])))));
 s.bk=book(.5,.36);s.bk.position.set(1.3,.95,-1.45);s.bk.rotation.y=-.3;s.add(ink(s.bk));s.vg=verseGlow();s.add(s.vg);
 const c=K.candle();c.position.set(1.85,.93,-1.65);c.scale.setScalar(1.6);s.add(c);s.fires=[fire(s,[1.85,1.35,-1.65],.35,mode=='n'?2.4:.8)];
 s.quill=ink(G(box(.32,.004,.24,M({color:'#efe4c8'}),[0,0,0]),box(.3,.004,.22,M({color:'#f4ead4'}),[.02,.006,.02]),cyl(.004,.01,.3,M({color:'#f0f0f0'}),[.18,.08,0],[0,0,-.9]),cyl(.03,.03,.05,M({color:'#1a1a1a'}),[-.15,.03,-.1]),cyl(.06,.06,.01,M({color:'#a01a1a'}),[.05,.012,.06])));s.quill.position.set(1.0,.94,-1.35);s.add(s.quill);s.quill.visible=false;
 dirL(s,[10,6,-2],mode=='n'?.6:1.0,mode=='n'?'#9ab0ff':'#fff0d8',5,[0,0,0]);s.ray=rays(2,V(1,.55,-.1),V(0,0,-.5),10,mode=='n'?'180,200,255':'255,236,200',.6);s.add(s.ray);s.gold=rays(4,V(0,1,0),V(0,0,0),10,'255,226,160',.8);s.add(s.gold);
 s.J=joseph();s.add(s.J.g);s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?(mode=='n'?.45:.8):o.ray,t);s.gold.set(o.gold||0,t)};
 s.reset=()=>{s.J.re();s.J.g.visible=false;s.vg.visible=false;s.quill.visible=false};return s};
// ======== the hills of the Marche: a lonely friary on a crag, a winding mule path; the sky above (hg) with clouds
const hh=(x,z)=>{const d=Math.hypot(x,z+30);return 9*Math.exp(-d*d/300)+1.2*Math.sin(x*.09+z*.05)+.8*Math.sin(x*.21-z*.17)+.2*Math.sin(x*.7+z*.6)};
S.hill=(mode='hn')=>{const s=new T.Scene();light(s,mode,20);const night=mode=='hn';if(night)nightSky(s,mode);
 s.add(K.ground(300,160,M({map:tex(512,512,(x,w,h)=>{x.fillStyle=night?'#1a2420':'#6a7a44';x.fillRect(0,0,w,h);blotP(x,w,h,night?['#222e28aa','#141c18aa','#2a3430aa']:['#7a8a4aaa','#8a8a52aa','#5a6a3aaa','#a89a60aa'])},24,24),roughness:1}),hh));
 const pm=M({color:night?'#0e1a16':'#3a5a2a',roughness:.9});for(let i=0;i<70;i++){const a=rnd(i+.3)*PI*2,r=8+rnd(i*1.7)*50,x=Math.sin(a)*r,z=-30+Math.cos(a)*r;if(Math.abs(x)<2.4&&z>-26)continue;const cz=mesh(new T.ConeGeometry(.7,3.6+rnd(i)*2,10),pm,[x,hh(x,z)+1.8,z]);s.add(ink(G(cz)))}
 s.add(mesh(new T.PlaneGeometry(2,34,1,34).rotateX(-PI/2).translate(0,0,-13),M({map:TX.dirt(2,12),color:night?'#5a5a6a':'#c8b090'}),[0,0,0],[0,0,0],1,{c:0}));{const g=s.children[s.children.length-1].geometry,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hh(p.getX(i),p.getZ(i))+.05);g.computeVertexNormals()}
 // the friary on the crag
 const fy=hh(0,-30);const lm=M({map:limeT('#e0d8c8',2,1)});const fr=G(box(8,3.4,5,lm,[0,1.7,0]),box(3.2,5,3.2,lm,[-3,2.5,-.4]));const r1=roofP(8.6,1.6,5.4,M({map:tileT(3,2)}));r1.position.y=3.4;fr.add(r1);const r2=roofP(3.6,1.4,3.6,M({map:tileT(2,2)}));r2.position.set(-3,5,-.4);fr.add(r2);
 fr.add(box(1,1.6,.3,lm,[2.6,4.6,2.5]),mesh(new T.ShapeGeometry(archShape(.6,1.2,.9,.28)),M({color:'#1a1410'}),[2.6,4.1,2.66],[0,0,0],1,{c:0}),box(.1,.6,.1,goldM,[2.6,5.7,2.5]),box(.36,.1,.1,goldM,[2.6,5.8,2.5]));
 for(const x of[-1,1,3])fr.add(mesh(new T.PlaneGeometry(.5,.7),new T.MeshBasicMaterial({color:night?'#ffb050':'#2a2420'}),[x,2.2,2.52],[0,0,0],1,{c:0,r:0}));fr.position.set(0,fy,-30);s.add(ink(fr));
 s.add(K.mountains(-150,26,night?'#0a1228':'#a8a8c8',13,520),K.mountains(-110,14,night?'#0e182a':'#8a9aa8',17,420));
 s.J=joseph();s.Bs=[0,1].map(brother);[s.J,...s.Bs].forEach(p=>s.add(p.g));
 s.lan=fire(s,[0,0,0],.4,night?3:0);s.lan.visible=false;s.lb=ink(G(box(.16,.22,.16,M({color:'#3a2a1a',metalness:.4}),[0,0,0])));s.add(s.lb);s.lb.visible=false;
 s.clouds=[];if(!night)for(let i=0;i<30;i++){const c=glow('rgba(255,248,236,1)',8+rnd(i)*10);c.material.blending=T.NormalBlending;c.material.opacity=.7;c.position.set((rnd(i)-.5)*80,16+rnd(i+.4)*14,-10-rnd(i+.8)*60);s.add(c);s.clouds.push(c)}
 s.gold=rays(7,V(.1,1,-.2),V(0,10,-10),50,'255,226,160',6);s.add(s.gold);
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.lan.tick(t);s.gold.set(o.gold||0,t);s.clouds.forEach((c,i)=>c.position.x+=0)};
 s.reset=()=>{[s.J,...s.Bs].forEach(p=>{p.re();p.g.visible=false});s.lan.visible=false;s.lb.visible=false};
 s.lantern=p=>{p.g.updateMatrixWorld(true);const h=hw(p,p.hR);s.lb.visible=true;s.lb.position.set(h.x,h.y-.1,h.z);s.lan.visible=true;s.lan.position.set(h.x,h.y-.1,h.z)};return s};
