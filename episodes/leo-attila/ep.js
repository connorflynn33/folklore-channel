// Pope Saint Leo the Great and Attila the Hun at the Mincio, 452: lit 3D cartoon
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
const GATE=P(3,2).s+.2,REVEAL=P(12,0).s-.1,RAISE=P(9,4).s+.1,TURN=P(10,1).s-.2;
// ======== textures
const fur=(c='#6a5038')=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.strokeStyle=rnd(i)>.5?'rgba(0,0,0,.3)':'rgba(255,240,210,.18)';x.lineWidth=1.5;const a=rnd(i+.1)*w,b=rnd(i+.2)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd(i+.3)*6-3,b+8);x.stroke()}},2,2);
const felt=(c,band)=>tex(512,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,235'},.07)`;x.beginPath();x.ellipse(rnd(i+.1)*w,rnd(i+.2)*h,6+rnd(i)*20,3+rnd(i+.3)*8,0,0,7);x.fill()}x.fillStyle=band;x.fillRect(0,h*.08,w,16);x.fillRect(0,h*.86,w,12);x.strokeStyle='#e8c060';x.lineWidth=4;for(let i=0;i<w;i+=48){x.beginPath();x.moveTo(i,h*.08+8);x.lineTo(i+24,h*.08-6);x.lineTo(i+48,h*.08+8);x.stroke()}x.strokeStyle='rgba(60,40,20,.4)';x.lineWidth=3;for(let i=0;i<w;i+=32){x.beginPath();x.moveTo(i,h*.15);x.lineTo(i+16,h*.85);x.stroke()}},2,1);
const stoneT=(c='#b8a88a',rx=2,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle='#4a4034';x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.75+rnd(a+r)*.25;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,6);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const brick=(rx=2,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle='#5a3426';x.fillRect(0,0,w,h);for(let r=0;r<24;r++)for(let i=0;i<9;i++){x.fillStyle=['#9a5a3a','#8a4a30','#a86a48','#7a4028'][(rnd(r*9+i)*4)|0];x.fillRect(i*58+(r%2)*29-29,r*21.3+2,54,17)}},rx,ry);
const grass=(rx=20)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a6a30';x.fillRect(0,0,w,h);for(let i=0;i<1400;i++){x.globalAlpha=.35;x.fillStyle=['#8a7a3a','#5a6a2a','#a08a48','#4a5224','#7a8a40'][i%5];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,3+rnd(i+.2)*16,2+rnd(i+.3)*8,rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=1},rx,rx);
const roadT=(rx=2,ry=8)=>tex(512,512,(x,w,h)=>{x.fillStyle='#5a4e40';x.fillRect(0,0,w,h);for(let r=0;r<10;r++)for(let i=0;i<6;i++){x.fillStyle=['#7a6e5e','#6a5e50','#8a7c6a','#625646'][(rnd(r*6+i)*4)|0];x.beginPath();const a=i*86+(r%2)*40+rnd(r+i)*10,b=r*52+rnd(i*3+r)*8;x.moveTo(a,b);x.lineTo(a+70,b+4);x.lineTo(a+78,b+44);x.lineTo(a+6,b+48);x.closePath();x.fill()}},rx,ry);
const waterN=(rx=10)=>{const n=256,t=tex(n,n,(x,w,h)=>{const d=x.createImageData(w,h),hh=(a,b)=>Math.sin(a*.098+b*.04)*.6+Math.sin(a*.05-b*.11)*.5+Math.sin((a+b)*.21)*.25+Math.sin(a*.37-b*.29)*.12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=hh(i+1,j)-hh(i-1,j),dy=hh(i,j+1)-hh(i,j-1),k=(j*w+i)*4;d.data[k]=128+dx*90;d.data[k+1]=128+dy*90;d.data[k+2]=255;d.data[k+3]=255}x.putImageData(d,0,0)},rx,rx);t.colorSpace=T.NoColorSpace;return t};
// ======== cast
function person(o={}){const{robe='#e8e0cc',skin='#e0b090',hair='#1a1410',beard=0,seed=0,robeMap,rider=0}=o;const g=G(),sk=M({color:skin}),cl=M({map:robeMap||TX.cloth(robe,6,6),roughness:.9});
 const pts=(rider?[[.27,.82],[.25,.95],[.23,1.15],[.26,1.36],[.19,1.47],[.08,1.52]]:[[.36,0],[.35,.1],[.29,.5],[.23,.9],[.24,1.15],[.26,1.36],[.19,1.47],[.08,1.52]]).map(p=>new T.Vector2(p[0],p[1]));const body=mesh(new T.LatheGeometry(pts,40),cl,[0,0,0],[0,0,0],[1,1,.8]);g.add(body);
 if(o.belt)g.add(mesh(new T.TorusGeometry(.235,.022,8,30),M({color:o.belt,metalness:o.beltM||0,roughness:.5}),[0,.95,0],[PI/2,0,0],[1,.8,1]));
 g.add(cyl(.07,.075,.14,sk,[0,1.56,0]));
 const hd=G();hd.position.y=1.82;g.add(hd);
 hd.add(sph(.24,sk,[0,0,0],[1,1.05,.88]),sph(o.ns||.045,M({color:o.nose||'#c88a6a'}),[0,-.03,.215],[1,.9,1.1]),sph(.045,sk,[-.23,-.01,0],[.5,1,.8]),sph(.045,sk,[.23,-.01,0],[.5,1,.8]));
 const hm=M({color:hair,roughness:.85});
 if(o.bald)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.5),hm,[0,-.01,-.03],[-2.0,0,0],[1.03,1.04,.98]));
 else if(hair&&!o.nohair)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.6),hm,[0,.02,-.03],[-1.05,0,0],[1.03,1.04,.98]),sph(.245,hm,[0,-.04,-.07],[1.03,.92,.82]));
 if(o.curls)for(let i=0;i<14;i++){const a=i/14*PI*2;hd.add(sph(.06,hm,[Math.sin(a)*.22,.1+.06*Math.cos(a*2),Math.cos(a)*.2-.03]))}
 if(beard==1)hd.add(sph(.2,hm,[0,-.17,.05],[1.03,.8,.82]),mesh(new T.TorusGeometry(.06,.022,8,16,PI),hm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==2)hd.add(mesh(new T.TorusGeometry(.085,.016,8,16,PI),hm,[0,-.075,.205],[0,0,PI],[1.05,.5,1]),sph(.035,hm,[0,-.24,.14],[1,1.4,.8]));
 if(beard==3)hd.add(sph(.2,hm,[0,-.2,.06],[1.0,1.15,.8]),mesh(new T.TorusGeometry(.065,.022,8,16,PI),hm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==4)hd.add(sph(.19,hm,[0,-.3,.07],[.9,1.7,.75]),mesh(new T.TorusGeometry(.065,.022,8,16,PI),hm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.08,.04,.185);const w=sph(.064,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.42]);const p=G(mesh(new T.CircleGeometry(.03,24),new T.MeshBasicMaterial({color:o.iris||'#24160e'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#fff'}),[.01,.011,.001],[0,0,0],1,{c:0}));p.position.z=.028;const lid=mesh(new T.SphereGeometry(.068,24,12,0,PI*2,0,PI/2),sk,[0,0,0],[0,0,0],[1,1.1,.48]);e.add(w,p,lid);hd.add(e);const bw=box(.09,o.bh||.022,.02,M({color:o.brow||'#1a120c'}),[s*.08,.14,.205]);hd.add(bw);return{w,p,lid,bw,s,e}});
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const aR=limb(g,cl,.075,.065,.3,.29,hR),aL=limb(g,cl,.075,.065,.3,.29,hL);
 let legs=null;if(rider){const bt=M({color:o.boot||'#2a1a10'});const lm=M({map:robeMap||TX.cloth(o.trous||robe,6,6)});const fR=G(sph(.06,bt,[0,0,.05],[1,.7,1.6])),fL=G(sph(.06,bt,[0,0,.05],[1,.7,1.6]));const lr=limb(g,lm,.09,.07,.36,.36,fR),ll=limb(g,lm,.09,.07,.36,.36,fL);lr.set(V(-.14,.92,.02),V(-.36,.32,.12),V(0,.3,1));ll.set(V(.14,.92,.02),V(.36,.32,.12),V(0,.3,1));fR.quaternion.identity();fL.quaternion.identity();legs=[lr,ll]}
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,cl,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
// Pope Leo: white tunic, red mantle, the pallium with black crosses, a staff topped with a small cross
function leo(){const p=person({robe:'#f2ecdc',skin:'#ecc0a0',hair:'#e8e4dc',beard:3,seed:.1,nose:'#d8a080',brow:'#d0ccc4',iris:'#3a2a1a',belt:'#c8a040',beltM:.6});
 const red=M({map:TX.cloth('#a8242a',5,5),side:2});p.g.add(mesh(new T.CylinderGeometry(.24,.42,1.05,36,1,true,PI*.3,PI*1.4),red,[0,.95,0],[0,0,0],[1,1,.85]),mesh(new T.TorusGeometry(.19,.06,10,28),red,[0,1.45,-.01],[PI/2,0,0],[1,.85,1]));
 const pal=M({map:tex(64,256,(x,w,h)=>{x.fillStyle='#f8f4ea';x.fillRect(0,0,w,h);x.fillStyle='#141014';for(const y of[50,150]){x.fillRect(22,y,20,52);x.fillRect(12,y+12,40,16)}})});
 p.g.add(mesh(new T.TorusGeometry(.2,.035,8,30),pal,[0,1.43,.02],[PI/2-.15,0,0],[1,.85,1]),box(.1,.62,.03,pal,[0,1.05,.25],[-.08,0,0]));
 const wd=M({color:'#d8b450',metalness:.7,roughness:.35});const staff=G(cyl(.022,.026,2.1,M({map:TX.wood('#6a4428',2)}),[0,0,0]),box(.04,.26,.04,wd,[0,1.15,0]),box(.18,.04,.04,wd,[0,1.18,0]),sph(.035,wd,[0,1.04,0]));p.g.add(staff);ink(p.g);
 p.staff=(on=1)=>{staff.visible=on;const h=p.hL.position;staff.position.set(h.x+.02,h.y+.05,h.z);staff.rotation.set(0,0,-.04)};
 p.glowH=glow('rgba(255,236,180,.9)',.9);p.g.add(p.glowH);p.glowH.visible=false;return p}
function roman(i){const p=person(i?{robe:'#3a5a3a',skin:'#e2b090',hair:'#4a3020',seed:.4,belt:'#8a6a2a',nose:'#c88a6a'}:{robe:'#efe8d4',skin:'#d8a07a',hair:'#2a1a10',beard:2,seed:.7});
 if(!i){const pur=M({color:'#5a1a4a'});p.g.add(mesh(new T.CylinderGeometry(.25,.4,1.0,30,1,true,PI*.1,PI*.7),M({map:TX.cloth('#efe8d4',5,5,(x,w,h)=>{x.fillStyle='#5a1a4a';x.fillRect(w-40,0,24,h)}),side:2}),[0,.95,0],[0,0,-.12],[1,1,.85]),box(.06,.9,.02,pur,[.12,1.0,.25],[0,0,-.35]))}
 else p.g.add(mesh(new T.CylinderGeometry(.27,.42,1.05,30,1,true,PI*.55,PI*.9),M({map:TX.cloth('#7a2a1a',4,4),side:2}),[0,.95,-.03],[0,0,0],[1,1,.85]),sph(.045,M({color:'#d8b040',metalness:.8,roughness:.3}),[.18,1.45,.13]));
 ink(p.g);return p}
// a Hun: fur-trimmed cap, a long belted coat, a bow case
function hun(i,lead){const cols=['#5a3a24','#3a3a2a','#6a2a1e','#2e3440','#5a4a2a'];const p=person({rider:1,robeMap:TX.cloth(lead?'#2a1a14':cols[i%5],5,5,(x,w,h)=>{x.fillStyle=lead?'#c8a040':'#8a6a3a';x.fillRect(w/2-6,0,12,h)}),trous:'#3a2e22',skin:['#d8a880','#cc9870','#e0b088','#c89068'][i%4],hair:'#14100c',beard:lead?2:(i%3?2:0),seed:i*.23+.2,belt:lead?'#d8b040':'#3a2a1a',beltM:lead?.7:0,brow:'#14100c',bh:lead?.03:.024,iris:'#1a120a'});
 const f=M({map:fur(lead?'#8a6a48':['#6a5038','#4a3a2a','#7a6048'][i%3])}),cap=M({color:lead?'#7a1a1a':['#3a2a2a','#4a3a20','#2a3a3a'][i%3]});
 const c=G(mesh(new T.CylinderGeometry(.16,.26,.3,24),cap,[0,.22,0]),sph(.16,cap,[0,.36,0],[1,.6,1]),mesh(new T.TorusGeometry(.245,.07,10,28),f,[0,.1,0],[PI/2,0,0]));if(lead)c.add(sph(.035,M({color:'#e0c050',metalness:.8,roughness:.3}),[0,.3,.19]));c.position.y=.02;c.rotation.x=-.08;p.hd.add(c);
 p.g.add(mesh(new T.TorusGeometry(.2,.06,10,28),f,[0,1.44,0],[PI/2,0,0],[1,.85,1]));
 if(!lead){const bc=G(box(.12,.5,.06,M({color:'#6a3a1a'}),[0,0,0]),mesh(new T.TorusGeometry(.32,.015,6,20,PI*.9),M({color:'#3a2414'}),[.05,.05,0],[0,0,1.7]));bc.position.set(-.26,1.0,-.12);bc.rotation.z=.3;p.g.add(bc)}
 ink(p.g);return p}
const horseCol=(h,c,mn)=>h.g.traverse(o=>{if(o.isMesh&&o.material.color){const k=o.material.color.getHexString();if(k=='6f6a6c')o.material.color.set(c);if(mn&&k=='cfc9c2')o.material.color.set(mn)}});
function mount(i,lead){const h=K.horse();horseCol(h,lead?'#1e1a1c':['#6a3a20','#4a2a18','#8a6a4a','#3a2a24','#a08060'][i%5],lead?'#0e0c0e':['#1a1210','#2a1a10','#e0d8c8'][i%3]);const r=hun(i,lead);r.g.position.set(-.05,.5,0);r.g.rotation.y=PI/2;h.b.add(r.g);h.r=r;r.arms([-.16,1.2,.42],[.16,1.2,.42]);return h}
// the apostles of the legend: robes that give their own light, drawn swords
function apostle(paul){const gold=M({color:'#fff4d0',emissive:'#ffd080',emissiveIntensity:.55,map:TX.cloth(paul?'#f0dcc0':'#f6ecd0',6,6)});
 const p=person({robeMap:gold.map,skin:'#f0c8a0',hair:paul?'#2a1a10':'#e8e4e0',beard:paul?4:3,bald:paul,curls:!paul,nohair:1,seed:paul?.5:.8,brow:paul?'#2a1a10':'#d8d4cc',nose:'#e0a888'});
 p.body.material=gold;p.cl.emissive=new T.Color('#c89048');p.cl.emissiveIntensity=.5;
 const cloak=M({map:TX.cloth(paul?'#b0302a':'#d8a830',4,4),emissive:paul?'#601010':'#806010',emissiveIntensity:.5,side:2});p.g.add(mesh(new T.CylinderGeometry(.26,.44,1.1,30,1,true,PI*.3,PI*1.4),cloak,[0,.92,-.02],[0,0,0],[1,1,.85]));
 if(!paul){const km=M({color:'#f0c040',metalness:.8,roughness:.25,emissive:'#604010'});for(const s of[-1,1])p.g.add(mesh(new T.TorusGeometry(.04,.012,6,14),km,[.1*s,.8,.27],[0,0,0]),box(.02,.18,.02,km,[.1*s,.68,.27]),box(.06,.03,.02,km,[.1*s+.02,.6,.27]))}
 const sw=G(box(.06,1.15,.014,M({color:'#f0f4ff',metalness:.9,roughness:.15,emissive:'#a0b0d0',emissiveIntensity:.6}),[0,.66,0]),box(.3,.045,.06,M({color:'#d8b040',metalness:.8,roughness:.3}),[0,.06,0]),cyl(.025,.025,.18,M({color:'#5a3a1a'}),[0,-.05,0]));p.g.add(sw);p.sw=sw;
 const halo=mesh(new T.RingGeometry(.3,.36,40),new T.MeshBasicMaterial({color:'#ffe8a0',transparent:true,opacity:.9,side:2,toneMapped:false,blending:T.AdditiveBlending,depthWrite:false}),[0,.05,-.22],[0,0,0],1,{c:0,r:0});p.hd.add(halo);
 ink(p.g);p.aura=glow('rgba(255,220,150,.75)',4.2);p.aura.position.y=1.4;p.g.add(p.aura);
 p.hold=(k=1)=>{p.arms([lerp(-.3,-.5,k),lerp(.9,2.1,k),lerp(.2,.2,k)],[.3,.9,.15]);const h=p.hR.position;sw.position.set(h.x,h.y+.04,h.z);sw.rotation.set(lerp(.6,-.15,k),0,lerp(0,.6,k))};p.hold(1);return p}
// standard: a pole with a crossbar and hanging horsetails
function standard(i){const g=G(cyl(.03,.035,3.2,M({map:TX.wood('#4a3020',1)}),[0,1.6,0]),box(.7,.05,.05,M({color:'#c8a040',metalness:.7,roughness:.35}),[0,3.0,0]),sph(.08,M({color:'#c8a040',metalness:.7,roughness:.35}),[0,3.25,0]));const tm=M({color:['#1a1410','#e8e0d0','#7a2a1a'][i%3]});g.tails=[-.3,0,.3].map(x=>{const t=G(mesh(new T.ConeGeometry(.07,.8,7),tm,[0,-.4,0],[PI,0,0]));t.position.set(x,2.97,0);g.add(t);return t});return ink(g)}
function yurt(i){const g=G(),fm=M({map:felt(['#d8ccb0','#c8b898','#e0d4bc'][i%3],['#8a2a1e','#2a4a6a','#6a4a1a'][i%3])});g.add(cyl(1.25,1.25,1.1,fm,[0,.55,0],[0,0,0],{n:32}),mesh(new T.ConeGeometry(1.4,.8,32),M({map:felt('#cfc2a4','#8a2a1e')}),[0,1.5,0]),cyl(.15,.18,.15,M({color:'#3a2a1a'}),[0,1.92,0]),box(.6,.8,.05,M({color:'#2a1a12'}),[0,.4,1.23]));return ink(g)}
function fire(){const g=G();for(let i=0;i<5;i++)g.add(cyl(.04,.05,.6,M({color:'#3a2414'}),[0,.1,0],[PI/2-.3,i*1.2,0]));const f=mesh(new T.ConeGeometry(.22,.6,10),new T.MeshBasicMaterial({color:'#ffb040',toneMapped:false}),[0,.35,0],[0,0,0],1,{c:0});g.add(f);const gl=glow('rgba(255,150,60,.9)',2.2);gl.position.y=.4;g.add(gl);g.tick=t=>{f.scale.set(1,1+.2*Math.sin(t*13+g.id),1);gl.material.opacity=.8+.15*Math.sin(t*9+g.id)};return g}
function dust(n=40){const ms=[...Array(n)].map((_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft('rgba(200,170,130,1)'),transparent:true,depthWrite:false,opacity:0}));return m});const g=G(...ms);g.ms=ms;return g}
// ======== SETS
const S={};
const hf=(x,z)=>{const d=Math.abs(z),ford=ss(3,1,Math.abs(x));const bank=ss(1.0,2.2,d);return lerp(lerp(-.95,-.5,ford),0,bank)+.12*Math.sin(x*.35+z*.21)*bank+.06*Math.sin(x*1.3-z*.9)*bank};
const at=(x,z)=>V(x,hf(x,z),z);
const WL=-.3;// water level
const LEO=at(.2,2.3),ATT=V(-.15,0,-1.45);
const LINE=[...Array(11)].map((_,i)=>V((i-5)*1.55+(rnd(i)-.5)*.4,0,-3.6-rnd(i+.4)*.9-Math.abs(i-5)*.12));
S.plain=(mode='dusk')=>{const s=new T.Scene();const leg=mode=='legend',night=mode=='night';
 const skc=leg?['#6a4a20','#f0b050','#fff0c0']:night?['#04060e','#141a30','#3a2a3a']:['#2a2048','#b85a4a','#ffb868'];
 s.fog=new T.FogExp2(leg?'#e8b878':night?'#101420':'#b8786a',leg?.022:night?.03:.024);
 const mk=()=>K.sky(...skc,{stars:night?600:leg?0:60,moon:night?[-30,26,-60,2.6]:null});const sk=mk();s.add(sk);
 const pm=new T.PMREMGenerator(R),envS=new T.Scene();envS.add(K.sky(...skc,{stars:0}));const env=pm.fromScene(envS,.02).texture;
 // the low sun
 if(!night){const sun=glow(leg?'rgba(255,250,220,1)':'rgba(255,210,150,1)',leg?60:34);sun.position.set(14,leg?14:6,-80);s.add(sun);const disc=mesh(new T.CircleGeometry(3.2,40),new T.MeshBasicMaterial({color:leg?'#fffbe8':'#ffe0a8',fog:false,toneMapped:false}),[14,leg?14:6,-82],[0,0,0],1,{c:0,r:0});s.add(disc)}
 const mc=leg?['#a8784a','#c89a60']:night?['#0a0c16','#121624']:['#5a3a4a','#7a4a4a'];s.add(K.mountains(-70,18,mc[0],7,260),K.mountains(-50,8,mc[1],21,200));const back=K.mountains(-60,6,mc[1],33,240);back.rotation.y=PI;s.add(back);
 s.add(K.ground(140,260,M({map:grass(50)}),hf));
 const wn=waterN(30);s.add(mesh(new T.PlaneGeometry(160,4.6,1,1),new T.MeshStandardMaterial({color:night?'#0a1018':'#2a3038',roughness:.05,metalness:.6,envMap:env,envMapIntensity:.9,normalMap:wn,normalScale:new T.Vector2(.12,.12)}),[0,WL,0],[-PI/2,0,0],1,{c:0}));s.wn=wn;
 // ford stones
 for(let i=0;i<14;i++){const r=mesh(new T.DodecahedronGeometry(.18+rnd(i)*.15,0),M({color:'#7a7268'}),[(rnd(i+.2)-.5)*3,WL-.05,(rnd(i+.5)-.5)*3],[rnd(i)*3,rnd(i+.4)*3,0],[1,.5,1]);s.add(r)}
 // reeds along the banks
 K.tufts(s,300,hf,i=>{const x=(rnd(i)-.5)*40;if(Math.abs(x)<2.2)return[x+6,(i%2?1:-1)*(1.4+rnd(i+.3)*.6)];return[x,(i%2?1:-1)*(1.3+rnd(i+.3)*.7)]},leg?'#b8a050':'#6a7a3a');
 K.tufts(s,200,hf,i=>[(rnd(i+3)-.5)*40,(i%2?1:-1)*(3+rnd(i+.7)*12)],leg?'#c8a860':'#8a7a40');
 // poplars and cypresses on the near bank
 for(let i=0;i<26;i++){const x=(rnd(i+7)-.5)*70,z=6+rnd(i+.1)*20;if(Math.abs(x)<5)continue;const t=G(cyl(.08,.12,1,M({color:'#3a2a1e'}),[0,.5,0]),mesh(new T.ConeGeometry(.6,4.5,10),M({color:leg?'#6a6a2a':night?'#141a14':'#2a3a20'}),[0,2.8,0],[0,0,0],[1,1,1]));t.position.set(x,hf(x,z),z);t.scale.setScalar(.8+rnd(i)*.6);s.add(ink(t))}
 // the camp across the river
 s.yurts=[];for(let i=0;i<34;i++){const x=(rnd(i+11)-.5)*56,z=-8-rnd(i+.3)*26;if(Math.abs(x)<3&&z>-11)continue;const y=yurt(i);y.position.set(x,hf(x,z),z);y.rotation.y=rnd(i)*6;y.scale.setScalar(.8+rnd(i+.6)*.4);s.add(y);s.yurts.push(y)}
 s.fires=[];for(let i=0;i<8;i++){const f=fire();const x=(rnd(i+21)-.5)*30,z=-9-rnd(i+.7)*14;f.position.set(x,hf(x,z),z);s.add(f);s.fires.push(f)}
 const fl=new T.PointLight('#ff9040',night?14:6,22,1.4);fl.position.set(-3,2,-11);s.add(fl);
 s.stds=[0,1,2,3,4].map(i=>{const q=standard(i);s.add(q);return q});
 // a far host: thousands of riders as dark shapes
 {const n=620,gH=new T.BoxGeometry(1.4,.8,.45),gR=new T.CapsuleGeometry(.18,.5,3,6),mH=new T.MeshStandardMaterial({color:night?'#0a0a10':'#2a1e1a',roughness:1}),iH=new T.InstancedMesh(gH,mH,n),iR=new T.InstancedMesh(gR,mH,n),o=new T.Object3D();s.host=[];for(let i=0;i<n;i++){const x=(rnd(i+.13)-.5)*90,z=-24-rnd(i+.77)*30;s.host.push([x,z,rnd(i+.5)*6]);o.position.set(x,hf(x,z)+1.0,z);o.rotation.set(0,PI/2+(rnd(i)-.5)*.4,0);o.scale.setScalar(.85);o.updateMatrix();iH.setMatrixAt(i,o.matrix);o.position.y+=.85;o.updateMatrix();iR.setMatrixAt(i,o.matrix)}s.iH=iH;s.iR=iR;s.hostObj=o}
 // the burning city on the horizon
 s.burn=G();s.burn.position.set(-46,0,-70);s.add(s.burn);if(!leg){s.burn.add(glow('rgba(255,120,40,1)',30));for(let i=0;i<6;i++){const b=box(2+rnd(i)*3,2+rnd(i+.2)*4,2,new T.MeshBasicMaterial({color:'#140a08',fog:false}),[(i-3)*3,1.5,0]);s.burn.add(b)}s.smoke=[...Array(22)].map((_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft('rgba(80,56,50,1)'),transparent:true,depthWrite:false,fog:false,opacity:.5}));s.burn.add(m);return m});s.flames=[...Array(8)].map((_,i)=>{const f=glow('rgba(255,140,40,1)',5);s.burn.add(f);return f})}
 // lights
 s.add(new T.HemisphereLight(leg?'#ffe8b0':night?'#3a4a78':'#e0a0a0',leg?'#6a4a20':night?'#0a0a12':'#3a2a2a',leg?1.6:night?.7:1.05));
 s.sun=dirL(s,leg?[6,14,-16]:night?[-8,10,-12]:[9,5,-14],leg?2.6:night?1.1:2.4,leg?'#fff0c8':night?'#a8b8ff':'#ffb880',14,[0,0,0]);
 s.fill=new T.DirectionalLight(leg?'#ffe0a0':night?'#4a5a90':'#a080c0',leg?.8:.5);s.fill.position.set(-4,5,12);s.fill.intensity*=2.2;s.add(s.fill);
 // cast
 s.leo=leo();s.add(s.leo.g);s.rom=[roman(0),roman(1)];s.rom.forEach(r=>s.add(r.g));
 s.att=mount(0,1);s.add(s.att.g);s.riders=LINE.map((p,i)=>{const h=mount(i+1);s.add(h.g);return h});
 s.dust=dust(50);s.add(s.dust);
 if(leg){s.ap=[apostle(0),apostle(1)];s.ap.forEach(a=>s.add(a.g));s.flare=glow('rgba(255,240,200,1)',1);s.add(s.flare)}
 s.tick=t=>{sk.tick(t);wn.offset.set(t*.03,t*.008);s.fires.forEach(f=>f.tick(t));fl.intensity=(night?14:6)*(1+.1*Math.sin(t*11));s.stds.forEach((q,i)=>q.tails.forEach((tl,k)=>tl.rotation.z=.12*Math.sin(t*2+i+k)));
  if(s.smoke)s.smoke.forEach((m,i)=>{const a=((t*.12+rnd(i))%1);m.position.set((rnd(i+.3)-.5)*8+a*14,2+a*34,0);m.scale.setScalar(5+a*22);m.material.opacity=.42*(1-a)*ss(0,.1,a)});if(s.flames)s.flames.forEach((f,i)=>{f.position.set((i-4)*2.5,1+rnd(i)*2,1);f.material.opacity=.6+.4*Math.sin(t*(5+i)+i)})};
 return s};
