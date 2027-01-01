// ======== Saint Genevieve and the Huns: skies, textures, props
SKY.gs={top:'#24141e',mid:'#7a3428',bot:'#f0803a',cd:'#2e2024',cl:'#9a4a34',sun:'#ff7028',sd:[.7,.1,-.7],cov:.85,brk:.5,speed:.5};   // smoke over burning Gaul
LT.gs={sun:['#ff9a58',1.6],hemi:['#9a6a78','#2a1814',1.0],fog:['#6a3a30',.02]};
SKY.gd={top:'#3e78c0',mid:'#a8cce8',bot:'#fff0c8',cd:'#d8d8e0',cl:'#ffffff',sun:'#fff0c0',sd:[.55,.6,-.4],cov:.35,brk:.8,speed:.25};   // a golden morning (Nanterre, the road)
LT.gd={sun:['#fff0d0',2.7],hemi:['#c0d8f8','#6a5a30',1.1],fog:['#e0e4d8',.008]};
SKY.gn={top:'#02040e',mid:'#0a1430',bot:'#1c2a4c',cd:'#060a18',cl:'#24304e',sun:'#b0c0ff',sd:[-.4,.5,-.7],cov:.25,brk:.2,speed:.35};
LT.gn={sun:['#8aa0ff',.75],hemi:['#2a3a78','#0a0c16',.7],fog:['#0a1022',.022]};
SKY.gm={top:'#3a4a88',mid:'#e0a0a8',bot:'#ffe0b8',cd:'#a888a0',cl:'#ffe0d8',sun:'#ffc898',sd:[.75,.16,-.6],cov:.45,brk:.9,speed:.3};  // dawn
LT.gm={sun:['#ffc8a0',2.2],hemi:['#c0b8e0','#6a4a3a',1.1],fog:['#e8c8c0',.011]};
SKY.pd={top:'#242a44',mid:'#6e6680',bot:'#d09a80',cd:'#3e3a50',cl:'#a08a98',sun:'#ffa070',sd:[.6,.12,-.75],cov:.85,brk:.35,speed:.35};  // Paris, a heavy dusk
LT.pd={sun:['#ffab80',1.5],hemi:['#8a90c0','#3a3036',1.15],fog:['#7a7088',.014]};
SKY.pn={...SKY.gn};LT.pn={sun:['#8aa0ff',.6],hemi:['#2a3a78','#0a0c16',.7],fog:['#0a1022',.02]};
SKY.pm={top:'#4a6ab0',mid:'#f0b8a0',bot:'#ffe8c0',cd:'#c8a0a0',cl:'#fff0e0',sun:'#ffd0a0',sd:[.55,.2,-.8],cov:.4,brk:.95,speed:.25};
LT.pm={sun:['#ffd6a8',2.5],hemi:['#c0c8f0','#7a5a40',1.1],fog:['#f0d8c8',.008]};
const marbleT=(c='#ece6da',rx=4,ry=4,v='rgba(120,110,100,.35)')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.12)','rgba(140,120,100,.06)']);for(let i=0;i<14;i++){x.strokeStyle=v;x.lineWidth=1+rnd(i)*2.5;x.beginPath();let a=rnd(i+.2)*w,b=0;x.moveTo(a,b);while(b<h){a+=(rnd(a+b)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}},rx,ry);
const fire=(s,pos,sz=1,li=0,col='rgba(255,170,70,1)')=>{const g=G();g.position.set(...pos);const f1=glow(col,.9*sz),f2=glow('rgba(255,236,170,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ff9a50',li,12*sz,1.7);l.position.y=.3*sz;g.add(l)}g.o=1;g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k*g.o);f2.scale.set(.45*sz*k*g.o+.001,.6*sz*k*g.o+.001,1);if(l)l.intensity=li*k*g.o};g.set=o=>{g.o=o;g.visible=o>.01};s.add(g);return g};
const smokeM=()=>new T.SpriteMaterial({map:soft('rgba(38,28,30,1)'),transparent:true,depthWrite:false,opacity:.55});
function smoke(s,x,z,h=20,n=9,glowSz=14){const g=G();g.position.set(x,0,z);const sp=[];for(let i=0;i<n;i++){const m=new T.Sprite(smokeM());g.add(m);sp.push(m)}const gl=glow('rgba(255,110,40,1)',glowSz);gl.position.y=1.5;g.add(gl);
 g.tick=t=>sp.forEach((m,i)=>{const u=((i/n+t*.03)%1);m.position.set(Math.sin(i*1.7+t*.2)*1.5+u*h*.35,u*h,0);m.scale.setScalar(3+u*h*.55);m.material.opacity=.6*(1-u)*Math.min(1,u*6)});s.add(g);return g}
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
const bronze=M({color:'#b8863e',metalness:.7,roughness:.32});
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
function nightSky(s,mode){stars(s.dome,700);const d=V(...SKY[mode].sd).normalize().multiplyScalar(120);const mn=glow('rgba(230,236,255,1)',12);mn.position.copy(d);s.dome.add(mn);const m2=mesh(new T.CircleGeometry(2.6,40),new T.MeshBasicMaterial({color:'#f4f6ff',fog:false}),d.toArray());m2.lookAt(0,0,0);s.dome.add(m2)}
// ======== people
const halo=(p,y=.04,r=.36)=>{p.halo=mesh(new T.TorusGeometry(r,.03,10,48),goldM,[0,y,-.2],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(r*.92,40),new T.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:.38,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function gallo(o={}){const sk=o.skin||'#e0aa86';const p=person({robe:o.robe||'#b89868',skin:sk,hair:o.hair||'#4a2a14',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,tufts:o.tufts,nohair:o.nohair,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#4a3018':o.belt,beltW:o.beltW,beltM:o.beltM,iris:o.iris||'#2a1a10',brow:o.brow||'#2a1a0c',nose:o.nose,robeMap:o.robeMap,bh:o.bh,ns:o.ns});
 feetOf(p,o.shoe||'#5a3a22',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;p.barefoot(false);p.g.rotation.order='XYZ';p.g.rotation.z=0;p.g.scale.setScalar(1)};return p}
const longBeard=(p,c,l=.34)=>{const m=M({color:c,roughness:.85});const b=mesh(new T.ConeGeometry(.15,l,18),m,[0,-.3-l*.32,.08],[PI+.18,0,0],[1,1,.6]);p.hd.add(b);return b};
const veil=(p,c,o={})=>{const m=M({map:TX.cloth(c,3,3,o.edge?(x,w,h)=>{x.fillStyle=o.edge;x.fillRect(0,h-12,w,8)}:null),side:2});p.hd.add(mesh(new T.SphereGeometry(.29,26,16,0,PI*2,0,PI*.62),m,[0,.02,-.07],[-.98,0,0],[1.04,1.06,1.06]));p.g.add(mesh(new T.CylinderGeometry(.17,.34,.5,26,1,true,PI*.42,PI*1.16),m,[0,1.36,-.03],[0,0,0],[1,1,.86]));return m};
// Genevieve: a cream tunic, a deep blue mantle over her head, a bronze medal with a cross that Germanus gave her
function genevieve(){const p=gallo({robe:'#ece4d2',skin:'#ecbc9c',hair:'#7a3a1e',seed:.55,wide:.92,belt:'#8a6a3a',beltW:.018,iris:'#3a5a34',brow:'#5a2a14',nose:'#d89a7e',shoe:'#6a4a2a'});
 veil(p,'#2c4a82',{edge:'#d8b860'});cloak(p,'#2c4a82',{border:'#d8b860',a0:.5,span:1.0,w:1.0});
 p.medal=G(mesh(new T.CylinderGeometry(.055,.055,.014,24),bronze,[0,0,0],[PI/2,0,0]),box(.012,.06,.006,M({color:'#3a2410'}),[0,0,.01]),box(.04,.012,.006,M({color:'#3a2410'}),[0,.008,.01]));p.medal.position.set(0,1.27,.245);p.medal.rotation.x=-.12;p.g.add(p.medal);
 halo(p);ink(p.g);return p}
function girl(){const p=gallo({robe:'#d0a468',skin:'#f0c0a0',hair:'#8a441e',seed:.15,wide:.9,belt:'#7a4a22',beltW:.02,iris:'#3a5a34',brow:'#6a3014',shoe:'#6a4a2a'});const hm=M({color:'#8a441e'});p.hd.add(sph(.08,hm,[0,-.08,-.24],[1,1.6,1]),sph(.06,hm,[0,-.26,-.22],[1,1.5,1]));p.medal=G(mesh(new T.CylinderGeometry(.06,.06,.014,24),bronze,[0,0,0],[PI/2,0,0]),box(.012,.06,.006,M({color:'#3a2410'}),[0,0,.01]),box(.04,.012,.006,M({color:'#3a2410'}),[0,.008,.01]));p.medal.position.set(0,1.27,.245);p.g.add(p.medal);p.medal.visible=false;ink(p.g);return p}
// the archdeacon of Auxerre: white dalmatic with red stripes, a brown travel cloak, a tonsure, a staff and a satchel
function archdeacon(){const p=gallo({robe:'#f0ebde',skin:'#d8a07c',hair:'#3a2414',bald:1,seed:.83,wide:.98,belt:0,brow:'#2a180c',nose:'#c08060',shoe:'#4a2a18'});
 for(const x of[-.11,.11])p.g.add(mesh(new T.PlaneGeometry(.05,1.2),M({color:'#a82a2a',side:2}),[x,.78,.29],[-.08,0,0],1,{c:0}));
 cloak(p,'#6a4a30',{a0:.62,span:1.5,w:1.06});p.g.add(box(.3,.26,.1,M({map:TX.cloth('#7a5a34',1,1)}),[.34,.95,-.05],[0,-.3,.1]));
 p.staff=ink(G(cyl(.025,.03,2.1,M({map:TX.wood('#5a3a1e',1)}),[0,1.05,0])));p.g.add(p.staff);p.staff.position.set(.42,0,.25);
 ink(p.g);return p}
// Germanus of Auxerre: an old bishop, a long white beard, a wine-red chasuble and a crosier
function germanus(){const p=gallo({robe:'#eee8da',skin:'#dcae8a',hair:'#e0dcd4',beard:3,beardC:'#ece8e0',bald:1,seed:.44,wide:1.02,belt:0,brow:'#c8c4bc',nose:'#c88a6a',shoe:'#5a1a1a'});longBeard(p,'#ece8e0',.3);
 cloak(p,'#7a1e26',{border:'#e0b850',a0:.35,span:1.95,w:1.08});p.g.add(mesh(new T.PlaneGeometry(.14,1.1),M({color:'#f4f0e6',side:2}),[0,.9,.3],[-.08,0,0],1,{c:0}),box(.014,.08,.006,M({color:'#1a1414'}),[0,1.15,.305]),box(.06,.014,.006,M({color:'#1a1414'}),[0,1.17,.305]));
 p.staff=ink(G(cyl(.025,.03,2.2,goldM,[0,1.1,0]),mesh(new T.TorusGeometry(.12,.025,8,20,PI*1.4),goldM,[.1,2.25,0],[0,0,-.4])));p.g.add(p.staff);p.staff.position.set(.44,0,.2);
 halo(p);ink(p.g);return p}
// Attila: broad, a fur cap, long moustache, a dark scaled coat, a red cloak with fur at the shoulders
const scaleT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#2a2220';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let i=0;i<16;i++){x.fillStyle=(r+i)%3?'#5a4a34':'#8a6a38';x.beginPath();x.ellipse(i*16+(r%2)*8,r*16+8,7,9,0,0,7);x.fill()}},4,4);
function attila(){const p=gallo({robe:'#3a2c24',robeMap:scaleT(),skin:'#d4a078',hair:'#1a1210',beard:2,beardC:'#1a1210',seed:.66,wide:1.3,belt:'#c8983a',beltW:.04,beltM:.6,brow:'#140c08',nose:'#b87a58',iris:'#1a1008',shoe:'#2a1a10',bh:.034,ns:.055});
 cloak(p,'#8a1a1a',{border:'#e0b050',a0:.5,span:1.6,w:1.25});p.g.add(mesh(new T.TorusGeometry(.26,.08,10,24),M({color:'#8a6a4a',roughness:1}),[0,1.45,0],[PI/2,0,0],[1.2,1,1]));
 p.hd.add(mesh(new T.ConeGeometry(.24,.42,20),M({color:'#6a2a1a'}),[0,.3,-.02]),mesh(new T.TorusGeometry(.23,.07,10,24),M({color:'#7a5a3a',roughness:1}),[0,.13,-.02],[PI/2,0,0]),sph(.035,goldM,[0,.52,-.02]));
 halo(p);ink(p.g);return p}
const PF=[['#8a5a2e','#e0aa86','#5a3418',1],['#4a6a4a','#e8b898','#7a4a20',0],['#9a4a2a','#c89474','#2a1a10',2],['#6a6a7a','#f0c4a4','#a87a40',0],['#7a5a4a','#dcae8a','#8a8070',3],['#3a5a6a','#c08a6a','#1a1410',1],['#a88a50','#e0b090','#5a3a20',2],['#5a4a6a','#e8b898','#3a2010',0],['#8a6a3a','#d09a74','#2a1a10',1],['#6a3a2a','#d8a47e','#c0a070',3]];
function man(i){const[c,sk,h,b]=PF[i%PF.length];const p=gallo({robe:c,skin:sk,hair:h,beard:b,seed:.17+i*.31,wide:i%3==0?1.14:1.0,brow:h=='#8a8070'?'#6a645a':'#2a1a0c',tufts:i%4==1,belt:i%2?'#4a3018':'#2a1a10'});if(i%3==1)cloak(p,['#5a4a3a','#3a4a3a','#6a3a2a'][i%3],{a0:.45,span:1.6});if(i%4==2)p.hood=hood(p,['#7a6a4a','#5a5a6a'][i%2]);ink(p.g);return p}
const WF=['#8a6a8a','#6a7a9a','#a87a5a','#7a8a6a','#9a5a5a','#5a6a7a','#b89a7a','#6a5a7a'];
function woman(i){const p=gallo({robe:['#d8ccb8','#c8b8a0','#e0d4c0'][i%3],skin:['#ecbc9c','#d8a47e','#f0c8a8','#c8946e'][i%4],hair:'#3a2414',seed:.21+i*.37,wide:.92,belt:0,iris:'#2a1a10',brow:'#3a2010'});veil(p,WF[i%WF.length]);ink(p.g);return p}
// a Hun rider: horse and a dark rider with a pointed cap and a torch
function rider(i){const h=K.horse(['#3a2a22','#5a4a3a','#2a2220','#6a5a4a'][i%4],'#1a1410');const r=G(cyl(.2,.26,.7,M({color:['#4a3a2a','#3a2a20','#5a3a2a'][i%3]}),[0,.35,0]),sph(.16,M({color:'#c89070'}),[0,.86,0]),mesh(new T.ConeGeometry(.17,.32,12),M({color:['#6a2a1a','#4a3a2a','#2a2a2a'][i%3]}),[0,1.08,0]),cyl(.03,.03,.5,M({color:'#3a2a1a'}),[.3,.7,.1],[0,0,-.5]));ink(r);r.position.set(-.05,1.42,0);h.b.add(r);
 const tc=glow('rgba(255,160,60,1)',.8);tc.position.set(.18,2.6,.1);h.b.add(tc);h.tc=tc;return h}
// carts with sacks, barrels and jars
function cart(i){const w=M({map:TX.wood(['#6a4a2a','#5a3a22','#7a5a34'][i%3],4)});const g=G(box(2.4,.12,1.3,w,[0,.8,0]),box(2.4,.4,.06,w,[0,1.0,.64]),box(2.4,.4,.06,w,[0,1.0,-.64]),box(.06,.4,1.3,w,[-1.2,1.0,0]),cyl(.05,.05,2.2,w,[1.9,.7,.3],[0,0,PI/2+.15]),cyl(.05,.05,2.2,w,[1.9,.7,-.3],[0,0,PI/2+.15]));
 for(const z of[-.72,.72]){const wh=G(mesh(new T.TorusGeometry(.5,.06,8,24),w),cyl(.08,.08,.12,w,[0,0,0],[PI/2,0,0]));for(let k=0;k<6;k++)wh.add(box(.04,.95,.04,w,[0,0,0],[0,0,k*PI/6]));wh.position.set(0,.5,z);g.add(wh)}
 const sk=M({map:TX.cloth('#c8b088',2,2)});for(let k=0;k<5;k++)g.add(sph(.28,sk,[-.8+k*.38,1.12,(rnd(i*7+k)-.5)*.6],[1,.75,.9]));g.add(cyl(.22,.22,.6,M({map:TX.wood('#8a6a3a',6)}),[.5,1.35,.25]),mesh(new T.LatheGeometry([[0,0],[.12,.04],[.16,.25],[.1,.45],[.05,.5],[.06,.56]].map(q=>new T.Vector2(...q)),16),M({color:'#b8683a'}),[-.3,1.2,-.3]));
 return ink(g)}
// ======== the plain of Gaul: wide fields, a Roman road lined with poplars, smoke and fire on the horizon, the Hun horde
const gh=(x,z)=>.25*Math.sin(x*.08+z*.05)+.15*Math.sin(x*.21-z*.17)+.05*Math.sin(x*.7+z*.6);
S.gaul=(mode='gs')=>{const s=new T.Scene();light(s,mode,18);if(mode=='gn')nightSky(s,mode);const night=mode=='gn',burn=mode=='gs';
 const gc=burn?['#5a4a2a','#6a5a30','#4a3a22']:night?['#1a2a22','#22302a','#18241c']:['#7a9a4a','#8aa85a','#a8a858','#6a8a3e'];
 s.add(K.ground(300,140,M({map:tex(512,512,(x,w,h)=>{x.fillStyle=gc[0];x.fillRect(0,0,w,h);blotP(x,w,h,[...gc.map(c=>c+'88'),'rgba(255,240,200,.1)'])},20,20),roughness:1}),(x,z)=>gh(x,z)*(Math.abs(x)<3?.2:1)));
 s.add(mesh(new T.PlaneGeometry(4,200),M({map:paveT(2,40),color:night?'#6a7088':burn?'#a08a70':'#d0c8b0'}),[0,.04,-60],[-PI/2,0,0],1,{c:0}));
 const pm=M({color:night?'#1a2a22':burn?'#3a3a22':'#4a6a2a',roughness:.9}),tr=M({map:TX.wood('#4a3a2a',1)});
 if(mode!='gm')for(let i=0;i<16;i++)for(const sd of[-1,1]){const z=10-i*8,x=sd*(3.6+rnd(i+sd)*.5);s.add(ink(G(cyl(.1,.16,2,tr,[x,1,z]),mesh(new T.ConeGeometry(.9,6.5,12),pm,[x,5,z],[0,0,0],[1,1,1]))))}
 // fields with stooks of wheat
 const wm=M({color:night?'#3a3a2a':'#d8b860'});for(let i=0;i<30;i++){const x=(i%2?1:-1)*(8+rnd(i)*30),z=5-rnd(i+.4)*60;s.add(mesh(new T.ConeGeometry(.5,1.2,8),wm,[x,gh(x,z)+.5,z]))}
 s.add(K.mountains(-130,8,burn?'#4a2a2a':night?'#0e1428':mode=='gm'?'#9a88a8':'#8aa0b8',7,500));
 // fire and smoke on the horizon
 s.smk=[];s.villa=null;if(burn){for(let i=0;i<5;i++)s.smk.push(smoke(s,-60+i*30+rnd(i)*10,-90-rnd(i+.3)*20,34,10,22));
  const vl=G(box(6,3,4,M({map:plasterT('#c8b090',2,1)}),[0,1.5,0]));const rf=roofP(6.6,1.8,4.4,M({map:tileT(3,2)}));rf.position.y=3;vl.add(rf);vl.position.set(-14,gh(-14,-30),-30);vl.rotation.y=.4;s.add(ink(vl));s.smk.push(smoke(s,-14,-30,18,9,9));s.vfire=[0,1,2,3].map(k=>fire(s,[-16.2+k*1.5,3.4+(k%2)*.8,-29+k*.5],4.2,k==1?9:0))}
 // the horde: riders and a long line of torches
 s.riders=[0,1,2,3,4,5,6,7,8,9].map(rider);s.riders.forEach(r=>s.add(r.g));
 s.tor=points(360,'#ffa040',1.1,soft('rgba(255,180,80,1)'));s.tor.material.blending=T.AdditiveBlending;s.tor.material.fog=false;s.add(s.tor);
 // the small basilica of Saint-Denis far down the road at night
 const ba=G(box(5,4,8,M({map:plasterT('#a8a098',2,1)}),[0,2,0]));const brf=roofP(5.6,1.8,8.4,M({map:tileT(3,2)}));brf.position.y=4;ba.add(brf,box(.18,1.2,.15,goldM,[0,6.3,4.1]),box(.7,.16,.15,goldM,[0,6.5,4.1]),mesh(new T.PlaneGeometry(1.5,2.4),new T.MeshBasicMaterial({color:'#ffb050'}),[0,1.2,4.01],[0,0,0],1,{c:0,r:0}));ba.position.set(0,0,-34);s.add(ink(ba));s.ba=ba;ba.visible=night;
 s.G=genevieve();s.Wm=[0,1].map(woman);s.A=archdeacon();s.Ge=germanus();s.girl=girl();s.At=attila();[s.G,...s.Wm,s.A,s.Ge,s.girl,s.At].forEach(p=>s.add(p.g));
 s.cf=fire(s,[0,0,0],.45,night?3:0);s.cf.visible=false;s.cdl=cyl(.03,.035,.28,M({color:'#f0e4c8',emissive:'#5a3a10',emissiveIntensity:.4}));s.add(s.cdl);s.cdl.visible=false;
 s.bread=ink(G(sph(.13,M({color:'#c8843a'}),[-.08,0,0],[1,.6,1]),sph(.13,M({color:'#b8742e'}),[.1,.02,.02],[1,.6,1]),box(.42,.02,.32,M({map:TX.cloth('#f0ece0',1,1)}),[0,-.07,0])));s.add(s.bread);s.bread.visible=false;
 if(burn)s.fl2=fire(s,[0,0,0],3,7);if(burn)s.fl2.visible=false;
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.smk.forEach(k=>k.tick(t));(s.vfire||[]).forEach(f=>f.tick(t));s.cf.tick(t);if(s.fl2)s.fl2.tick(t);
  const p=s.tor.p,ox=o.torX||0;for(let i=0;i<360;i++){p[i*3]=-70+rnd(i)*140+ox*(.6+rnd(i+.2)*.6)+.3*Math.sin(t*2+i);p[i*3+1]=gh(0,0)+1.6+rnd(i+.5)*1.4;p[i*3+2]=(o.torZ||-46)-rnd(i+.8)*26}s.tor.geo.attributes.position.needsUpdate=true;s.tor.visible=!!o.tor};
 s.reset=()=>{[s.G,...s.Wm,s.A,s.Ge,s.girl,s.At].forEach(p=>{p.re();p.g.visible=false});s.riders.forEach(r=>r.g.visible=false);s.cf.visible=false;s.cdl.visible=false;s.bread.visible=false;if(s.fl2)s.fl2.visible=false};
 s.ride=(t,tau,x0,z0,dir=1,sp=1,spread=1)=>s.riders.forEach((r,i)=>{r.g.visible=true;const x=x0+dir*tau*6*sp+(rnd(i)*8-4)*spread-dir*(i%5)*2.4*spread,z=z0-Math.floor(i/5)*2.6*spread-(rnd(i+.3)-.5)*1.5;r.g.position.set(x,gh(x,z),z);r.g.rotation.y=dir>0?0:PI;r.pose(t+i*.37,sp)});
 return s};
// ======== Paris, 451: a street of plaster and timber houses on the island, tile roofs, a stone wall and gate, the Seine beyond
S.paris=(mode='pd')=>{const s=new T.Scene();light(s,mode,16);if(mode=='pn')nightSky(s,mode);const night=mode=='pn';
 s.add(mesh(new T.PlaneGeometry(400,400),M({color:night?'#0a1428':'#4a5a6a',roughness:.15,metalness:.2}),[0,-.5,0],[-PI/2,0,0],1,{c:0}));
 s.add(mesh(new T.CircleGeometry(24,48),M({map:TX.dirt(10,10),color:'#b8a088'}),[0,0,4],[-PI/2,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(6,34),M({map:paveT(2,11),color:'#b8b0a0'}),[0,.02,-3],[-PI/2,0,0],1,{c:0}));
 const PC=['#e0d0b0','#d0b890','#e8dcc4','#c8a880','#d8c4a0'];
 const house=(w,h,d,i)=>{const g=G(box(w,h,d,M({map:plasterT(PC[i%5],1,1)}),[0,h/2,0]));const tm=M({map:TX.wood('#4a2e1a',2)});for(const x of[-w/2+.1,w/2-.1,0])g.add(box(.16,h,.06,tm,[x,h/2,d/2+.02]));g.add(box(w,.14,.06,tm,[0,h*.55,d/2+.02]),box(w,.14,.06,tm,[0,h-.07,d/2+.02]));
  const rf2=roofP(w+.5,1.3+rnd(i)*.5,d+.5,M({map:tileT(3,2)}));rf2.position.y=h;g.add(rf2);
  for(let k=0;k<2;k++)g.add(mesh(new T.PlaneGeometry(.5,.55),new T.MeshBasicMaterial({color:mode=='pm'?'#3a2a1a':'#ffb050'}),[(k-.5)*w*.5,h*.72,d/2+.05],[0,0,0],1,{c:0,r:0}));g.add(box(.9,1.6,.05,M({map:TX.wood('#5a3a22',3)}),[w*.2,.8,d/2+.03]));return ink(g)};
 for(const sd of[-1,1])for(let i=0;i<6;i++){const z=8-i*4.2;const hh=house(3.6,2.8+rnd(i*3+sd)*1.6,3.8,i+(sd>0?2:0));hh.position.set(sd*5.2,0,z);hh.rotation.y=-sd*PI/2;s.add(hh)}
 for(let i=0;i<30;i++){const a=rnd(i*5.1)*PI*2,r=9+rnd(i*2.3)*11;const x=Math.sin(a)*r,z=4+Math.cos(a)*r;if(Math.abs(x)<8.5&&z<12&&z>-19)continue;const hh=house(3+rnd(i)*2,2.6+rnd(i+.5)*2,3.4,i);hh.position.set(x,0,z);hh.rotation.y=a;s.add(hh)}
 // a church with a cross near the heart of the island
 const cg=G(box(7,6,11,M({map:plasterT('#e8dcc8',2,1)}),[0,3,0]));const crf=roofP(7.6,2.4,11.6,M({map:tileT(3,2)}));crf.position.y=6;cg.add(crf,box(.22,1.5,.2,goldM,[0,9.1,5.6]),box(.85,.2,.2,goldM,[0,9.4,5.6]));cg.position.set(-9,0,14);cg.rotation.y=.5;s.add(ink(cg));
 // the wall and the gate toward the river
 const wst=M({map:stoneT('#a89a86',6,2)});const GZ=-17;s.add(box(9.4,6,1.6,wst,[-7.5,3,GZ]),box(9.4,6,1.6,wst,[7.5,3,GZ]),box(4.4,1.6,1.6,wst,[0,5.2,GZ]));
 for(const x of[-2.9,2.9])s.add(ink(G(box(1.6,7.6,2.2,wst,[x,3.8,GZ]),box(1.9,.4,2.5,wst,[x,7.8,GZ]))));for(let i=0;i<10;i++){const x=(i-4.5)*2.6;if(Math.abs(x)<4)continue;s.add(box(1.2,.8,1.6,wst,[x,6.4,GZ]))}
 s.add(mesh(new T.CylinderGeometry(2.2,2.2,1.6,24,1,true,-PI/2,PI),wst,[0,4.4,GZ],[PI/2,0,0],1,{c:0}));
 const dw=M({map:TX.wood('#5a3a1e',4)});s.add(box(1.1,4.2,.15,dw,[-2.1,2.1,GZ+.9],[0,-1.2,0]),box(1.1,4.2,.15,dw,[2.1,2.1,GZ+.9],[0,1.2,0]));
 s.add(box(4,.3,40,M({map:TX.wood('#6a4a2a',8,1,6)}),[0,-.05,GZ-21]));for(let i=0;i<10;i++)s.add(cyl(.15,.15,2,M({map:TX.wood('#4a3a2a',1)}),[i%2?2:-2,-.8,GZ-3-i*4]));
 s.add(K.ground(300,60,M({color:night?'#0e1a1a':'#5a6a3a'}),(x,z)=>z<-60?gh(x,z)+1:-3));s.add(K.mountains(-140,9,night?'#0c1226':mode=='pm'?'#a898b0':'#5a5a78',3,500));
 // carts, townsmen, Genevieve, the archdeacon
 s.carts=[0,1,2].map(cart);s.CP=[[-1.3,2],[1.4,-4],[-2.1,-6.2]];s.carts.forEach((c,i)=>{c.rotation.y=[PI/2+.1,PI/2-.08,PI/2][i];s.add(c)});
 s.men=[0,1,2,3,4,5,6,7].map(man);s.G=genevieve();s.A=archdeacon();[s.G,s.A,...s.men].forEach(p=>s.add(p.g));
 s.tc=[0,1,2,3].map(i=>fire(s,[0,0,0],.55,i<2&&night?3.5:0));s.tc.forEach(f=>f.visible=false);s.stk=[0,1,2,3].map(()=>{const c=cyl(.03,.04,.8,M({map:TX.wood('#4a2a18',1)}));s.add(c);c.visible=false;return c});
 s.bread=ink(G(sph(.13,M({color:'#c8843a'}),[-.08,0,0],[1,.6,1]),sph(.13,M({color:'#b8742e'}),[.1,.02,.02],[1,.6,1]),box(.42,.02,.32,M({map:TX.cloth('#f0ece0',1,1)}),[0,-.07,0])));s.add(s.bread);s.bread.visible=false;
 s.gr=rays(5,V(.45,.85,-.3),V(0,0,-14),30,'255,228,170',4);s.add(s.gr);
 s.smoke=[];if(mode=='pd')for(let i=0;i<3;i++)s.smoke.push(smoke(s,-40+i*40,-160,40,8,0.01));
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.tc.forEach(f=>f.tick(t));s.smoke.forEach(k=>k.tick(t));s.gr.set(o.ray||0,t)};
 s.torch=(i,p)=>{p.g.updateMatrixWorld(true);const h=hw(p,p.hR);const c=s.stk[i];c.visible=true;c.position.set(h.x,h.y+.2,h.z);s.tc[i].visible=true;s.tc[i].position.set(h.x,h.y+.68,h.z)};
 s.reset=()=>{s.carts.forEach((c,i)=>c.position.set(s.CP[i][0],0,s.CP[i][1]));[s.G,s.A,...s.men].forEach(p=>{p.re();p.g.visible=false});s.tc.forEach(f=>f.visible=false);s.stk.forEach(c=>c.visible=false);s.bread.visible=false};return s};
// ======== the baptistery: eight walls of arches, a sunken eight-sided font, columns, a blue dome of gold stars, hanging lamps
S.bapt=(mode='')=>{const s=new T.Scene();inside(s,['#8a9ad8','#3a2a20',.5],['#0c0c18',.03]);
 const flr=tex(512,512,(x,w,h)=>{x.fillStyle='#d8ccb0';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let i=0;i<16;i++){x.fillStyle=['#e0d4b8','#c8b898','#2a5a6a','#a8482a'][(r*5+i*3)%7<4?(r+i)%2:((r+i)%2)+2];x.save();x.translate(i*32+16,r*32+16);x.rotate(PI/4);x.fillRect(-10,-10,20,20);x.restore()}},6,6);
 s.add(mesh(new T.CircleGeometry(9,8),M({map:flr,roughness:.35}),[0,0,0],[-PI/2,0,PI/8],1,{c:0}));
 const wm=M({map:plasterT('#c8b08a',1,1),side:2});const R=8.4;
 for(let k=0;k<8;k++){const a=k/8*PI*2;const w=2*R*Math.tan(PI/8);const g=G(mesh(new T.ExtrudeGeometry(archShape(w+.05,9,3.6,1.6),{depth:.5,bevelEnabled:false}),wm,[0,0,-.25]));g.add(mesh(new T.PlaneGeometry(3.2,5.2),M({map:tex(256,512,(x,ww,hh)=>{x.fillStyle='#1a3a4a';x.fillRect(0,0,ww,hh);for(let i=0;i<900;i++){x.fillStyle=['#24505e','#1a4050','#3a6a6a'][i%3];x.fillRect(rnd(i)*ww,rnd(i+.5)*hh,6,6)}x.fillStyle='#e8c050';x.beginPath();x.arc(ww/2,hh*.35,40,0,7);x.fill();x.fillStyle='#f0ece0';x.fillRect(ww/2-5,hh*.35-28,10,56);x.fillRect(ww/2-22,hh*.35-10,44,10);x.fillStyle='#3a7a4a';for(let i=0;i<5;i++){x.beginPath();x.ellipse(40+i*44,hh*.85,14,30,0,0,7);x.fill()}}),roughness:.5}),[0,2.6,-.2],[0,0,0],1,{c:0}));
  if(k%2)g.add(mesh(new T.PlaneGeometry(.9,1.6),new T.MeshBasicMaterial({color:'#5a7ac8'}),[0,7.2,-.2],[0,0,0],1,{c:0,r:0}));g.position.set(Math.sin(a)*R,0,Math.cos(a)*R);g.rotation.y=a+PI;s.add(g)}
 const dm=tex(1024,512,(x,w,h)=>{x.fillStyle='#142a5a';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle=['#183064','#10244e','#1c3a6e'][i%3];x.fillRect(rnd(i)*w,rnd(i+.5)*h,6,6)}x.fillStyle='#ffd870';for(let i=0;i<160;i++){const a=rnd(i+.2)*w,b=rnd(i+.7)*h*.9;x.beginPath();for(let k=0;k<8;k++){const r=k%2?3:9;x.lineTo(a+Math.cos(k*PI/4)*r,b+Math.sin(k*PI/4)*r)}x.fill()}});
 s.add(mesh(new T.SphereGeometry(R+.2,32,16,0,PI*2,0,PI/2),M({map:dm,side:1,roughness:.6,emissive:'#0a1430',emissiveIntensity:.6}),[0,9,0],[0,0,0],[1,.6,1],{c:0}));
 // the font: steps down to water
 const fm=M({map:marbleT('#ece4d4',1,1),roughness:.3});s.add(mesh(new T.CylinderGeometry(2.6,2.6,.5,8,1,true),fm,[0,.25,0],[0,PI/8,0]),mesh(new T.RingGeometry(2.5,2.9,8),fm,[0,.51,0],[-PI/2,0,PI/8]));s.add(mesh(new T.CylinderGeometry(2.5,2.5,.02,8),M({color:'#1a4a68',roughness:.25,metalness:0,emissive:'#082a40',emissiveIntensity:.6}),[0,.35,0],[0,PI/8,0],1,{c:0}));
 for(let k=0;k<8;k++){const a=k/8*PI*2+PI/8;s.add(ink(G(cyl(.2,.22,4.2,M({map:marbleT('#5a2a30',1,2)}),[Math.sin(a)*3.4,2.6,Math.cos(a)*3.4]),box(.6,.25,.6,goldM,[Math.sin(a)*3.4,4.8,Math.cos(a)*3.4]),box(.6,.5,.6,fm,[Math.sin(a)*3.4,.25,Math.cos(a)*3.4]))))}
 s.add(mesh(new T.TorusGeometry(3.4,.3,8,8),fm,[0,5.1,0],[PI/2,0,PI/8],[1,1,1.6]));
 // lamps
 s.fires=[];for(let k=0;k<8;k++){const a=k/8*PI*2;const x=Math.sin(a)*5.6,z=Math.cos(a)*5.6;s.add(cyl(.008,.008,4,M({color:'#2a2220'}),[x,7.2,z]),mesh(new T.CylinderGeometry(.22,.1,.16,12),bronze,[x,5.1,z]));s.fires.push(fire(s,[x,5.3,z],.42,k%3==0?3.2:0))}
 s.fires.push(fire(s,[0,0,0],.5,3));const lc=s.fires[8];lc.position.set(1.6,1.3,-2.8);
 // the lectern with the codex of her Life
 s.lec=ink(G(cyl(.06,.1,1.2,M({map:TX.wood('#4a2a18',1)}),[0,.6,0]),box(.6,.05,.45,M({map:TX.wood('#5a3420',2)}),[0,1.25,0],[-.4,0,0]),box(.52,.04,.38,M({color:'#f0e6cc'}),[0,1.29,0],[-.4,0,0]),box(.02,.045,.38,M({color:'#7a1a1a'}),[0,1.3,0],[-.4,0,0])));s.lec.position.set(1.6,0,-3.6);s.lec.rotation.y=PI;s.add(s.lec);
 s.pg=mesh(new T.PlaneGeometry(.24,.34),M({map:tex(256,384,(x,w,h)=>{x.fillStyle='#f2e8cc';x.fillRect(0,0,w,h);x.fillStyle='#a82a1a';x.font='bold 60px serif';x.fillText('V',18,70);x.fillStyle='#2a1a10';for(let i=0;i<13;i++)x.fillRect(i<2?70:18,40+i*25,w-40-(i<2?52:0)-rnd(i)*30,6)})}),[.13,1.34,.0],[-PI/2-.4,0,0],1,{c:0,r:0});s.lec.add(s.pg);const pg2=s.pg.clone();pg2.position.x=-.13;s.lec.add(pg2);
 dirL(s,[-6,14,5],.7,'#9ab0ff',10,[0,0,0]);s.ray=rays(4,V(-.45,.85,.3),V(0,0,0),18,'200,215,255',3);s.add(s.ray);s.gold=rays(5,V(0,1,0),V(0,0,0),16,'255,226,160',1.5);s.add(s.gold);
 s.G=genevieve();s.W=[0,1,2,3,4,5,6].map(woman);s.men=[0,1,2,3].map(i=>man(i+4));[s.G,...s.W,...s.men].forEach(p=>s.add(p.g));
 s.dust=points(140,'#e6ecff',.03,soft('rgba(230,236,255,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.5;s.add(s.dust);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.7:o.ray,t);s.gold.set(o.gold||0,t);const p=s.dust.p;for(let i=0;i<140;i++){p[i*3]=-4+rnd(i)*8+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*7+t*.04*(rnd(i+.7)-.4))%7+7)%7;p[i*3+2]=-4+rnd(i+.8)*8}s.dust.geo.attributes.position.needsUpdate=true};
 s.pray=(t,o={})=>{s.W.forEach((w,i)=>{const a=i/7*PI*2+.5,x=Math.sin(a)*3.0,z=Math.cos(a)*3.0;s.at(w,x,z,a+PI,-.42);w.hd.rotation.x=.3;w.arms([.1,1.15,.32],[-.1,1.12,.32]);w.face(t+i,{open:.25+.15*Math.sin(t*.7+i),ly:-.3,mouth:o.sing?.12+.08*Math.abs(Math.sin(t*2+i)):.08})});
  if(o.men)s.men.forEach((m,i)=>{const a=-1.2+i*.8,x=Math.sin(a)*5.8,z=Math.cos(a)*5.8;s.at(m,x,z,a+PI,-.42);m.hd.rotation.x=.3;m.arms([.1,1.15,.32],[-.1,1.12,.32]);m.face(t+i,{open:.3,ly:-.3})})};
 s.reset=()=>{[s.G,...s.W,...s.men].forEach(p=>{p.re();p.g.visible=false})};return s};
