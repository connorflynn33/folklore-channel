
// ======== Saint Basil and the prefect: skies, textures, props
SKY.cw={top:'#1c2448',mid:'#7a7aa0',bot:'#e8c8b8',cd:'#5a5a78',cl:'#d8c8d0',sun:'#ffb888',sd:[-.8,.14,-.45],cov:.7,brk:.6,speed:.25};   // winter dusk over Caesarea
LT.cw={sun:['#ffb890',1.5],hemi:['#9aa8d8','#4a4058',1.15],fog:['#9a9ab8',.011]};
SKY.vd={top:'#3a5a98',mid:'#d8b0b8',bot:'#ffe4c8',cd:'#b898a8',cl:'#ffe8e0',sun:'#ffd0a0',sd:[.75,.2,-.55],cov:.4,brk:.9,speed:.25};    // winter dawn in the valley
LT.vd={sun:['#ffd4a8',2.4],hemi:['#b8c4e8','#7a6050',1.1],fog:['#e8d4cc',.009]};
SKY.cn={top:'#060a1e',mid:'#1a2448',bot:'#3a4868',cd:'#101830',cl:'#3a4a6a',sun:'#a8b8ff',sd:[-.5,.6,.5],cov:.35,brk:.2,speed:.15};
LT.cn={sun:['#9ab0ff',.9],hemi:['#4a5a98','#141626',.85],fog:['#141c34',.016]};
const marbleT=(c='#ece6da',rx=4,ry=4,v='rgba(120,110,100,.35)')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.12)','rgba(140,120,100,.06)']);for(let i=0;i<14;i++){x.strokeStyle=v;x.lineWidth=1+rnd(i)*2.5;x.beginPath();let a=rnd(i+.2)*w,b=0;x.moveTo(a,b);while(b<h){a+=(rnd(a+b)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}},rx,ry);
const tuffT=(c='#e4cca8',rx=2,ry=4)=>tex(256,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<34;i++){x.fillStyle=['rgba(200,140,90,.18)','rgba(255,245,230,.2)','rgba(150,110,80,.14)'][i%3];x.fillRect(0,i*15+rnd(i)*6,w,4+rnd(i+.3)*8)}blotP(x,w,h,['rgba(255,250,240,.06)','rgba(90,60,40,.06)'])},rx,ry);
const fire=(s,pos,sz=1,li=0)=>{const g=G();g.position.set(...pos);const f1=glow('rgba(255,170,70,1)',.9*sz),f2=glow('rgba(255,230,160,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ff9a50',li,12*sz,1.7);l.position.y=.3*sz;g.add(l)}g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k);f2.scale.set(.45*sz*k,.6*sz*k,1);if(l)l.intensity=li*k};g.set=o=>{f1.material.opacity=o;f2.material.opacity=o;if(l)l.intensity=li*o};s.add(g);return g};
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
const bronze=M({color:'#c8903e',metalness:.7,roughness:.32});
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
// ======== people
const halo=(p,y=.04)=>{p.halo=mesh(new T.TorusGeometry(.36,.034,10,48),goldM,[0,y,-.16],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(.33,40),new T.MeshBasicMaterial({color:'#ffd870',transparent:true,opacity:.4,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function roman(o={}){const sk=o.skin||'#d8a882';const p=person({robe:o.robe||'#c8a878',skin:sk,hair:o.hair||'#2a1a10',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,tufts:o.tufts,nohair:o.nohair,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#5a3a20':o.belt,beltW:o.beltW,beltM:o.beltM,iris:o.iris||'#2a1a10',brow:o.brow||'#1a120c',nose:o.nose,robeMap:o.robeMap,bh:o.bh,ns:o.ns});
 feetOf(p,o.shoe||'#6a4a2a',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;p.barefoot(false);p.g.rotation.order='XYZ';p.g.rotation.z=0;p.g.scale.setScalar(1)};return p}
// a long pointed beard hanging below the jaw
const longBeard=(p,c,l=.34)=>{const m=M({color:c,roughness:.85});const b=mesh(new T.ConeGeometry(.15,l,18),m,[0,-.3-l*.32,.08],[PI+.18,0,0],[1,1,.6]);p.hd.add(b);return b};
// Basil: tall, thin, a long dark beard, a black monk's robe and the white omophorion with black crosses
const omoT=()=>tex(512,64,(x,w,h)=>{x.fillStyle='#f2eee4';x.fillRect(0,0,w,h);x.fillStyle='#1a1414';for(let i=0;i<6;i++){const c=i*w/6+w/12;x.fillRect(c-4,10,8,44);x.fillRect(c-18,24,36,8)}x.fillStyle='#c8a848';x.fillRect(0,0,w,4);x.fillRect(0,h-4,w,4)});
function basil(){const p=roman({robe:'#24201e',skin:'#d4a07c',hair:'#2a1c14',beard:3,beardC:'#2a1c14',seed:.7,wide:.84,belt:0,brow:'#1a100a',nose:'#b87a5a',iris:'#2a1a10',shoe:'#2a1a14',bh:.026});
 longBeard(p,'#2a1c14',.36);
 const om=M({map:omoT(),side:2,roughness:.8});p.g.add(mesh(new T.TorusGeometry(.215,.05,8,30),om,[0,1.44,0],[PI/2,0,0],[1.05,.88,1]));
 const band=mesh(new T.PlaneGeometry(.16,1.0),M({map:tex(64,512,(x,w,h)=>{x.fillStyle='#f2eee4';x.fillRect(0,0,w,h);x.fillStyle='#1a1414';for(const y of[90,250,410]){x.fillRect(w/2-4,y-30,8,60);x.fillRect(w/2-20,y-10,40,8)}x.fillStyle='#c8a848';x.fillRect(0,h-14,w,14)}),side:2}),[0,.92,.235],[-.06,0,0],1,{c:0});p.g.add(band);
 // gold vestment for the liturgy
 p.vest=mesh(new T.CylinderGeometry(.27,.46,1.12,30,1,true),M({map:TX.cloth('#e8d090',4,4,(x,w,h)=>{x.fillStyle='#b8862a';for(let i=0;i<6;i++)x.fillRect(i*44,0,4,h);x.fillStyle='#a8202a';x.fillRect(0,h-16,w,10)}),side:2}),[0,.9,0],[0,0,0],[1,1,.84]);p.g.add(p.vest);p.vest.visible=false;
 halo(p);ink(p.g);const re=p.re;p.re=()=>{re();p.vest.visible=false};return p}
// Modestus, the praetorian prefect: heavy, clean-shaven, grey-haired, a scarlet cloak with a gold brooch and the official's belt
function modestus(){const p=roman({robe:'#eee6d4',skin:'#e0aa86',hair:'#7a7068',seed:.12,wide:1.28,belt:'#c89a3a',beltW:.04,beltM:.6,brow:'#4a4038',nose:'#c88466',iris:'#3a2a1a',shoe:'#3a1a12',bh:.032,ns:.058});
 p.g.add(box(.05,1.25,.01,M({color:'#7a1a2a'}),[-.1,.78,.31]),box(.05,1.25,.01,M({color:'#7a1a2a'}),[.1,.78,.31]));
 cloak(p,'#a8242a',{border:'#e8c050',a0:.5,span:1.62,w:1.18});p.g.add(mesh(new T.CylinderGeometry(.07,.07,.03,20),goldM,[-.26,1.42,.14],[PI/2,0,.3]));
 ink(p.g);return p}
// the emperor Valens: a pearl diadem, a purple cloak over a gold-embroidered tunic
function valens(){const p=roman({robe:'#f0e6cc',skin:'#e4b090',hair:'#5a3a22',seed:.71,wide:1.12,belt:'#d8a838',brow:'#3a2414',nose:'#d0967a',iris:'#3a2a1a',shoe:'#7a1a3a'});
 cloak(p,'#4a1a6a',{border:'#f0c040',a0:.5,span:1.7});p.g.add(sph(.06,goldM,[-.24,1.42,.15]));
 const dia=G(mesh(new T.TorusGeometry(.255,.03,8,40),goldM,[0,0,0],[PI/2,0,0]));for(let i=0;i<10;i++){const a=(i/9-.5)*2.6;dia.add(sph(.03,M({color:'#f4f0e8',roughness:.25}),[Math.sin(a)*.26,0,Math.cos(a)*.26]))}dia.add(sph(.05,M({color:'#c82a3a',roughness:.2,metalness:.3}),[0,.03,.27]));dia.position.set(0,.1,-.01);dia.rotation.x=-.12;p.hd.add(dia);
 // the gift: a gold vessel carried in both hands
 p.gift=ink(G(mesh(new T.LatheGeometry([[0,0],[.08,0],[.1,.05],[.06,.12],[.05,.18],[.12,.28],[.13,.32]].map(q=>new T.Vector2(...q)),24),Object.assign(goldM.clone(),{side:2})),sph(.02,M({color:'#c82a3a'}),[0,.15,.06])));p.gift.visible=false;
 ink(p.g);return p}
// guards: ridge helmet, red tunic, oval shield, spear
function guard(i){const p=roman({robe:['#9a2a24','#8a3a2a'][i%2],skin:['#d09a72','#b8805a','#c89070'][i%3],hair:'#1a1410',beard:i%2?1:0,seed:.2+i*.27,belt:'#3a2a1a',beltW:.035,brow:'#140c08',shoe:'#3a2414'});
 const hm=G(mesh(new T.SphereGeometry(.27,28,14,0,PI*2,0,PI*.55),bronze,[0,.02,-.02]),box(.04,.08,.5,bronze,[0,.27,-.02]),...[-1,1].map(s=>box(.04,.2,.16,bronze,[s*.25,-.1,.04])));p.hd.add(hm);
 p.sp=ink(G(cyl(.018,.022,2.6,M({map:TX.wood('#6a4a2a',1)}),[0,1.3,0]),mesh(new T.ConeGeometry(.045,.24,4),M({color:'#c8ccd0',metalness:.8,roughness:.3}),[0,2.7,0])));p.g.add(p.sp);p.sp.position.set(.42,0,.2);
 const shT=tex(256,256,(x,w,h)=>{x.fillStyle=['#2a4a8a','#c8a038'][i%2];x.fillRect(0,0,w,h);x.strokeStyle='#f0e0b0';x.lineWidth=10;x.beginPath();x.ellipse(w/2,h/2,110,110,0,0,7);x.stroke();x.fillStyle='#f0e0b0';x.beginPath();x.arc(w/2,h/2,22,0,7);x.fill()});
 p.sh=ink(G(mesh(new T.CylinderGeometry(.6,.6,1.1,22,1,true,-.6,1.2),M({map:shT,side:2,roughness:.6}),[0,0,-.6],[0,0,0],[1,1,.9])));p.sh.position.set(-.36,1.0,.1);p.g.add(p.sh);
 p.arms([-.36,1.0,.3],[.42,1.1,.2]);ink(p.g);const re=p.re;p.re=()=>{re();p.arms([-.36,1.0,.3],[.42,1.1,.2])};return p}
const PF=[['#7a6a5a','#d8a47e','#3a2a1a',1],['#5a6a7a','#e8b898','#6a4020',0],['#8a5a3a','#c89474','#1a1410',3],['#6a7a5a','#f0c4a4','#3a2a1a',0],['#a0706a','#dcae8a','#8a8070',3],['#4a6a6a','#c08a6a','#1a1410',1],['#b8a070','#e0b090','#aaa49a',3],['#6a4a6a','#e8b898','#4a3020',0],['#9a6a4a','#d09a74','#2a1a10',2],['#4a5a8a','#d8a47e','#2a1a10',1]];
function folk(i){const[c,sk,h,b]=PF[i%PF.length];const p=roman({robe:c,skin:sk,hair:h,beard:b,seed:.17+i*.31,wide:i%3==0?1.12:.98,brow:h=='#aaa49a'?'#8a847a':'#1a1210',tufts:i==4,belt:i%2?'#5a3a20':0});if(i%3==1)cloak(p,['#5a4a3a','#3a4a5a','#6a3a2a'][i%3],{a0:.45,span:1.6});if(i%4==2)p.hood=hood(p,['#8a7a60','#6a5a7a'][i%2]);ink(p.g);return p}
function deaconP(){const p=roman({robe:'#f2ece0',skin:'#d8a47e',hair:'#3a2414',beard:2,seed:.91,belt:0,brow:'#2a1a10'});p.g.add(mesh(new T.PlaneGeometry(.1,1.2),M({color:'#c8a040',side:2}),[.1,.95,.24],[-.06,0,-.08],1,{c:0}));ink(p.g);return p}
function gregory(){const p=roman({robe:'#3a2e28',skin:'#dcae8a',hair:'#d8d4cc',beard:3,beardC:'#e4e0d8',bald:1,seed:.44,wide:.92,belt:0,brow:'#a8a49c',nose:'#c08a6a',shoe:'#2a1a14'});longBeard(p,'#e4e0d8',.26);p.g.add(mesh(new T.TorusGeometry(.215,.05,8,30),M({map:omoT(),side:2}),[0,1.44,0],[PI/2,0,0],[1.05,.88,1]));halo(p);ink(p.g);return p}
// ======== the prefect's hall: dark porphyry, a high tribunal, braziers, cold light from high windows
S.court=(mode='')=>{const s=new T.Scene();inside(s,['#7a88c8','#3a2018',.55],['#120c10',.03]);const lit=mode=='l';
 const fl=tex(512,512,(x,w,h)=>{for(let r=0;r<4;r++)for(let i=0;i<4;i++){x.fillStyle=(r+i)%2?'#3a2a2a':'#c8bca8';x.fillRect(i*128,r*128,128,128);x.fillStyle=(r+i)%2?'#c8bca8':'#5a2a2a';x.beginPath();x.moveTo(i*128+64,r*128+14);x.lineTo(i*128+114,r*128+64);x.lineTo(i*128+64,r*128+114);x.lineTo(i*128+14,r*128+64);x.fill()}},5,7);
 s.add(mesh(new T.PlaneGeometry(16,28),M({map:fl,roughness:.3}),[0,0,-6],[-PI/2,0,0],1,{c:0}));
 const por=M({map:marbleT('#5a1a22',2,4,'rgba(230,170,170,.25)'),roughness:.35});const wl=M({map:marbleT('#3a2a30',3,1,'rgba(200,180,190,.2)'),roughness:.6});
 s.add(box(14,10,.4,wl,[0,5,7.6]),box(3,5,.1,M({map:TX.wood('#4a2a18',4)}),[0,2.5,7.35]),box(3.6,.4,.3,goldM,[0,5.2,7.3]),box(.4,10,28,wl,[-6.5,5,-6]),box(.4,10,28,wl,[6.5,5,-6]),box(14,10,.4,wl,[0,5,-17]),box(14,.4,28,M({color:'#1a1214'}),[0,10,-6]));
 for(const x of[-4.2,4.2])for(let i=0;i<4;i++){const z=2-i*4;s.add(ink(G(cyl(.36,.4,8,por,[x,4,z],[0,0,0],{n:24}),box(.95,.35,.95,goldM,[x,.17,z]),box(1,.45,1,goldM,[x,8.2,z]))))}
 // the tribunal: steps, a dais, the prefect's seat, a canopy, and a long table with the codicils of office
 const mm=M({map:marbleT('#e0d8c8',1,1),roughness:.4});for(let i=0;i<4;i++)s.add(box(6-i*.5,.32,3.4-i*.4,mm,[0,.16+i*.32,-11+i*.2]));
 const seat=G(box(1.3,.6,.9,goldM,[0,.3,0]),box(1.3,2.4,.16,M({color:'#5a1a22'}),[0,1.6,-.4]),box(1.5,.14,.2,goldM,[0,2.8,-.4]),box(1.1,.16,.8,M({color:'#a8242a'}),[0,.66,.02]));seat.position.set(0,1.28,-11.1);s.add(ink(seat));s.SEAT=[0,1.28+.66,-10.9];
 const can=G(box(3.4,.2,2.2,M({map:TX.cloth('#7a1a2a',2,1,(x,w,h)=>{x.fillStyle='#e8c050';x.fillRect(0,h-20,w,12)})}),[0,5.4,0]),...[[-1.6,-1],[1.6,-1],[-1.6,.9],[1.6,.9]].map(([a,b])=>cyl(.07,.07,4.2,goldM,[a,3.3,b])));can.position.set(0,0,-11);s.add(ink(can));
 const tb=G(box(2.6,.1,.8,M({map:TX.wood('#5a3420',3)}),[0,.95,0]),box(2.5,.9,.7,M({color:'#a8242a'}),[0,.48,0]),box(.3,.04,.4,goldM,[-.6,1.02,0],[0,.2,0]),box(.3,.04,.4,goldM,[.6,1.02,0],[0,-.2,0]));tb.position.set(2.6,1.28,-10.2);tb.rotation.y=-.5;s.add(ink(tb));
 // high windows of cold moonlight
 s.add(dirL(s,[-10,16,6],lit?1.2:.75,'#8aa4ff',12,[0,0,-6]));s.ray=rays(5,V(-.55,.8,.35),V(0,0,-6.8),24,'190,210,255',3);s.add(s.ray);
 s.gold=rays(6,V(-.3,.9,.3),V(0,0,-6.8),20,'255,226,160',1.2);s.add(s.gold);
 for(let i=0;i<4;i++){const z=1-i*4;s.add(mesh(new T.PlaneGeometry(1.2,2.4),new T.MeshBasicMaterial({color:'#3a5a9a'}),[-6.28,7.6,z],[0,PI/2,0],1,{c:0,r:0}))}
 // braziers
 s.br=[[-2.4,-8.4],[2.4,-8.4],[-3.4,-3],[3.4,-3]].map(([x,z])=>{s.add(ink(G(cyl(.05,.12,1.2,bronze,[x,.6,z]),mesh(new T.CylinderGeometry(.45,.25,.35,20),bronze,[x,1.3,z]))));return fire(s,[x,1.62,z],1.1,4.5)});
 // irons glowing in the near brazier, chains, an empty chest, a drawn sword
 s.irons=G();for(let i=0;i<3;i++)s.irons.add(cyl(.02,.02,1.2,M({color:'#2a2422',metalness:.7}),[(i-1)*.08,0,0],[.5,0,(i-1)*.25]),mesh(new T.SphereGeometry(.04,8,6),new T.MeshBasicMaterial({color:'#ff7a2a'}),[(i-1)*.08+(i-1)*.14,-.5,.28]));s.irons.position.set(3.4,1.9,-3);s.add(s.irons);
 const ch=M({color:'#4a4442',metalness:.8,roughness:.4});s.chain=G();for(let i=0;i<14;i++)s.chain.add(mesh(new T.TorusGeometry(.06,.016,6,12),ch,[0,-i*.1,0],[0,i%2?PI/2:0,0]));s.add(s.chain);
 s.chest=ink(G(box(.9,.5,.6,M({map:TX.wood('#5a3a1e',3)}),[0,.25,0]),box(.92,.06,.62,bronze,[0,.5,0]),box(.92,.06,.62,bronze,[0,.05,0])));s.lid=ink(box(.9,.08,.6,M({map:TX.wood('#5a3a1e',3)}),[0,0,.3]));s.lidG=G(s.lid);s.lidG.position.set(0,.52,-.3);s.chest.add(s.lidG);s.add(s.chest);
 s.blade=ink(G(box(.07,1.0,.02,M({color:'#dce0e8',metalness:.9,roughness:.15}),[0,.55,0]),box(.24,.04,.08,goldM,[0,.04,0]),cyl(.025,.025,.2,M({color:'#2a1a10'}),[0,-.08,0])));s.add(s.blade);
 s.B=basil();s.Mo=modestus();s.gd=[0,1,2,3].map(guard);[s.B,s.Mo,...s.gd].forEach(p=>s.add(p.g));
 s.dust=points(160,'#dfe6ff',.03,soft('rgba(230,236,255,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.5;s.add(s.dust);
 s.tick=(t,o={})=>{s.br.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.8:o.ray,t);s.gold.set(o.gold||0,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-3+rnd(i)*6+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*7+t*.04*(rnd(i+.7)-.4))%7+7)%7;p[i*3+2]=-10+rnd(i+.8)*9}s.dust.geo.attributes.position.needsUpdate=true};
 s.reset=()=>{[s.B,s.Mo,...s.gd].forEach(p=>{p.re();p.g.visible=false});s.chain.visible=s.chest.visible=s.blade.visible=false;s.lidG.rotation.x=0};return s};
// ======== Caesarea in winter: walls, flat-roofed houses, a church, Mount Argaeus white behind
const vol=(h,r)=>{const g=new T.ConeGeometry(r,h,90,30,true);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),k=(y+h/2)/h;const f=1+.08*Math.sin(a*5)+.05*Math.sin(a*11+2)+.18*k*k*(1-k)*Math.sin(a*3);p.setXYZ(i,x*f,y,z*f)}g.computeVertexNormals();
 const m=M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#7a6a7a';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle='rgba(240,244,255,.9)';const a=rnd(i)*w;x.beginPath();x.moveTo(a-30,0);x.lineTo(a+30,0);x.lineTo(a+rnd(i+.3)*20-10,h*(.45+rnd(i+.6)*.35));x.fill()}x.fillStyle='#f0f4ff';x.fillRect(0,0,w,h*.32)}),roughness:.9});return mesh(g,m,[0,h/2,0],[0,0,0],1,{c:0})};
S.city=(mode='cw')=>{const s=new T.Scene();light(s,mode,18);
 const sn=K.snowM(18);s.add(K.ground(200,120,sn,(x,z)=>K.hill(x,z)*1.5));
 const ag=vol(46,58);ag.position.set(-20,-2,-150);s.add(ag);s.add(K.mountains(-120,10,mode=='cw'?'#5a5a7a':'#a89ab0',3,400));
 // houses of pale tuff with flat snowy roofs, warm windows
 const PC=['#d8c0a0','#c8a888','#e0d0b4','#b89878','#d0b494'];
 const house=(x,z,w,h,d,i)=>{const g=G(box(w,h,d,M({map:tuffT(PC[i%5],1,1)}),[0,h/2,0]),box(w+.3,.25,d+.3,M({color:'#eef2fa'}),[0,h+.12,0]));for(let k=0;k<2;k++)g.add(mesh(new T.PlaneGeometry(.45,.6),new T.MeshBasicMaterial({color:mode=='cw'||mode=='cn'?'#ffb050':'#3a2a1a'}),[(k-.5)*w*.5,h*.6,d/2+.01],[0,0,0],1,{c:0,r:0}));g.add(mesh(new T.PlaneGeometry(.8,1.4),new T.MeshBasicMaterial({color:'#2a1a10'}),[0,.7,d/2+.01],[0,0,0],1,{c:0,r:0}));g.position.set(x,0,z);return ink(g)};
 for(const sd of[-1,1])for(let i=0;i<7;i++){const z=6-i*5.2;const hh=house(sd*(5.4+rnd(i+sd)*.6),z,4.2,3+rnd(i*3+sd)*2.4,4.4,i+(sd>0?2:0));hh.rotation.y=-sd*PI/2;s.add(hh)}
 // the street of packed snow and cobbles
 s.add(mesh(new T.PlaneGeometry(6,60),M({map:paveT(2,16),color:'#c8ccd8'}),[0,.02,-14],[-PI/2,0,0],1,{c:0}));
 // the church at the end of the street: basilica with a gable, a cross, a lit doorway
 const cg=G(box(8,7,12,M({map:tuffT('#e4d0b0',2,2)}),[0,3.5,0]),box(8.4,.3,12.4,M({color:'#eef2fa'}),[0,7.1,0]));const rf=roofP(8.6,2.4,12.4,M({map:tileT(3,2)}));rf.position.y=7;cg.add(rf);cg.add(box(.25,1.6,.2,goldM,[0,10.2,6]),box(.9,.22,.2,goldM,[0,10.5,6]));
 cg.add(mesh(new T.PlaneGeometry(2.2,3.4),new T.MeshBasicMaterial({color:'#ffb860'}),[0,1.7,6.01],[0,0,0],1,{c:0,r:0}));for(const x of[-2.6,2.6])cg.add(mesh(new T.PlaneGeometry(.8,1.6),new T.MeshBasicMaterial({color:'#ffc070'}),[x,4.6,6.01],[0,0,0],1,{c:0,r:0}));cg.position.set(0,0,-36);s.add(ink(cg));
 const dl=new T.PointLight('#ffa850',8,14,1.6);dl.position.set(0,2,-28.6);s.add(dl);
 // the city wall far off
 for(let i=0;i<14;i++){const a=-1.2+i*.18;s.add(ink(box(5,4,2,M({map:tuffT('#c8b090',2,1)}),[Math.sin(a)*60,2,-Math.cos(a)*60-10],[0,-a,0])))}
 // a doorway where Basil gives out bread
 s.door=[-3.4,1.2];s.lamp=fire(s,[-3.4,2.6,1.9],.5,2.5);
 s.snow=K.snowfall(1800,[24,16,30],.05);s.add(s.snow);
 s.B=basil();s.pf=[0,1,2,3,4,5].map(folk);[s.B,...s.pf].forEach(p=>s.add(p.g));s.bread=ink(G(sph(.12,M({color:'#c8843a'}),[0,0,0],[1,.6,1])));s.add(s.bread);
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.lamp.tick(t);s.snow.tick(t,cam.position,-.3,.5)};
 s.reset=()=>{[s.B,...s.pf].forEach(p=>{p.re();p.g.visible=false});s.bread.visible=false};return s};
// ======== the valley: chimneys of soft rock with dark caps, snow in the hollows, the sun coming up
const vh=(x,z)=>.5*Math.sin(x*.12+z*.09)+.3*Math.sin(x*.33-z*.27)+.1*Math.sin(x*.9+z*.8);
S.valley=(mode='vd')=>{const s=new T.Scene();light(s,mode,16);
 const gm=M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#d8c0a0';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.55)','rgba(240,244,255,.6)','rgba(170,120,80,.12)'])},14,14),roughness:1});s.add(K.ground(200,140,gm,vh));
 const tm=M({map:tuffT('#e8cca4',2,4),roughness:.95}),cap=M({color:'#5a4a40',roughness:.9}),sn=M({color:'#f0f4fc'});
 s.ch=[];for(let i=0;i<34;i++){const a=rnd(i*3.3)*PI*2,r=6+rnd(i*1.7)*30,x=Math.sin(a)*r,z=-Math.cos(a)*r-6;if(Math.abs(x)<3&&z>-8&&z<4)continue;const h=3+rnd(i+.4)*6,w=.7+rnd(i+.8)*1.1;const g=G(mesh(new T.ConeGeometry(w,h,18,6),tm,[0,h/2,0]),sph(w*.7,cap,[0,h+.02,0],[1,.5,1]),sph(w*.66,sn,[0,h+.22,0],[1,.25,1]));if(rnd(i+.2)>.6)g.add(mesh(new T.CircleGeometry(.18,12),new T.MeshBasicMaterial({color:'#2a1a12'}),[0,h*.4,w*.62],[-.2,0,0],[1,1.4,1],{c:0,r:0}));g.position.set(x,vh(x,z)-.2,z);s.add(ink(g))}
 // the rock Basil stands on
 const rk=ink(G(mesh(new T.DodecahedronGeometry(1.6,1),tm,[0,.4,0],[0,0,0],[1.2,.6,1]),sph(.9,sn,[.2,1.15,.1],[1.3,.2,1])));rk.position.set(0,vh(0,-2)-.2,-2);s.add(rk);s.TOP=vh(0,-2)+.95;
 const ag=vol(40,50);ag.position.set(30,-2,-140);s.add(ag);s.add(K.mountains(-100,12,'#a898b0',6,400));
 s.B=basil();s.add(s.B.g);s.birds=G();for(let i=0;i<7;i++){const b=G(mesh(new T.PlaneGeometry(.5,.08),new T.MeshBasicMaterial({color:'#2a2228',side:2}),[0,0,0],[0,0,.3],1,{c:0,r:0}),mesh(new T.PlaneGeometry(.5,.08),new T.MeshBasicMaterial({color:'#2a2228',side:2}),[.45,0,0],[0,0,-.3],1,{c:0,r:0}));s.birds.add(b)}s.add(s.birds);
 const tk=s.tick;s.tick=t=>{tk(t);s.birds.children.forEach((b,i)=>{b.position.set(-20+((t*2+i*3.1)%40),12+i*.6+Math.sin(t+i),-30-i*2);b.children[0].rotation.z=.3+.4*Math.sin(t*8+i);b.children[1].rotation.z=-.3-.4*Math.sin(t*8+i)})};
 s.reset=()=>{s.B.re();s.B.g.visible=false};return s};
// ======== the emperor's map room: a floor mosaic of the East with a little lamp burning in every church
const CITIES=[[-5.2,-2.4],[-3.6,-1],[-4,1.6],[-2.2,-2.8],[-1.2,.4],[-.4,-1.8],[.6,1.6],[1.4,-.6],[2.4,-2.6],[2.2,1.8],[3.4,.2],[4.4,-1.6],[4.8,1.4],[-2.8,2.6],[.2,-3.2]];const CAES=6; // Caesarea
S.maproom=()=>{const s=new T.Scene();inside(s,['#c8c0e0','#3a2a30',.55],['#140e14',.035]);
 const mp=tex(1024,1024,(x,w,h)=>{x.fillStyle='#2a5a8a';x.fillRect(0,0,w,h);for(let i=0;i<3000;i++){x.fillStyle=['#2a5a8a','#3a6a9a','#24507a'][i%3];x.fillRect(rnd(i)*w,rnd(i+.5)*h,9,9)}
  x.fillStyle='#d8b888';x.beginPath();x.moveTo(60,320);for(let k=0;k<=20;k++){const u=k/20;x.lineTo(60+u*900,300+Math.sin(u*9)*40-u*60)}x.lineTo(960,900);x.lineTo(60,900);x.fill();
  for(let i=0;i<5000;i++){const a=rnd(i+.2)*w,b=rnd(i+.7)*h;if(b<330+Math.sin(a/100)*40)continue;x.fillStyle=['#d8b888','#c8a878','#e4c898','#b89868'][i%4];x.fillRect(a,b,8,8)}
  x.fillStyle='#8a7a68';for(let i=0;i<40;i++){const a=rnd(i)*w,b=500+rnd(i+.3)*380;x.beginPath();x.moveTo(a-20,b+12);x.lineTo(a,b-14);x.lineTo(a+20,b+12);x.fill()}
  x.strokeStyle='#3a6aa0';x.lineWidth=7;for(let r=0;r<4;r++){x.beginPath();let a=160+r*220,b=900;x.moveTo(a,b);while(b>360){a+=(rnd(a+b)-.5)*60;b-=40;x.lineTo(a,b)}x.stroke()}x.strokeStyle='#5a3a20';x.lineWidth=6;x.beginPath();x.moveTo(60,320);for(let k=0;k<=20;k++){const u=k/20;x.lineTo(60+u*900,300+Math.sin(u*9)*40-u*60)}x.stroke();x.strokeStyle='#e8c050';x.lineWidth=16;x.strokeRect(8,8,w-16,h-16)},1,1);
 s.add(mesh(new T.PlaneGeometry(12,8),M({map:mp,roughness:.4}),[0,.01,0],[-PI/2,0,0],1,{c:0}));s.add(mesh(new T.PlaneGeometry(30,30),M({map:marbleT('#3a3238',6,6,'rgba(200,190,200,.2)'),roughness:.4}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:plasterT('#4a2a3a',4,1)});s.add(box(.4,9,24,wl,[-8,4.5,0]),box(.4,9,24,wl,[8,4.5,0]),box(16,9,.4,wl,[0,4.5,-9]),box(16,9,.4,wl,[0,4.5,10]));for(const x of[-4,0,4])s.add(mesh(new T.PlaneGeometry(2.2,5),M({map:TX.cloth('#3a2a6a',2,2,(q,w,h)=>{q.fillStyle='#e8c050';q.fillRect(0,h-24,w,14);q.fillRect(0,8,w,8)}),side:2}),[x,4.2,9.75],[0,PI,0],1,{c:0}));
 for(const x of[-6,6])for(let i=0;i<3;i++)s.add(ink(G(cyl(.3,.33,7,M({map:marbleT('#e0d8c8',1,3),roughness:.3}),[x,3.5,-6+i*5]),box(.8,.3,.8,goldM,[x,7,-6+i*5]))));
 s.lamps=CITIES.map(([x,z],i)=>{s.add(ink(G(mesh(new T.LatheGeometry([[0,0],[.08,0],[.1,.04],[.06,.08]].map(q=>new T.Vector2(...q)),14),bronze,[x,.02,z]))));const f=fire(s,[x,.18,z],.35,i==CAES?2.2:.8);return f});
 // the imperial couch and a hanging lamp
 const th=G(box(1.4,.55,.9,goldM,[0,.27,0]),box(1.4,1.6,.16,M({color:'#4a1a6a'}),[0,1.2,-.38]),box(1.2,.14,.8,M({color:'#a8242a'}),[0,.6,.02]));th.position.set(0,0,-7.6);s.add(ink(th));
 s.hang=fire(s,[0,4.2,-2],.9,4);s.add(ink(G(mesh(new T.CylinderGeometry(.35,.18,.3,16),bronze,[0,3.95,-2]),cyl(.01,.01,5,M({color:'#2a2220'}),[0,6.6,-2]))));
 dirL(s,[8,14,10],1.1,'#ffe0c0',10,[0,0,0]);
 s.V=valens();s.Mo=modestus();[s.V,s.Mo].forEach(p=>s.add(p.g));
 s.tick=(t,o={})=>{s.hang.tick(t);s.lamps.forEach((f,i)=>{f.tick(t);let k=1;if(o.out!=null&&i!=CAES){const t0=lerp(o.out[0],o.out[1],rnd(i*7.7));k=1-clamp((t-t0)/.35)}if(o.dark)k=i==CAES?1:0;f.set(k);f.visible=k>.01})};
 s.reset=()=>{[s.V,s.Mo].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== Basil's cell: a cloak on a peg, a few books, an oil lamp, snow at the window
S.cell=()=>{const s=new T.Scene();inside(s,['#7a88c0','#3a2a20',.55],['#100c0a',.04]);
 const wm=M({map:plasterT('#b8a080',2,1)});s.add(mesh(new T.PlaneGeometry(10,10),M({map:paveT(4,4),color:'#a89a88'}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(10,6,.3,wm,[0,3,-2.2]),box(.3,6,8,wm,[-2.4,3,1]),box(.3,6,8,wm,[2.6,3,1]));
 s.add(mesh(new T.PlaneGeometry(.9,1.2),new T.MeshBasicMaterial({color:'#3a5a9a'}),[.9,3.2,-2.04],[0,0,0],1,{c:0,r:0}),box(1.1,.08,.2,M({map:TX.wood('#5a3a22',2)}),[.9,2.58,-2]));
 s.add(dirL(s,[2.5,6,6],.5,'#8aa4ff',6,[0,1,-1]));
 // the peg and the worn cloak
 const cm=M({map:TX.cloth('#4a3a30',3,3,(x,w,h)=>{x.fillStyle='#5a4838';x.fillRect(50,80,60,50);x.fillRect(150,170,50,40);x.strokeStyle='rgba(20,10,5,.6)';x.setLineDash([4,4]);x.lineWidth=2;x.strokeRect(50,80,60,50);x.strokeRect(150,170,50,40)}),side:2});
 s.add(ink(G(cyl(.03,.03,.25,M({color:'#3a2414'}),[-1.2,2.6,-1.95],[PI/2,0,0]),mesh(new T.CylinderGeometry(.08,.42,1.6,18,1,true,PI*.1,PI*1.8),cm,[-1.2,1.85,-1.8],[0,0,0],[1,1,.4]))));
 // the shelf with a few codices and scrolls
 const sh=G(box(1.6,.06,.4,M({map:TX.wood('#5a3a22',2)}),[0,0,0]));[['#6a2a1a',.12],['#2a3a5a',.1],['#5a4a2a',.14]].forEach(([c,w],i)=>sh.add(box(w,.45,.32,M({color:c}),[-.5+i*.17,.26,0],[0,0,i==2?.15:0])));for(let i=0;i<2;i++)sh.add(cyl(.05,.05,.38,M({color:'#e8dcc0'}),[.3+i*.14,.08,0],[PI/2,0,0]));sh.position.set(.6,1.6,-1.85);s.add(ink(sh));
 const tb=ink(G(box(1.4,.08,.7,M({map:TX.wood('#6a4428',3)}),[0,.8,0]),...[[-.6,-.28],[.6,-.28],[-.6,.28],[.6,.28]].map(([a,b])=>box(.07,.8,.07,M({color:'#4a2a18'}),[a,.4,b])),box(.5,.02,.36,M({color:'#ece0c0'}),[.1,.85,.05],[0,.2,0])));tb.position.set(.6,0,-1);s.add(tb);
 s.add(ink(G(mesh(new T.LatheGeometry([[0,0],[.09,0],[.1,.04],[.05,.07],[.03,.07]].map(q=>new T.Vector2(...q)),16),M({color:'#b8683a'}),[.1,.84,-1.15]))));s.lamp=fire(s,[.18,.98,-1.15],.35,1.6);
 s.snow=K.snowfall(200,[1,1.4,.3],.02);s.snow.position.set(.9,3.2,-2.3);s.add(s.snow);
 s.tick=t=>{s.lamp.tick(t);s.snow.tick(t,V(0,0,0),-.1,.25)};s.reset=()=>{};return s};
// ======== the church at Epiphany: a packed nave, candles, a gold apse with a cross, the altar under a canopy
S.church=(mode='')=>{const s=new T.Scene();const fun=mode=='f';inside(s,['#d8c8a8','#3a2a1a',fun?.45:.7],['#1a120c',fun?.03:.022]);
 s.add(mesh(new T.PlaneGeometry(14,34),M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#d8ccb4';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=0;i<8;i++){x.fillStyle=['#c8b898','#e0d4bc','#8a3a2a','#2a4a5a'][(r*3+i)%4];x.beginPath();x.arc(i*64+32,r*64+32,24,0,7);x.fill()}},4,10),roughness:.4}),[0,0,-8],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:plasterT('#c8b088',4,1)});s.add(box(.4,12,34,wl,[-7,6,-8]),box(.4,12,34,wl,[7,6,-8]),box(14,.4,34,M({map:TX.wood('#4a2e1a',8,4,6)}),[0,12,-8]));
 for(const x of[-3.6,3.6])for(let i=0;i<6;i++){const z=4-i*3.4;s.add(ink(G(cyl(.3,.33,7,M({map:marbleT('#ece4d4',1,3),roughness:.3}),[x,3.5,z]),box(.8,.3,.8,goldM,[x,7,z]))))}
 const mos=tex(1024,512,(x,w,h)=>{x.fillStyle='#d8a838';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle=['#e8b840','#c89428','#f0c850','#d8a030'][i%4];x.fillRect(rnd(i)*w,rnd(i+.5)*h,7,7)}x.fillStyle='#1a3a7a';x.beginPath();x.arc(w/2,h*.46,150,0,7);x.fill();for(let i=0;i<50;i++){x.fillStyle='#f8f0c8';x.beginPath();const a=rnd(i)*7,r=rnd(i+.4)*140;x.arc(w/2+Math.cos(a)*r,h*.46+Math.sin(a)*r,4,0,7);x.fill()}x.fillStyle='#f4e8c0';x.fillRect(w/2-12,h*.46-110,24,220);x.fillRect(w/2-70,h*.46-50,140,22);x.fillStyle='#2a6a4a';for(let i=0;i<9;i++){x.beginPath();x.arc(80+i*110,h*.9,30,0,7);x.fill()}});
 s.add(mesh(new T.CylinderGeometry(4.5,4.5,9,40,1,true,PI/2,PI),M({map:mos,side:2,roughness:.4,metalness:.3,emissive:'#6a4a10',emissiveIntensity:.3}),[0,4.5,-24],[0,0,0],1,{c:0}));
 for(let i=0;i<3;i++)s.add(box(6-i*.8,.25,2.6-i*.4,M({map:marbleT('#e8e0d0',1,1)}),[0,.125+i*.25,-19+i*.2]));
 const alt=G(box(1.8,1.1,1,M({map:marbleT('#f0e8dc',1,1)}),[0,.55,0]),box(1.9,.06,1.1,M({map:TX.cloth('#f4efe4',2,2,(x,w,h)=>{x.fillStyle='#c8a040';x.fillRect(0,h-20,w,12)})}),[0,1.12,0]));
 for(const[a,b]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])alt.add(cyl(.08,.08,3,M({map:marbleT('#5a2a2a',1,2)}),[a,1.5,b]));alt.add(box(2.8,.25,2,goldM,[0,3.1,0]),mesh(new T.ConeGeometry(1.7,.9,4),M({color:'#2a5a4a'}),[0,3.7,0],[0,PI/4,0]));alt.position.set(0,.75,-18.6);s.add(ink(alt));s.ALT=[0,.75,-17.7];
 // candles: big stands by the altar and many small ones along the nave
 s.fires=[];for(const x of[-1.8,1.8]){s.add(ink(cyl(.06,.14,2,goldM,[x,1.75,-17.4])));s.fires.push(fire(s,[x,2.85,-17.4],.6,4))}
 for(let i=0;i<10;i++){const x=(i%2?1:-1)*(5.4),z=3-Math.floor(i/2)*4;s.add(ink(cyl(.04,.1,1.3,bronze,[x,.65,z])));s.fires.push(fire(s,[x,1.4,z],.5,fun?3:2.2))}
 for(let i=0;i<4;i++){const z=1-i*5;s.add(ink(G(mesh(new T.TorusGeometry(.9,.04,6,32),bronze,[0,7.5,z],[PI/2,0,0]),cyl(.01,.01,4,M({color:'#2a2220'}),[0,9.6,z]))));for(let k=0;k<6;k++){const a=k/6*PI*2;s.fires.push(fire(s,[Math.cos(a)*.9,7.65,z+Math.sin(a)*.9],.28,k==0?2.5:0))}}
 s.ray=rays(6,V(-.4,.85,.35),V(0,0,-12),26,'255,230,180',3.5);s.add(s.ray);dirL(s,[-10,20,6],fun?.4:.9,'#ffe0b0',14,[0,0,-10]);
 // the congregation: standing rows on both sides of the nave
 s.cg=[];for(let r=0;r<5;r++)for(let i=0;i<6;i++){const p=folk(r*6+i);const x=(i<3?-1:1)*(1.6+(i%3)*1.05)+(rnd(r*9+i)-.5)*.2,z=-1-r*2.3+(rnd(r*5+i)-.5)*.4;p.home=[x,z];s.cg.push(p);s.add(p.g)}
 s.B=basil();s.V=valens();s.D=deaconP();s.Gr=gregory();[s.B,s.V,s.D,s.Gr].forEach(p=>s.add(p.g));s.add(s.V.gift);
 // the bier at Basil's funeral
 s.bier=ink(G(box(2.2,.7,.9,M({map:TX.wood('#4a2a18',3)}),[0,.35,0]),box(2.3,.12,1,M({color:'#f2ece0'}),[0,.75,0]),box(.08,.5,.06,goldM,[0,1.05,0]),box(.3,.07,.06,goldM,[0,1.15,0])));s.bier.position.set(0,0,-13);s.add(s.bier);
 s.dust=points(160,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.45;s.add(s.dust);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.9:o.ray,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-3+rnd(i)*6+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*7+t*.05*(rnd(i+.7)-.4))%7+7)%7;p[i*3+2]=-18+rnd(i+.8)*18}s.dust.geo.attributes.position.needsUpdate=true;
  s.cg.forEach((q,i)=>{s.at(q,q.home[0],q.home[1],q.home[0]<0?.35:-.35);q.face(t+i,{open:.85,ly:.05,lx:q.home[0]<0?.3:-.3,awe:o.awe||0,mouth:o.sing?.18+.14*Math.abs(Math.sin(t*2.2+i)):.08});if(o.sing)q.hd.rotation.x=-.06;if(o.pray)q.arms([.1,1.15,.32],[-.1,1.12,.32])})};
 s.reset=()=>{[s.B,s.V,s.D,s.Gr,...s.cg].forEach(p=>{p.re();p.g.visible=false});s.V.gift.visible=false;s.bier.visible=false};return s};