// Rome: walls and a gate at night (or dawn for the ending)
S.rome=(mode='night')=>{const s=new T.Scene(),dawn=mode=='dawn';const skc=dawn?['#3a4a7a','#e8907a','#ffd8a0']:['#03050e','#0e1a36','#2a3050'];
 s.fog=new T.FogExp2(dawn?'#d8a090':'#0c1424',dawn?.02:.03);const sk=K.sky(...skc,{stars:dawn?20:700,moon:dawn?null:[20,30,-60,2.8]});s.add(sk);
 if(dawn){const sg=glow('rgba(255,220,170,1)',40);sg.position.set(-20,4,-90);s.add(sg)}
 s.add(K.mountains(-80,10,dawn?'#8a6a7a':'#0a0e1a',5,260));
 const rd=mesh(new T.PlaneGeometry(3.4,60),M({map:roadT(2,18)}),[0,.01,6],[-PI/2,0,0],1,{c:0});s.add(rd);
 s.add(K.ground(140,120,M({map:grass(50),color:dawn?'#d8c0a0':'#8090a0'}),(x,z)=>Math.abs(x)<2?0:.05*Math.sin(x*.5+z*.3)*ss(2,4,Math.abs(x))));
 // the wall: brick with stone bands, battlements, two towers and the arch
 const bm=M({map:brick(10,2)}),sm=M({map:stoneT('#c8b898',3,1)}),WZ=-6;
 for(const sd of[-1,1]){s.add(box(40,5,1.6,bm,[sd*22.2,2.5,WZ]),box(40,.3,1.8,sm,[sd*22.2,5.1,WZ]));for(let i=0;i<26;i++)s.add(box(.7,.7,.4,bm,[sd*(3.4+i*1.5),5.6,WZ+.6]));const tw=G(cyl(1.6,1.7,7,bm,[0,3.5,0],[0,0,0],{n:24}),cyl(1.75,1.75,.3,sm,[0,7.1,0],[0,0,0],{n:24}));for(let i=0;i<10;i++){const a=i/10*PI*2;tw.add(box(.6,.6,.35,bm,[Math.sin(a)*1.6,7.55,Math.cos(a)*1.6],[0,a,0]))}for(const y of[3,5])tw.add(box(.25,.6,.1,new T.MeshBasicMaterial({color:'#ffb060'}),[0,y,1.65]));tw.position.set(sd*2.9,0,WZ+.3);s.add(ink(tw))}
 const arch=G(box(3.0,1.6,1.6,bm,[0,5.0-.4,0]),mesh(new T.TorusGeometry(1.1,.18,8,24,PI),sm,[0,3.2,.82]));arch.position.z=WZ;s.add(ink(arch));
 // gate doors (hinged at the sides) and the warm light behind them
 s.doors=[-1,1].map(sd=>{const d=G(box(1.1,3.4,.12,M({map:TX.wood('#5a3420',4)}),[-sd*.55,1.7,0]));for(const y of[.6,1.7,2.8])d.add(box(1.1,.1,.15,M({color:'#2a2420',metalness:.6,roughness:.5}),[-sd*.55,y,.03]));d.position.set(sd*1.1,0,WZ+.4);s.add(ink(d));return d});
 s.add(mesh(new T.PlaneGeometry(2.2,3.6),new T.MeshBasicMaterial({color:'#ffb868',toneMapped:false}),[0,1.8,WZ-2.6],[0,0,0],1,{c:0,r:0}));
 s.gl=new T.SpotLight('#ffb060',0,22,.7,.6,1.4);s.gl.position.set(0,2.4,WZ-2.2);s.gl.target.position.set(0,0,2);s.gl.castShadow=true;s.gl.shadow.mapSize.set(1024,1024);s.add(s.gl,s.gl.target);
 // the city behind: roofs, a dome, a basilica front
 const rf=M({color:'#a8502e',roughness:.8});const wl=M({map:stoneT(dawn?'#e0c8a8':'#a89880',1,1)});
 for(let i=0;i<30;i++){const x=(rnd(i+5)-.5)*46,z=WZ-4-rnd(i+.4)*20;if(Math.abs(x)<4&&z>WZ-8)continue;const w=2+rnd(i)*3,h=3+rnd(i+.2)*6;const b=G(box(w,h,w*.8,wl,[0,h/2,0]),mesh(new T.ConeGeometry(w*.75,1.2,4),rf,[0,h+.6,0],[0,PI/4,0],[1,1,.8]));for(let k=0;k<3;k++)b.add(box(.3,.5,.05,new T.MeshBasicMaterial({color:dawn?'#3a2a2a':(rnd(i*3+k)>.4?'#ffb860':'#1a1418')}),[(k-1)*w*.28,h*.6,w*.4+.01]));b.position.set(x,0,z);s.add(b)}
 const dome=G(cyl(4,4,4,wl,[0,2,0]),mesh(new T.SphereGeometry(3.8,32,16,0,PI*2,0,PI/2),M({color:dawn?'#b8a898':'#6a6a78'}),[0,4,0]));dome.position.set(-9,0,WZ-16);s.add(ink(dome));
 const bas=G(box(6,5,10,wl,[0,2.5,0]),mesh(new T.CylinderGeometry(.01,4.4,1.6,4,1),rf,[0,5.8,0],[0,PI/4,0],[1,1,2.1]));for(let i=0;i<6;i++)bas.add(cyl(.18,.2,4.4,M({color:'#e8e0d0'}),[-2.5+i,2.2,5.3]));bas.position.set(9,0,WZ-12);s.add(ink(bas));
 for(let i=0;i<16;i++){const x=(i%2?1:-1)*(3.5+rnd(i)*14),z=WZ+2+rnd(i+.3)*20;if(Math.abs(x)<3)continue;const t=G(cyl(.08,.1,.6,M({color:'#3a2a1e'}),[0,.3,0]),mesh(new T.ConeGeometry(.45,4.2,10),M({color:dawn?'#2a3a24':'#0e1812'}),[0,2.4,0]));t.position.set(x,0,z);s.add(ink(t))}
 // torches on the gate
 s.tor=[-1,1].map(sd=>{const g=G(cyl(.04,.05,.6,M({color:'#3a2a1a'}),[0,0,0]),mesh(new T.ConeGeometry(.1,.3,8),new T.MeshBasicMaterial({color:'#ffc060',toneMapped:false}),[0,.4,0],[0,0,0],1,{c:0}));const gw=glow('rgba(255,160,70,.95)',1.8);gw.position.y=.4;g.add(gw);const l=new T.PointLight('#ff9a48',dawn?1.5:7,14,1.5);l.position.set(0,.6,.3);g.add(l);g.position.set(sd*1.85,3.0,WZ+1.25);g.rotation.z=-sd*.25;s.add(g);g.l=l;g.gw=gw;return g});
 s.add(new T.HemisphereLight(dawn?'#ffd8c0':'#5a6088',dawn?'#5a4a4a':'#201818',dawn?1.3:.8));const ff=new T.DirectionalLight(dawn?'#ffd0b0':'#d8c0c8',dawn?.9:1.0);ff.position.set(3,5,12);s.add(ff);s.moon=dirL(s,dawn?[-12,6,-30]:[10,12,-8],dawn?2.2:1.3,dawn?'#ffc8a0':'#a8c0ff',14,[0,0,0]);
 s.leo=leo();s.add(s.leo.g);s.rom=[roman(0),roman(1)];s.rom.forEach(r=>s.add(r.g));
 s.tick=t=>{sk.tick(t);s.tor.forEach((q,i)=>{const k=1+.12*Math.sin(t*12+i*3)+.06*Math.sin(t*27+i);q.l.intensity=(dawn?1.5:7)*k;q.gw.material.opacity=.85*k})};return s};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
