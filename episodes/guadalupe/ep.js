// Our Lady of Guadalupe and Saint Juan Diego: lit 3D cartoon
import * as K from './kit3d.js';const{T,W,H,PI,V,clamp,lerp,ss,rnd,M,TX,tex,mesh,box,sph,cyl,G,limb,ink}=K;
const vo=await(await fetch('vo.json')).json(),L=vo.lines,P=(i,j=0)=>L[i].parts[j];
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
await Promise.all([900,800,700].map(w=>document.fonts.load(`${w} 80px Mont`)));
const cam=new T.PerspectiveCamera(38,W/H,.05,200);
const look=(p,q,f=38)=>{cam.position.set(...p);cam.fov=f;cam.up.set(0,1,0);cam.lookAt(...q);cam.updateProjectionMatrix()};
const sh=(t,a=.012)=>[a*Math.sin(t*1.3)+a*.5*Math.sin(t*2.9),a*Math.sin(t*1.7+1)];
const dirL=(s,p,i=2.2,c='#fff',r=9,tg=[0,0,0])=>{const l=new T.DirectionalLight(c,i);l.position.set(...p);l.target.position.set(...tg);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const k=l.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=.5;k.far=80;l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=3;s.add(l,l.target);return l};
const spot=(s,p,tg,i,c,a=.5,shd=1)=>{const l=new T.SpotLight(c,i,0,a,.7,1.6);l.position.set(...p);l.target.position.set(...tg);if(shd){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.002;l.shadow.normalBias=.02;l.shadow.radius=4}s.add(l,l.target);return l};
const st=i=>L[i].start-.22;
const glow=(c,sz)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64)}),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.setScalar(sz);return s};
const SPILL=P(11,1).s-.05,HOOK=.9; // roses fall in the bishop's room; the hook replays it slowed
// ======== textures
const weave=(c='#cdb98e')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=5){x.fillStyle='rgba(80,60,30,.13)';x.fillRect(i,0,2,h);x.fillStyle='rgba(255,250,230,.08)';x.fillRect(0,i,w,2)}for(let i=0;i<300;i++){x.fillStyle=`rgba(90,70,40,${.05+rnd(i)*.08})`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,1+rnd(i+.3)*3,8+rnd(i+.4)*30)}x.fillStyle='rgba(70,50,25,.35)';x.fillRect(w/2-2,0,4,h)});
const earth=(rx=20)=>tex(512,512,(x,w,h)=>{x.fillStyle='#8a6a48';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.globalAlpha=.25;x.fillStyle=['#a5825a','#6a4e34','#b8956a','#7a6040'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,3+rnd(i+.2)*20,2+rnd(i+.3)*10,rnd(i+.4)*3,0,7);x.fill()}for(let i=0;i<2000;i++){x.globalAlpha=.5;x.strokeStyle=['#9a9050','#6e6a3a','#b0a060'][i%3];x.lineWidth=1.2;const a=rnd(i+.7)*w,b=rnd(i+.8)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd(i+.9)*6-3,b-3-rnd(i+.1)*7);x.stroke()}x.globalAlpha=1;for(let i=0;i<1400;i++){x.fillStyle='rgba(235,240,255,.55)';x.fillRect(rnd(i+.33)*w,rnd(i+.66)*h,1.6,1.6)}},rx,rx);
const plaster=(c='#ece2cc')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.globalAlpha=.06;x.fillStyle=rnd(i)>.5?'#8a7050':'#fffaf0';x.beginPath();x.ellipse(rnd(i+.1)*w,rnd(i+.2)*h,10+rnd(i+.3)*60,6+rnd(i+.4)*30,rnd(i)*3,0,7);x.fill()}x.globalAlpha=1;x.fillStyle='#2f6f8a';x.fillRect(0,h-46,w,18);x.fillStyle='#c8963a';for(let i=0;i<w;i+=32){x.beginPath();x.moveTo(i,h-28);x.lineTo(i+16,h-12);x.lineTo(i+32,h-28);x.fill()}},2,1);
const tiles=(rx=6)=>tex(512,512,(x,w,h)=>{x.fillStyle='#5a3020';x.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let i=0;i<4;i++){x.fillStyle=['#b4643a','#a85a34','#c0704a','#9a5232'][(rnd(r*4+i)*4)|0];x.fillRect(i*128+4,r*128+4,120,120);x.globalAlpha=.12;x.fillStyle='#000';x.fillRect(i*128+4,r*128+96,120,28);x.globalAlpha=1}},rx,rx);
const starCloth=(base,rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.1)';x.fillRect(i,0,1.5,h)}x.fillStyle='#f2c64a';for(let i=0;i<16;i++){const a=(i%4)*128+64+(Math.floor(i/4)%2)*40,b=Math.floor(i/4)*128+64;x.save();x.translate(a,b);x.beginPath();for(let k=0;k<10;k++){const r=k%2?7:18,q=k*PI/5-PI/2;x.lineTo(Math.cos(q)*r,Math.sin(q)*r)}x.fill();x.restore()}x.fillStyle='#e0b040';x.fillRect(0,0,w,8)},rx,ry);
const roseCloth=(rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle='#d88c80';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.08)';x.fillRect(i,0,1.5,h)}x.strokeStyle='#e8b84a';x.lineWidth=5;for(let i=0;i<9;i++){const a=(i%3)*170+85,b=Math.floor(i/3)*170+85;x.beginPath();x.arc(a,b,22,0,7);x.stroke();for(let k=0;k<4;k++){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(k*PI/2+.6)*50,b+Math.sin(k*PI/2+.6)*50,a+Math.cos(k*PI/2)*60,b+Math.sin(k*PI/2)*60);x.stroke()}}});
// the image on the tilma, drawn here as a simple devotional picture
const lady=(x,w,h)=>{const cx=w/2;
 // rays
 x.save();x.translate(cx,h*.5);for(let i=0;i<64;i++){const a=i/64*PI*2;x.rotate(PI*2/64);x.fillStyle=i%2?'rgba(230,170,50,.9)':'rgba(250,210,90,.75)';x.beginPath();x.moveTo(-6,0);x.lineTo(6,0);x.lineTo(14,-h*.46);x.lineTo(-14,-h*.46);x.fill()}x.restore();
 const g=x.createRadialGradient(cx,h*.5,40,cx,h*.5,w*.42);g.addColorStop(0,'rgba(255,230,150,.95)');g.addColorStop(1,'rgba(240,180,70,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx,h*.5,w*.36,h*.42,0,0,7);x.fill();
 // moon and angel
 x.fillStyle='#2a2420';x.beginPath();x.ellipse(cx,h*.86,w*.22,h*.05,0,0,PI);x.ellipse(cx,h*.845,w*.2,h*.035,0,PI,0,true);x.fill();
 x.fillStyle='#b23a30';x.beginPath();x.moveTo(cx-20,h*.9);x.quadraticCurveTo(cx-120,h*.84,cx-150,h*.9);x.quadraticCurveTo(cx-90,h*.93,cx-20,h*.92);x.fill();x.fillStyle='#2f7a4a';x.beginPath();x.moveTo(cx+20,h*.9);x.quadraticCurveTo(cx+120,h*.84,cx+150,h*.9);x.quadraticCurveTo(cx+90,h*.93,cx+20,h*.92);x.fill();x.fillStyle='#f0ece0';x.fillRect(cx-60,h*.885,120,10);
 x.fillStyle='#c48a64';x.beginPath();x.arc(cx,h*.905,20,0,7);x.fill();
 // tunic
 x.fillStyle='#d88c80';x.beginPath();x.moveTo(cx-70,h*.3);x.quadraticCurveTo(cx-95,h*.6,cx-110,h*.86);x.lineTo(cx+100,h*.86);x.quadraticCurveTo(cx+85,h*.6,cx+60,h*.3);x.fill();
 x.strokeStyle='#e8b84a';x.lineWidth=3;for(let i=0;i<10;i++){const a=cx-70+rnd(i)*130,b=h*(.38+rnd(i+.5)*.42);x.beginPath();x.arc(a,b,9,0,7);x.stroke();x.beginPath();x.moveTo(a-14,b);x.lineTo(a+14,b);x.moveTo(a,b-14);x.lineTo(a,b+14);x.stroke()}
 x.fillStyle='#3a2a22';x.fillRect(cx-60,h*.47,115,9);
 // mantle
 x.fillStyle='#2f7a74';x.beginPath();x.moveTo(cx-10,h*.17);x.quadraticCurveTo(cx-90,h*.18,cx-100,h*.32);x.quadraticCurveTo(cx-130,h*.6,cx-150,h*.86);x.lineTo(cx-100,h*.86);x.quadraticCurveTo(cx-80,h*.55,cx-62,h*.32);x.quadraticCurveTo(cx-45,h*.22,cx-10,h*.2);x.fill();
 x.beginPath();x.moveTo(cx+10,h*.17);x.quadraticCurveTo(cx+90,h*.19,cx+95,h*.34);x.quadraticCurveTo(cx+125,h*.6,cx+140,h*.86);x.lineTo(cx+95,h*.86);x.quadraticCurveTo(cx+75,h*.55,cx+58,h*.33);x.quadraticCurveTo(cx+40,h*.22,cx+10,h*.2);x.fill();
 x.strokeStyle='#e0b040';x.lineWidth=5;x.stroke();
 x.fillStyle='#f2c64a';for(let i=0;i<22;i++){const sd=i%2?1:-1,u=rnd(i+.2);const a=cx+sd*(70+u*55),b=h*(.24+rnd(i+.7)*.58);x.save();x.translate(a,b);x.beginPath();for(let k=0;k<10;k++){const r=k%2?3:8,q=k*PI/5-PI/2;x.lineTo(Math.cos(q)*r,Math.sin(q)*r)}x.fill();x.restore()}
 // head, tilted, eyes lowered
 x.save();x.translate(cx-6,h*.215);x.rotate(.2);x.fillStyle='#2f7a74';x.beginPath();x.ellipse(0,-4,48,58,0,0,7);x.fill();x.fillStyle='#1e1410';x.beginPath();x.ellipse(0,0,34,44,0,0,7);x.fill();x.fillStyle='#c48a64';x.beginPath();x.ellipse(0,6,27,36,0,0,7);x.fill();x.strokeStyle='#3a2018';x.lineWidth=3;x.beginPath();x.arc(-10,4,6,.2,PI-.2);x.moveTo(16,4);x.arc(10,4,6,.2,PI-.2);x.stroke();x.beginPath();x.moveTo(-5,26);x.quadraticCurveTo(0,29,5,26);x.stroke();x.restore();
 // hands joined
 x.fillStyle='#c48a64';x.beginPath();x.ellipse(cx+2,h*.37,14,30,-.25,0,7);x.fill();x.strokeStyle='#8a5a3a';x.lineWidth=2;x.beginPath();x.moveTo(cx+2,h*.35);x.lineTo(cx+4,h*.395);x.stroke()};
const imgTex=()=>tex(512,1024,(x,w,h)=>{x.drawImage(weave().image,0,0,w,h);x.globalAlpha=.92;lady(x,w,h);x.globalAlpha=1;for(let i=0;i<w;i+=5){x.fillStyle='rgba(80,60,30,.07)';x.fillRect(i,0,2,h)}x.fillStyle='rgba(70,50,25,.3)';x.fillRect(w/2-2,0,4,h)});
const IMG=imgTex(),PLAIN=weave();
// ======== cast
function person(o={}){const{robe='#e8e0cc',skin='#b07850',hair='#1a1410',beard=0,tonsure=0,cowl=0,belt=0,seed=0,robeMap}=o;const g=G(),sk=M({color:skin}),cl=M({map:robeMap||TX.cloth(robe,6,6),roughness:.9});
 const pts=[[.36,0],[.35,.1],[.29,.5],[.23,.9],[.24,1.15],[.26,1.36],[.19,1.47],[.08,1.52]].map(p=>new T.Vector2(p[0],p[1]));g.add(mesh(new T.LatheGeometry(pts,40),cl,[0,0,0],[0,0,0],[1,1,.8]));
 if(belt)g.add(mesh(new T.TorusGeometry(.235,.018,8,30),M({color:belt}),[0,.95,0],[PI/2,0,0],[1,.8,1]));
 if(cowl)g.add(mesh(new T.TorusGeometry(.17,.07,12,28),cl,[0,1.47,-.03],[PI/2-.25,0,0]),sph(.2,cl,[0,1.55,-.2],[1.05,.8,.6]));
 g.add(cyl(.07,.075,.14,sk,[0,1.56,0]));
 const hd=G();hd.position.y=1.82;g.add(hd);
 hd.add(sph(.24,sk,[0,0,0],[1,1.05,.88]),sph(o.ns||.042,M({color:o.nose||'#9a6440'}),[0,-.03,.215],[1,.9,1.1]),sph(.045,sk,[-.23,-.01,0],[.5,1,.8]),sph(.045,sk,[.23,-.01,0],[.5,1,.8]));
 const hm=M({color:hair,roughness:.85});
 if(tonsure)hd.add(mesh(new T.SphereGeometry(.258,36,20,0,PI*2,.62,1.0),hm,[0,.01,-.03],[-.55,0,0],[1.03,1.04,.98]),sph(.24,hm,[0,-.05,-.08],[1.03,.85,.8]));
 else if(hair)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.6),hm,[0,.02,-.03],[-1.05,0,0],[1.03,1.04,.98]),sph(.245,hm,[0,-.04,-.07],[1.03,.92,.82]));
 if(o.long)hd.add(sph(.25,hm,[0,-.2,-.1],[1.05,1.3,.7]));
 if(beard==1)hd.add(sph(.2,hm,[0,-.17,.05],[1.03,.8,.82]),mesh(new T.TorusGeometry(.06,.022,8,16,PI),hm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==2)hd.add(mesh(new T.TorusGeometry(.07,.016,8,16,PI),hm,[0,-.085,.205],[0,0,PI],[1,.5,1]),sph(.035,hm,[0,-.22,.15],[1,1.2,.8]));
 const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.08,.04,.185);const w=sph(.064,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.42]);const p=G(mesh(new T.CircleGeometry(.03,24),new T.MeshBasicMaterial({color:'#24160e'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#fff'}),[.01,.011,.001],[0,0,0],1,{c:0}));p.position.z=.028;const lid=mesh(new T.SphereGeometry(.068,24,12,0,PI*2,0,PI/2),sk,[0,0,0],[0,0,0],[1,1.1,.48]);e.add(w,p,lid);hd.add(e);const bw=box(.09,o.bh||.02,.02,M({color:o.brow||'#1a120c'}),[s*.08,.14,.205]);hd.add(bw);return{w,p,lid,bw,s,e}});
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const aR=limb(g,cl,.075,.065,.3,.29,hand()),aL=limb(g,cl,.075,.065,.3,.29,hand());
 const P_={g,hd,ey,mo,aR,aL,sk,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1;e.bw.position.y=.14+(fear+awe)*.035}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 return P_}
// rose: a cluster of petals around a dark centre
const RM=['#c8202e','#d83a4a','#b01828','#e05a6a'].map(c=>M({color:c,roughness:.55})),LM=M({color:'#2f5a2a'});
function rose(i){const m=RM[i%4],g=G(sph(.035,m,[0,0,0],[1,.8,1]));for(let k=0;k<5;k++){const a=k/5*PI*2+i;g.add(sph(.03,m,[Math.cos(a)*.03,-.008,Math.sin(a)*.03],[1,.55,.8],[0,-a,.5]))}g.add(sph(.025,LM,[0,-.03,.03],[1.3,.3,.8]));return g}
// Saint Juan Diego, with the tilma
function juan(){const p=person({robe:'#ebe4d2',skin:'#a86e48',hair:'#17110c',beard:2,seed:.2,nose:'#8a5434'});const tm=M({map:weave(),side:2,roughness:.95});
 const cape=mesh(new T.CylinderGeometry(.25,.42,1.25,30,1,true,PI*.62,PI*.76),tm,[0,.82,-.02],[0,0,0],[1,1,.85]);p.g.add(cape,sph(.05,tm,[.2,1.47,.1]));
 // the front of the tilma: a folded bag of roses, or the open cloth
 const bag=G(mesh(new T.SphereGeometry(.26,28,16,0,PI*2,PI*.45,PI*.55),tm,[0,0,0],[0,0,0],[1.15,1,.8]));for(let i=0;i<9;i++){const r=rose(i);r.position.set((rnd(i)-.5)*.34,-.06+rnd(i+.4)*.05,(rnd(i+.7)-.5)*.2);bag.add(r)}bag.position.set(0,1.02,.3);p.g.add(bag);
 const cg=new T.PlaneGeometry(.86,1.3,1,1);cg.translate(0,-.65,0);const cloth=mesh(cg,M({map:PLAIN,side:2,roughness:.95}),[0,1.45,.33],[0,0,0],1,{c:0});const im=mesh(cg,new T.MeshBasicMaterial({map:IMG,transparent:true,opacity:0,depthWrite:false,toneMapped:false,color:'#d4ccc0'}),[0,1.45,.336],[0,0,0],1,{c:0,r:0});im.userData.noink=1;p.g.add(cloth,im);
 ink(p.g);
 p.tilma=(o,k=0)=>{bag.visible=o>=0&&o<.5;cloth.visible=im.visible=o>=.5;const s=lerp(.3,1,ss(.5,1,o));cloth.scale.y=im.scale.y=s;cloth.rotation.x=im.rotation.x=lerp(-.5,0,ss(.5,1,o));im.material.opacity=k};p.tilma(0);
 p.hold=()=>p.arms([-.2,1.05,.42],[.2,1.05,.42]);p.open=k=>p.arms([lerp(-.2,-.4,k),lerp(1.05,1.4,k),lerp(.42,.36,k)],[lerp(.2,.4,k),lerp(1.05,1.4,k),lerp(.42,.36,k)]);return p}
// the Virgin, as Juan Diego describes her: a young woman clothed with the sun
function virgin(){const p=person({robeMap:roseCloth(4,4),skin:'#c48a64',hair:'#1e1410',seed:.6,nose:'#b47a56',long:1,ns:.028,bh:.01,brow:'#3a2418'});const mt=M({map:starCloth('#2f7a74',4,3),side:2,roughness:.7});
 p.g.add(mesh(new T.CylinderGeometry(.27,.48,1.62,36,1,true,.7,PI*2-1.4),mt,[0,.86,-.01],[0,0,0],[1,1,.85]));
 p.hd.add(mesh(new T.SphereGeometry(.3,32,16,PI/2+.95,PI*2-1.9,0,PI*.72),mt,[0,.03,-.02],[-.15,0,0],[1.02,1.08,1]));
 ink(p.g);const rays=mesh(new T.PlaneGeometry(2.6,3.6),new T.MeshBasicMaterial({map:tex(512,512,(x,w,h)=>{x.translate(w/2,h/2);for(let i=0;i<72;i++){x.rotate(PI*2/72);x.fillStyle=i%2?'rgba(255,200,80,.55)':'rgba(255,235,160,.35)';x.beginPath();x.moveTo(-3,0);x.lineTo(3,0);x.lineTo(9,-w*.5);x.lineTo(-9,-w*.5);x.fill()}const q=x.createRadialGradient(0,0,0,0,0,w/2);q.addColorStop(0,'rgba(255,245,210,1)');q.addColorStop(.35,'rgba(255,215,120,.6)');q.addColorStop(1,'rgba(255,180,60,0)');x.globalCompositeOperation='destination-in';x.fillStyle=q;x.fillRect(-w/2,-h/2,w,h)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2}),[0,1.15,-.35],[0,0,0],1,{c:0,r:0});rays.userData.noink=1;p.g.add(rays);p.rays=rays;
 p.halo=glow('rgba(255,230,160,.9)',3.2);p.halo.position.set(0,1.2,-.2);p.g.add(p.halo);p.light=new T.PointLight('#ffd890',6,7,1.4);p.light.position.set(0,1.4,.8);p.g.add(p.light);
 p.pose=(t,k=1)=>{p.arms([-.03,1.2,.32],[.03,1.2,.32]);p.hd.rotation.set(.18,0,.16);p.face(t,{open:.03,ly:-.8,smile:.45});p.rays.material.opacity=k;p.rays.rotation.z=.03*Math.sin(t*.5);p.halo.material.opacity=k*.8;p.light.intensity=6*k;p.g.position.y+=.04*Math.sin(t*1.2)};return p}
function bishop(){const p=person({robe:'#6a5e52',skin:'#e6b896',hair:'#aaa294',tonsure:1,cowl:1,belt:'#ece4d0',seed:.35,nose:'#d09a7a',brow:'#8a8478'});
 p.hd.add(sph(.13,M({color:'#6a2a6e'}),[0,.2,-.05],[1,.35,1],[-.3,0,0]));const gd=M({color:'#d8b04a',metalness:.7,roughness:.35});p.g.add(G(box(.035,.2,.02,gd,[0,1.15,.235]),box(.12,.035,.02,gd,[0,1.2,.235])),mesh(new T.TorusGeometry(.14,.006,6,30,PI),gd,[0,1.32,.13],[-.9,0,PI]));ink(p.g);return p}
// spill of roses: positions and spins as a function of time since the cloak opened
function spill(n=34){const g=G(),r=[];for(let i=0;i<n;i++){const m=rose(i+3);const u={p:V((rnd(i)-.5)*.6,1.0+rnd(i+.2)*.35,.42),v:V((rnd(i+.4)-.5)*1.6,rnd(i+.5)*1.2,.4+rnd(i+.6)*1.3),w:V(rnd(i+.7)*9,rnd(i+.8)*9,rnd(i+.9)*9)};m.userData=u;g.add(m);r.push(m)}
 const pet=[];for(let i=0;i<40;i++){const m=mesh(new T.CircleGeometry(.025,8),RM[i%4],[0,0,0],[0,0,0],[1,.6,1],{c:0});m.material=RM[i%4].clone();m.material.side=2;m.userData={p:V((rnd(i+5)-.5)*.6,1.2,.42),v:V((rnd(i+6)-.5)*1.4,rnd(i+7)*.8,.3+rnd(i+8)*1),w:V(rnd(i+9)*6,rnd(i+10)*6,0)};g.add(m);pet.push(m)}
 g.tick=(dt)=>{g.visible=dt>=0;if(dt<0)return;r.forEach(m=>{const u=m.userData;let y=u.p.y+u.v.y*dt-4.9*dt*dt;const land=y<=.04;const tl=land?(u.v.y+Math.sqrt(u.v.y**2+19.6*(u.p.y-.04)))/9.8:dt;y=Math.max(.04,y);m.position.set(u.p.x+u.v.x*tl,y,u.p.z+u.v.z*tl);m.rotation.set(u.w.x*tl,u.w.y*tl,u.w.z*tl)});pet.forEach(m=>{const u=m.userData;const tt=Math.min(dt,3);m.position.set(u.p.x+u.v.x*tt*.6+.05*Math.sin(tt*3+u.w.x),Math.max(.01,u.p.y+u.v.y*tt-1.1*tt*tt),u.p.z+u.v.z*tt*.6);m.rotation.set(u.w.x*tt,u.w.y*tt,0)})};return g}
// ======== SETS
const S={};
const hf=(x,z)=>3.4*Math.exp(-(x*x)/26-((z+9)**2)/20)+.08*Math.sin(x*.9+z*.4)+.05*Math.sin(x*2.1-z*1.7)-.002*z*z*0;
const TOP=V(.4,hf(.4,-8.6),-8.6);
function nopal(i){const g=G(),m=M({color:['#4f7a3a','#5a8444','#46703a'][i%3],roughness:.8});const pad=(p,r,s)=>{const q=sph(.22,m,p,[1,1.3,.28],r);g.add(q);for(let k=0;k<6;k++)q.add(sph(.012,M({color:'#e8e0b0'}),[(rnd(i+k)-.5)*.26,(rnd(i+k+.5)-.5)*.26,.2],[1,1,3.5]))};pad([0,.28,0],[0,0,0]);pad([.18,.62,0],[0,.3,-.4]);pad([-.2,.6,.02],[0,-.2,.5]);pad([.02,.9,.01],[0,.5,.1]);if(i%2)g.add(sph(.05,M({color:'#c8304a'}),[.3,.85,.03],[1,1.3,1]));return ink(g)}
function agave(i){const g=G(),m=M({color:['#7a9a8a','#6a8a7a','#86a690'][i%3],roughness:.7});for(let k=0;k<16;k++){const a=k*2.4,e=.3+.6*rnd(i+k);const l=mesh(new T.ConeGeometry(.07,.8+rnd(k+i)*.4,5),m,[Math.cos(a)*.12,.32,Math.sin(a)*.12],[Math.sin(a)*e,0,-Math.cos(a)*e],[1,1,.4]);l.rotation.order='YXZ';l.rotation.set(e*Math.sin(a),0,-e*Math.cos(a));g.add(l)}return ink(g)}
function shrub(i){const g=G(cyl(.03,.05,.5,M({color:'#5a4030'}),[0,.25,0]));for(let k=0;k<4;k++)g.add(mesh(new T.DodecahedronGeometry(.3-k*.04,1),M({color:['#6a6a3a','#5e6436','#76744a'][k%3]}),[(rnd(i+k)-.5)*.5,.55+rnd(i+k+.3)*.3,(rnd(i+k+.5)-.5)*.4]));return g}
function roseBush(i){const g=G();for(let k=0;k<5;k++)g.add(mesh(new T.DodecahedronGeometry(.18,1),M({color:['#2f5a2a','#3a6a30','#28502a'][k%3]}),[(rnd(i+k)-.5)*.5,.18+rnd(i+k+.3)*.25,(rnd(i+k+.5)-.5)*.4]));for(let k=0;k<9;k++){const r=rose(i*9+k);r.position.set((rnd(i*3+k)-.5)*.55,.25+rnd(i+k+.6)*.3,(rnd(i+k+.8)-.5)*.45+.1);r.scale.setScalar(1.5);g.add(r)}
 // dew and frost
 for(let k=0;k<12;k++)g.add(sph(.012,new T.MeshStandardMaterial({color:'#f0f8ff',roughness:.05,metalness:.2,emissive:'#506070'}),[(rnd(i+k+.1)-.5)*.6,.2+rnd(i+k+.2)*.4,(rnd(i+k+.3)-.5)*.5+.15],1,[0,0,0],{c:0}));return ink(g)}
S.hill=(mode)=>{const s=new T.Scene();const pre=mode=='pre',day=mode=='day';
 s.fog=new T.FogExp2(pre?'#2a3050':day?'#c8d8e8':'#d8a8a0',pre?.03:.02);
 const sk=pre?K.sky('#070b22','#1d2a58','#c06848',{stars:500}):day?K.sky('#3a78c0','#9cc4e8','#f4e0c0',{stars:0}):K.sky('#2a3a78','#d07a8a','#ffc070',{stars:60});s.add(sk);
 // the volcanoes beyond the valley, snow on their tops
 const vol=(x,z,h,r,c)=>{const g=G(mesh(new T.ConeGeometry(r,h,40),new T.MeshBasicMaterial({color:c,fog:false}),[0,h/2,0],[0,0,0],1,{c:0,r:0}),mesh(new T.ConeGeometry(r*.28,h*.28,40),new T.MeshBasicMaterial({color:pre?'#8a96b8':'#f4f0f8',fog:false}),[0,h*.865,0],[0,0,0],1,{c:0,r:0}));g.position.set(x,-1,z);return g};
 const vc=pre?'#262a48':day?'#7a8ab0':'#6a5a8a';s.add(vol(-34,-70,22,18,vc),vol(-8,-74,16,22,vc));s.add(K.mountains(-62,8,pre?'#1c2040':day?'#8a9ab8':'#7a6a90',12,170));
 s.add(K.ground(80,200,M({map:earth(28)}),hf));
 const rm=M({color:'#9a8a78',roughness:.95});for(let i=0;i<46;i++){const x=(rnd(i)-.5)*16,z=-16+rnd(i+.3)*20;const rr=.15+rnd(i+.6)*.4;const r=mesh(new T.DodecahedronGeometry(rr,0),rm,[x,hf(x,z)+.05,z],[0,rnd(i+2)*3,0],[1,.7,1]);s.add(r);r.add(sph(rr*.8,M({color:'#e8eef8',roughness:.6}),[0,rr*.62,0],[1,.22,1]))}
 [[-3,-3],[3.4,-2.6],[-5,-6],[4.6,-7],[-2.2,-6],[6,-1],[-6.5,-1.5],[2,-4.8],[-1.4,-11],[2.8,-10.5]].forEach(([x,z],i)=>{const q=nopal(i);q.position.set(x,hf(x,z)-.03,z);q.rotation.y=rnd(i)*3;q.scale.setScalar(1+rnd(i+.2)*.6);s.add(q)});
 [[-4,-.6],[2.4,-1.2],[5.5,-4],[-3.6,-8.2],[3.3,-8.6],[-7,-4],[7.5,-6],[0.8,-3.5]].forEach(([x,z],i)=>{const q=agave(i);q.position.set(x,hf(x,z)-.05,z);q.scale.setScalar(.9+rnd(i)*.5);s.add(q)});
 [[-8,-9],[8,-10],[-9,-3],[9,-2],[-5.5,-12],[6,-13]].forEach(([x,z],i)=>{const q=shrub(i);q.position.set(x,hf(x,z),z);q.scale.setScalar(1.4);s.add(q)});
 K.tufts(s,160,hf,i=>[(rnd(i)-.5)*16,rnd(i+.3)*14-12],'#a09a60');
 // the path along the foot of the hill
 const pm=M({map:TX.dirt(1,1),color:'#e0c8a8'});for(let i=0;i<60;i++){const x=-12+i*.4,z=1.2+.5*Math.sin(x*.3);s.add(box(.5,.05,.55,pm,[x,hf(x,z)+.005,z],[0,rnd(i)*.3,0],{c:0}))}
 // roses on the hilltop (only after the second meeting)
 s.bushes=G();[[.25,-8.55],[-.9,-8.2],[1.4,-8.0],[.2,-9.6],[-1.6,-9.2],[1.9,-9.4],[-.3,-7.6],[.9,-10.2]].forEach(([x,z],i)=>{const b=roseBush(i);b.position.set(x,hf(x,z)-.05,z);b.rotation.y=rnd(i)*3;s.bushes.add(b)});s.add(s.bushes);
 // birds
 s.birds=[...Array(7)].map((_,i)=>{const m=M({color:['#2a4a8a','#c84a2a','#2a2a2a','#e0b030'][i%4]});const b=G(sph(.06,m,[0,0,0],[1.6,.8,.8]),sph(.04,m,[.08,.03,0]));b.w=[-1,1].map(q=>{const w=box(.06,.008,.14,m,[0,0,q*.07]);b.add(w);return w});s.add(b);return b});
 s.flyBirds=(t,on)=>s.birds.forEach((b,i)=>{b.visible=on;const a=t*(.5+rnd(i)*.4)+i*.9;b.position.set(TOP.x+Math.cos(a)*(1.5+rnd(i+.3)*1.5),TOP.y+1.4+.4*Math.sin(a*1.7+i),TOP.z+Math.sin(a)*(1.5+rnd(i+.3)*1.5)+3);b.rotation.y=-a;b.w.forEach((w,k)=>w.rotation.x=(k?1:-1)*.7*Math.sin(t*22+i))});
 s.add(new T.HemisphereLight(pre?'#5a6aa8':day?'#d8e8ff':'#e8b0c0',pre?'#1a1820':'#6a4a3a',pre?.9:1.4));s.sun=dirL(s,pre?[6,8,6]:day?[-6,10,8]:[-10,3.2,4],pre?.7:day?3.4:3.2,pre?'#9ab0ff':day?'#fff4e0':'#ffa870',14,[0,1,-5]);
 s.juan=juan();s.add(s.juan.g);s.mary=virgin();s.add(s.mary.g);s.tick=t=>sk.tick(t);return s};
S.room=()=>{const s=new T.Scene();s.background=new T.Color('#0a0806');const wl=M({map:plaster(),roughness:.95});
 s.add(box(9,.1,9,M({map:tiles(7)}),[0,-.05,0]),box(.1,4.2,9,wl,[-3.5,2.1,0]),box(.1,4.2,9,wl,[3.5,2.1,0]),box(9,4.2,.1,wl,[0,2.1,-3.6]),box(9,4.2,.1,wl,[0,2.1,4.5]));
 for(let i=0;i<7;i++)s.add(box(.24,.24,9,M({map:TX.wood('#4a2e1a',1)}),[-3+i,4.05,0]));s.add(box(9,.1,9,M({color:'#3a2414'}),[0,4.2,0]));
 // arched window with the morning coming in
 const wn=G(mesh(new T.PlaneGeometry(.9,1.4),new T.MeshBasicMaterial({color:'#ffe8c0'}),[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.45,24,0,PI),new T.MeshBasicMaterial({color:'#ffe8c0'}),[0,.7,0],[0,0,0],1,{c:0,r:0}));wn.position.set(-3.44,2.1,-1.2);wn.rotation.y=PI/2;s.add(wn);
 s.add(mesh(new T.CylinderGeometry(.45,1.1,4.2,24,1,true),new T.MeshBasicMaterial({color:'#ffe0a8',transparent:true,opacity:.06,blending:T.AdditiveBlending,depthWrite:false,side:2}),[-1.6,1.4,-1.0],[0,0,1.05],1,{c:0,r:0}));
 const cr=K.cross(.9,'#3a2616');cr.position.set(0,2.2,-3.52);s.add(ink(cr));
 const tw=M({map:TX.wood('#6a4428',3)});const desk=G(box(1.6,.07,.8,tw,[0,.82,0]),box(.07,.82,.7,tw,[-.72,.41,0]),box(.07,.82,.7,tw,[.72,.41,0]),box(.5,.02,.36,M({color:'#efe4c6'}),[.2,.865,.05],[0,.2,0]));desk.position.set(1.6,0,-2.6);s.add(ink(desk));
 const cd=K.candle();cd.position.set(1.1,.86,-2.6);cd.l.userData.i=3;s.add(cd);s.cd=cd;
 const chair=G(box(.5,.06,.5,tw,[0,.5,0]),box(.5,.7,.06,tw,[0,.85,-.24]),box(.05,.5,.05,tw,[-.22,.25,-.22]),box(.05,.5,.05,tw,[.22,.25,.22]),box(.05,.5,.05,tw,[-.22,.25,.22]),box(.05,.5,.05,tw,[.22,.25,-.22]));chair.position.set(-1.9,0,-2.8);chair.rotation.y=.5;s.add(ink(chair));
 s.add(new T.HemisphereLight('#f0d8b8','#3a2010',.75));s.sun=spot(s,[-3.2,3.0,-1.2],[.2,.6,-.2],26,'#ffe2b0',.55);s.key=spot(s,[2,3.4,3],[0,1.2,0],7,'#c8d4ff',.6,0);s.rev=new T.PointLight('#ffd890',0,5,1.4);s.rev.position.set(0,1.1,1.0);s.add(s.rev);
 s.juan=juan();s.add(s.juan.g);s.bp=bishop();s.add(s.bp.g);s.sp=spill();s.add(s.sp);s.tg=glow('rgba(255,225,150,.9)',2.2);s.add(s.tg);
 s.tick=t=>s.cd.tick(t);return s};
S.book=()=>{const s=new T.Scene();s.background=new T.Color('#060404');s.add(box(6,4,.1,M({map:plaster('#c8b898')}),[0,2,-1.2]),box(6,.1,6,M({map:tiles(4)}),[0,0,0]));
 const tw=M({map:TX.wood('#5a3820',3)});const lec=G(box(.9,.05,.6,tw,[0,1.1,0],[-.35,0,0]),cyl(.06,.08,1.05,tw,[0,.55,-.08]),box(.6,.05,.6,tw,[0,.03,-.08]));s.add(ink(lec));
 const pg=tex(1024,512,(x,w,h)=>{x.fillStyle='#ecdcb6';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,90,50,.25)';x.fillRect(w/2-6,0,12,h);x.fillStyle='#9a1f1f';x.font='italic 800 46px Mont';x.textAlign='left';x.fillText('Nican mopohua',60,80);x.fillStyle='#9a1f1f';x.fillRect(60,96,90,90);x.fillStyle='#ecdcb6';x.font='800 72px Mont';x.fillText('N',78,168);x.fillStyle='#2a2018';for(let sd=0;sd<2;sd++)for(let i=0;i<13;i++){x.globalAlpha=.8;let a=sd*w/2+(sd||i>4?60:170);const y=(sd?70:130)+i*30+(sd||i<5?0:0);if(!sd&&i<4&&y<200)a=170;while(a<sd*w/2+w/2-50){const l=14+rnd(i*31+a+sd*7)*44;x.fillRect(a,y+(sd?0:(i>=4?0:0)),l,6);a+=l+10}}x.globalAlpha=1;x.fillStyle='#2a2018';x.font='700 22px Mont';x.fillText('1649',w-130,h-30)});
 const book=G(box(.84,.04,.56,M({color:'#4a2418'}),[0,0,0]),mesh(new T.PlaneGeometry(.82,.52),M({map:pg}),[0,.025,0],[-PI/2,0,0]));book.position.set(0,1.15,.02);book.rotation.x=-.35;s.add(ink(book));
 const c1=K.candle();c1.position.set(-.62,1.0,.1);c1.l.userData.i=4;s.add(c1);const sh_=box(.3,.04,.3,tw,[-.62,.98,.1]);s.add(sh_);s.c1=c1;
 s.add(new T.HemisphereLight('#c0a888','#1a1008',.5));s.key=spot(s,[1.6,3,1.6],[0,1.1,0],10,'#ffdcb0',.5);
 s.tick=t=>s.c1.tick(t);return s};
S.basilica=()=>{const s=new T.Scene();s.background=new T.Color('#06050a');s.fog=new T.FogExp2('#1a1418',.035);
 s.add(box(30,.1,30,M({color:'#3a3436',roughness:.6}),[0,-.05,0]));
 // the curved wall behind the altar, wood and gold
 const wg=new T.CylinderGeometry(9,9,9,60,1,true,PI-1,2);const wall=mesh(wg,M({map:TX.wood('#6a3e22',18,6,1),side:2}),[0,4.5,4],[0,0,0]);s.add(wall);
 const fr=M({color:'#d8a840',metalness:.8,roughness:.3});const F=G(box(1.5,.12,.12,fr,[0,1.3,0]),box(1.5,.12,.12,fr,[0,-1.3,0]),box(.12,2.72,.12,fr,[-.7,0,0]),box(.12,2.72,.12,fr,[.7,0,0]),mesh(new T.PlaneGeometry(1.3,2.5),new T.MeshBasicMaterial({map:IMG,color:'#e8e0d0'}),[0,0,.0],[0,0,0],1,{c:0,r:0}));F.position.set(0,4.2,-4.85);s.add(F);s.frame=F;
 const rays=mesh(new T.RingGeometry(1.7,3.4,64),new T.MeshBasicMaterial({color:'#d8a840',transparent:true,opacity:.25,side:2}),[0,4.2,-4.92],[0,0,0],1,{c:0,r:0});s.add(rays);
 // altar with roses and candles
 s.add(box(3.2,1,1,M({color:'#e8e0d0'}),[0,.5,-3.6]),box(3.3,.06,1.1,fr,[0,1.03,-3.6]));
 for(let i=0;i<24;i++){const r=rose(i);r.scale.setScalar(2.4);r.position.set(-1.5+(i%12)*.27,1.12+Math.floor(i/12)*.12,-3.45-Math.floor(i/12)*.18);s.add(r)}
 s.cs=[];for(let i=0;i<6;i++){const c=K.candle();c.position.set(-1.4+i*.56,1.06,-3.9);c.l.userData.i=1.5;c.l.castShadow=false;s.add(c);s.cs.push(c)}
 // pilgrims, seen from behind
 const pm=['#3a2a3a','#2a3440','#4a2a28','#28303a','#3a3a2a','#402a3a'].map(c=>M({color:c,roughness:.9})),hm=M({color:'#1a1410'});
 for(let i=0;i<46;i++){const row=Math.floor(i/9),x=(i%9-4)*.62+(row%2)*.3+(rnd(i)-.5)*.15,z=-2.2+row*.75;const p=G(cyl(.2,.26,1.2,pm[i%6],[0,.6,0]),sph(.15,hm,[0,1.38,0]),sph(.2,pm[i%6],[0,1.15,0],[1.1,.6,.9]));p.position.set(x,0,z);p.scale.setScalar(.9+rnd(i+.3)*.2);s.add(p)}
 s.add(new T.HemisphereLight('#8a78a0','#20100a',.5));s.key=spot(s,[0,7,2],[0,4.2,-4.8],30,'#ffe0b0',.35);s.alt=spot(s,[0,5,1],[0,1,-3.6],16,'#ffc890',.6);
 s.pet=[...Array(50)].map((_,i)=>{const m=mesh(new T.CircleGeometry(.035,8),RM[i%4],[0,0,0],[0,0,0],[1,.6,1],{c:0});s.add(m);return m});
 s.tick=t=>{s.cs.forEach(c=>c.tick(t));s.pet.forEach((m,i)=>{const y=6-((t*.35+rnd(i)*8)%7);m.position.set((rnd(i+.2)-.5)*5+.3*Math.sin(t*.7+i),y,-4+rnd(i+.5)*4);m.rotation.set(t*(1+rnd(i)),t*.7+i,0)})};return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>cache[k]||(cache[k]=(k=='pre'||k=='dawn'||k=='day'?S.hill(k):S[k]()));
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const T_=P(0,5).e+.15;
// room layout: Juan Diego at the centre facing the bishop
const roomBase=(s,t,o={})=>{s.tick(t);const j=s.juan,b=s.bp;j.g.visible=b.g.visible=true;j.g.position.set(0,0,0);j.g.rotation.set(0,0,0);b.g.position.set(0,-(o.kneel||0)*.42,1.6);b.g.rotation.set(0,PI,0);s.sp.tick(-1);s.tg.visible=false;s.rev.intensity=0;j.hd.rotation.set(0,0,0);b.hd.rotation.set(0,0,0)};
const reveal=(s,t,t0,slow=1)=>{const dt=(t-t0)*slow,j=s.juan;const o=ss(-.2,.25,dt);j.open(o);j.tilma(.5+o*.5,ss(.15,1.6,dt));s.sp.tick(dt);const k=ss(.1,1.2,dt);s.tg.visible=k>0;s.tg.position.set(0,.95,.5);s.tg.material.opacity=k*(.22+.05*Math.sin(t*3));s.rev.intensity=5*k;return dt};
// 0 hook: the cloak opens, roses fall in slow motion
add(0,P(0,2).s-.1,'room',(s,t,u)=>{roomBase(s,t);s.juan.face(t,{open:.9,smile:.2});s.bp.face(t,{open:1,awe:.6,mouth:.3});s.bp.g.visible=false;reveal(s,t,HOOK,.32);look([lerp(.7,.45,u),lerp(1.35,1.3,u),lerp(3.9,3.4,u)],[0,1.15,0],40)});
add(P(0,2).s-.1,st(1),'room',(s,t,u)=>{roomBase(s,t);s.juan.face(t,{open:.7,ly:-.3});s.bp.g.visible=false;const dt=reveal(s,t,HOOK,.32);s.juan.tilma(1,ss(P(0,3).s-.3,P(0,4).e,t));s.tg.material.opacity=.12;look([0,lerp(.95,1.0,u),lerp(2.0,1.55,u)],[0,.82,.3],lerp(40,36,u))});
// 1 Mexico, 1531: the valley before dawn
add(st(1),st(2),'pre',(s,t,u)=>{s.tick(t);s.juan.g.visible=s.mary.g.visible=false;s.bushes.visible=false;s.flyBirds(t,false);look([lerp(-2,0,u),lerp(2.6,2.2,u),lerp(16,12,u)],[0,2,-8],42)});
add(st(2),st(3),'dawn',(s,t,u)=>{s.tick(t);s.mary.g.visible=false;s.bushes.visible=false;s.flyBirds(t,false);const j=s.juan;j.g.visible=true;const x=lerp(-4.5,-1.2,u),z=1.2+.5*Math.sin(x*.3);j.g.position.set(x,hf(x,z)+Math.abs(Math.sin(t*5))*.025,z);j.g.rotation.set(0,PI/2-.1,0);const w=Math.sin(t*5);j.arms([-.3,.85+.08*w,.1+.15*w],[.3,.85-.08*w,.1-.15*w]);j.tilma(-1);j.hd.rotation.set(0,0,0);j.face(t,{open:.8});look([x+1.4,hf(x,z)+1.6,z+4.6],[x+.4,hf(x,z)+1.3,z-1],40)});
// 2 birdsong; a voice calls his name
add(st(3),P(3,1).s-.15,'dawn',(s,t,u)=>{s.tick(t);s.mary.g.visible=false;s.bushes.visible=false;s.flyBirds(t,true);const j=s.juan;j.g.visible=true;const x=-1.2,z=1.2+.5*Math.sin(x*.3);j.g.position.set(x,hf(x,z),z);j.g.rotation.set(0,lerp(PI/2,PI*.95,ss(.1,.6,u)),0);j.arms([-.3,.85,.12],[.3,.85,.12]);j.tilma(-1);j.hd.rotation.set(-.35*ss(.3,.8,u),0,0);j.face(t,{open:1,awe:.4,ly:.5});look([x+.2,hf(x,z)+1.2,z+3.2],[x,hf(x,z)+2.4,z-3],44)});
add(P(3,1).s-.15,st(4),'dawn',(s,t,u)=>{s.tick(t);s.mary.g.visible=false;s.bushes.visible=false;s.flyBirds(t,true);const j=s.juan;j.g.visible=true;const x=-1.2,z=1.2+.5*Math.sin(x*.3);j.g.position.set(x,hf(x,z),z);j.g.rotation.set(0,PI*.95,0);j.arms([-.3,.85,.12],[.3,.85,.12]);j.tilma(-1);j.hd.rotation.set(-.4,0,0);j.face(t,{open:1,awe:.7,ly:.6,mouth:.35});const y=hf(x,z);look([x-.9,y+1.95,z-2.0],[x,y+1.75,z],40)});
// 3 the Lady on the hilltop
const maryAt=(s,t,p,ry=0,k=1)=>{const m=s.mary;m.g.visible=true;m.g.position.set(p.x,p.y,p.z);m.g.rotation.set(0,ry,0);m.pose(t,k)};
add(st(4),P(4,2).s-.1,'dawn',(s,t,u)=>{s.tick(t);s.bushes.visible=false;s.flyBirds(t,true);s.juan.g.visible=false;maryAt(s,t,TOP,.15,ss(st(4),st(4)+1,t));look([lerp(1.2,.9,u),TOP.y+lerp(.4,.7,u),TOP.z+lerp(5.2,4.2,u)],[TOP.x,TOP.y+1.5,TOP.z],40)});
const kneelBy=(s,t,p,ry,o={})=>{const j=s.juan;j.g.visible=true;j.g.position.set(p.x,p.y-.42*(o.k??1),p.z);j.g.rotation.set(0,ry,0);j.arms(o.a||[-.06,1.2,.34],o.a2||[.06,1.2,.34]);j.tilma(-1);j.hd.rotation.set(o.hx??-.25,0,0);j.face(t,o.f||{open:1,awe:.4,ly:.4})};
add(P(4,2).s-.1,st(5),'dawn',(s,t,u)=>{s.tick(t);s.bushes.visible=false;s.flyBirds(t,false);maryAt(s,t,TOP,.15);const p=V(TOP.x-.2,hf(TOP.x-.2,TOP.z+1.6),TOP.z+1.6);kneelBy(s,t,p,PI-.1);look([p.x+1.4,p.y+1.25,p.z+2.4],[TOP.x-.1,TOP.y+1.3,TOP.z+.4],40)});
// 4 the bishop doubts
add(st(5),st(6),'room',(s,t,u)=>{roomBase(s,t);const j=s.juan,b=s.bp;j.tilma(-1);j.arms([-.1,1.1,.32],[.1,1.1,.32]);j.face(t,{open:.9,ly:.2,fear:.15});const no=ss(P(5,1).s,P(5,1).e,t)*(1-ss(P(5,1).e,P(5,1).e+.3,t));b.hd.rotation.set(0,.3*Math.sin(t*9)*no,0);const fg=ss(P(5,2).s-.2,P(5,2).s+.2,t);b.arms([-.2,lerp(.95,1.75,fg),lerp(.3,.42,fg)],[.25,.82,.12]);b.face(t,{open:.8,mouth:.12,smile:-.1});look([lerp(-.75,-.6,u),1.8,lerp(-1.2,-.9,u)],[0,1.6,1.6],38)});
// 5 he takes the other way round the hill
add(st(6),st(7),'pre',(s,t,u)=>{s.tick(t);s.mary.g.visible=false;s.bushes.visible=false;s.flyBirds(t,false);const j=s.juan;j.g.visible=true;const x=lerp(-5,1.0,u),z=1.2+.5*Math.sin(x*.3);j.g.position.set(x,hf(x,z)+Math.abs(Math.sin(t*8))*.05,z);j.g.rotation.set(.12,PI/2,0);const w=Math.sin(t*8);j.arms([-.3,.95+.1*w,.1+.3*w],[.3,.95-.1*w,.1-.3*w]);j.tilma(-1);j.hd.rotation.set(0,-.4*ss(.55,.75,u)*(1-ss(.85,1,u)),0);j.face(t,{open:1,fear:.35,lx:-.4});look([x+2.2,hf(x,z)+1.4,z+3.8],[x,hf(x,z)+1.2,z-.5],42)});
// 6 she meets him on the road
const MEET=V(2.4,hf(2.4,1.25),1.25);
add(st(7),st(8),'pre',(s,t,u)=>{s.tick(t);s.bushes.visible=false;s.flyBirds(t,false);maryAt(s,t,MEET,-1.0,ss(st(7),P(7,0).e,t));const j=s.juan;j.g.visible=true;const x=MEET.x-1.6,z=1.2+.5*Math.sin(x*.3);j.g.position.set(x,hf(x,z),z);j.g.rotation.set(0,PI/2,0);j.arms([-.3,1.2,.3],[.3,1.2,.3]);j.tilma(-1);j.hd.rotation.set(.05,0,0);j.face(t,{open:1,fear:.4,awe:.4,mouth:.3});look([MEET.x-.6,MEET.y+1.5,MEET.z+lerp(6.0,5.4,u)],[MEET.x-.8,MEET.y+1.2,MEET.z],40)});
// 7 "Am I not here?"
add(st(8),P(8,3).s-.1,'pre',(s,t,u)=>{s.tick(t);s.bushes.visible=false;maryAt(s,t,MEET,-1.0);const p=V(MEET.x-1.3,0,MEET.z);p.y=hf(p.x,p.z);kneelBy(s,t,p,PI/2,{hx:-.15,f:{open:.9,awe:.2,smile:ss(P(8,2).s,P(8,2).e,t)*.5}});const c=sh(t,.004);if(t<P(8,2).s)look([MEET.x-2.5+c[0],MEET.y+1.7+c[1],MEET.z+2.2],[MEET.x,MEET.y+1.45,MEET.z],32);else look([MEET.x-.3,MEET.y+1.3,MEET.z+1.6],[p.x,p.y+1.2,p.z],34)});
add(P(8,3).s-.1,st(9),'pre',(s,t,u)=>{s.tick(t);s.bushes.visible=false;maryAt(s,t,MEET,-1.0);s.mary.arms([-.03,1.2,.32],[.4,1.32,.4]);const p=V(MEET.x-1.3,0,MEET.z);p.y=hf(p.x,p.z);kneelBy(s,t,p,PI/2,{k:1-ss(P(8,4).s,P(8,4).e,t),hx:-.1,f:{open:1,smile:.4,ly:.3}});look([MEET.x-.5,MEET.y+1.5,MEET.z+4.6],[MEET.x-.7,MEET.y+1.3,MEET.z],40)});
// 8 roses on the frozen hilltop
add(st(9),st(10),'dawn',(s,t,u)=>{s.tick(t);s.mary.g.visible=false;s.flyBirds(t,false);s.bushes.visible=true;const p=V(.3,hf(.3,-7.9),-7.9);kneelBy(s,t,p,PI,{k:ss(P(9,2).s-.5,P(9,2).s,t),hx:.3,a:[-.25,lerp(1.0,1.2,ss(P(9,2).s,P(9,2).e,t)),.5],f:{open:1,awe:.6,smile:.4,ly:-.4}});look([p.x+lerp(2.6,2.2,u),p.y+lerp(2.3,1.6,u),p.z-lerp(1.8,2.3,u)],[p.x-.1,p.y+.95,p.z-.4],lerp(44,40,u))});
// 9 carrying the roses down to the city
add(st(10),st(11),'day',(s,t,u)=>{s.tick(t);s.mary.g.visible=false;s.bushes.visible=true;s.flyBirds(t,false);const j=s.juan;j.g.visible=true;const x=lerp(-.5,3.2,u),z=1.2+.5*Math.sin(x*.3);j.g.position.set(x,hf(x,z)+Math.abs(Math.sin(t*5.5))*.025,z);j.g.rotation.set(0,PI/2+.35,0);j.hold();j.tilma(0);j.hd.rotation.set(.15,0,0);j.face(t,{open:.7,ly:-.5,smile:.4});look([x+2.0,hf(x,z)+1.3,z+2.6],[x,hf(x,z)+1.0,z],38)});
// 10 the cloak opens
add(st(11),st(12),'room',(s,t,u)=>{roomBase(s,t);const j=s.juan;if(t<SPILL-.2){j.hold();j.tilma(0)}else{reveal(s,t,SPILL);j.tilma(1,0)}j.face(t,{open:.9,smile:.4});s.bp.face(t,{open:.85,lx:.2,ly:-.3});s.sp.visible=t>SPILL;look([lerp(.7,.5,u),1.8,lerp(3.1,2.8,u)],[0,1.2,0],40)});
add(st(12),P(12,3).s-.15,'room',(s,t,u)=>{roomBase(s,t);const j=s.juan;reveal(s,t,SPILL);j.tilma(1,ss(P(12,1).s-.2,P(12,2).e,t));j.face(t,{open:.85,ly:-.4});s.bp.face(t,{open:1,awe:.8,mouth:.3});const k=ss(P(12,1).s-.3,P(12,2).e,t);s.tg.material.opacity=.2+.05*k;look([lerp(.9,.55,k),lerp(1.7,1.1,k),lerp(3.0,1.25,k)],[0,lerp(1.3,.92,k),lerp(.4,.3,k)],lerp(40,42,k))});
add(P(12,3).s-.15,st(13),'room',(s,t,u)=>{roomBase(s,t,{kneel:ss(P(12,3).s,P(12,3).s+.6,t)});const j=s.juan;reveal(s,t,SPILL);j.tilma(1,1);j.face(t,{open:.85,ly:-.4,smile:.2});s.bp.hd.rotation.set(.25,0,0);s.bp.arms([-.05,1.2,.32],[.05,1.2,.32]);s.bp.face(t,{open:.5,awe:.5});look([lerp(-3.3,-3.1,u),1.5,lerp(.9,.8,u)],[0,1.0,.8],50)});
// 11 the written account
add(st(13),st(14),'book',(s,t,u)=>{s.tick(t);look([lerp(.4,.15,u),lerp(1.95,1.75,u),lerp(1.0,.75,u)],[lerp(-.12,.05,u),1.12,0],lerp(40,34,u))});
// 12 the basilica today
add(st(14),st(15),'basilica',(s,t,u)=>{s.tick(t);look([lerp(.8,.3,u),lerp(2.4,2.8,u),lerp(4.6,3.2,u)],[0,lerp(3.0,3.8,u),-4.8],42)});
add(st(15),vo.total,'basilica',(s,t,u)=>{s.tick(t);const z=ss(P(16,0).s-.3,P(16,1).e,t);look([0,4.2+lerp(-.4,0,u),lerp(-1.0,-1.9,z)],[0,4.25,-4.85],lerp(42,38,z))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(ROSES|ILL|BELIEVE|FROZEN|DEBATE)$/,GOLD=/^(MARY|MOTHER|SIGN|LADY|SUN|JUANITO|TEPEYAC|TILMA|IMAGE|KNEES|REAL|HERE|HERSELF|DIEGO|JUAN|CLOAK|MEXICO)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(4,2,8,.25)');g.addColorStop(1,'rgba(4,2,8,.8)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#08060a';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[HOOK,SPILL];window.total=vo.total;
const EXP={room:1.2,pre:1.25,dawn:1.0,day:.95,book:1.3,basilica:1.25};
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.36;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const fx=t-SPILL;if(fx>0&&fx<.6){x.fillStyle=`rgba(255,245,220,${.5*Math.exp(-fx*7)})`;x.fillRect(0,0,W,H)}
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!(t>T_&&t<sc[2].a)){const q=clamp((t-c.s+.04)/.13);words(c.w,1360,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(t>T_&&t<sc[2].a){const q=clamp((t-T_)/.25),k=lerp(1.6,1,1-(1-q)**3)+.02*(t-T_);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);x.save();x.translate(W/2,900);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#08060a';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('OUR LADY OF',-150,84,'#fff','rgba(255,255,255,.5)','10px');ln('GUADALUPE',10,150,'#ffc93a','rgba(255,200,80,.8)');ln('ROSES IN DECEMBER',150,58,'#f03048','rgba(255,40,60,.7)','4px');ln('SAINT JUAN DIEGO · MEXICO',260,40,'#e8e0d0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,1).e+1.0,P(16,1).e+2.2,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
