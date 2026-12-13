// Saint Columba and the Beast of the River Ness: lit 3D cartoon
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
const soft=(c)=>tex(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64)});
const glow=(c,sz)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.setScalar(sz);return s};
// key moments
const BURST=P(7,0).s-.15,SIGN=P(9,1).s-.1,HALT=P(10,0).s,FLEE=P(11,2).s-.1,DIVE=P(5,2).s+.1;
// ======== textures
const scaleTex=()=>tex(512,512,(x,w,h)=>{x.fillStyle='#24352c';x.fillRect(0,0,w,h);for(let r=0;r<17;r++)for(let i=0;i<17;i++){const a=i*32+(r%2)*16,b=r*32;const c=['#2e4436','#22302a','#34503c','#1c2a24'][(rnd(r*17+i)*4)|0];x.fillStyle=c;x.beginPath();x.arc(a,b,17,0,PI);x.fill();x.strokeStyle='rgba(150,190,150,.28)';x.lineWidth=2;x.beginPath();x.arc(a,b,16,.15,PI-.15);x.stroke()}for(let i=0;i<500;i++){x.fillStyle=`rgba(0,0,0,${rnd(i)*.2})`;x.fillRect(rnd(i+.3)*w,rnd(i+.6)*h,3,3)}},3,3);
const waterN=(rx=10)=>{const n=256,t=tex(n,n,(x,w,h)=>{const d=x.createImageData(w,h),hh=(a,b)=>Math.sin(a*.098+b*.04)*.6+Math.sin(a*.05-b*.11)*.5+Math.sin((a+b)*.21)*.25+Math.sin(a*.37-b*.29)*.12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=hh(i+1,j)-hh(i-1,j),dy=hh(i,j+1)-hh(i,j-1),k=(j*w+i)*4;d.data[k]=128+dx*90;d.data[k+1]=128+dy*90;d.data[k+2]=255;d.data[k+3]=255}x.putImageData(d,0,0)},rx,rx);t.colorSpace=T.NoColorSpace;return t};
const plaid=(base,l1,l2)=>tex(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.globalAlpha=.45;x.fillStyle=l1;for(let i=0;i<w;i+=64){x.fillRect(i+8,0,18,h);x.fillRect(0,i+8,w,18)}x.globalAlpha=.5;x.fillStyle=l2;for(let i=0;i<w;i+=64){x.fillRect(i+40,0,5,h);x.fillRect(0,i+40,w,5)}x.globalAlpha=1;for(let i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.1)';x.fillRect(i,0,1.5,h)}},3,3);
const stoneT=(c='#7a766c',rx=2,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle='#2a2622';x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.75+rnd(a+r)*.25;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,10);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const heath=(rx=20)=>tex(512,512,(x,w,h)=>{x.fillStyle='#3a3a2a';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.globalAlpha=.3;x.fillStyle=['#5a4a5e','#4a5a36','#6a5a3a','#2e3424','#7a5a7a'][i%5];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,3+rnd(i+.2)*16,2+rnd(i+.3)*8,rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=1},rx,rx);
// ======== cast
function person(o={}){const{robe='#e8e0cc',skin='#e0b090',hair='#1a1410',beard=0,tonsure=0,cowl=0,belt=0,seed=0,robeMap}=o;const g=G(),sk=M({color:skin}),cl=M({map:robeMap||TX.cloth(robe,6,6),roughness:.9});
 const pts=[[.36,0],[.35,.1],[.29,.5],[.23,.9],[.24,1.15],[.26,1.36],[.19,1.47],[.08,1.52]].map(p=>new T.Vector2(p[0],p[1]));const body=mesh(new T.LatheGeometry(pts,40),cl,[0,0,0],[0,0,0],[1,1,.8]);g.add(body);
 if(belt)g.add(mesh(new T.TorusGeometry(.235,.018,8,30),M({color:belt}),[0,.95,0],[PI/2,0,0],[1,.8,1]));
 if(cowl)g.add(mesh(new T.TorusGeometry(.17,.07,12,28),cl,[0,1.47,-.03],[PI/2-.25,0,0]),sph(.2,cl,[0,1.55,-.2],[1.05,.8,.6]));
 g.add(cyl(.07,.075,.14,sk,[0,1.56,0]));
 const hd=G();hd.position.y=1.82;g.add(hd);
 hd.add(sph(.24,sk,[0,0,0],[1,1.05,.88]),sph(o.ns||.045,M({color:o.nose||'#c88a6a'}),[0,-.03,.215],[1,.9,1.1]),sph(.045,sk,[-.23,-.01,0],[.5,1,.8]),sph(.045,sk,[.23,-.01,0],[.5,1,.8]));
 const hm=M({color:hair,roughness:.85});
 if(tonsure)hd.add(mesh(new T.SphereGeometry(.258,36,20,0,PI*2,.62,1.0),hm,[0,.01,-.03],[-.55,0,0],[1.03,1.04,.98]),sph(.24,hm,[0,-.05,-.08],[1.03,.85,.8]));
 else if(hair)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.6),hm,[0,.02,-.03],[-1.05,0,0],[1.03,1.04,.98]),sph(.245,hm,[0,-.04,-.07],[1.03,.92,.82]));
 if(o.long)hd.add(sph(.25,hm,[0,-.2,-.1],[1.05,1.3,.7]));
 if(beard==1)hd.add(sph(.2,hm,[0,-.17,.05],[1.03,.8,.82]),mesh(new T.TorusGeometry(.06,.022,8,16,PI),hm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==2)hd.add(mesh(new T.TorusGeometry(.07,.016,8,16,PI),hm,[0,-.085,.205],[0,0,PI],[1,.5,1]),sph(.035,hm,[0,-.22,.15],[1,1.2,.8]));
 if(beard==3)hd.add(sph(.2,hm,[0,-.2,.06],[1.0,1.15,.8]),mesh(new T.TorusGeometry(.065,.022,8,16,PI),hm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(o.paint)hd.add(mesh(new T.TorusGeometry(.06,.008,6,20),new T.MeshBasicMaterial({color:'#2a4aa0'}),[-.12,.0,.19],[0,-.4,0],1,{c:0}),box(.012,.12,.01,new T.MeshBasicMaterial({color:'#2a4aa0'}),[.13,-.04,.2],[0,.5,0],{c:0}));
 const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.08,.04,.185);const w=sph(.064,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.42]);const p=G(mesh(new T.CircleGeometry(.03,24),new T.MeshBasicMaterial({color:o.iris||'#24160e'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#fff'}),[.01,.011,.001],[0,0,0],1,{c:0}));p.position.z=.028;const lid=mesh(new T.SphereGeometry(.068,24,12,0,PI*2,0,PI/2),sk,[0,0,0],[0,0,0],[1,1.1,.48]);e.add(w,p,lid);hd.add(e);const bw=box(.09,o.bh||.022,.02,M({color:o.brow||'#1a120c'}),[s*.08,.14,.205]);hd.add(bw);return{w,p,lid,bw,s,e}});
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const aR=limb(g,cl,.075,.065,.3,.29,hR),aL=limb(g,cl,.075,.065,.3,.29,hL);
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
// Saint Columba: undyed white habit, grey beard, a crook staff
function columba(){const p=person({robe:'#e9e4d6',skin:'#e6b896',hair:'#c8c4bc',beard:3,tonsure:1,cowl:1,belt:'#6a4a2a',seed:.1,nose:'#d09a7a',brow:'#a8a49c',iris:'#2a4a6a'});
 const wd=M({map:TX.wood('#7a5430',2)});const staff=G(cyl(.025,.03,2.0,wd,[0,0,0]),mesh(new T.TorusGeometry(.09,.025,8,20,PI*1.2),wd,[.09,1.0,0],[0,0,-.1]));p.g.add(staff);ink(p.g);
 p.staff=(on=1)=>{staff.visible=on;const h=p.hL.position;staff.position.set(h.x+.02,h.y+.05,h.z);staff.rotation.set(0,0,-.05)};
 p.glowH=glow('rgba(255,236,180,.9)',.6);p.g.add(p.glowH);p.glowH.visible=false;return p}
function monk(seed,c='#6a5240'){const p=person({robe:c,skin:['#e2b090','#d8a07a','#eec0a0'][seed%3],hair:['#3a2a1a','#7a4a22','#1a1410'][seed%3],tonsure:1,cowl:1,belt:'#d8ccb0',beard:seed%2?2:0,seed:seed*.17});ink(p.g);return p}
function pict(i){const cols=[['#3a4a7a','#c8a040','#a02a2a'],['#7a5a2a','#2a4a2a','#d8c090'],['#6a2a2a','#1a1a2a','#c8a040'],['#2a4a3a','#8a2a2a','#d8d0b0']][i%4];
 const p=person({robeMap:plaid(...cols),skin:['#e8b898','#dcaa86','#f0c8a8','#d49a78'][i%4],hair:['#8a3a1a','#3a2414','#b87a3a','#1a1410'][i%4],beard:i%2?1:(i==2?0:3),long:i==2,seed:i*.23+.4,paint:0});
 p.g.add(mesh(new T.CylinderGeometry(.27,.42,1.05,30,1,true,PI*.55,PI*.9),M({map:plaid(...cols),side:2}),[0,.95,-.03],[0,0,0],[1,1,.85]),sph(.04,M({color:'#c8a040',metalness:.7,roughness:.3}),[.18,1.45,.13]));
 if(i==0||i==3){const sp=G(cyl(.018,.02,2.3,M({map:TX.wood('#5a3a20',1)}),[0,0,0]),mesh(new T.ConeGeometry(.05,.22,6),M({color:'#9aa0a8',metalness:.8,roughness:.35}),[0,1.25,0]));p.g.add(sp);p.spear=sp}ink(p.g);return p}
function lantern(){const g=G();const fr=M({color:'#2a2420',metalness:.5,roughness:.5});g.add(box(.2,.02,.2,fr,[0,.14,0]),box(.2,.02,.2,fr,[0,-.14,0]),mesh(new T.ConeGeometry(.15,.12,4),fr,[0,.21,0],[0,PI/4,0]),mesh(new T.TorusGeometry(.04,.008,6,12),fr,[0,.3,0]));for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.add(box(.015,.28,.015,fr,[a*.095,0,b*.095]));g.add(mesh(new T.BoxGeometry(.17,.26,.17),new T.MeshBasicMaterial({color:'#ffcf80'}),[0,0,0],[0,0,0],1,{c:0}));ink(g);const l=new T.PointLight('#ffad60',5,10,1.5);g.add(l);const gl=glow('rgba(255,190,110,.85)',1.4);g.add(gl);g.tick=t=>{const k=1+.08*Math.sin(t*9)+.05*Math.sin(t*21);l.intensity=5*k;gl.material.opacity=.8*k};return g}
// the beast: a long neck rising from the river, a scaled head with a hinged jaw (faces +z)
function beast(){const g=G(),st=scaleTex(),m=M({map:st,bumpMap:st,bumpScale:5,roughness:.32,metalness:.1}),sp=M({color:'#141c18',roughness:.5}),bone=M({color:'#e4dcc0',roughness:.4});
 const N=30,seg=[];for(let i=0;i<N;i++){const s=sph(1,m);if(i%2==0&&i<N-3)s.add(mesh(new T.ConeGeometry(.22,.75,6),sp,[0,.95,-.15],[-.35,0,0]));g.add(s);seg.push(s)}
 const hd=G();g.add(hd);
 hd.add(sph(.45,m,[0,.12,-.05],[.9,.72,1.25]),sph(.34,m,[0,.05,.55],[.62,.4,1.25]),sph(.14,m,[-.2,.33,.28],[1,.5,1.7]),sph(.14,m,[.2,.33,.28],[1,.5,1.7]));
 for(const s of[-1,1]){hd.add(sph(.035,M({color:'#050505'}),[s*.1,.17,.93]));hd.add(mesh(new T.ConeGeometry(.07,.55,8),bone,[s*.22,.4,-.42],[-2.1,0,s*.35]));for(let k=0;k<3;k++)hd.add(mesh(new T.ConeGeometry(.05,.4,6),sp,[s*(.34+k*.03),.05-k*.12,-.25],[-1.9,0,s*(1.0+k*.2)]))}
 const eyes=[-1,1].map(s=>{const e=G();e.position.set(s*.29,.24,.3);e.rotation.y=s*.75;const b=sph(.085,new T.MeshBasicMaterial({color:'#e8e070'}),[0,0,0],[1,1,.7],[0,0,0],{c:0});const pu=box(.022,.12,.02,new T.MeshBasicMaterial({color:'#080606'}),[0,0,.06],[0,0,0],{c:0});const lid=mesh(new T.SphereGeometry(.095,20,10,0,PI*2,0,PI/2),m,[0,0,0],[0,0,0],[1,1,.8]);const gl=glow('rgba(230,230,120,.8)',.5);gl.position.z=.05;e.add(b,pu,lid,gl);hd.add(e);e.lid=lid;e.gl=gl;return e});
 const mouthM=new T.MeshBasicMaterial({color:'#3a0a10'});hd.add(sph(.3,mouthM,[0,-.05,.5],[.55,.1,1.1],[0,0,0],{c:0}));
 const tooth=(par,x,y,z,dn,s=1)=>par.add(mesh(new T.ConeGeometry(.026*s,.13*s,6),bone,[x,y,z],[dn?PI:0,0,0]));
 for(let i=0;i<8;i++)for(const s of[-1,1])tooth(hd,s*(.19-i*.014),-.07,.12+i*.1,1,i<2?1.4:1);
 const jaw=G();jaw.position.set(0,-.08,.05);hd.add(jaw);jaw.add(sph(.3,m,[0,-.1,.48],[.56,.24,1.25]),sph(.28,mouthM,[0,-.03,.46],[.5,.08,1.1],[0,0,0],{c:0}));for(let i=0;i<7;i++)for(const s of[-1,1])tooth(jaw,s*(.17-i*.014),-.01,.15+i*.1,0);
 const hm=[0,1,2].map(i=>{const h=sph(1,m);for(let k=0;k<3;k++)h.add(mesh(new T.ConeGeometry(.12,.45,6),sp,[0,.92,(k-1)*.35],[-.3,0,0]));g.add(h);return h});
 ink(g);
 const tg=V(),A=V(),Bq=V(),C=V();
 // B: base (under water), Hd: head position, F: point the head looks at, open: jaw 0-1
 const o={g,hd,jaw,eyes,pose(t,{B,Hd,F,open=0,arch=1.2,lid=1,hump=1,hb=null}){A.copy(B);C.copy(Hd);Bq.set(lerp(B.x,Hd.x,.1),Hd.y+arch,lerp(B.z,Hd.z,.1));
  for(let i=0;i<N;i++){const u=i/(N-1)*.93,s=seg[i],a=(1-u)**2,b=2*(1-u)*u,c=u*u;s.position.set(A.x*a+Bq.x*b+C.x*c,A.y*a+Bq.y*b+C.y*c,A.z*a+Bq.z*b+C.z*c);const r=lerp(.62,.33,u)*(1+.03*Math.sin(t*3-i*.6));s.scale.setScalar(r);s.visible=s.position.y>-1.2}
  hd.position.copy(Hd);hd.lookAt(F);jaw.rotation.x=open*.85;
  for(const e of eyes){e.lid.rotation.x=lerp(-1.6,.5,lid);e.gl.material.opacity=.8*lid}
  const hbase=hb||V(B.x-(Hd.x-B.x)*.6,0,B.z-(Hd.z-B.z)*.6),dx=(B.x-Hd.x),dz=(B.z-Hd.z),dl=Math.hypot(dx,dz)||1;hm.forEach((h,i)=>{h.position.set(hbase.x+dx/dl*i*1.6,lerp(-1.6,-.5+.05*Math.sin(t*2+i),hump),hbase.z+dz/dl*i*1.6);h.scale.set(1.2-i*.25,1.0-i*.2,1.2-i*.25);h.rotation.y=Math.atan2(dx,dz);h.visible=hump>.02})}};
 return o}
// splash: drops thrown from a point, and expanding rings on the water
function splash(n=160){const p=new Float32Array(n*3),gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({size:.09,color:'#cfe4ee',transparent:true,opacity:.9,depthWrite:false,map:soft('rgba(255,255,255,1)')});const o=new T.Points(gg,m);o.frustumCulled=false;
 const rings=[0,1,2,3].map(i=>{const r=mesh(new T.RingGeometry(.9,1,48),new T.MeshBasicMaterial({color:'#bcd4e0',transparent:true,depthWrite:false,side:2}),[0,.02,0],[-PI/2,0,0],1,{c:0,r:0});return r});
 o.rings=rings;o.go=(dt,c,pw=1,sz=1)=>{o.visible=dt>=0&&dt<2.5;for(let i=0;i<n;i++){const a=rnd(i)*PI*2,r=rnd(i+.3)*.6*pw,v=(1.5+rnd(i+.6)*3)*pw,y=c.y+v*dt-4.9*dt*dt;p[i*3]=c.x+Math.cos(a)*(r+dt*1.2*pw*rnd(i+.8));p[i*3+1]=y<0?-9:y;p[i*3+2]=c.z+Math.sin(a)*(r+dt*1.2*pw*rnd(i+.8))}gg.attributes.position.needsUpdate=true;m.size=.09*sz;m.opacity=.9*clamp(1-dt/2);
  rings.forEach((r,i)=>{const d=dt-i*.25;r.visible=d>0&&d<3;const s=(.3+d*1.4)*pw;r.scale.set(s,s,1);r.position.set(c.x,.02,c.z);r.material.opacity=.5*clamp(1-d/3)})};return o}
// ======== SETS
const S={};
const hf=(x,z)=>{const n=ss(3.0,4.5,z),f=ss(-4.4,-5.8,z);return -1.3+n*(1.55+(z-4.5)*.14)+f*(1.6+(-5.8-z)*.3)+.07*Math.sin(x*.8+z*.5)+.04*Math.sin(x*2.3-z*1.6)};
const at=(x,z)=>V(x,hf(x,z),z);
const BOAT=V(1.7,0,-4.75),C0=at(.2,5.25),CAIRN=at(-3.7,6.4);
function pine(i){const g=G(cyl(.06,.1,1,M({color:'#3a2a20'}),[0,.5,0]));const m=M({color:['#1e3428','#24382a','#1a2e24'][i%3],roughness:.9});for(let k=0;k<5;k++)g.add(mesh(new T.ConeGeometry(.75-k*.12,.9,9),m,[0,.9+k*.45,0]));return ink(g)}
function rock(i,s=.4){const r=mesh(new T.DodecahedronGeometry(s,0),M({color:['#5a5a58','#4a4c4a','#6a645c'][i%3],roughness:.95}),[0,0,0],[rnd(i)*3,rnd(i+.4)*3,0],[1,.6+rnd(i+.2)*.4,1]);return r}
function coble(){const g=G(),wm=M({map:TX.wood('#5a3a22',8,1,1),side:2});const hull=mesh(new T.SphereGeometry(1,32,16,0,PI*2,PI/2,PI/2),wm,[0,.3,0],[0,0,0],[.55,.42,1.35]);g.add(hull,box(1.0,.05,.2,wm,[0,.22,.2]),box(1.0,.05,.2,wm,[0,.22,-.6]));
 const oar=()=>G(cyl(.02,.02,1.8,M({map:TX.wood('#8a6a40',1)}),[0,0,0]),box(.12,.35,.02,M({map:TX.wood('#8a6a40',1)}),[0,-.85,0]));const o1=oar(),o2=oar();o1.position.set(-.5,.35,0);o1.rotation.set(0,0,1.3);o2.position.set(.5,.35,0);o2.rotation.set(0,0,-1.3);g.add(o1,o2);g.oars=[o1,o2];ink(g);return g}
S.river=(mode='dusk')=>{const s=new T.Scene();const today=mode=='today';
 s.fog=new T.FogExp2(today?'#8a9aa8':'#1c2c3c',today?.035:.028);
 const sk=today?K.sky('#5a7a9a','#a8b8c4','#f0d8c0',{stars:0}):K.sky('#08142a','#24425a','#d0804e',{stars:260,moon:[28,30,-62,3.2]});s.add(sk);
 const pm=new T.PMREMGenerator(R),envS=new T.Scene();envS.add(today?K.sky('#5a7a9a','#a8b8c4','#f0d8c0',{stars:0}):K.sky('#08142a','#24425a','#d0804e',{stars:0}));const env=pm.fromScene(envS,.02).texture;
 const mc=today?['#5a6a7a','#7a8894']:['#101c2a','#1a2a3a'];s.add(K.mountains(-44,13,mc[0],7,200),K.mountains(-30,7,mc[1],21,160));const back=K.mountains(-40,9,mc[0],33,200);back.rotation.y=PI;s.add(back);
 s.add(K.ground(90,220,M({map:heath(30)}),hf));
 const wn=waterN(40);const water=mesh(new T.PlaneGeometry(140,140),new T.MeshStandardMaterial({color:today?'#2a3a44':'#0a1418',roughness:.06,metalness:.55,envMap:env,envMapIntensity:today?.8:.7,normalMap:wn,normalScale:new T.Vector2(.14,.14)}),[0,0,0],[-PI/2,0,0],1,{c:0});s.add(water);s.wn=wn;
 // moon glitter on the water
 if(!today){const gl=mesh(new T.PlaneGeometry(3,40),new T.MeshBasicMaterial({map:tex(64,512,(x,w,h)=>{for(let i=0;i<500;i++){x.fillStyle=`rgba(220,230,255,${rnd(i)*.5})`;x.fillRect(rnd(i+.2)*w,rnd(i+.4)*h,2+rnd(i)*8,1.5)}}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5}),[3,.015,-20],[-PI/2,0,-.42],1,{c:0,r:0});s.add(gl)}
 for(let i=0;i<40;i++){const z=i%2?4.2+rnd(i)*3:-5.4-rnd(i)*4,x=(rnd(i+.3)-.5)*30;if(Math.abs(x)<2.5&&z>0)continue;const r=rock(i,.25+rnd(i+.7)*.5);r.position.set(x,hf(x,z)+.05,z);s.add(r)}
 for(let i=0;i<70;i++){const far=i<46,x=(rnd(i+1.3)-.5)*44,z=far?-7-rnd(i+.5)*14:8+rnd(i+.5)*8;if(!far&&Math.abs(x)<6)continue;const q=pine(i);q.position.set(x,hf(x,z)-.1,z);q.scale.setScalar(1+rnd(i+.9)*1.4);s.add(q)}
 K.tufts(s,260,hf,i=>{const n=i%2;return[(rnd(i)-.5)*24,n?4.6+rnd(i+.3)*5:-5.8-rnd(i+.3)*5]},today?'#8a8a5a':'#5a5a40');
 K.tufts(s,120,hf,i=>[(rnd(i+9)-.5)*20,i%2?4.4+rnd(i+.7)*4:-6-rnd(i+.7)*4],'#6a4a6a');
 // mooring post and the boat
 const post=cyl(.07,.08,1.2,M({map:TX.wood('#4a3020',1)}),[BOAT.x+.9,hf(BOAT.x+.9,-5.6)+.4,-5.6]);s.add(ink(post));s.boat=coble();s.add(s.boat);const bl=new T.PointLight('#9ab8ff',4,7,1.5);bl.position.set(BOAT.x+1,2.2,BOAT.z+1.5);s.add(bl);
 // the cairn for the drowned man
 const cn=G();for(let i=0;i<22;i++){const r=rock(i+50,.18+rnd(i)*.12);const a=rnd(i+.1)*PI*2,d=rnd(i+.2)*.6*(1-i/30);r.position.set(Math.cos(a)*d*1.3,.1+i*.025,Math.sin(a)*d*.6);cn.add(r)}cn.add(mesh(new T.SphereGeometry(.8,24,12,0,PI*2,0,PI/2),M({map:TX.dirt(1,1)}),[0,-.05,0],[0,0,0],[1.4,.35,.7]));cn.position.copy(CAIRN);s.add(ink(cn));s.torch=lantern();s.torch.position.set(CAIRN.x+.9,CAIRN.y+1.35,CAIRN.z+.6);s.add(s.torch,ink(cyl(.03,.03,1.4,M({map:TX.wood('#4a3020',1)}),[CAIRN.x+.9,CAIRN.y+.6,CAIRN.z+.6])));
 // mist
 s.mist=[...Array(16)].map((_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft('rgba(200,215,235,1)'),transparent:true,depthWrite:false,opacity:today?.16:.11}));m.scale.set(8,1.6,1);s.add(m);return m});
 // lights
 s.add(new T.HemisphereLight(today?'#c8d8e8':'#4a6a98',today?'#4a4030':'#141018',today?1.4:.85));s.moon=dirL(s,today?[-10,6,-14]:[9,10,-9],today?2.4:1.5,today?'#ffe0c0':'#a8c4ff',12,[0,0,1.5]);s.rim=new T.DirectionalLight(today?'#ffd8b0':'#ff9a68',today?.6:.9);s.rim.position.set(-3,2,-14);s.add(s.rim);
 if(!today){
  s.col=columba();s.add(s.col.g);s.lugne=monk(1,'#5a4434');s.add(s.lugne.g);s.mk=monk(2,'#6e5a44');s.add(s.mk.g);s.lan=lantern();s.add(s.lan);
  s.picts=[0,1,2,3].map(i=>{const p=pict(i);s.add(p.g);return p});s.beast=beast();s.add(s.beast.g);s.sp=splash();s.add(s.sp,...s.sp.rings);s.sp2=splash(120);s.add(s.sp2,...s.sp2.rings);
  // the traced cross of light
  const cm=new T.MeshBasicMaterial({color:'#fff0c8',transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});s.cv=mesh(new T.PlaneGeometry(.06,1),cm,[0,0,0],[0,0,0],1,{c:0,r:0});s.ch=mesh(new T.PlaneGeometry(1,.06),cm.clone(),[0,0,0],[0,0,0],1,{c:0,r:0});s.cg=glow('rgba(255,230,170,.9)',1.6);s.add(s.cv,s.ch,s.cg);
  s.wake=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:soft('rgba(190,215,230,.7)'),transparent:true,depthWrite:false,opacity:0}),[0,.02,0],[-PI/2,0,0],1,{c:0,r:0});s.add(s.wake)}
 else{// a ruined tower on a point of land
  const tw=M({map:stoneT('#8a8478',1,3)});const tower=G(box(2.4,6,2.4,tw,[0,3,0]));for(let i=0;i<4;i++)tower.add(box(.5,.6,.5,tw,[-.95+i*.63,6.3,1.0]),box(.5,.6,.5,tw,[1.0,6.3,-.95+i*.63]));for(const y of[2,3.6,5])tower.add(box(.3,.55,.05,M({color:'#14100e'}),[.3,y,1.22]));tower.add(box(4,1.4,.5,tw,[-2.6,.7,1]),box(.6,2.4,.5,tw,[-4.4,1.2,1]));tower.position.set(-6,hf(-6,-8),-8);tower.rotation.y=.4;s.add(ink(tower));
  s.wake=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex(128,128,x=>{x.strokeStyle='rgba(230,240,250,.8)';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(64,10+i*4);x.lineTo(10+i*4,118);x.moveTo(64,10+i*4);x.lineTo(118-i*4,118);x.stroke()}}),transparent:true,depthWrite:false,opacity:.5}),[0,.02,0],[-PI/2,0,0],1,{c:0,r:0});s.add(s.wake)}
 s.tick=t=>{sk.tick(t);wn.offset.set(t*.012,t*.02);s.mist.forEach((m,i)=>{m.position.set(((rnd(i)*40+t*.25*(.5+rnd(i+.2)))%40)-20,.35+rnd(i+.4)*.5,-4.5+rnd(i+.6)*8);m.material.rotation=0});s.lan&&s.lan.tick(t);s.torch&&s.torch.tick(t+1.3)};return s};