// ======== SCENES
const sc=[];let cache={};const get=k=>cache[k]||(cache[k]=k=='rome'?S.rome():k=='dawn'?S.rome('dawn'):S.plain(k));
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
// plain: everyone in place
function base(s,t,{party=1}={}){s.tick(t);const l=s.leo;l.g.visible=!!party;l.g.position.copy(LEO);l.g.rotation.set(0,PI,0);l.hd.rotation.set(0,0,0);l.arms([-.3,.85,.15],[.3,1.0,.2]);l.staff();l.face(t,{open:.8});l.glowH.visible=false;
 s.rom.forEach((r,i)=>{r.g.visible=!!party;r.g.position.copy(at(i?1.5:-1.2,3.2+i*.2));r.g.rotation.set(0,PI+(i?.2:-.2),0);r.hd.rotation.set(0,0,0);r.arms([-.3,.8,.1],[.3,.8,.1]);r.face(t,{open:.85})});
 const a=s.att;a.g.visible=true;a.g.position.set(ATT.x,hf(ATT.x,ATT.z),ATT.z);a.g.rotation.set(0,-PI/2,0);a.pose(t,0);a.r.face(t,{open:.75,stern:.6});a.r.hd.rotation.set(0,0,0);a.r.arms([-.16,1.2,.42],[.16,1.2,.42]);
 s.riders.forEach((h,i)=>{const p=LINE[i];h.g.visible=true;h.g.position.set(p.x,hf(p.x,p.z),p.z);h.g.rotation.set(0,-PI/2+(rnd(i)-.5)*.3,0);h.pose(t+i,0);h.r.face(t+i,{open:.8,stern:.3});h.r.hd.rotation.set(0,0,0)});
 [[-4,-5.4],[4.6,-5.6],[-9.5,-5],[10,-5.2],[0,-6.4]].forEach(([x,z],i)=>s.stds[i].position.set(x,hf(x,z),z));
 s.dust.ms.forEach(m=>m.material.opacity=0);s.yurts.forEach(y=>y.visible=true);if(s.ap){s.ap.forEach(a=>a.g.visible=false);s.flare.visible=false}}
