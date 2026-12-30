// ======== Saint Telemachus and the last games: skies, textures, props
SKY.ad={top:'#2f6cc0',mid:'#9cc4ea',bot:'#f4e8d0',cd:'#d0d4dc',cl:'#ffffff',sun:'#fff2d0',sd:[.42,.78,.46],cov:.32,brk:.7,speed:.35};
LT.ad={sun:['#fff0d4',2.7],hemi:['#bcd4f4','#a07848',1.15],fog:['#e8dcc4',.006]};
SKY.as={top:'#4a5a78',mid:'#9aa0b0',bot:'#d8ccb8',cd:'#7a7c8a',cl:'#c8c8d0',sun:'#ffe8c8',sd:[.42,.78,.46],cov:.85,brk:.15,speed:.6};
LT.as={sun:['#f0e4d4',1.35],hemi:['#a8b4cc','#6a5440',1.2],fog:['#b8b0a4',.008]};
SKY.ak={top:'#283878',mid:'#e88a6a',bot:'#ffcf8a',cd:'#8a5a78',cl:'#ffc8a0',sun:'#ffa050',sd:[-.82,.16,-.5],cov:.4,brk:.95,speed:.2};
LT.ak={sun:['#ffa868',2.2],hemi:['#9a88c0','#5a3a30',1.1],fog:['#d89a80',.008]};
SKY.dd={top:'#28306a',mid:'#c87a8a',bot:'#ffc890',cd:'#6a4a6a',cl:'#ffb8a0',sun:'#ffb070',sd:[.85,.12,-.4],cov:.35,brk:.9,speed:.2};
LT.dd={sun:['#ffb880',2.0],hemi:['#a090c8','#6a4030',1.15],fog:['#e0a890',.014]};
SKY.dk={top:'#3a3a80',mid:'#f09a60',bot:'#ffd890',cd:'#a06060',cl:'#ffd0a0',sun:'#ff9a40',sd:[-.85,.14,.3],cov:.3,brk:.95,speed:.2};
LT.dk={sun:['#ffa860',2.3],hemi:['#b098c0','#6a4028',1.1],fog:['#f0b888',.012]};
SKY.sy={top:'#3a78c8',mid:'#a8cce8',bot:'#f4ecd8',cd:'#ccd0d8',cl:'#ffffff',sun:'#fff4d8',sd:[-.35,.82,.45],cov:.35,brk:.6,speed:.35};
LT.sy={sun:['#fff0d8',2.6],hemi:['#bcd4f0','#8a6a48',1.15],fog:['#e4dcca',.009]};
const marbleT=(c='#ece6da',rx=4,ry=4,v='rgba(120,110,100,.35)')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.12)','rgba(140,120,100,.06)']);for(let i=0;i<14;i++){x.strokeStyle=v;x.lineWidth=1+rnd(i)*2.5;x.beginPath();let a=rnd(i+.2)*w,b=0;x.moveTo(a,b);while(b<h){a+=(rnd(a+b)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}},rx,ry);
const fluteT=(c='#e8e0d0')=>tex(256,64,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<20;i++){const g=x.createLinearGradient(i*12.8,0,i*12.8+12.8,0);g.addColorStop(0,'rgba(0,0,0,.22)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.05)');x.fillStyle=g;x.fillRect(i*12.8,0,12.8,h)}},1,3);
const rockT=(c='#a07a58',rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,220,.1)','rgba(60,30,10,.16)','rgba(160,90,50,.1)']);x.strokeStyle='rgba(60,30,10,.35)';for(let i=0;i<30;i++){x.lineWidth=1+rnd(i)*3;x.beginPath();let a=rnd(i)*w,b=rnd(i+.5)*h;x.moveTo(a,b);for(let k=0;k<6;k++){a+=(rnd(i*7+k)-.5)*70;b+=(rnd(i*3+k)-.3)*50;x.lineTo(a,b)}x.stroke()}for(let i=0;i<1600;i++){x.fillStyle=`rgba(${rnd(i)>.5?'40,20,0':'255,245,225'},.14)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}},rx,ry);
const sandT=(c='#d8b07a',rx=8,ry=8)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,200,.12)','rgba(120,70,30,.08)']);x.strokeStyle='rgba(120,80,40,.16)';x.lineWidth=3;for(let i=0;i<26;i++){x.beginPath();x.moveTo(0,i*20+rnd(i)*6);for(let k=1;k<=8;k++)x.lineTo(k*64,i*20+Math.sin(k*1.3+i)*5);x.stroke()}for(let i=0;i<3000;i++){x.fillStyle=`rgba(${rnd(i)>.5?'90,50,20':'255,250,230'},.18)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}},rx,ry);
const travT=(rx=40,ry=8)=>tex(512,256,(x,w,h)=>{x.fillStyle='#d8ccb0';x.fillRect(0,0,w,h);for(let r=0;r<4;r++){let a=-(r%2)*40;while(a<w){const l=70+rnd(r*13+a)*60;x.fillStyle=['#e4d8bc','#d0c2a2','#dccfb2','#c8b896'][(rnd(a+r)*4)|0];x.fillRect(a+2,r*64+2,l-4,60);a+=l}}for(let i=0;i<1500;i++){x.fillStyle=`rgba(${rnd(i)>.5?'90,70,40':'255,250,235'},.15)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}},rx,ry);
const fire=(s,pos,sz=1,li=0)=>{const g=G();g.position.set(...pos);const f1=glow('rgba(255,170,70,1)',.9*sz),f2=glow('rgba(255,230,160,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ff9a50',li,12*sz,1.7);l.position.y=.3*sz;g.add(l)}g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k);f2.scale.set(.45*sz*k,.6*sz*k,1);if(l)l.intensity=li*k};g.set=o=>{f1.material.opacity=o;f2.material.opacity=o;if(l)l.intensity=li*o};s.add(g);return g};
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
const bronze=M({color:'#c8903e',metalness:.7,roughness:.32});
// ======== people
const halo=(p,y=.04)=>{p.halo=mesh(new T.TorusGeometry(.34,.022,10,48),goldM,[0,y,-.16],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(.33,40),new T.MeshBasicMaterial({color:'#ffd870',transparent:true,opacity:.28,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function roman(o={}){const sk=o.skin||'#d8a882';const p=person({robe:o.robe||'#c8a878',skin:sk,hair:o.hair||'#2a1a10',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,tufts:o.tufts,nohair:o.nohair,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#5a3a20':o.belt,iris:o.iris||'#2a1a10',brow:o.brow||'#1a120c',nose:o.nose,robeMap:o.robeMap,bareArms:o.bareArms});
 feetOf(p,o.shoe||'#6a4a2a',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;p.barefoot(false);p.g.rotation.order='XYZ';p.g.scale.setScalar(1)};return p}
// Telemachus: a lean old monk from the East in a patched brown habit, a rope belt, a little wooden cross
const habitP=()=>TX.cloth('#7a5434',6,6,(x,w,h)=>{x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<8;i++)x.fillRect(i*32+rnd(i)*10,0,5,h);x.fillStyle='#8e6a44';x.fillRect(40,150,46,40);x.fillStyle='#6a4628';x.fillRect(170,60,36,44);x.strokeStyle='rgba(30,15,5,.6)';x.setLineDash([4,4]);x.lineWidth=2;x.strokeRect(40,150,46,40);x.strokeRect(170,60,36,44);x.setLineDash([])});
function telemachus(){const p=roman({robeMap:habitP(),skin:'#c8946a',hair:'#b0aaa0',beard:1,beardC:'#c8c2b8',nohair:1,tufts:1,brow:'#7a746a',seed:.52,nose:'#b07a58',iris:'#3a2a1a',belt:'#c8b088',shoe:'#7a5a3a',wide:.92});
 p.g.add(mesh(new T.TorusGeometry(.2,.055,10,30),M({map:TX.cloth('#6e4a2c',2,1)}),[0,1.47,-.02],[PI/2+.12,0,0],[1.1,1,1]));
 const wd=M({color:'#5a3a1e'});const cr=G(box(.03,.14,.02,wd,[0,0,0]),box(.09,.03,.02,wd,[0,.025,0]));cr.position.set(0,1.2,.27);cr.rotation.x=-.1;p.g.add(cr);p.g.add(mesh(new T.TorusGeometry(.16,.006,4,24,PI),M({color:'#3a2a1a'}),[0,1.36,.17],[1.3,0,PI]));
 p.hoodM=hood(p,'#6e4a2c');p.hoodM.visible=false;p.cowl=p.g.children[p.g.children.length-1];p.cowl.visible=false;
 halo(p);const re=p.re;p.re=()=>{re();p.hoodM.visible=false;p.cowl.visible=false;p.halo.visible=false};return p}
// gladiators: bare chest, broad belt, short kilt, legs, greaves, a crested helmet, shield and sword
function gladiator(i){const C=[{skin:'#d09a72',hair:'#2a1a10',kilt:'#f0e6d0',band:'#a82a24',crest:'#c8282a',sh:'#a8302a',brow:'#1a100a'},{skin:'#b8805a',hair:'#1a1410',kilt:'#e8dcc4',band:'#2a4a8a',crest:'#2a5ab0',sh:'#2a4a7a',brow:'#140c08'}][i];
 const p=roman({robe:C.kilt,skin:C.skin,hair:C.hair,beard:i?2:0,seed:.33+i*.4,belt:0,brow:C.brow,shoe:'#5a3a22',iris:'#2a1a10',bareArms:1});p.body.visible=false;const sk=p.sk;
 const tor=mesh(new T.LatheGeometry([[.25,.7],[.28,.84],[.27,1.0],[.29,1.18],[.3,1.34],[.2,1.47],[.08,1.53]].map(q=>new T.Vector2(...q)),32),sk,[0,0,0],[0,0,0],[1,1,.78]);p.g.add(tor);
 p.g.add(mesh(new T.CylinderGeometry(.29,.36,.34,30,1,true),M({map:TX.cloth(C.kilt,3,1,(x,w,h)=>{x.fillStyle=C.band;x.fillRect(0,h-16,w,12)}),side:2}),[0,.66,0],[0,0,0],[1,1,.8]),mesh(new T.TorusGeometry(.27,.06,8,30),bronze,[0,.84,0],[PI/2,0,0],[1.02,.8,1]));
 const lm=sk,gm=bronze;p.legs=[-1,1].map(s=>{const a=cyl(.085,.07,1,lm,[0,0,0]),g=cyl(.085,.08,1,gm,[0,0,0]);p.g.add(a,g);return{a,g,s}});
 p.legsUp=()=>{p.legs.forEach((l,k)=>{const f=p.sho[k].position,hip=V(l.s*.13,.62,0),ft=V(f.x,f.y+.08,f.z-.04);span(l.a,hip,ft);const d=ft.clone().sub(hip);span(l.g,hip.clone().addScaledVector(d,.55),ft.clone().addScaledVector(d,-.05))})};
 p.stance=(t,sp=0,a=0)=>{if(sp){p.step(t,sp,a)}else{[0,1].forEach(k=>{[p.sho[k],p.bare[k]].forEach(f=>{f.position.set((k?1:-1)*.15,.05,k?.12:.28)})})}p.legsUp()};
 // helmet
 const hm=G(mesh(new T.SphereGeometry(.275,32,16,0,PI*2,0,PI*.55),bronze,[0,.0,-.02]),mesh(new T.TorusGeometry(.29,.035,8,40),bronze,[0,-.03,-.02],[PI/2,0,0],[1,1,1]),...[-1,1].map(s=>box(.05,.22,.14,bronze,[s*.25,-.12,.05])),box(.05,.06,.16,bronze,[0,.25,.18]));
 const crest=i==0?G(box(.06,.18,.5,M({color:C.crest}),[0,.33,-.05]),...[0,1,2,3,4,5].map(k=>box(.05,.1,.08,M({color:C.crest}),[0,.44,-.25+k*.09]))):G(mesh(new T.TorusGeometry(.22,.05,8,24,PI),M({color:C.crest}),[0,.3,-.05],[0,PI/2,0]),box(.06,.14,.12,bronze,[0,.28,.2]));
 hm.add(crest);p.hd.add(hm);p.helm=hm;
 // arm guard on the sword arm
 p.g.add(p.guard=cyl(.085,.08,1,M({map:TX.cloth('#e8dcc0',2,2)}),[0,0,0]));
 // sword and shield (world objects, placed each frame)
 const sw=G(box(.06,.7,.018,M({color:'#d8dce0',metalness:.85,roughness:.22}),[0,.42,0]),mesh(new T.ConeGeometry(.03,.1,4),M({color:'#d8dce0',metalness:.85,roughness:.22}),[0,.82,0]),box(.16,.035,.06,bronze,[0,.06,0]),cyl(.025,.025,.16,M({color:'#3a2a1a'}),[0,-.04,0]),sph(.035,bronze,[0,-.13,0]));p.sword=ink(sw);
 const shT=tex(256,256,(x,w,h)=>{x.fillStyle=C.sh;x.fillRect(0,0,w,h);x.strokeStyle='#e8c050';x.lineWidth=12;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#e8c050';x.beginPath();x.arc(w/2,h/2,26,0,7);x.fill();x.lineWidth=6;for(const a of[0,1,2,3]){x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.cos(a*PI/2+PI/4)*100,h/2+Math.sin(a*PI/2+PI/4)*100);x.stroke()}});
 const shG=i==0?new T.CylinderGeometry(.55,.55,1.05,20,1,true,-.62,1.24):new T.CylinderGeometry(.5,.5,.62,20,1,true,-.6,1.2);p.shield=ink(G(mesh(shG,M({map:shT,side:2,roughness:.6}),[0,0,-.5],[0,0,0],[1,1,1])));
 p.hold=(swDir)=>{const h=hw(p,p.hR);p.sword.position.copy(h);p.sword.quaternion.setFromUnitVectors(V(0,1,0),swDir.clone().normalize());const l=hw(p,p.hL);p.shield.position.copy(l);p.shield.quaternion.copy(p.g.getWorldQuaternion(new T.Quaternion()));p.shield.translateZ(.62);p.g.updateMatrixWorld(true);const e=p.aR.E.getWorldPosition(V());span(p.guard,p.g.worldToLocal(e.clone().lerp(h,.15)),p.g.worldToLocal(e.clone().lerp(h,.85)))};
 p.re=()=>{reset(p);p.barefoot(false);p.g.rotation.order='XYZ';p.sword.visible=p.shield.visible=false};p.vis=v=>{p.g.visible=v;p.sword.visible=v;p.shield.visible=v};return p}
const RF=[['#f0ead8','#d8a47e','#2a1a10',1],['#3a5a8a','#e8b898','#6a4020',0],['#c8862a','#c89474','#1a1410',3],['#5a7a3a','#f0c4a4','#3a2a1a',0],['#a83a4a','#dcae8a','#8a6a4a',3],['#2a7a7a','#c08a6a','#1a1410',1],['#e0c890','#e0b090','#aaa49a',3],['#7a4a8a','#e8b898','#4a3020',0],['#d86a3a','#d09a74','#2a1a10',2]];
function citizen(i){const[c,sk,h,b]=RF[i];const p=roman({robe:c,skin:sk,hair:h,beard:b,seed:.17+i*.31,wide:i%3==0?1.15:1,brow:h=='#aaa49a'?'#8a847a':'#1a1210',tufts:i==4,belt:i%2?'#5a3a20':0});
 if(i%3==0)cloak(p,'#f4f0e4',{border:i==0?'#a02a2a':null,a0:.45,span:1.5});if(i%4==1){p.hood=hood(p,['#e8a8a0','#d8c8a0'][i%2])}return p}
function honorius(){const p=roman({robe:'#f2ecd8',skin:'#ecbc98',hair:'#4a2e18',seed:.61,belt:'#d8a838',brow:'#3a2414',nose:'#d0967a',iris:'#3a2a1a',shoe:'#7a1a3a'});
 const cm=cloak(p,'#5a1a6a',{border:'#f0c040',a0:.5,span:1.7});p.g.add(box(.2,.22,.02,goldM,[.22,1.1,.22],[0,.5,0]));p.g.add(sph(.05,goldM,[-.2,1.4,.16]));
 const dia=G(mesh(new T.TorusGeometry(.255,.03,8,40),goldM,[0,0,0],[PI/2,0,0]));for(let i=0;i<10;i++){const a=(i/9-.5)*2.6;dia.add(sph(.03,M({color:'#f4f0e8',roughness:.25}),[Math.sin(a)*.26,0,Math.cos(a)*.26]))}dia.add(sph(.05,M({color:'#2a8a5a',roughness:.2,metalness:.3}),[0,.03,.27]));for(const s of[-1,1])dia.add(sph(.025,M({color:'#f4f0e8'}),[s*.25,-.1,.02]),sph(.025,M({color:'#f4f0e8'}),[s*.25,-.16,.02]));dia.position.set(0,.1,-.01);dia.rotation.x=-.12;p.hd.add(dia);return p}
function courtier(){const p=roman({robe:'#f4f0e2',skin:'#d8a47e',hair:'#2a1a10',beard:1,seed:.83,belt:0});p.g.add(box(.06,1.3,.01,M({color:'#a02a2a'}),[-.12,.75,.29]),box(.06,1.3,.01,M({color:'#a02a2a'}),[.12,.75,.29]));cloak(p,'#3a6a5a',{a0:.6,span:1.6});return p}
// ======== the crowd in the stands: instanced seated figures that cheer, freeze, rise and rage
const AX=22,AZ=14,KX=AX/AZ;const ROW=k=>({r:14.6+k*1.15+.6,y:3.9+k*.78});const NR=20;
const seatP=(k,a)=>{const{r,y}=ROW(k);const x=Math.sin(a)*r*KX,z=Math.cos(a)*r;return[x,y,z,Math.atan2(-x,-z)]};
const TA=.2,TR=6; // Telemachus's seat: row 6, a little east of south
function crowd(s){const pts=[];for(let k=0;k<NR;k++){const{r}=ROW(k);const per=2*PI*Math.sqrt((r*r*KX*KX+r*r)/2);const n=Math.floor(per/.8);for(let i=0;i<n;i++){let a=(i+(k%2)*.5)/n*2*PI+(rnd(k*977+i)-.5)*.01;if(a>PI)a-=2*PI;if(k>=4&&k<=8&&Math.abs(a-TA)<.1)continue;if(rnd(k*31+i*7)<.06)continue;pts.push([k,a,i])}}
 const n=pts.length;const bg=new T.LatheGeometry([[.001,0],[.3,0],[.32,.2],[.27,.5],[.2,.62],[.08,.7],[.001,.7]].map(q=>new T.Vector2(...q)),12);const hg=new T.SphereGeometry(.2,10,8),ag=new T.CylinderGeometry(.05,.045,.5,6);ag.translate(0,.25,0);
 const body=new T.InstancedMesh(bg,M({roughness:.9}),n),head=new T.InstancedMesh(hg,M({roughness:.8}),n),arm=new T.InstancedMesh(ag,M({roughness:.85}),n*2),eye=new T.InstancedMesh(new T.SphereGeometry(.034,6,5),new T.MeshBasicMaterial({color:'#1a100a'}),n*2);[body,head,arm,eye].forEach(m=>{m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;s.add(m)});
 const RC=['#f0ead8','#e8e0cc','#c8862a','#3a5a8a','#a83a4a','#5a7a3a','#2a7a7a','#d86a3a','#7a4a8a','#e0c890','#f4f0e4','#8a5a3a','#b8a888'],SC=['#e8b898','#d8a47e','#c89474','#b8805a','#f0c4a4','#a87050'];const c=new T.Color();
 const P=pts.map(([k,a,i],j)=>{const[x,y,z,ry]=seatP(k,a);const rc=RC[(rnd(j*1.7)*RC.length)|0],sk=SC[(rnd(j*2.3)*SC.length)|0];body.setColorAt(j,c.set(rc));head.setColorAt(j,c.set(sk));arm.setColorAt(2*j,c.set(rc));arm.setColorAt(2*j+1,c.set(rc));return{x,y,z,ry,ph:rnd(j*.37)*7,k:.8+rnd(j*.91)*.4,sc:.92+rnd(j*.13)*.16,lift:rnd(j*.53)}});
 const o=new T.Object3D(),q=new T.Quaternion(),e=new T.Euler();
 s.crowd={n,set(t,{cheer=0,anger=0,stand=0,still=0,hide=0}={}){body.visible=head.visible=arm.visible=eye.visible=!hide;if(hide)return;for(let j=0;j<n;j++){const p=P[j];const live=1-still;const b=live*(cheer*Math.abs(Math.sin(t*(6+p.k*2)+p.ph))*.16+anger*Math.abs(Math.sin(t*(4+p.k*2)+p.ph))*.08)+.01*Math.sin(t*1.3+p.ph)*live;const up=(stand*(p.lift>.25?1:0)+cheer*(p.lift>.7?.3:0))*.42;
   o.position.set(p.x,p.y+b+up,p.z);o.rotation.set(0,p.ry,0);o.scale.setScalar(p.sc);o.updateMatrix();body.setMatrixAt(j,o.matrix);o.position.set(p.x,p.y+b+up+.9*p.sc,p.z);o.scale.setScalar(p.sc);o.updateMatrix();head.setMatrixAt(j,o.matrix);for(const sd of[-1,1]){const lx=sd*.075*p.sc,lz=.175*p.sc;o.position.set(p.x+lx*Math.cos(p.ry)+lz*Math.sin(p.ry),p.y+b+up+.93*p.sc,p.z-lx*Math.sin(p.ry)+lz*Math.cos(p.ry));o.rotation.set(0,0,0);o.scale.set(1,1.3,.6);o.updateMatrix();eye.setMatrixAt(2*j+(sd>0?1:0),o.matrix)}
   for(const sd of[-1,1]){const rs=clamp(cheer*(p.lift>.4?1:0)),ra=clamp(anger*(p.lift>.5?1:0));let ax=lerp(PI,.3+.35*Math.sin(t*(5+p.k*3)+p.ph+sd),rs);ax=lerp(ax,.95+.55*Math.sin(t*(3+p.k*2)+p.ph+sd*.7),ra);
    o.position.set(p.x+Math.cos(p.ry)*sd*.25*p.sc,p.y+b+up+.55*p.sc,p.z-Math.sin(p.ry)*sd*.25*p.sc);e.set(ax,p.ry,sd*.2,'YXZ');o.setRotationFromEuler(e);o.scale.setScalar(p.sc);o.updateMatrix();arm.setMatrixAt(2*j+(sd>0?1:0),o.matrix)}}
  body.instanceMatrix.needsUpdate=head.instanceMatrix.needsUpdate=arm.instanceMatrix.needsUpdate=eye.instanceMatrix.needsUpdate=true}};s.crowd.set(0,{})}
// stones thrown from the front rows towards a point on the sand (stateless in time)
function stones(s,n,tgt){const g=G(),m=M({color:'#a8a090',roughness:.9}),geo=new T.DodecahedronGeometry(.15,0);const S_=[];for(let i=0;i<n;i++){const st_=mesh(geo,m);g.add(st_);const k=(rnd(i*3.1)*4)|0,a=TA+(rnd(i*1.7)-.5)*1.4+(rnd(i)>.5?PI:0)*0;const[x,y,z]=seatP(k,a);S_.push({o:st_,f:V(x,y+1.2,z),d:V(tgt[0]+Math.cos(i*2.4)*(1+rnd(i*5.3)*1.3),.08,tgt[2]+Math.sin(i*2.4)*(1+rnd(i*5.3)*1.3)),t0:rnd(i*9.7),fl:1.1+rnd(i*2.9)*.5,sz:.7+rnd(i*4.1)*.8})}
 ink(g);s.add(g);g.run=(t,t0,t1)=>{g.visible=t>t0;S_.forEach((q,i)=>{const ts=lerp(t0,t1,q.t0),u=clamp((t-ts)/q.fl);q.o.visible=t>ts;q.o.scale.setScalar(q.sz);const p=q.f.clone().lerp(q.d,u);p.y+=Math.sin(PI*u)*4.5;if(u>=1)p.copy(q.d);q.o.position.copy(p);q.o.rotation.set(t*7*(1-u)+i,t*5*(1-u),0)})};g.list=(t0,t1)=>S_.map(q=>[q.d.x,0,q.d.z,lerp(t0,t1,q.t0)+q.fl]);return g}
// soft dust puffs at given points and times
function puffs(s,n){const o=points(n*10,'#e8d0a8',.5,soft('rgba(255,255,255,1)'));o.material.opacity=.55;o.material.blending=T.NormalBlending;s.add(o);o.run=(t,list)=>{for(let i=0;i<n*10;i++){const j=(i/10)|0,q=i*3;const L_=list[j];if(!L_){o.p[q+1]=-99;continue}const a=(t-L_[3])/1.2;if(a<0||a>1){o.p[q+1]=-99;continue}const an=rnd(i)*PI*2,r=.2+a*(.6+rnd(i+.3)*.6);o.p[q]=L_[0]+Math.cos(an)*r;o.p[q+1]=.1+a*.5*rnd(i+.7);o.p[q+2]=L_[2]+Math.sin(an)*r}o.geo.attributes.position.needsUpdate=true};return o}
// ======== the amphitheatre
const FC=[0,0,4]; // where the two men fight, toward Telemachus's side
const wallP=(a,r=13.4)=>[Math.sin(a)*r*KX,0,Math.cos(a)*r];
S.arena=(mode='ad')=>{const s=new T.Scene();light(s,mode,24);s.sun.shadow.camera.far=160;const eve=mode=='ak';
 // sand floor with rake marks
 const fl=mesh(new T.CircleGeometry(14.05,96),M({map:sandT('#dcb47c',10,10),roughness:1}),[0,0,0],[-PI/2,0,0],[KX,1,1],{c:0});s.add(fl);
 // podium wall, parapet and stands (one lathe, stretched into an ellipse)
 const pr=[[13.98,-.1],[13.98,4.5],[14.38,4.5],[14.38,3.9],[14.6,3.9]];for(let k=0;k<NR;k++){const r=14.6+k*1.15,y=3.9+k*.78;pr.push([r+1.15,y],[r+1.15,y+.78])}const RO=14.6+NR*1.15;pr.push([RO,26],[RO+1,26],[RO+1,-.1]);
 const lg=new T.LatheGeometry(pr.map(q=>new T.Vector2(...q)),160);const st=mesh(lg,M({map:travT(60,10),side:2,roughness:.95}),[0,0,0],[0,0,0],[KX,1,1]);s.add(st);
 // the podium wall's painted face: marble panels with a red band
 const pw=mesh(new T.CylinderGeometry(13.95,13.95,3.9,160,1,true),M({map:tex(1024,128,(x,w,h)=>{x.fillStyle='#ece4d2';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=['#b8a07a','#9a7a5a','#c8b090'][i%3];x.fillRect(i*64+6,30,52,70);x.strokeStyle='#7a2a20';x.lineWidth=3;x.strokeRect(i*64+6,30,52,70)}x.fillStyle='#a82a22';x.fillRect(0,0,w,18);x.fillStyle='#5a3a2a';x.fillRect(0,h-12,w,12)},10,1),side:1}),[0,1.95,0],[0,0,0],[KX,1,1],{c:0});s.add(pw);
 // the gate the fighters come out of (west end), with its grille
 const gx=-AX+.06;const gate=G(mesh(new T.PlaneGeometry(2.6,3.2),new T.MeshBasicMaterial({color:'#0e0a08'}),[0,1.6,0],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(1.4,.16,8,24,PI),M({map:travT(2,1)}),[0,3.0,.05]));gate.add(...[-1,1].map(q=>box(.32,3.1,.3,M({map:travT(1,2)}),[q*1.45,1.55,.05])));gate.position.set(gx,0,0);gate.rotation.y=PI/2;s.add(ink(gate));
 s.grille=G();for(let i=-5;i<=5;i++)s.grille.add(cyl(.03,.03,3.2,M({color:'#3a3632',metalness:.6,roughness:.5}),[i*.24,1.6,0]));for(const y of[.6,1.6,2.6])s.grille.add(box(2.6,.05,.05,M({color:'#3a3632',metalness:.6}),[0,y,0]));s.grille.position.set(gx+.12,0,0);s.grille.rotation.y=PI/2;s.add(s.grille);
 // purple box of honour on the north side, red banners, the awning (velarium) and its masts
 const pb=G(box(5,1.6,1.2,M({map:TX.cloth('#5a1a6a',3,1,(x,w,h)=>{x.fillStyle='#f0c040';x.fillRect(0,0,w,10);x.fillRect(0,h-10,w,10)})}),[0,4.4,0]),box(5.4,.25,1.6,goldM,[0,5.25,0]));pb.position.set(0,0,-14.3);s.add(ink(pb));
 for(let i=0;i<14;i++){const a=i/14*PI*2+.11;const[x,,z]=wallP(a,13.92);const bn=mesh(new T.PlaneGeometry(.9,1.6),M({map:tex(64,128,(q,w,h)=>{q.fillStyle=i%2?'#b02a2a':'#e8c050';q.fillRect(0,0,w,h);q.fillStyle=i%2?'#e8c050':'#b02a2a';q.fillRect(0,h-20,w,8);q.beginPath();q.moveTo(0,h);q.lineTo(w/2,h-16);q.lineTo(w,h);q.fill()}),side:2}),[x,3.6,z],[0,Math.atan2(-x,-z),0],1,{c:0});s.add(bn)}
 const vel=mesh(new T.LatheGeometry([[RO+.4,26.6],[RO-11,24.2]].map(q=>new T.Vector2(...q)),96),M({map:tex(1024,64,(x,w,h)=>{for(let i=0;i<48;i++){x.fillStyle=i%2?'#c8402a':'#f2e6cc';x.fillRect(i*w/48,0,w/48+1,h)}x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,h-8,w,8)}),side:2,roughness:.8}),[0,0,0],[0,0,0],[KX,1,1],{c:0});vel.castShadow=true;s.add(vel);s.vel=vel;
 for(let i=0;i<40;i++){const a=i/40*PI*2;s.add(cyl(.12,.14,5,M({color:'#6a4a2a'}),[Math.sin(a)*(RO+.6)*KX,28,Math.cos(a)*(RO+.6)],[0,0,0],{c:0}))}
 // the crowd and the named people in the stands
 crowd(s);
 s.T=telemachus();s.g1=gladiator(0);s.g2=gladiator(1);s.cz=[0,1,2,3,4,5,6,7,8].map(citizen);[s.T,s.g1,s.g2,...s.cz].forEach(p=>s.add(p.g));[s.g1,s.g2].forEach(p=>s.add(p.sword,p.shield));
 s.stn=stones(s,46,[FC[0]+1.2,0,FC[2]+1.4]);s.pf=puffs(s,46);
 s.spark=[glow('rgba(255,240,190,1)',1.2),glow('rgba(255,200,120,1)',.6)];s.spark.forEach(g=>s.add(g));
 s.ray=rays(6,V(.42,.78,.46),V(FC[0]+1.2,0,FC[2]+1.4),40,'255,236,190',2.5);s.add(s.ray);
 s.dropped=G(s.g1.sword.clone(),s.g2.sword.clone());s.dropped.children[0].position.set(FC[0]-1.4,.04,FC[2]+.4);s.dropped.children[0].rotation.set(PI/2,0,.5);s.dropped.children[1].position.set(FC[0]+.9,.04,FC[2]-.6);s.dropped.children[1].rotation.set(PI/2,0,-1.9);s.add(s.dropped);
 s.cseat=(p,k,a,dy=0)=>{const[x,y,z,ry]=seatP(k,a);s.at(p,x,z,ry,y-.55+dy)};
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.crowd.set(t,eve?{hide:1}:o.c||{});s.ray.set(o.ray||0,t);s.dropped.visible=!!o.dropped;s.grille.position.y=o.grille==null?3.0:o.grille;s.spark.forEach(g=>g.visible=false);if(o.stones){s.stn.run(t,o.stones[0],o.stones[1]);s.pf.run(t,s.stn.list(o.stones[0],o.stones[1]))}else{s.stn.visible=false;s.pf.run(t,[])}};
 s.reset=()=>{[s.T,s.g1,s.g2,...s.cz].forEach(p=>{p.re();p.g.visible=false});[s.g1,s.g2].forEach(p=>p.vis(false))};return s};
// ======== a Roman street leading to the amphitheatre, hung with New Year laurel
S.street=()=>{const s=new T.Scene();light(s,'sy',16);
 const pv=tex(512,512,(x,w,h)=>{x.fillStyle='#4a4440';x.fillRect(0,0,w,h);for(let i=0;i<90;i++){const cx=rnd(i)*w,cy=rnd(i+.5)*h;x.fillStyle=['#8a8478','#7a746a','#9a9488','#6a6a64'][i%4];x.beginPath();for(let k=0;k<6;k++){const a=k/6*PI*2,r=26+rnd(i*7+k)*12;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.fill()}},6,10);
 s.add(mesh(new T.PlaneGeometry(9,70),M({map:pv,roughness:.85}),[0,0,-20],[-PI/2,0,0],1,{c:0}),mesh(new T.PlaneGeometry(4,70),M({map:paveT(1,12)}),[-6.5,.12,-20],[-PI/2,0,0],1,{c:0}),mesh(new T.PlaneGeometry(4,70),M({map:paveT(1,12)}),[6.5,.12,-20],[-PI/2,0,0],1,{c:0}));
 const PC=['#e8b878','#d89a6a','#f0dcb8','#c88a5a','#e8c890','#d8b090','#e0a080'];const tm=M({map:tileT(3,2)});
 for(const sd of[-1,1])for(let i=0;i<6;i++){const z=6-i*7,h=6+rnd(i*3+sd)*3,g=G(box(4,h,6.6,M({map:plasterT(PC[(i+(sd>0?3:0))%7])}),[0,h/2,0]));const r=roofP(4.6,1.1,7,tm);r.rotation.y=PI/2;r.position.set(0,h,3.5);g.add(r);
  for(let k=-1;k<=1;k++){g.add(mesh(new T.PlaneGeometry(1.2,2.2),new T.MeshBasicMaterial({color:'#2a1a10'}),[-sd*2.01,1.1,k*2],[0,-sd*PI/2,0],1,{c:0,r:0}));for(const fy of[3.4,5])if(fy<h-.6)g.add(mesh(new T.PlaneGeometry(.6,.7),new T.MeshBasicMaterial({color:'#3a2a1a'}),[-sd*2.01,fy,k*2],[0,-sd*PI/2,0],1,{c:0,r:0}))}
  g.add(box(.8,.12,6.6,M({map:TX.wood('#6a4a2a',4)}),[-sd*2.4,2.6,0]));g.position.set(sd*10.5,0,z);s.add(ink(g))}
 // garlands of laurel and red ribbons across the street
 const lm=M({color:'#3a6a2a',roughness:.8});for(let i=0;i<5;i++){const z=4-i*6.5,g=G();for(let k=0;k<=24;k++){const u=k/24,x=lerp(-8.4,8.4,u),y=4.6-Math.sin(PI*u)*1.1;g.add(sph(.22,lm,[x,y,z],[1,.8,1]));if(k%6==3)g.add(box(.12,.8,.02,M({color:'#c82a2a'}),[x,y-.5,z]))}s.add(g)}
 // the amphitheatre's outer wall at the end of the street: three storeys of arches and an attic
 const aT=tex(1024,512,(x,w,h)=>{x.fillStyle='#d8c8a4';x.fillRect(0,0,w,h);for(let r=0;r<3;r++){for(let i=0;i<16;i++){const cx=i*64+32,by=h-r*140-20;x.fillStyle='#2a2018';x.beginPath();x.moveTo(cx-20,by);x.lineTo(cx-20,by-80);x.arc(cx,by-80,20,PI,0);x.lineTo(cx+20,by);x.fill();x.fillStyle='rgba(255,250,235,.25)';x.fillRect(cx-30,by-112,6,112);x.fillRect(cx+26,by-112,6,112)}x.fillStyle='rgba(80,60,40,.35)';x.fillRect(0,h-r*140-128,w,10)}x.fillStyle='#cbb994';x.fillRect(0,0,w,h-3*140-10);for(let i=0;i<16;i++){x.fillStyle='#3a2a1a';x.fillRect(i*64+26,30,12,16)}for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'90,70,40':'255,250,235'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},3,1);
 const am=mesh(new T.CylinderGeometry(40,40,30,96,1,true,PI*.78,PI*.44),M({map:aT,side:2}),[0,15,-82],[0,0,0],1,{c:0});s.add(am);
 for(let i=0;i<9;i++){const a=PI*.8+i*PI*.05;s.add(cyl(.12,.14,4,M({color:'#6a4a2a'}),[Math.sin(a)*40.5,32,-82+Math.cos(a)*40.5],[0,0,0],{c:0}))}
 s.add(K.mountains(-140,14,'#b0a8b8',5,400));
 s.T=telemachus();s.cz=[0,1,2,3,4,5,6,7,8].map(citizen);[s.T,...s.cz].forEach(p=>s.add(p.g));
 s.reset=()=>{[s.T,...s.cz].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== the desert of the East: a cave cell in a cliff, palms, a road
const dune=(x,z)=>.45*Math.sin(x*.18+z*.11)+.3*Math.sin(x*.41-z*.29)+.12*Math.sin(x*1.1+z*.9);
function palm(seed,h=6){const g=G(),tw=M({map:TX.wood('#7a5a3a',1)}),lf=M({color:'#4a7a34',side:2});let p=V(0,0,0);for(let i=0;i<10;i++){const q=V(Math.sin(i*.25+seed)*.05*i,h*(i+1)/10,0);const c=cyl(.16-.006*i,.18-.006*i,1,tw);span(c,p,q);g.add(c);p=q}
 for(let k=0;k<9;k++){const a=k/9*PI*2+seed;const f=mesh(new T.ConeGeometry(.35,2.8,4,1),lf,[p.x+Math.sin(a)*1.1,p.y-.3,p.z+Math.cos(a)*1.1],[0,0,0],[1,1,.12]);f.lookAt(p.x+Math.sin(a)*4,p.y-1.6,p.z+Math.cos(a)*4);f.rotateX(PI/2);g.add(f)}return ink(g)}
S.desert=(mode='dd')=>{const s=new T.Scene();light(s,mode,14);
 const gm=M({map:sandT('#d8a070',14,14),roughness:1});s.add(K.ground(160,140,gm,dune));
 // the cliff with the cave cell
 const rm=M({map:rockT('#b07a52',3,2),roughness:.95});const cl=G();cl.add(box(18,9,4,rm,[0,4,-11]));for(let i=0;i<10;i++){const r=mesh(new T.DodecahedronGeometry(2.4+rnd(i)*2,1),rm,[-10+i*2.3,7.5+rnd(i+.6)*2,-11.5-rnd(i+.9)*1.5],[rnd(i)*3,rnd(i+.2)*3,0],[1.2,1,1]);cl.add(r)}for(const x of[-9.5,9.5])cl.add(mesh(new T.DodecahedronGeometry(3.4,1),rm,[x,2.5,-9.6],[1,2,0],[1,1.3,1]));
 cl.add(mesh(new T.CircleGeometry(1.3,32),new T.MeshBasicMaterial({color:'#140c08'}),[-.4,1.6,-8.98],[0,0,0],[1,1.3,1],{c:0,r:0}),box(3.6,.35,1.2,rm,[-.4,.0,-8.4]));s.add(ink(cl));
 const wd=M({color:'#4a2e18'});s.add(ink(G(box(.08,1.3,.06,wd,[1.8,.5,-7.6]),box(.6,.08,.06,wd,[1.8,.85,-7.6]))));
 s.add(ink(G(mesh(new T.LatheGeometry([[0,0],[.16,0],[.22,.12],[.2,.3],[.1,.42],[.12,.5]].map(q=>new T.Vector2(...q)),20),M({color:'#b8683a'}),[-2.4,-.1,-7.8]),box(1.0,.05,1.8,M({map:TX.cloth('#a88a5a',2,3)}),[-3.0,-.15,-6.6]))));
 [[-7.5,-6.5,7],[6.5,-7,6.5],[11,-3,5.5],[-13,2,6],[16,-12,7]].forEach(([x,z,h],i)=>{const p=palm(i*1.7,h);p.position.set(x,dune(x,z)-.1,z);s.add(p)});
 for(let i=0;i<24;i++){const x=(rnd(i)-.5)*40,z=-rnd(i+.4)*30+8;if(Math.abs(x)<5&&z>-9)continue;s.add(ink(mesh(new T.DodecahedronGeometry(.3+rnd(i+.7)*.7,0),rm,[x,dune(x,z),z],[rnd(i)*3,rnd(i+1)*3,0],[1,.6,1])))}
 s.add(K.mountains(-70,12,mode=='dd'?'#8a6a8a':'#a8708a',4,300),K.mountains(-110,18,mode=='dd'?'#6a5a8a':'#8a6a90',9,400));
 // the road west
 s.add(mesh(new T.PlaneGeometry(120,2.4,60,1),M({map:sandT('#c89464',30,2),roughness:1}),[0,0,8],[-PI/2,0,0],1,{c:0}));const rp=s.children[s.children.length-1];const gp=rp.geometry.attributes.position;for(let i=0;i<gp.count;i++){const x=gp.getX(i),y=gp.getY(i);gp.setZ(i,dune(x,-y+8)+.04)}rp.position.y=0;rp.geometry.computeVertexNormals();
 s.T=telemachus();s.add(s.T.g);s.stf=ink(cyl(.025,.03,1.9,M({map:TX.wood('#6a4a2a',1)}),[0,0,0]));s.add(s.stf);s.dune=dune;
 s.reset=()=>{s.T.re();s.T.g.visible=false;s.stf.visible=false};return s};
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
// ======== the emperor's chamber: green columns, a gold mosaic apse with a jewelled cross
S.palace=()=>{const s=new T.Scene();inside(s,['#e0d8c8','#5a4a30',.8],['#2a2418',.025]);
 const os=tex(512,512,(x,w,h)=>{for(let r=0;r<8;r++)for(let i=0;i<8;i++){x.fillStyle=(r+i)%2?'#e8e0cc':'#2a5a4a';x.fillRect(i*64,r*64,64,64);x.fillStyle=(r+i)%2?'#8a2a2a':'#e8dcc0';x.beginPath();x.arc(i*64+32,r*64+32,20,0,7);x.fill()}},6,8);
 s.add(mesh(new T.PlaneGeometry(20,30),M({map:os,roughness:.35}),[0,0,-6],[-PI/2,0,0],1,{c:0}));
 const vg=M({map:marbleT('#2a6a52',1,3,'rgba(220,240,230,.35)'),roughness:.3});for(const x of[-3.4,3.4])for(let i=0;i<4;i++){const z=1-i*3.2;s.add(ink(G(cyl(.3,.32,6.4,vg,[x,3.2,z],[0,0,0],{n:24}),box(.8,.3,.8,goldM,[x,.15,z]),box(.84,.4,.84,goldM,[x,6.5,z]))))}
 const wl=M({map:plasterT('#c8a878',4,1)});s.add(box(20,.5,30,M({color:'#3a2a20'}),[0,7.6,-6]),box(.4,8,30,wl,[-6,4,-6]),box(.4,8,30,wl,[6,4,-6]));
 const mos=tex(1024,512,(x,w,h)=>{x.fillStyle='#d8a838';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle=['#e8b840','#c89428','#f0c850','#d8a030'][i%4];x.fillRect(rnd(i)*w,rnd(i+.5)*h,7,7)}x.fillStyle='#1a3a7a';x.beginPath();x.arc(w/2,h*.48,170,0,7);x.fill();for(let i=0;i<60;i++){x.fillStyle='#f8f0c8';x.beginPath();const a=rnd(i)*7,r=rnd(i+.4)*160;x.arc(w/2+Math.cos(a)*r,h*.48+Math.sin(a)*r,4,0,7);x.fill()}x.fillStyle='#f4d870';x.fillRect(w/2-14,h*.48-120,28,240);x.fillRect(w/2-80,h*.48-60,160,26);x.fillStyle='#c83a3a';for(const[a,b]of[[0,-120],[0,110],[-78,-48],[72,-48],[0,-48]]){x.beginPath();x.arc(w/2+a,h*.48+b+6,9,0,7);x.fill()}x.fillStyle='#2a6a4a';x.fillRect(0,h-40,w,40)});
 s.add(mesh(new T.CylinderGeometry(4,4,7,40,1,true,PI/2,PI),M({map:mos,side:2,roughness:.4,metalness:.3,emissive:'#6a4a10',emissiveIntensity:.25}),[0,3.5,-12],[0,0,0],1,{c:0}));
 [[3,.25,2.4],[2.4,.25,1.8]].forEach(([w,h,d],i)=>s.add(box(w*1.6,h,d,M({map:marbleT('#e8e0d0',1,1)}),[0,.125+i*.25,-10.6+i*.25])));
 const th=G(box(1.2,.55,.85,goldM,[0,.27,0]),box(1.2,1.6,.16,M({color:'#2a5a4a'}),[0,1.2,-.36]),sph(.12,goldM,[-.6,2.05,-.36]),sph(.12,goldM,[.6,2.05,-.36]),box(1.0,.14,.75,M({color:'#7a1a5a'}),[0,.6,.02]));th.position.set(0,.5,-10.9);s.add(ink(th));s.THR=[0,.5,-10.5];
 for(const x of[-5,5])s.add(mesh(new T.PlaneGeometry(2,6.4,8,1),M({map:TX.cloth('#e8dcc0',2,2,(q,w,h)=>{q.fillStyle='#5a1a6a';q.fillRect(0,h-26,w,18);q.fillRect(0,10,w,8)}),side:2}),[x,4,-8],[0,x<0?.5:-.5,0],1,{c:0}));
 s.ray=rays(6,V(-.55,.75,.5),V(0,0,-5),24,'255,230,180',4);s.add(s.ray);dirL(s,[-14,18,12],1.7,'#ffe0b0',12,[0,0,-6]);
 s.lamp=[[-2,-9],[2,-9]].map(([x,z])=>{s.add(ink(G(cyl(.05,.08,1.7,goldM,[x,.85,z]),cyl(.2,.08,.2,goldM,[x,1.75,z]))));return fire(s,[x,1.95,z],.7,3)});
 s.dust=points(140,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.45;s.add(s.dust);
 s.H=honorius();s.ms=courtier();[s.H,s.ms].forEach(p=>s.add(p.g));s.scroll=ink(G(cyl(.05,.05,.5,M({color:'#ece0c0'}),[0,0,0],[0,0,PI/2]),cyl(.06,.06,.06,M({color:'#8a5a2a'}),[-.27,0,0],[0,0,PI/2]),cyl(.06,.06,.06,M({color:'#8a5a2a'}),[.27,0,0],[0,0,PI/2])));s.add(s.scroll);
 s.tick=(t,o={})=>{s.lamp.forEach(f=>f.tick(t));s.ray.set(.9,t);const p=s.dust.p;for(let i=0;i<140;i++){p[i*3]=-4+rnd(i)*8+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*6+t*.05*(rnd(i+.7)-.4))%6+6)%6;p[i*3+2]=-11+rnd(i+.8)*12}s.dust.geo.attributes.position.needsUpdate=true};
 s.reset=()=>{[s.H,s.ms].forEach(p=>{p.re();p.g.visible=false});s.scroll.visible=false};return s};