// underwater: the riverbed, green and black, the surface far above
S.deep=()=>{const s=new T.Scene();s.background=new T.Color('#03110e');s.fog=new T.FogExp2('#0a2a22',.16);
 s.add(K.ground(40,100,M({map:TX.dirt(6,6),color:'#5a6a50'}),(x,z)=>.15*Math.sin(x*.7+z*.4)));
 for(let i=0;i<30;i++){const r=rock(i+80,.3+rnd(i)*.6);r.position.set((rnd(i+.2)-.5)*14,.1,-rnd(i+.4)*12+3);s.add(r)}
 s.weed=[...Array(40)].map((_,i)=>{const w=mesh(new T.ConeGeometry(.05,1.2+rnd(i)*1.4,5),M({color:['#2a4a2a','#3a5a30','#1e3a24'][i%3]}),[(rnd(i+.5)-.5)*12,.5,-rnd(i+.7)*10+3],[0,0,0]);w.geometry.translate(0,.4,0);s.add(w);return w});
 const surf=mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({color:'#5a9a8a',map:tex(256,256,(x,w,h)=>{x.fillStyle='#406a60';x.fillRect(0,0,w,h);for(let i=0;i<200;i++){x.strokeStyle=`rgba(200,240,220,${rnd(i)*.5})`;x.lineWidth=1+rnd(i)*2;x.beginPath();x.ellipse(rnd(i+.1)*w,rnd(i+.2)*h,10+rnd(i+.3)*20,5+rnd(i+.4)*10,rnd(i)*3,0,7);x.stroke()}},14,14),fog:false,side:2,transparent:true,opacity:.7}),[0,5.2,0],[PI/2,0,0],1,{c:0,r:0});s.add(surf);s.surf=surf;
 s.rays=[...Array(7)].map((_,i)=>{const r=mesh(new T.PlaneGeometry(.6+rnd(i)*.8,7),new T.MeshBasicMaterial({map:soft('rgba(150,220,200,.5)'),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.25,fog:false}),[(i-3)*1.4,2.5,-2-rnd(i)*3],[0,0,.25],1,{c:0,r:0});s.add(r);return r});
 // the swimmer, seen from below as a dark shape
 const dk=new T.MeshBasicMaterial({color:'#0a1414'});const sw=G(mesh(new T.CapsuleGeometry(.2,.9,6,12),dk,[0,0,0],[PI/2,0,0],1,{c:0}),sph(.17,dk,[0,0,-.75]));sw.legs=[-1,1].map(q=>{const l=mesh(new T.CapsuleGeometry(.08,.8,4,8),dk,[q*.12,0,.9],[PI/2,0,0],1,{c:0});l.geometry.translate(0,-.35,0);sw.add(l);return l});sw.arms=[-1,1].map(q=>{const a=mesh(new T.CapsuleGeometry(.06,.7,4,8),dk,[q*.25,0,-.55],[PI/2,0,0],1,{c:0});sw.add(a);return a});s.add(sw);s.sw=sw;
 s.beast=beast();s.add(s.beast.g);s.bub=[...Array(40)].map((_,i)=>{const b=sph(.03+rnd(i)*.03,new T.MeshBasicMaterial({color:'#9ad0c0',transparent:true,opacity:.6}),[0,0,0],1,[0,0,0],{c:0});s.add(b);return b});
 s.add(new T.HemisphereLight('#4a9a8a','#0a1a10',1.2));s.key=dirL(s,[2,12,2],1.4,'#8ad0c0',8,[0,0,0]);
 s.tick=t=>{s.weed.forEach((w,i)=>{w.rotation.z=.25*Math.sin(t*1.2+i);w.rotation.x=.15*Math.sin(t*.9+i*2)});surf.material.map.offset.set(t*.02,t*.03);s.rays.forEach((r,i)=>r.material.opacity=.18+.1*Math.sin(t*.8+i*1.7))};return s};