const kickDust=(s,t,pts,k=1)=>{s.dust.ms.forEach((m,i)=>{const p=pts[i%pts.length];if(!p){m.material.opacity=0;return}const a=((t*.9+rnd(i))%1);m.position.set(p.x-a*2*(p.dx||0)+(rnd(i+.2)-.5)*.8,.3+a*1.2,p.z-a*2*(p.dz||1)+(rnd(i+.4)-.5)*.6);m.scale.setScalar(1+a*2.5);m.material.opacity=.38*k*(1-a)*ss(0,.15,a)})};
const gallop=(h,t,p,ry,sp=1)=>{h.g.position.set(p.x,hf(p.x,p.z),p.z);h.g.rotation.set(0,ry,0);h.pose(t,sp);const w=Math.sin(t*9);h.r.arms([-.16,1.18+.04*w,.45],[.16,1.18+.04*w,.45]);h.r.hd.rotation.set(.1*w*sp,0,0)};
// rome: everyone in place
function rbase(s,t){s.tick(t);s.doors.forEach((d,i)=>d.rotation.y=0);s.gl.intensity=0;const l=s.leo;l.g.visible=true;l.g.position.set(0,0,-3);l.g.rotation.set(0,0,0);l.hd.rotation.set(0,0,0);l.arms([-.3,.85,.15],[.3,1.0,.2]);l.staff();l.face(t,{open:.8});l.glowH.visible=false;s.rom.forEach((r,i)=>{r.g.visible=true;r.g.position.set(i?1.0:-1.0,0,-3.6);r.g.rotation.set(0,0,0);r.hd.rotation.set(0,0,0);r.arms([-.3,.8,.1],[.3,.8,.1]);r.face(t,{open:.85})})}
const openGate=(s,k)=>{s.doors.forEach((d,i)=>d.rotation.y=(i?-1:1)*k*1.5);s.gl.intensity=lerp(0,26,k)};
// 0 hook: the horde gallops across the plain toward us, Attila in front
add(0,P(0,2).s-.15,'dusk',(s,t,u)=>{base(s,t,{party:0});const z=lerp(-15,-6.2,u);gallop(s.att,t,V(.3,0,z),-PI/2);const pts=[];s.riders.forEach((h,i)=>{const p=V((i-5)*1.4,0,z-1.8-Math.abs(i-5)*.7-rnd(i)*.6);gallop(h,t+i*.37,p,-PI/2);pts.push({x:p.x,z:p.z-.8,dz:-1})});pts.push({x:.3,z:z-.8,dz:-1});kickDust(s,t,pts,1);s.yurts.forEach(y=>y.visible=y.position.z<-14);s.stds.forEach(q=>q.visible=false);const c=sh(t,.03);look([1.5+c[0],.8+c[1],z+lerp(6,4.2,u)],[0,1.9,z-1.5],42)});
// 1 Rome sent out an old man: Leo alone on the road before the gate
add(P(0,2).s-.15,st(1),'rome',(s,t,u)=>{rbase(s,t);s.rom.forEach(r=>r.g.visible=false);const l=s.leo;l.g.position.set(0,0,lerp(.5,1.0,u));l.g.position.y+=walk(l,t,3);l.staff();l.face(t,{open:.85,ly:.1});look([lerp(.9,.6,u),lerp(1.2,1.4,u),lerp(5.2,4.4,u)],[0,1.7,l.g.position.z-.5],34)});
// 2 Italy, 452: the plain at sunset from above (title card)
add(st(1),st(2),'dusk',(s,t,u)=>{base(s,t,{party:0});look([lerp(2.5,1.5,u),lerp(9,7.5,u),lerp(15,12,u)],[-6,0,-12],44)});
// 3 the riders sweep past, a burning city on the horizon
add(st(2),P(2,2).s-.15,'dusk',(s,t,u)=>{base(s,t,{party:0});s.att.g.visible=false;const pts=[];s.riders.forEach((h,i)=>{const x=lerp(14,-12,((u*1.0+i*.11)%1.3)),z=-5-(i%4)*1.5;gallop(h,t+i*.41,V(x,0,z),PI);pts.push({x:x+.8,z,dx:-1,dz:0})});kickDust(s,t,pts,.8);s.stds.forEach(q=>q.visible=false);look([2.6,1.1,1.2],[-6,2.2,-14],40)});
// 4 Attila on his black horse, the city burning behind him
add(P(2,2).s-.15,st(3),'dusk',(s,t,u)=>{base(s,t,{party:0});const a=s.att;a.g.position.set(-2,hf(-2,-5),-5);a.g.rotation.set(0,-PI/2-.5,0);a.pose(t,0);a.r.face(t,{open:.85,stern:1,lx:.2});a.r.hd.rotation.set(-.05,.25,0);s.yurts.forEach(y=>y.visible=y.position.distanceTo(a.g.position)>4);const[c,h]=front(a.r,lerp(2.6,2.1,u),.7,-.05);look(c,h,lerp(32,28,u))});
// 5 Rome at night: no army on the walls
add(st(3),P(3,2).s-.15,'rome',(s,t,u)=>{rbase(s,t);s.leo.g.visible=false;s.rom.forEach(r=>r.g.visible=false);look([lerp(-6,-3,u),lerp(2,4.5,u),lerp(10,6,u)],[0,4.2,-6],44)});
// 6 the gate opens; three figures come out
add(P(3,2).s-.15,st(4),'rome',(s,t,u)=>{rbase(s,t);const k=ss(GATE-.4,GATE+1.2,t);openGate(s,k);const w=ss(GATE+.6,st(4)+.5,t);[s.leo,...s.rom].forEach((p,i)=>{p.g.position.z=lerp(-7.4,-4.4,w)-(i?.6:0);p.g.position.y+=walk(p,t+i);});s.leo.staff();look([.4,1.6,lerp(4.6,4.0,u)],[0,2.0,-6],40)});
// 7 two Roman officials
add(st(4),P(4,1).s-.15,'rome',(s,t,u)=>{rbase(s,t);openGate(s,1);const z=lerp(-3.2,-2.6,u);[s.leo,...s.rom].forEach((p,i)=>{p.g.position.z=z+2.6-(i?.7:0);p.g.position.y+=walk(p,t+i);p.face(t+i,{open:.85,ly:.05})});s.leo.g.visible=false;s.leo.staff();s.rom.forEach((r,i)=>r.g.position.x=i?.5:-.5);s.rom[0].face(t,{open:.8,lx:.4});s.rom[1].face(t,{open:.8,lx:-.4});look([lerp(-.6,-.3,u),1.9,z+6.2],[0,1.65,z+1.9],34)});
// 8 and at their head, Leo
add(P(4,1).s-.15,st(5),'rome',(s,t,u)=>{rbase(s,t);openGate(s,1);const z=lerp(.2,.7,u);[s.leo,...s.rom].forEach((p,i)=>{p.g.position.z=z-(i?.7:0);p.g.position.y+=walk(p,t+i,4,.12)});s.leo.staff();const k=ss(P(4,2).s-.3,P(4,3).e,t);s.leo.face(t,{open:.85,ly:.1,smile:.1});look([lerp(.6,.35,k),lerp(1.8,1.92,k),z+lerp(4.4,2.6,k)],[0,1.7,z],lerp(38,30,k))});
// 9 no sword, no soldiers
add(st(5),P(5,2).s-.15,'rome',(s,t,u)=>{rbase(s,t);openGate(s,1);s.leo.g.position.z=1.0;s.rom.forEach((r,i)=>r.g.position.z=.2);const l=s.leo;if(t<P(5,1).s-.1){const k=ss(st(5),P(5,0).e,t);l.arms([lerp(-.3,-.42,k),lerp(.85,1.05,k),lerp(.15,.45,k)],[.3,1.0,.2]);l.staff();l.face(t,{open:.85,ly:-.3,lx:-.3});look([-.4,1.5,3.9],[-.1,1.4,1.0],32)}else{l.face(t,{open:.85});look([lerp(-3,-4,u),lerp(6,7,u),lerp(11,13,u)],[0,.8,.6],34)}});
// 10 only his vestments, and his faith
add(P(5,2).s-.15,st(6),'rome',(s,t,u)=>{rbase(s,t);openGate(s,1);const l=s.leo;l.g.position.z=1.0;s.rom.forEach(r=>r.g.position.z=.2);const k=ss(P(5,3).s-.2,P(5,3).e,t);l.face(t,{open:lerp(.8,.95,k),ly:lerp(0,1,k),awe:.2*k,smile:.15});l.hd.rotation.set(-.25*k,0,0);l.arms([-.25,lerp(.85,1.25,k),lerp(.15,.3,k)],[.3,1.0,.2]);l.staff();l.glowH.visible=k>0;l.glowH.position.set(0,1.35,.3);l.glowH.material.opacity=.7*k;if(t<P(5,3).s-.2)look([1.2,1.55,2.6],[0,1.3,1.0],30);else look([.4,lerp(1.5,1.6,k),lerp(4.0,3.4,k)],[0,1.85,1.0],lerp(34,30,k))});
// 11 they find the Huns by the Mincio
add(st(6),st(7),'dusk',(s,t,u)=>{base(s,t);const z=lerp(6.5,3.6,u);[s.leo,...s.rom].forEach((p,i)=>{const q=at([.2,-1.1,1.4][i],z+(i?.7:0));p.g.position.copy(q);p.g.position.y+=walk(p,t+i,3.6)});s.leo.staff();look([lerp(2.4,2.0,u),3.4,z+5.0],[0,1.0,-6],40)});
// 12 thousands of horsemen watch the old man come
add(st(7),st(8),'dusk',(s,t,u)=>{base(s,t);s.riders.forEach((h,i)=>{h.r.hd.rotation.set(0,(LINE[i].x-LEO.x)*.04,0);h.r.face(t+i,{open:.95,lx:.3,awe:.3})});const x=lerp(5.6,2.2,u);look([x,1.7,.6],[x-2.2,2.3,-4.0],28)});
// 13 what was said was never written down: the two face each other
add(st(8),st(9),'dusk',(s,t,u)=>{base(s,t);s.rom.forEach(r=>r.g.visible=false);s.leo.face(t,{open:.8,lx:0,stern:.3});s.att.r.face(t,{open:.7,stern:.8});const c=sh(t,.01);look([ATT.x-.9+c[0],2.9+c[1],ATT.z-lerp(1.9,1.5,u)],[LEO.x,LEO.y+1.4,LEO.z],34)});
// 14 Prosper of Aquitaine: wide, high, the sun going down
add(st(9),P(9,2).s-.15,'dusk',(s,t,u)=>{base(s,t);look([lerp(-6,-7,u),lerp(8,9.5,u),lerp(9,10,u)],[0,.4,-1],36)});
// 15 Attila is struck; reverse on Leo
add(P(9,2).s-.15,P(9,4).s-.15,'dusk',(s,t,u)=>{base(s,t);const a=s.att,k=ss(P(9,2).s,P(9,2).e,t);a.r.face(t,{open:lerp(.7,1,k),stern:lerp(.9,0,k),awe:.7*k,fear:.15*k});a.r.hd.rotation.set(-.05,0,0);if(t<P(9,3).s-.1){a.g.updateMatrixWorld(true);const h=a.r.hd.getWorldPosition(V());look([h.x+.35,h.y-.05,h.z+1.25],[h.x,h.y,h.z],30)}else{const l=s.leo;l.face(t,{open:.85,smile:.1});l.arms([-.28,1.05,.35],[.3,1.0,.2]);l.staff();const[c,h]=front(l,3.2,.6,-.1);look(c,h,32)}});
// 16 he orders his army to end the war
add(P(9,4).s-.15,st(10),'dusk',(s,t,u)=>{base(s,t);const a=s.att,k=ss(RAISE,RAISE+.7,t);a.r.arms([-.16,1.2,.42],[lerp(.16,.6,k),lerp(1.2,2.3,k),lerp(.42,.35,k)]);a.r.face(t,{open:.9,stern:.5,mouth:.5*k*Math.abs(Math.sin(t*7))});a.r.hd.rotation.set(-.1,0,0);s.riders.forEach((h,i)=>{const q=ss(RAISE+.6+rnd(i)*.4,RAISE+1.8+rnd(i)*.4,t);h.g.rotation.y=-PI/2+q*PI*.9})
 ;look([1.9,2.1,1.0],[ATT.x,2.3,ATT.z],36)});
// 17 he promises peace and rides away beyond the Danube
add(st(10),st(11),'dusk',(s,t,u)=>{base(s,t);s.rom.forEach(r=>r.g.visible=false);const k=ss(TURN,TURN+1.2,t),g=Math.max(0,t-TURN-.6);const pts=[];const ap=V(ATT.x,0,ATT.z-g*2.4);gallop(s.att,t,ap,lerp(-PI/2,PI/2,k),ss(TURN,TURN+1,t)*.8);pts.push({x:ap.x,z:ap.z+.8,dz:1});s.riders.forEach((h,i)=>{const p=V(LINE[i].x,0,LINE[i].z-Math.max(0,t-st(10)-rnd(i))*2.2);gallop(h,t+i,p,PI/2,.8);pts.push({x:p.x,z:p.z+.8,dz:1})});kickDust(s,t,pts,.9);s.leo.face(t,{open:.85,smile:.15});look([LEO.x+.7,LEO.y+2.1,LEO.z+1.6],[-.4,1.4,-5],40)});
// 18 a legend: the sky turns to gold, Attila looks up
add(st(11),st(12),'legend',(s,t,u)=>{base(s,t);s.rom.forEach(r=>r.g.visible=false);const a=s.att,k=ss(P(11,2).s,P(11,2).e,t);a.r.face(t,{open:1,awe:.4+.5*k,fear:.3*k,ly:.6});a.r.hd.rotation.set(-.2*k,0,0);a.g.updateMatrixWorld(true);const h=a.r.hd.getWorldPosition(V());const[c]=front(a.r,lerp(2.6,2.1,u),.4,-.5);look(c,[h.x,h.y+.15,h.z],32)});
// 19 two men in bishops' robes at Leo's side, swords drawn above his head
const apPlace=(s,t,k)=>{s.ap.forEach((a,i)=>{a.g.visible=k>.35;const sd=i?1:-1;a.g.position.set(LEO.x+sd*.95,LEO.y+.4+.06*Math.sin(t*1.3+i),LEO.z+.6);a.g.rotation.set(0,PI-sd*.25,0);a.g.scale.set(i?-1.35:1.35,1.35,1.35);a.face(t,{open:.85,stern:.6});a.hold(ss(REVEAL+.3,REVEAL+1.4,t));a.aura.material.opacity=.55+.1*Math.sin(t*2+i)});s.flare.visible=k>0&&k<1;s.flare.position.set(LEO.x,LEO.y+1.8,LEO.z+.4);s.flare.scale.setScalar(lerp(1,12,k));s.flare.material.opacity=Math.sin(k*PI)};
add(st(12),st(13),'legend',(s,t,u)=>{base(s,t);s.rom.forEach(r=>r.g.visible=false);const k=ss(REVEAL,REVEAL+.7,t);apPlace(s,t,k);s.leo.face(t,{open:.85,smile:.1});s.leo.arms([-.3,.85,.15],[.3,1.0,.2]);const c=sh(t,.01);look([ATT.x+1.0+c[0],lerp(2.0,1.8,u)+c[1],ATT.z-lerp(1.4,2.0,u)],[LEO.x,LEO.y+2.1,LEO.z],lerp(42,46,u))});
// 20 Saint Peter
add(st(13),P(13,1).s-.15,'legend',(s,t,u)=>{base(s,t);s.rom.forEach(r=>r.g.visible=false);apPlace(s,t+9,1);s.ap.forEach(a=>a.hold(1));s.ap[0].face(t,{open:.85,stern:.7});s.ap[0].g.updateMatrixWorld(true);const[c,h]=front(s.ap[0],lerp(4.6,4.0,u),-.5,-.1);look(c,[h[0],h[1]-.15,h[2]],30)});
// 21 and Saint Paul
add(P(13,1).s-.15,st(14),'legend',(s,t,u)=>{base(s,t);s.rom.forEach(r=>r.g.visible=false);apPlace(s,t+9,1);s.ap.forEach(a=>a.hold(1));s.ap[1].face(t,{open:.85,stern:.7});s.ap[1].g.updateMatrixWorld(true);const k=ss(P(13,1).e,st(14),t);const[c,h]=front(s.ap[1],lerp(4.3,6.0,k),.5,k*.3-.1);look(c,[h[0]-k*.9,h[1]-k*.3,h[2]],lerp(30,40,k))});
// 22 plainer reasons: a weary army, a long road
add(st(14),st(15),'dusk',(s,t,u)=>{base(s,t,{party:0});s.att.g.visible=false;s.yurts.forEach(y=>y.visible=false);s.stds.forEach(q=>q.visible=false);const pts=[];s.riders.forEach((h,i)=>{const p=V(-1.2+(i%3)*1.3,0,-8-i*1.9+(t-st(14))*.9);h.g.position.set(p.x,hf(p.x,p.z),p.z);h.g.rotation.set(0,PI/2,0);h.pose(t*.45+i,.35);h.r.hd.rotation.set(.35,0,0);h.r.face(t+i,{open:.45,ly:-.6});h.r.arms([-.12,1.1,.35],[.12,1.1,.35]);pts.push({x:p.x,z:p.z+.6,dz:1})});kickDust(s,t,pts,.5);s.stds.forEach(q=>q.visible=true);s.stds[0].position.set(-2.4,hf(-2.4,-9),-9+(t-st(14))*.9);s.stds[0].rotation.z=.25;look([2.6,1.6,lerp(-2.2,-3.2,u)],[-1,1.4,-12],40)});
// 23 Attila never came back: he rides alone into the dark
add(st(15),st(16),'night',(s,t,u)=>{base(s,t,{party:0});s.riders.forEach(h=>h.g.visible=false);const p=V(lerp(-.5,-6,u),0,lerp(-5,-16,u));gallop(s.att,t,p,PI/2+.45,.6);s.yurts.forEach(y=>y.visible=y.position.z<-14);look([1.6,1.8,lerp(1.5,.5,u)],[p.x*.6,1.6,p.z*.7],40)});
// 24 Rome had no army left to send. So it sent a shepherd.
add(st(16),vo.total,'dawn',(s,t,u)=>{rbase(s,t);openGate(s,1);s.rom.forEach((r,i)=>{r.g.rotation.y=PI;r.g.position.set(i?1:-1,0,lerp(5.2,2.6,u)+.6);r.g.position.y+=walk(r,t+i,3.2)});const l=s.leo;l.g.rotation.y=PI;l.g.position.set(0,0,lerp(4.8,2.2,u));l.g.position.y+=walk(l,t,3.2,.15);l.staff();const k=ss(P(16,0).s,P(16,1).e+1.5,t);look([lerp(.6,.0,k),lerp(1.6,6.5,k),l.g.position.z+lerp(3.8,9,k)],[0,lerp(1.8,2.6,k),lerp(l.g.position.z-1,-6,k)],lerp(36,44,k))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(FEARED|HUNS|ATTILA|STORMED|FALLING|SWORD|SOLDIERS|HORSEMEN|WAR|SWORDS|SICKNESS)$/,GOLD=/^(ROME|LEO|BISHOP|FAITH|VESTMENTS|POPE|PEACE|PETER|PAUL|LEGEND|SHEPHERD|PROSPER|ITALY|MINCIO|DANUBE|452)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(10,4,2,.22)');g.addColorStop(1,'rgba(10,4,2,.8)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0e0604';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[GATE,REVEAL,RAISE,TURN];window.total=vo.total;
const EXP={dusk:1.15,legend:1.0,night:1.3,rome:1.35,dawn:1.05};
const T0=P(0,3).e+.15;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.32;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const fz=t-REVEAL-.3;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,244,210,${.45*Math.exp(-fz*5)})`;x.fillRect(0,0,W,H)}
 const tc=t>T0&&t<st(2)-.1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((st(2)-.1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.4*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0e0604';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('POPE SAINT',-200,64,'#fff','rgba(255,255,255,.5)','12px');ln('LEO',-60,190,'#ffc93a','rgba(255,200,80,.8)','8px');ln('THE GREAT',80,74,'#ffc93a','rgba(255,200,80,.8)','6px');ln('AND ATTILA THE HUN',180,60,'#f03048','rgba(255,40,60,.7)','3px');ln('ITALY · AD 452',270,40,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,1).e+1.0,P(16,1).e+2.2,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