// Iona: Adomnan writes at night by a candle
S.iona=()=>{const s=new T.Scene();s.background=new T.Color('#050408');const wl=M({map:stoneT('#6a645a',2,1.5)});
 s.add(box(8,.1,8,M({map:TX.wood('#4a3020',8)}),[0,-.05,0]),box(8,4,.3,wl,[0,2,-2.2]),box(.3,4,8,wl,[-2.6,2,0]),box(.3,4,8,wl,[2.6,2,0]));
 // small round-headed window: the sea under the moon
 const win=mesh(new T.PlaneGeometry(.7,1.0),new T.MeshBasicMaterial({map:tex(256,384,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a3a');g.addColorStop(.55,'#3a5a7a');g.addColorStop(.56,'#1a2a3a');g.addColorStop(1,'#0a141e');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#e8eefc';x.beginPath();x.arc(170,90,22,0,7);x.fill();for(let i=0;i<80;i++){x.fillStyle=`rgba(220,230,255,${rnd(i)*.6})`;x.fillRect(150+(rnd(i+.3)-.5)*60*rnd(i+.5)*2,220+rnd(i+.7)*150,6+rnd(i)*10,1.5)}x.fillStyle='#0c1218';x.beginPath();x.moveTo(0,212);x.lineTo(60,190);x.lineTo(110,205);x.lineTo(110,215);x.lineTo(0,215);x.fill()})}),[-.9,2.2,-2.04],[0,0,0],1,{c:0,r:0});s.add(win,mesh(new T.CircleGeometry(.35,24,0,PI),win.material,[-.9,2.7,-2.04],[0,0,0],1,{c:0,r:0}));
 const tw=M({map:TX.wood('#6a4428',3)});const desk=G(box(1.3,.06,.8,tw,[0,.92,0],[.35,0,0]),box(.07,.9,.6,tw,[-.6,.45,0]),box(.07,.9,.6,tw,[.6,.45,0]));desk.position.set(.1,0,-.6);s.add(ink(desk));
 const page=tex(1024,768,(x,w,h)=>{x.fillStyle='#e8d8b0';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,90,50,.25)';x.fillRect(w/2-6,0,12,h);x.fillStyle='#8a1a1a';x.fillRect(60,60,96,110);x.fillStyle='#e8d8b0';x.font='900 84px Mont';x.fillText('C',78,150);x.fillStyle='#2a2018';for(let sd=0;sd<2;sd++)for(let i=0;i<16;i++){let a=sd*w/2+(sd||i>3?60:180);const y=(sd?60:80)+i*36;if(!sd&&i>9)break;while(a<sd*w/2+w/2-50){const l=14+rnd(i*31+a+sd*7)*44;x.globalAlpha=.8;x.fillRect(a,y,l,7);a+=l+10}}x.globalAlpha=1;
  // a little picture of the beast and the swimmer
  x.save();x.translate(60,520);x.strokeStyle='#2a3a6a';x.lineWidth=4;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,i*30+150);for(let k=0;k<12;k++)x.quadraticCurveTo(k*36+18,i*30+140,k*36+36,i*30+150);x.stroke()}x.fillStyle='#2a5a3a';x.beginPath();x.moveTo(60,170);x.quadraticCurveTo(80,20,170,40);x.lineTo(200,60);x.lineTo(160,70);x.quadraticCurveTo(110,80,110,170);x.fill();x.fillStyle='#c8a040';x.beginPath();x.arc(160,50,6,0,7);x.fill();x.fillStyle='#e0b090';x.beginPath();x.arc(330,150,14,0,7);x.fill();x.restore()});
 const book=G(box(1.1,.04,.78,M({color:'#3a1a10'}),[0,0,0]),mesh(new T.PlaneGeometry(1.06,.74),M({map:page}),[0,.025,0],[-PI/2,0,0]));book.position.set(.1,.97,-.6);book.rotation.x=.35;s.add(ink(book));
 const c1=K.candle();c1.position.set(-.5,.98,-.85);c1.l.userData.i=4.5;s.add(c1);s.c1=c1;
 s.ad=monk(0,'#4a3a2e');s.ad.g.position.set(.1,-.55,.35);s.ad.g.rotation.y=PI;s.add(s.ad.g);
 const quill=G(cyl(.006,.004,.35,M({color:'#f0ece0'}),[0,.17,0]),mesh(new T.ConeGeometry(.03,.25,4),M({color:'#f4f0e8'}),[0,.25,0],[0,0,0],[1,1,.2]));s.add(quill);s.quill=quill;
 s.add(new T.HemisphereLight('#6a7aa0','#1a1008',.45));s.key=spot(s,[-.9,2.6,-2.4],[.1,1,-.4],6,'#a8c0ff',.6);
 s.tick=t=>{s.c1.tick(t);const a=s.ad;a.arms([lerp(-.05,.05,.5+.5*Math.sin(t*3)),1.62,.62+.03*Math.sin(t*6)],[.3,1.55,.5]);a.hd.rotation.set(.45,0,0);a.face(t,{open:.55,ly:-.9});a.g.updateMatrixWorld(true);quill.position.copy(a.hR.position).applyMatrix4(a.g.matrixWorld);quill.rotation.set(-.6,0,.3)};return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>cache[k]||(cache[k]=(k=='today'?S.river('today'):k=='river'?S.river():S[k]()));
const add=(a,b,set,f)=>sc.push({a,b,set,f});
// river layout: put everyone in their places, hidden pieces off
const PICT=[at(-2.5,5.6),at(-3.7,5.1),at(-4.9,5.6),at(-5.4,6.7)];
const BH=V(-.7,1.5,-.85),SWIM=V(1.25,0,-.45);
const swimAt=(t,p)=>p; // placeholder
function base(s,t){s.tick(t);const c=s.col,l=s.lugne,m=s.mk;
 for(const q of[c,l,m,...s.picts]){q.g.visible=true;q.g.rotation.set(0,PI,0);q.hd.rotation.set(0,0,0);q.body.visible=true}
 c.g.position.copy(C0);c.arms([-.3,.85,.15],[.32,1.0,.22]);c.staff();c.face(t,{open:.8});c.glowH.visible=false;
 l.g.position.copy(at(1.2,5.0));l.arms([-.3,.8,.1],[.3,.8,.1]);l.face(t,{open:.85});
 m.g.position.copy(at(-.85,5.75));m.arms([-.3,.8,.1],[.25,1.3,.35]);m.face(t,{open:.85});
 s.picts.forEach((p,i)=>{p.g.position.copy(PICT[i]);p.g.rotation.y=PI+[.5,.3,-.2,.6][i];p.arms([-.3,.8,.1],[.3,.8,.1]);p.face(t,{open:.85,lx:.3});if(p.spear){const h=p.hL.position;p.spear.position.set(h.x,h.y+.2,h.z);p.spear.rotation.set(0,0,0)}});
 m.g.updateMatrixWorld(true);const lh=m.g.localToWorld(V(.25,1.3,.35));s.lan.position.set(lh.x,lh.y+.32,lh.z);
 s.beast.g.visible=false;s.sp.go(-1,V());s.sp2.go(-1,V());s.cv.visible=s.ch.visible=s.cg.visible=false;s.wake.material.opacity=0;
 s.boat.position.set(BOAT.x,.02*Math.sin(t*1.3),BOAT.z);s.boat.rotation.set(0,.25,.02*Math.sin(t));s.boat.oars.forEach((o,i)=>o.rotation.set(0,0,(i?-1:1)*1.3))}
const walk=(p,t,sp=5,amp=.25)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.06*w,.1+amp*w],[.3,.85-.06*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.025};
// Lugne swimming: only head and arms above the water
function swim(s,t,p,ry=PI,k=1){const l=s.lugne;l.g.position.set(p.x,-1.7+.04*Math.sin(t*4),p.z);l.g.rotation.set(0,ry,0);l.body.visible=false;const a=t*3.2;l.arms([-.35,1.75+.25*Math.sin(a)*k,.3+.35*Math.cos(a)*k],[.35,1.75+.25*Math.sin(a+PI)*k,.3+.35*Math.cos(a+PI)*k]);l.hd.rotation.set(-.35,0,0)}
// beast at a stage of its attack: r rise 0-1, g lunge 0-1, back flee 0-1
function beastAt(s,t,{r=1,g=0,open=0,back=0,lid=1,hump=null}){const b=s.beast;b.g.visible=true;const B=V(-3.0-back*4,-1.3,-2.0-back*3.5);const H0=V(-2.4-back*4,lerp(-.8,3.3,r)-back*2.8,-1.6-back*3.4);const Hd=H0.clone().lerp(BH,g*(1-back));const F=g>.3?V(SWIM.x,.5,SWIM.z):V(Hd.x+1.5,Hd.y-.3,Hd.z+2.5);const sway=.06*Math.sin(t*2.1);Hd.x+=sway;b.pose(t,{B,Hd,F,open,arch:lerp(.4,1.0,r)*(1-back*.5),lid,hump:hump??r*(1-back)});return Hd}
// 0 hook: dark water, a ripple, something huge under it; then the mourners
add(0,P(0,2).s-.15,'river',(s,t,u)=>{base(s,t);beastAt(s,t,{r:.17+.05*u,lid:ss(.5,1.6,t)});s.sp.go(t*.4+.3,V(-2.6,0,-1.5),.5,.6);look([lerp(-.6,-.9,u),.55,lerp(3.0,2.6,u)],[-2.4,.0,-1.5],34)});
add(P(0,2).s-.15,st(1),'river',(s,t,u)=>{base(s,t);for(const q of[s.col,s.lugne,s.mk])q.g.visible=false;s.picts.forEach((p,i)=>{p.g.lookAt(CAIRN.x,p.g.position.y,CAIRN.z);p.hd.rotation.set(.35,0,0);p.face(t,{open:.5,ly:-.8,mouth:.05});p.arms([-.1,1.05,.25],[.1,1.05,.25])});look([lerp(-3.2,-3.4,u),1.75,lerp(10.4,9.8,u)],[-3.7,1.0,6.0],36)});
// 1 Scotland, the sixth century: the glen at dusk
add(st(1),st(2),'river',(s,t,u)=>{base(s,t);for(const q of[s.col,s.lugne,s.mk])q.g.visible=false;s.picts.forEach(p=>p.g.visible=false);look([lerp(6,4,u),lerp(4.5,3.6,u),lerp(16,13,u)],[-1,1,-4],44)});
// 2 Columba comes along the bank with his monks
add(st(2),st(3),'river',(s,t,u)=>{base(s,t);s.picts.forEach(p=>p.g.visible=false);const dx=lerp(5,1.2,u);[s.col,s.lugne,s.mk].forEach((q,i)=>{const p=at(dx+[0,1.1,.9][i],[5.25,5.0,5.75][i]);q.g.position.copy(p);q.g.position.y+=walk(q,t+i*.7);q.g.rotation.y=-PI/2});s.col.arms([-.3,.85,.12],[.3,1.0,.2]);s.col.staff();s.col.face(t,{open:.8,ly:.1});s.mk.arms([-.3,.85,.1],[.25,1.3,.35]);s.mk.g.updateMatrixWorld(true);const lh=s.mk.g.localToWorld(V(.25,1.3,.35));s.lan.position.set(lh.x,lh.y+.32,lh.z);const c=s.col.g.position;look([c.x-2.6,c.y+1.7,c.z-2.4],[c.x+.3,c.y+1.5,c.z],40)});
// 3 they find the Picts burying a man; the dark water
add(st(3),P(3,2).s-.15,'river',(s,t,u)=>{base(s,t);s.col.g.position.copy(at(-1.3,5.4));s.col.g.rotation.y=-PI/2-.5;s.col.face(t,{open:.75,ly:-.5});s.col.hd.rotation.set(.2,0,0);s.picts.forEach((p,i)=>{p.g.lookAt(CAIRN.x,p.g.position.y,CAIRN.z);p.hd.rotation.set(.3,0,0);p.face(t,{open:.55,ly:-.7})});look([lerp(-1.8,-2.2,u),2.2,lerp(11.2,10.6,u)],[-2.9,1.1,5.8],40)});
add(P(3,2).s-.15,st(4),'river',(s,t,u)=>{base(s,t);beastAt(s,t,{r:.06,lid:0,hump:.75});s.sp.go(-1,V());const k=ss(0,1,u);look([lerp(1.0,.4,k),lerp(1.1,.8,k),lerp(2.6,1.8,k)],[-3.2,-.2,-2.8],36)});
// 4 Columba points to the boat on the far bank, and asks Lugne
add(st(4),P(4,2).s-.1,'river',(s,t,u)=>{base(s,t);const c=s.col;c.arms([-.25,1.55,.75],[.32,1.0,.22]);c.staff();c.face(t,{open:.85,lx:-.2});if(t<P(4,1).s-.1)look([C0.x+1.5,C0.y+1.7,C0.z-2.6],[C0.x-.1,C0.y+1.55,C0.z],38);else look([C0.x+.4,C0.y+1.85,C0.z+.9],[BOAT.x,.3,BOAT.z],lerp(30,24,ss(P(4,1).s,P(4,1).e,t)))});
add(P(4,2).s-.1,st(5),'river',(s,t,u)=>{base(s,t);const c=s.col,l=s.lugne;c.g.rotation.y=PI-1.0;l.g.rotation.y=PI+1.2;c.face(t,{open:.85,mouth:.2*Math.abs(Math.sin(t*9))});l.face(t,{open:.95,awe:.2});l.hd.rotation.set(.1*Math.sin(t*6)*ss(P(4,3).s,P(4,4).s,t),0,0);look([.6,1.95,2.4],[.6,1.75,5.15],36)});
// 5 Lugne throws off his cloak and dives
add(st(5),DIVE+1.4,'river',(s,t,u)=>{base(s,t);const l=s.lugne;const k=ss(DIVE-.3,DIVE+.35,t);const x=1.2,z=lerp(5.0,3.4,k),y=hf(x,5.0)+Math.sin(k*PI)*.6-k*1.3;l.g.position.set(x,y,z);l.g.rotation.set(-1.4*ss(DIVE-.2,DIVE+.3,t),PI,0);const cl=ss(P(5,1).s,P(5,1).e,t);l.arms([lerp(-.3,-.45,cl),lerp(.8,1.95,Math.max(cl*(1-k),k)),lerp(.1,.3,k)],[lerp(.3,.45,cl),lerp(.8,1.95,Math.max(cl*(1-k),k)),lerp(.1,.3,k)]);l.face(t,{open:1,mouth:.1});l.g.visible=t<DIVE+.45;s.sp.go(t-DIVE-.38,V(1.2,0,3.1),.8);const c=s.col;c.face(t,{open:.85});look([lerp(3.4,3.1,u),lerp(1.6,1.3,u),lerp(2.0,1.7,u)],[1.0,lerp(1.1,.5,k),lerp(4.6,3.6,k)],42)});
add(DIVE+1.4,st(6),'river',(s,t,u)=>{base(s,t);const z=lerp(2.6,1.0,u);swim(s,t,V(1.2,0,z));s.wake.material.opacity=.4;s.wake.scale.set(.8,2,1);s.wake.position.set(1.2,.02,z+.9);look([2.4,1.3,z+3.2],[1.2,0,z-.5],38)});
// 6 underwater: the beast on the riverbed opens its eye
add(st(6),st(7),'deep',(s,t,u)=>{s.tick(t);const b=s.beast;b.g.visible=true;const k=ss(P(6,1).s,P(6,1).e,t);b.pose(t,{B:V(-3,0.4,-6),Hd:V(-.2,.55+k*.3,-1.2),F:V(.4,1.2+k*2,1.6),open:0,arch:.1,lid:ss(P(6,1).s+.2,P(6,1).s+.8,t),hump:0,hb:V(-5,-9,-9)});const sw=s.sw;sw.position.set(lerp(-1,1.4,u),4.9,lerp(-.5,0,u));sw.rotation.set(0,-.4,0);sw.legs.forEach((l,i)=>l.rotation.x=PI/2+.35*Math.sin(t*7+i*PI));sw.arms.forEach((a,i)=>a.rotation.x=PI/2+.5*Math.sin(t*3+i*PI));s.bub.forEach((q,i)=>{const y=((t*.6+rnd(i)*5)%5);q.position.set(-.2+(rnd(i+.3)-.5)*.6+.1*Math.sin(t*2+i),.8+y,-1+(rnd(i+.6)-.5)*.6);q.visible=k>.1});if(t<P(6,1).s)look([lerp(3.0,2.2,u),lerp(1.6,1.3,u),lerp(2.0,1.4,u)],[0,2.8,-1],50);else look([lerp(2.6,1.9,k),lerp(2.0,1.6,k),lerp(1.4,.9,k)],[-.1,.9,-1.0],lerp(34,30,k))});
// 7 it bursts from the river, jaws open, at the swimmer
add(st(7),P(7,2).s-.1,'river',(s,t,u)=>{base(s,t);swim(s,t,SWIM,PI,.6);s.lugne.face(t,{open:1,fear:.9,mouth:.6});s.lugne.hd.rotation.set(-.1,-.7,0);const r=ss(BURST,BURST+1.1,t);const Hd=beastAt(s,t,{r,open:.5*ss(BURST+.5,BURST+1.2,t)});s.sp.go(t-BURST,V(-2.4,0,-1.6),1.6,1.4);const c=sh(t,.04*r);look([2.4+c[0],.35+c[1],1.9],[-1.6,lerp(.6,2.4,r),-1.5],46)});
add(P(7,2).s-.1,st(8),'river',(s,t,u)=>{base(s,t);swim(s,t,SWIM,PI-.4,.3);s.lugne.face(t,{open:1,fear:1,mouth:.7});s.lugne.hd.rotation.set(-.25,-.9,0);const g=ss(P(7,2).s,P(7,3).e+.2,t);beastAt(s,t,{r:1,g:g*.85,open:.9+.1*Math.sin(t*14)});s.sp2.go(t-P(7,2).s,V(-1.5,0,-1.2),.9,1.2);const c=sh(t,.05);look([2.8+c[0],.8+c[1],1.2],[-.4,lerp(2.2,1.4,g),-.9],lerp(40,34,u))});
// 8 the Picts freeze; the monks cannot breathe
add(st(8),st(9),'river',(s,t,u)=>{base(s,t);beastAt(s,t,{r:1,g:.85,open:.8});swim(s,t,SWIM,PI-.4,.3);s.picts.forEach((p,i)=>{p.g.rotation.y=PI+[.2,.1,-.15,.3][i];p.face(t,{open:1,fear:1,mouth:.7});p.arms([-.3,1.3,.4],[.3,1.25+(i%2)*.4,.35])});s.mk.face(t,{open:1,fear:.9,mouth:.5});s.mk.arms([-.08,1.75,.25],[.25,1.3,.35]);if(t<P(8,2).s-.15)look([lerp(-3.4,-3.6,u),1.8,lerp(1.2,1.6,u)],[-3.7,1.5,5.4],40);else look([-.6,1.85,3.2],[-.7,1.75,5.7],34)});
// 9 Columba raises his hand and traces the cross in the air
const cross=(s,t,ox=0)=>{const c=s.col;c.g.updateMatrixWorld(true);const p=c.g.localToWorld(V(-.3,2.3,.6));const v=ss(SIGN,SIGN+.6,t),h=ss(SIGN+.7,SIGN+1.3,t);s.cv.visible=v>0;s.ch.visible=h>0;s.cg.visible=v>0;s.cv.position.set(p.x,p.y-.05-(1-v)*.3,p.z);s.cv.scale.set(1,v*.85,1);s.ch.position.set(p.x,p.y+.05,p.z);s.ch.scale.set(h*.6,1,1);[s.cv,s.ch].forEach(m=>{m.quaternion.copy(cam.quaternion);m.material.opacity=lerp(.95,.55,ss(SIGN+1.5,SIGN+4,t))});s.cg.position.copy(p);s.cg.material.opacity=.7*v};
const raise=(c,t,k)=>{const v=ss(SIGN,SIGN+.6,t),h=ss(SIGN+.7,SIGN+1.3,t);const tr=t>SIGN&&t<SIGN+1.4?[-.3+lerp(0,0,v)+lerp(.15,-.15,h)*(h>0&&h<1?1:0),lerp(2.45,2.0,v*(1-h))+(h>0?.0:0),.55]:[-.3,2.3,.55];c.arms([lerp(-.3,tr[0],k),lerp(.85,tr[1],k),lerp(.15,tr[2],k)],[.32,1.0,.22]);c.staff()};
add(st(9),st(10),'river',(s,t,u)=>{base(s,t);beastAt(s,t,{r:1,g:.85,open:.8});swim(s,t,SWIM,PI-.4,.3);const c=s.col,k=ss(P(9,0).s,P(9,0).e-.3,t);raise(c,t,k);c.face(t,{open:.95,stern:.8});c.hd.rotation.set(-.12,0,0);c.glowH.visible=true;c.glowH.position.copy(c.hR.position);c.glowH.material.opacity=.5*k;cross(s,t);if(t<P(9,1).s-.1)look([C0.x-.2,C0.y+.75,C0.z-2.2],[C0.x,C0.y+1.9,C0.z],42);else look([C0.x+1.2,C0.y+2.5,C0.z+2.2],[-1.0,1.7,-.8],40)});
// 10 "Go no further..."
add(st(10),P(10,1).s-.25,'river',(s,t,u)=>{base(s,t);beastAt(s,t,{r:1,g:.85,open:.8});swim(s,t,SWIM,PI-.4,.3);const c=s.col;raise(c,t,1);c.face(t,{open:.95,stern:1,mouth:.25*Math.abs(Math.sin(t*8))});c.hd.rotation.set(-.12,0,0);cross(s,t);c.glowH.visible=true;c.glowH.position.copy(c.hR.position);c.glowH.material.opacity=.5;look([C0.x+.3,C0.y+1.7,C0.z-1.75],[C0.x,C0.y+1.95,C0.z],40)});
add(P(10,1).s-.25,P(10,2).s-.25,'river',(s,t,u)=>{base(s,t);const Hd=beastAt(s,t,{r:1,g:.85,open:lerp(.8,.45,u)});swim(s,t,SWIM,PI-.4,.2);s.lugne.face(t,{open:1,fear:1,mouth:.5});s.lugne.hd.rotation.set(-.4,-.9,0);const c=sh(t,.01);look([SWIM.x+.9+c[0],.45+c[1],SWIM.z+1.1],[Hd.x+.4,Hd.y-.1,Hd.z],40)});
add(P(10,2).s-.25,st(11),'river',(s,t,u)=>{base(s,t);beastAt(s,t,{r:1,g:.85,open:.45});swim(s,t,SWIM,PI-.4,.2);const c=s.col;raise(c,t,1);c.face(t,{open:.95,stern:1,mouth:.25*Math.abs(Math.sin(t*8))*(t<P(10,3).e?1:0)});c.hd.rotation.set(-.12,0,0);cross(s,t);c.glowH.visible=true;c.glowH.position.copy(c.hR.position);c.glowH.material.opacity=.6;const k=ss(P(10,3).s-.2,P(10,3).e,t);look([C0.x+lerp(.6,.25,k),C0.y+lerp(1.3,1.65,k),C0.z-lerp(2.2,1.2,k)],[C0.x,C0.y+1.95,C0.z],lerp(40,32,k))});
// 11 it stops a spear's length away; then flees as if dragged by ropes
add(st(11),FLEE,'river',(s,t,u)=>{base(s,t);const Hd=beastAt(s,t,{r:1,g:.85,open:lerp(.45,.1,u)});swim(s,t,SWIM,PI-.4,.2);s.lugne.face(t,{open:1,fear:.7,mouth:.3});s.lugne.hd.rotation.set(-.3,-.9,0);look([lerp(3.6,3.9,u),1.2,lerp(1.6,2.0,u)],[.2,.8,-.7],40)});
add(FLEE,st(12),'river',(s,t,u)=>{base(s,t);const b=ss(FLEE+.1,FLEE+1.8,t);beastAt(s,t,{r:1,g:.85,open:.1,back:b});swim(s,t,SWIM,PI-.4,.2);s.lugne.face(t,{open:1,awe:.6,mouth:.3});s.lugne.hd.rotation.set(-.1,-.9,0);s.sp.go(t-FLEE-.2,V(-2.5,0,-1.6),1.2);s.sp2.go(t-FLEE-1.2,V(-6,0,-4.5),1.0);s.wake.material.opacity=.5*b*(1-ss(FLEE+2,FLEE+3.5,t));s.wake.scale.set(1.5,5,1);s.wake.position.set(-4.5,.02,-3.8);s.wake.rotation.z=.85;look([3.2,2.6,6.2],[-2.2,.6,-2.2],44)});
// 12 Lugne brings the boat across
add(st(12),st(13),'river',(s,t,u)=>{base(s,t);s.lugne.body.visible=true;const z=lerp(-3.4,1.6,u);s.boat.position.set(1.4,.03,z);s.boat.rotation.set(0,PI,0);const a=t*3.4;s.boat.oars.forEach((o,i)=>o.rotation.set(.35*Math.sin(a),0,(i?-1:1)*(1.3+.12*Math.cos(a))));const l=s.lugne;l.g.position.set(1.4,-.32,z+.15);l.g.rotation.set(0,PI,0);l.arms([-.45,1.05+.08*Math.cos(a),.2+.25*Math.sin(a)],[.45,1.05+.08*Math.cos(a),.2+.25*Math.sin(a)]);l.face(t,{open:.8,smile:.5});look([lerp(3.4,3.0,u),1.5,z-2.4],[1.4,.8,z],38)});
// 13 the pagans give glory to the God of the Christians
add(st(13),st(14),'river',(s,t,u)=>{base(s,t);s.lugne.g.position.copy(at(1.0,4.6));s.boat.position.set(1.3,.03,3.0);s.boat.rotation.set(0,PI,0);s.col.face(t,{open:.7,smile:.4});s.col.arms([-.3,.9,.2],[.32,1.0,.22]);s.col.staff();s.picts.forEach((p,i)=>{const k=ss(P(13,1).s-.2+i*.15,P(13,1).e+i*.15,t);p.g.position.y-=.42*k*(i%2);p.g.rotation.y=PI+[.6,.35,-.1,.7][i];p.arms([-.3,lerp(.9,2.15,k*(i%2?0:1))+(i%2?k*.35:0),lerp(.2,.4,k)],[.3,lerp(.9,2.15,k*(i%2?0:1))+(i%2?k*.35:0),lerp(.2,.4,k)]);p.hd.rotation.set(-.3*k*(i%2?0:1)+.2*k*(i%2),0,0);p.face(t,{open:.9,awe:.6,smile:.3})});look([lerp(-1.4,-1.7,u),lerp(2.3,2.5,u),lerp(.9,.5,u)],[-2.2,1.3,5.5],48)});
// 14 Iona: Adomnan writes it down
add(st(14),st(15),'iona',(s,t,u)=>{s.tick(t);if(t<P(14,3).s-.1)look([lerp(1.6,1.2,u),lerp(1.9,1.8,u),lerp(1.6,1.2,u)],[-.1,1.35,-.5],40);else{const k=ss(P(14,3).s-.1,P(14,4).e,t);look([.35,lerp(1.85,1.75,k),lerp(-.05,-.2,k)],[.05,.97,-.62],lerp(40,32,k))}});
// 15 Loch Ness today
add(st(15),st(16),'today',(s,t,u)=>{s.tick(t);s.boat.visible=false;s.wake.position.set(lerp(4,2.5,u),.02,lerp(-3,-4,u));s.wake.scale.set(1.2,2.0,1);s.wake.rotation.z=-1.0;s.wake.material.opacity=.4*ss(P(15,2).s-.4,P(15,2).s+.4,t);look([lerp(7,5.5,u),lerp(4.6,4.0,u),lerp(10,8,u)],[-3,.6,-6],44)});
// 16 the voice that told it: no further
add(st(16),vo.total,'river',(s,t,u)=>{base(s,t);s.picts.forEach(p=>p.g.visible=false);s.lugne.g.visible=s.mk.g.visible=false;s.lan.visible=true;const c=s.col;c.g.rotation.y=PI;const k=ss(P(16,2).s,P(16,3).e,t);raise(c,1e3,k);c.face(t,{open:.8,smile:.15});c.glowH.visible=k>0;c.glowH.position.copy(c.hR.position);c.glowH.material.opacity=.5*k;look([C0.x+lerp(1.4,2.2,u),C0.y+lerp(1.4,1.9,u),C0.z+lerp(2.4,4.8,u)],[C0.x-.4,C0.y+1.5,C0.z-2],lerp(38,42,u))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(BEAST|MAN|ROAR|JAWS|TERROR|MONSTER|BREATHE|DARK)$/,GOLD=/^(COLUMBA|CROSS|GOSPEL|LUGNE|FURTHER|BACK|NOW|GLORY|GOD|IONA|ADOMNAN|NESS|VOICE|SCRATCH|STOPPED|FLED|SCOTLAND)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(2,6,10,.25)');g.addColorStop(1,'rgba(2,6,10,.82)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#060a0e';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[BURST,SIGN,HALT,FLEE,DIVE];window.total=vo.total;
const EXP={river:1.35,deep:1.2,iona:1.35,today:1.0};
const T0=P(0,2).e+.15;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.34;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const fx=t-BURST-.4;if(fx>0&&fx<.6){x.fillStyle=`rgba(220,240,255,${.35*Math.exp(-fx*7)})`;x.fillRect(0,0,W,H)}
 const fz=t-SIGN-1.3;if(fz>0&&fz<.8){x.fillStyle=`rgba(255,240,200,${.3*Math.exp(-fz*5)})`;x.fillRect(0,0,W,H)}
 const tc=t>T0&&t<st(1)+.05;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1360,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.25),k=lerp(1.6,1,1-(1-q)**3)+.02*(t-T0);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,W,H);x.save();x.translate(W/2,900);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#060a0e';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT',-170,80,'#fff','rgba(255,255,255,.5)','14px');ln('COLUMBA',-20,150,'#ffc93a','rgba(255,200,80,.8)');ln('AND THE BEAST OF THE NESS',130,52,'#f03048','rgba(255,40,60,.7)','3px');ln('SCOTLAND · 6TH CENTURY',230,40,'#e0e8f0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,4).e+1.0,P(16,4).e+2.2,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
