// Saint Patrick and the Easter fire on the Hill of Slane (Muirchú's Life of Patrick): lit 3D cartoon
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
// ======== textures
const lime=(c='#e8dcc0',rx=6,ry=6)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.globalAlpha=.18;x.fillStyle=['#c8b898','#fff6e0','#b8a480','#d8c8a8'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,4+rnd(i+.2)*30,3+rnd(i+.3)*14,rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='rgba(90,70,40,.35)';for(let r=0;r<6;r++){x.lineWidth=2;x.beginPath();x.moveTo(0,r*86+20);x.lineTo(w,r*86+20+rnd(r)*10);x.stroke();for(let i=0;i<4;i++){const a=rnd(r*7+i)*w;x.beginPath();x.moveTo(a,r*86+20);x.lineTo(a+4,r*86+106);x.stroke()}}},rx,ry);
const rock=(rx=4,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle='#c8a878';x.fillRect(0,0,w,h);for(let i=0;i<1400;i++){x.globalAlpha=.25;x.fillStyle=['#a88458','#e0c8a0','#8a6a48','#d8b888','#b89468'][i%5];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,6+rnd(i+.2)*40,2+rnd(i+.3)*8,(rnd(i+.4)-.5)*.4,0,7);x.fill()}x.globalAlpha=1;x.strokeStyle='rgba(60,40,20,.4)';x.lineWidth=2;for(let i=0;i<30;i++){const a=rnd(i+3)*w,b=rnd(i+4)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd(i)-.5)*30,b+40+rnd(i+1)*60);x.stroke()}},rx,ry);
const stoneT=(c='#b8a88a',rx=2,ry=2,mort='#4a4034')=>tex(512,512,(x,w,h)=>{x.fillStyle=mort;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.7+rnd(a+r)*.3;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,6);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const banded=(rx=10,ry=1)=>tex(512,512,(x,w,h)=>{x.fillStyle='#5a3426';x.fillRect(0,0,w,h);for(let r=0;r<24;r++){const stn=(r%8)<3;for(let i=0;i<9;i++){x.fillStyle=stn?['#d8ccb0','#c8bca0'][(rnd(r*9+i)*2)|0]:['#a05a3a','#8a4a30','#b06a48'][(rnd(r*9+i)*3)|0];x.fillRect(i*58+(r%2)*29-29,r*21.3+2,54,17)}}},rx,ry);
const marble=(c='#ece6dc',v='#a89a90',rx=4)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.strokeStyle=v;for(let i=0;i<22;i++){x.globalAlpha=.25+rnd(i)*.3;x.lineWidth=1+rnd(i+.3)*2.5;let a=rnd(i)*w,b=0;x.beginPath();x.moveTo(a,b);while(b<h){a+=(rnd(a+b+i)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}x.globalAlpha=1;x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.moveTo(0,i*128);x.lineTo(w,i*128);x.stroke()}},rx,rx);
const waterN=(rx=10)=>{const n=256,t=tex(n,n,(x,w,h)=>{const d=x.createImageData(w,h),hh=(a,b)=>Math.sin(a*.098+b*.04)*.6+Math.sin(a*.05-b*.11)*.5+Math.sin((a+b)*.21)*.25+Math.sin(a*.37-b*.29)*.12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=hh(i+1,j)-hh(i-1,j),dy=hh(i,j+1)-hh(i,j-1),k=(j*w+i)*4;d.data[k]=128+dx*90;d.data[k+1]=128+dy*90;d.data[k+2]=255;d.data[k+3]=255}x.putImageData(d,0,0)},rx,rx);t.colorSpace=T.NoColorSpace;return t};
// cross pattern of an icon bishop's robe (polystavrion)
const crosses=(bg,fg,rx=5,ry=4)=>tex(256,256,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){x.fillStyle='rgba(0,0,0,.06)';x.fillRect(i,0,1.5,h)}x.fillStyle=fg;for(let r=0;r<4;r++)for(let c=0;c<4;c++){const a=c*64+(r%2)*32+32,b=r*64+32;x.fillRect(a-4,b-14,8,28);x.fillRect(a-12,b-4,24,8)}},rx,ry);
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
// key moments
const STRIKE=P(3,3).s+.35,SEEN=P(5,1).s,QUAKE=P(11,2).s-.1,DARK=P(11,1).s-.1,BLESS=P(13,0).s+.4,DEER=P(14,2).s-.3,CANDLE=P(18,0).s-.2;
// ======== textures
const grassT=(rx=30,c='#3f6a2e')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.globalAlpha=.22;x.fillStyle=['#2f5a24','#5a8a3a','#4a7a30','#36602a'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,8+rnd(i+.2)*40,6+rnd(i+.3)*24,rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=1;for(let i=0;i<3000;i++){x.strokeStyle=['#6a9a44','#2a4a1e','#7aaa50','#3a6a2a'][i%4];x.globalAlpha=.55;x.lineWidth=1.3;const a=rnd(i+.11)*w,b=rnd(i+.37)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd(i+.6)*6-3,b-4-rnd(i+.8)*9);x.stroke()}x.globalAlpha=1},rx,rx);
const thatch=(rx=6,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle='#8a6a3a';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){x.strokeStyle=['#a8884a','#6a4a24','#c8a060','#5a4020'][i%4];x.globalAlpha=.6;x.lineWidth=1.5;const a=rnd(i)*w,b=rnd(i+.4)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd(i+.2)-.5)*4,b+18+rnd(i+.3)*20);x.stroke()}x.globalAlpha=1;x.fillStyle='rgba(40,25,10,.35)';for(let r=0;r<8;r++)x.fillRect(0,r*64+60,w,4)},rx,ry);
const wattle=(rx=10,ry=2)=>tex(512,256,(x,w,h)=>{x.fillStyle='#5a4028';x.fillRect(0,0,w,h);for(let r=0;r<12;r++){for(let i=0;i<16;i++){x.fillStyle=(r+i)%2?'#7a5a38':'#8a6a44';x.beginPath();x.ellipse(i*32+16,r*21+10,18,8,0,0,7);x.fill()}}x.fillStyle='#3a2814';for(let i=0;i<17;i++)x.fillRect(i*32-3,0,6,h)},rx,ry);
const vell=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#efe4c8';x.fillRect(0,0,w,h);x.fillStyle='#3a2a1a';for(let r=0;r<14;r++)for(let i=0;i<9;i++)if(rnd(r*9+i)>.15)x.fillRect(18+i*25,24+r*16,10+rnd(r+i)*12,4);x.fillStyle='#a02020';x.fillRect(18,22,18,22)});
// ======== cast
const cloak=(p,col,o={})=>{const m=M({map:TX.cloth(col,4,4,o.border?(x,w,h)=>{x.fillStyle=o.border;x.fillRect(0,h-14,w,14)}:null),side:2});p.g.add(mesh(new T.CylinderGeometry(.27*(o.w||1),.46*(o.w||1),1.18,30,1,true,PI*(o.a0==null?.6:o.a0),PI*(o.span||1.75)),m,[0,.88,-.02],[0,0,0],[1,1,.85]));return m};
const torc=(p,c='#e8c050')=>p.g.add(mesh(new T.TorusGeometry(.13,.024,8,24,PI*1.7),M({color:c,metalness:.85,roughness:.28}),[0,1.5,.04],[PI/2-.35,0,PI*.65]));
const crookStaff=()=>{const w=M({map:TX.wood('#6a4628',2)}),b=M({color:'#b08a40',metalness:.6,roughness:.4});return ink(G(cyl(.024,.028,2.0,w,[0,0,0]),mesh(new T.TorusGeometry(.09,.026,8,18,PI*1.25),b,[.08,1.06,0],[0,0,-.2]),cyl(.034,.034,.1,b,[0,.98,0])))};
function patrick(){const p=person({robe:'#ece6d4',skin:'#e6b896',hair:'#e8e4dc',beard:3,bald:1,seed:.15,beardC:'#f0ece4',brow:'#c8c4bc',iris:'#2a3a4a',nose:'#d0987a',belt:'#7a5a30'});
 cloak(p,'#2c6a3c',{border:'#d8b040'});p.g.add(mesh(new T.TorusGeometry(.21,.05,8,28),M({map:TX.cloth('#2c6a3c',2,2)}),[0,1.44,-.01],[PI/2,0,0],[1,.85,1]),sph(.045,M({color:'#d8b040',metalness:.7,roughness:.3}),[-.16,1.42,.15]));
 const st=crookStaff();p.g.add(st);ink(p.g);p.st=st;p.staff=(on=1)=>{st.visible=on;const h=p.hL.position;st.position.set(h.x+.02,h.y-.1,h.z);st.rotation.set(0,0,-.03)};
 p.halo=glow('rgba(255,226,160,.9)',1.3);p.halo.visible=false;p.g.add(p.halo);return p}
function monk(i){const kid=i==8;const p=person({robe:['#6a5440','#5a5048','#7a6450','#4a4038','#6a5a48','#584838','#706050','#5a4a3a','#8a7050'][i],skin:['#e0b090','#d8a880','#e8c0a0','#c89470','#e0b48c','#d0a078','#e6b896','#d8a07a','#f0c8a8'][i],hair:kid?'#8a5a2a':['#3a2a1a','#6a4a2a','#2a1a10','#8a8070','#4a3020','#1a1410','#a87a4a','#5a4a3a'][i],beard:kid?0:[1,2,0,3,1,0,2,1][i],seed:i*.17+.05,belt:'#2a1e14'});
 p.g.add(mesh(new T.TorusGeometry(.22,.07,10,28),M({map:TX.cloth(['#5a4634','#4a4238','#6a5440'][i%3],2,2)}),[0,1.44,-.04],[PI/2-.2,0,0],[1,.9,1.1]));ink(p.g);if(kid)p.g.scale.setScalar(.72);return p}
function king(){const p=person({robe:'#8a3a2a',skin:'#e8b494',hair:'#b8501a',beard:1,beardC:'#a8461a',curls:1,seed:.4,wide:1.2,brow:'#8a3a14',iris:'#3a5a3a',belt:'#e0b040',beltM:.8,robeMap:tex(256,256,(x,w,h)=>{x.fillStyle='#8a2a22';x.fillRect(0,0,w,h);x.fillStyle='rgba(30,60,40,.5)';for(let i=0;i<8;i++){x.fillRect(i*32,0,10,h);x.fillRect(0,i*32,w,10)}x.fillStyle='rgba(230,190,80,.35)';for(let i=0;i<8;i++){x.fillRect(i*32+14,0,3,h);x.fillRect(0,i*32+14,w,3)}})});
 cloak(p,'#5a1e5e',{border:'#e0b040',w:1.15});torc(p);p.g.add(sph(.06,M({color:'#e0b040',metalness:.8,roughness:.3}),[.2,1.4,.16]));
 const cr=G(mesh(new T.CylinderGeometry(.262,.262,.07,32,1,true),M({color:'#e8c050',metalness:.85,roughness:.25,side:2})));for(let k=0;k<8;k++){const a=k/8*PI*2;cr.add(mesh(new T.ConeGeometry(.03,.09,4),M({color:'#e8c050',metalness:.85,roughness:.25}),[Math.sin(a)*.262,.07,Math.cos(a)*.262]))}cr.position.set(0,.14,-.02);cr.rotation.x=-.12;p.hd.add(cr);ink(p.g);return p}
function druid(i){const p=person({robe:'#e4e2d8',skin:['#e0b090','#d8a880','#e8c0a0'][i%3],hair:'#d8d8d0',scarf:1,beard:3,beardC:['#c8c8c0','#e0e0d8','#a8a8a0'][i%3],seed:i*.21+.3,brow:'#a8a8a0',iris:'#4a5a6a',belt:'#6a7a4a'});
 const sf=ink(G(cyl(.024,.03,2.1,M({map:TX.wood('#4a3a28',2)}),[0,0,0]),sph(.06,M({color:'#3a4a2a'}),[0,1.06,0],[1,1.4,1])));p.g.add(sf);p.sf=sf;ink(p.g);p.staff=()=>{const h=p.hL.position;sf.position.set(h.x+.02,h.y-.05,h.z)};return p}
function warrior(i){const p=person({robe:['#4a5a3a','#6a3a2a','#3a4a5a','#7a6a3a','#5a3a4a','#3a5a4a'][i%6],skin:['#e0b090','#c89470','#d8a880','#e8c0a0'][i%4],hair:['#2a1a10','#b8601a','#4a3020','#1a1410','#c8a050'][i%5],beard:[1,2,0,3,2][i%5],seed:i*.19+.1,belt:'#3a2a1a',curls:i%2,bareArms:i%3==0});
 cloak(p,['#3a5a7a','#7a2a2a','#5a6a2a','#6a3a6a'][i%4],{a0:.75,span:1.5});const sp=ink(G(cyl(.018,.02,2.3,M({map:TX.wood('#5a3a22',2)}),[0,0,0]),mesh(new T.ConeGeometry(.04,.22,4),M({color:'#c8ccd0',metalness:.8,roughness:.3}),[0,1.25,0])));p.g.add(sp);p.sp=sp;ink(p.g);p.spear=()=>{const h=p.hR.position;sp.position.set(h.x,h.y+.1,h.z)};return p}
function erc(){const p=person({robe:'#c8b890',skin:'#e6b896',hair:'#5a3a1a',beard:2,seed:.77,belt:'#5a3a1a',iris:'#3a4a6a'});cloak(p,'#2a4a8a',{border:'#c8a040'});torc(p,'#c0c8d0');ink(p.g);return p}
function muirchu(){const p=person({robe:'#5a4a3a',skin:'#e6b896',hair:'#6a4a2a',beard:0,seed:.52,belt:'#2a1e14',iris:'#2a2a1a'});p.g.add(mesh(new T.TorusGeometry(.22,.07,10,28),M({map:TX.cloth('#4a3a2a',2,2)}),[0,1.44,-.04],[PI/2-.2,0,0],[1,.9,1.1]));ink(p.g);return p}
// deer: faces +x
function deer(fawn){const g=G(),c=M({color:fawn?'#a8683a':'#8a5430'}),lt=M({color:'#e8d4b0'}),d=M({color:'#1e1612'}),b=G();g.add(b);
 b.add(sph(.3,c,[0,.95,0],[1.45,.78,.7]),sph(.22,c,[.3,1.0,0],[1,1,.9]),sph(.24,lt,[0,.84,0],[1.3,.5,.62]),sph(.09,lt,[-.45,1.03,0],[.7,1,.9]));
 const nk=G();nk.position.set(.36,1.05,0);b.add(nk);nk.add(cyl(.08,.13,.5,c,[.1,.2,0],[0,0,-.45],{s:[1,1,.8]}));const hd=G();hd.position.set(.22,.45,0);nk.add(hd);
 hd.add(sph(.11,c,[0,0,0],[1.1,1,.85]),cyl(.045,.085,.22,c,[.14,-.06,0],[0,0,-2.0+PI],{s:[1,1,.85]}),sph(.04,d,[.25,-.1,0]));
 for(const s of[-1,1]){hd.add(mesh(new T.ConeGeometry(.05,.18,10),c,[-.06,.12,s*.09],[s*.7,0,-.3],[1,1,.45]),sph(.03,new T.MeshBasicMaterial({color:'#120c08'}),[.07,.03,s*.075],[1,1,.7],[0,0,0],{c:0}),mesh(new T.CircleGeometry(.008,10),new T.MeshBasicMaterial({color:'#fff'}),[.085,.045,s*.098],[0,s>0?0:PI,0],1,{c:0}));
  if(!fawn){const am=M({color:'#c8b088'}),A=G();A.position.set(-.02,.1,s*.06);A.rotation.set(s*.5,0,-.25);hd.add(A);const seg=(par,l,r,rot)=>{const q=G(cyl(r*.7,r,l,am,[0,l/2,0]));q.rotation.set(...rot);par.add(q);const e=G();e.position.y=l;q.add(e);return e};let e=seg(A,.22,.018,[0,0,0]);seg(e,.12,.012,[s*-.2,0,1.0]);e=seg(e,.2,.015,[0,0,-.3]);seg(e,.13,.011,[s*.2,0,.9]);e=seg(e,.17,.012,[0,0,-.25]);seg(e,.1,.009,[0,0,.8]);seg(e,.1,.009,[0,0,-.5])}}
 if(fawn)for(let k=0;k<12;k++)b.add(sph(.025,M({color:'#f4ead8'}),[(rnd(k)-.5)*.7,1.17+rnd(k+.3)*.04,(k%2?.1:-.1)*(.5+rnd(k+.6))]));
 const leg=(x,z)=>{const hf=G(cyl(.02,.028,.05,d,[0,.02,0]));return{l:limb(b,c,.07,.028,.42,.46,hf),x,z}};const Lg=[leg(.32,.12),leg(-.34,.12),leg(.32,-.12),leg(-.34,-.12)];ink(g);if(fawn)g.scale.setScalar(.62);
 return{g,b,nk,hd,pose(t,sp=0,ph=0){const k=t*7+ph,bob=sp*Math.max(0,Math.sin(k))*.16;b.position.y=bob;b.rotation.z=sp*.12*Math.cos(k);Lg.forEach((l,i)=>{const fr=i%2==0,p=k+(fr?0:PI*.8)+(i>1?.25:0),fx=sp*.42*Math.cos(p),fy=sp*Math.max(0,Math.sin(p))*.3;l.l.set(V(l.x,.92,l.z),V(l.x+fx,.06+fy-bob,l.z),V(l.x>0?1:-1,0,0))});nk.rotation.z=sp*.08*Math.sin(k)+(1-sp)*.05*Math.sin(t*.9)}}}
// chariot with two horses: faces +x
function chariot(){const g=G(),w=M({map:TX.wood('#6a4628',4)}),ir=M({color:'#4a4448',metalness:.6,roughness:.5}),wick=M({map:wattle(3,1)});
 const wheel=z=>{const q=G(mesh(new T.TorusGeometry(.45,.035,8,40),ir),cyl(.07,.07,.14,w,[0,0,0],[PI/2,0,0]));for(let k=0;k<10;k++)q.add(box(.025,.86,.025,w,[0,0,0],[0,0,k/10*PI]));q.position.set(0,.45,z);g.add(q);return q};const wh=[wheel(.55),wheel(-.55)];
 g.add(cyl(.03,.03,1.2,w,[0,.45,0],[PI/2,0,0]),box(.8,.06,.9,w,[0,.58,0]),box(.04,.45,.9,wick,[.4,.82,0]),box(.8,.35,.04,wick,[0,.76,.45]),box(.8,.35,.04,wick,[0,.76,-.45]),mesh(new T.TorusGeometry(.45,.025,6,20,PI),w,[.4,1.04,0],[0,PI/2,0],[1,.5,1]),cyl(.03,.03,2.0,w,[1.35,.75,0],[0,0,PI/2-.08]));
 const H=[horse('#4a3428','#1e1610'),horse('#6a4a30','#2a1a10')];H.forEach((h,i)=>{h.g.position.set(2.35,0,i?.42:-.42);h.g.scale.setScalar(.85);h.b.blanket.visible=false;g.add(h.g)});g.add(box(.05,.05,1.0,w,[2.25,1.1,0]));ink(g);
 return{g,wh,H,pose(t,sp){wh.forEach(q=>q.rotation.z=-t*sp*7);H.forEach((h,i)=>h.pose(t+i*.13,sp))}}}
const {horse}=K;
// a bonfire: logs, flame tongues, glow, sparks and a flickering light
function bonfire(sz=1){const g=G(),lw=M({map:TX.wood('#3a2416',3)});for(let k=0;k<9;k++){const a=k/9*PI*2;g.add(cyl(.06,.08,1.2,lw,[Math.sin(a)*.25,.42,Math.cos(a)*.25],[Math.cos(a)*.45,0,-Math.sin(a)*.45]))}for(let k=0;k<12;k++){const a=k/12*PI*2;g.add(box(.18,.14,.22,M({color:'#5a5450'}),[Math.sin(a)*.75,.05,Math.cos(a)*.75],[0,a,0]))}ink(g);
 const fm=[];const fl=G();g.add(fl);for(let k=0;k<11;k++){const big=k<4,m=new T.MeshBasicMaterial({color:big?'#ff7a20':k<8?'#ffb040':'#fff0b0',transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false});const c=mesh(new T.ConeGeometry(big?.32:.18,big?1.3:.8,10,1,true),m,[(rnd(k)-.5)*.4,.0,(rnd(k+.5)-.5)*.4],[0,0,0],1,{c:0,r:0});c.geometry.translate(0,(big?1.3:.8)/2,0);c.position.y=.3;fl.add(c);fm.push(c)}
 const gl=glow('rgba(255,150,60,.9)',4.5);gl.position.y=1.0;g.add(gl);const gl2=glow('rgba(255,220,140,1)',1.6);gl2.position.y=.7;g.add(gl2);
 const l=new T.PointLight('#ff8a3a',30,45,1.4);l.position.y=1.3;l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.003;l.shadow.radius=3;g.add(l);
 const n=90,pp=new Float32Array(n*3),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));const sp=new T.Points(pg,new T.PointsMaterial({size:.07,color:'#ffc070',transparent:true,blending:T.AdditiveBlending,depthWrite:false,map:soft('rgba(255,220,150,1)')}));sp.frustumCulled=false;g.add(sp);
 g.scale.setScalar(sz);g.k=1;g.L=l;
 g.tick=(t,k=g.k)=>{fl.visible=gl.visible=gl2.visible=sp.visible=k>.01;fm.forEach((c,i)=>{const q=1+.25*Math.sin(t*(7+i)+i*2)+.15*Math.sin(t*(13+i*.7));c.scale.set(k*(.8+.2*Math.sin(t*5+i)),k*q*(.6+.4*k),k*(.8+.2*Math.cos(t*6+i)));c.rotation.y=t*(i%2?1:-1)*.8});gl.material.opacity=.8*k;gl.scale.setScalar(4.5*(.6+.4*k)*(1+.06*Math.sin(t*9)));gl2.material.opacity=k;l.intensity=30*k*(1+.12*Math.sin(t*11)+.08*Math.sin(t*23));
  for(let i=0;i<n;i++){const u=((t*.35+rnd(i))%1);pp[i*3]=(rnd(i+.2)-.5)*.6+Math.sin(t*2+i)*.15*u;pp[i*3+1]=.5+u*4.5*k;pp[i*3+2]=(rnd(i+.7)-.5)*.6+Math.cos(t*1.7+i)*.15*u}pg.attributes.position.needsUpdate=true;sp.material.opacity=k*.9};return g}
// ======== SETS
const S={};
const hfP=(x,z)=>5.5*Math.exp(-(x*x+z*z)/110)+.3*Math.sin(x*.13+z*.07)+.22*Math.sin(x*.05-z*.11)+.08*Math.sin(x*.4+z*.3)+4*Math.exp(-((x+40)**2+(z+95)**2)/500)+3*Math.exp(-((x-50)**2+(z+60)**2)/300);
const on=(o,x,z,ry=0,dy=0)=>{const g=o.g||o;g.position.set(x,hfP(x,z)+dy,z);g.rotation.set(0,ry,0);return o};
const tree=(i,dark)=>{const g=G(cyl(.12,.22,2.2,M({color:'#4a3a2a'}),[0,1.1,0],[(rnd(i)-.5)*.2,0,(rnd(i+1)-.5)*.2]));for(let k=0;k<7;k++)g.add(sph(.7+rnd(i+k)*.5,M({color:['#2f5a2a','#3a6a30','#2a4a24'][k%3]}),[(rnd(i*3+k)-.5)*1.8,2.4+rnd(i+k*.3)*1.2,(rnd(i*5+k)-.5)*1.6],[1,.8,1]));return ink(g)};
const ringfort=(lit)=>{const g=G(),gm=M({map:grassT(6)});g.add(mesh(new T.TorusGeometry(9,1.1,10,80),gm,[0,0,0],[PI/2,0,0],[1,1,.8]));for(let k=0;k<70;k++){const a=k/70*PI*2;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.12)continue;g.add(cyl(.09,.11,2.1,M({map:TX.wood('#5a3e26',2)}),[Math.sin(a)*9,1.6,Math.cos(a)*9],[0,0,(rnd(k)-.5)*.06],{n:7}))}
 const hall=G(cyl(4,4,2.4,M({map:wattle(12,2)}),[0,1.2,0],[0,0,0],{n:40}),mesh(new T.ConeGeometry(4.9,4.2,40),M({map:thatch(10,3)}),[0,4.4,0]),box(1.4,1.9,.2,M({color:lit?'#ffa040':'#140c08'}),[0,.95,3.95]));hall.position.set(0,0,-3.5);g.add(ink(hall));
 for(const [x,z] of[[-5.5,-1],[5.6,-1.4],[-4.2,4.2]]){const h=G(cyl(1.4,1.4,1.6,M({map:wattle(5,1)}),[0,.8,0],[0,0,0],{n:24}),mesh(new T.ConeGeometry(1.8,2,24),M({map:thatch(4,2)}),[0,2.6,0]));h.position.set(x,0,z);g.add(ink(h))}
 return g};
S.plain=(mode='night')=>{const s=new T.Scene(),dawn=mode=='dawn',dk=mode=='dark';
 const skc=dawn?['#3a5a9a','#e89a8a','#ffd8a0']:dk?['#020208','#05060e','#0a0a14']:['#060a22','#14204a','#2a3a64'];s.fog=new T.FogExp2(dawn?'#d8a8a0':dk?'#04050a':'#121a38',dawn?.011:.013);
 const sk=K.sky(...skc,{stars:dawn?0:dk?80:900,moon:dawn?null:[-30,26,-62,3.2]});s.add(sk);if(!dawn&&!dk){const mg=glow('rgba(170,190,255,.5)',22);mg.position.set(-30,26,-62);s.add(mg)}
 if(dawn){const sun=glow('rgba(255,200,140,1)',30);sun.position.set(60,5,-40);s.add(sun);s.add(mesh(new T.CircleGeometry(2.4,40),new T.MeshBasicMaterial({color:'#fff0c8',fog:false,toneMapped:false}),[70,5,-46],[0,-PI/2+.6,0],1,{c:0,r:0}))}
 const gt=grassT(40,dawn?'#5a7a3a':'#3f6a2e');s.add(K.ground(260,300,M({map:gt,bumpMap:gt,bumpScale:1.5}),hfP));
 for(const [z,h,c,sd,ry] of[[-100,6,dawn?'#8a7a9a':'#0e1430',3,0],[-120,9,dawn?'#a89ab0':'#0a1028',7,0],[-100,6,dawn?'#9a8a9a':'#0e1430',11,PI]]){const m=K.mountains(z,h,c,sd,260);if(ry){m.position.set(0,0,0);const q=G(m);m.position.z=z;q.rotation.y=ry;s.add(q)}else s.add(m)}
 // Tara on its far hill: a ring of tiny lights that appear later
 s.taraL=[];for(let k=0;k<10;k++){const a=k/10*PI*2,q=glow('rgba(255,170,90,1)',.9);q.position.set(-14+Math.sin(a)*1.2,hfP(-14,-110)+.6,-110+Math.cos(a)*1.2);q.visible=false;s.add(q);s.taraL.push(q)}
 // hill fires across the land at dawn (for the ending)
 s.far=[];for(let k=0;k<26;k++){const a=-PI*.9+rnd(k+3)*PI*1.8,r=28+rnd(k+.4)*60;const x=Math.sin(a)*r,z=-Math.cos(a)*r;const q=glow('rgba(255,170,80,1)',3+r*.08);q.position.set(x,hfP(x,z)+.8,z);q.visible=false;q.k=rnd(k+.9);s.add(q);s.far.push(q)}
 // trees, gorse and stones
 for(let i=0;i<40;i++){const a=rnd(i+2)*PI*2,r=16+rnd(i+.7)*40;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<5&&z<-8&&z>-40)continue;const q=tree(i);q.position.set(x,hfP(x,z)-.1,z);q.scale.setScalar(.8+rnd(i)*.6);s.add(q)}
 const gor=M({color:'#2a4a20'}),fl=M({color:'#e8c030'});for(let i=0;i<50;i++){const a=rnd(i+12)*PI*2,r=4+rnd(i+.3)*22;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<3.5&&z<-6&&z>-40)continue;const b=G(sph(.45,gor,[0,.25,0],[1,.7,1]));if(dawn)for(let k=0;k<5;k++)b.add(sph(.05,fl,[(rnd(i+k)-.5)*.6,.45+rnd(k)*.1,(rnd(i*2+k)-.5)*.6]));b.position.set(x,hfP(x,z),z);b.scale.setScalar(.6+rnd(i)*.8);s.add(ink(b))}
 for(let i=0;i<9;i++){const a=i/9*PI*2,r=6.5;const st_=box(.4,.7+rnd(i)*.4,.3,M({color:'#7a7a78',map:TX.dirt(1,1)}),[0,0,0],[0,a,(rnd(i)-.5)*.2]);st_.position.set(Math.sin(a)*r,hfP(Math.sin(a)*r,Math.cos(a)*r)+.2,Math.cos(a)*r);s.add(ink(G(st_)))}
 K.tufts(s,900,hfP,i=>{const a=rnd(i+.13)*PI*2,r=1+rnd(i+.71)*28;return[Math.sin(a)*r,Math.cos(a)*r]},dawn?'#7a9a4a':'#4a6a34');
 // a path down the hill toward Tara
 const pathM=M({map:TX.dirt(2,20),color:dawn?'#a88a6a':'#7a6a5a'});const pg=new T.PlaneGeometry(1.6,60,4,120);pg.rotateX(-PI/2);const pa=pg.attributes.position;for(let i=0;i<pa.count;i++){const z=pa.getZ(i)-30,x=pa.getX(i)+1.2*Math.sin(z*.08);pa.setXYZ(i,x,hfP(x,z)+.04,z)}pg.computeVertexNormals();s.add(mesh(pg,pathM,[0,0,0],[0,0,0],1,{c:0}));
 // lights
 s.add(new T.HemisphereLight(dawn?'#ffd8c0':dk?'#10121e':'#3a4a80',dawn?'#5a5a3a':'#0a0a10',dawn?1.2:dk?.4:1.0));
 s.moon=dirL(s,dawn?[40,8,-30]:[-18,22,-30],dawn?2.6:dk?.05:1.6,dawn?'#ffc090':'#9ab0ff',18,[0,2,-10]);if(!dawn)s.moon.position.set(24,20,-4);
 // the fire on the summit
 s.fire=bonfire(1.0);s.fire.position.set(0,hfP(0,0)-.02,0);s.add(s.fire);s.fire.k=0;
 // cast
 s.pat=patrick();s.mk=[...Array(9)].map((_,i)=>monk(i));s.king=king();s.dr=[0,1].map(druid);s.wr=[...Array(6)].map((_,i)=>warrior(i));s.erc=erc();s.ch=[0,1].map(chariot);s.dv=[...Array(8)].map(()=>deer(0));s.fawn=deer(1);
 [s.pat,...s.mk,s.king,...s.dr,...s.wr,s.erc,...s.dv,s.fawn].forEach(p=>s.add(p.g));s.ch.forEach(c=>s.add(c.g));
 s.fill=new T.PointLight(dawn?'#ffe0c0':'#9ab0e0',dawn?1.2:3,9,1.4);s.add(s.fill);s.tick=t=>{sk.tick(t);s.fire.tick(t)};return s};
S.tara=()=>{const s=new T.Scene(),skc=['#060a22','#14204a','#2a3a64'];s.fog=new T.FogExp2('#121a38',.018);const sk=K.sky(...skc,{stars:900,moon:[30,30,-50,3.2]});s.add(sk);
 const hf=(x,z)=>.15*Math.sin(x*.3+z*.2)+.1*Math.sin(x*.7-z*.5)-Math.max(0,Math.hypot(x,z)-14)*.12;const gt=grassT(30);s.add(K.ground(200,200,M({map:gt}),hf));s.add(K.mountains(-90,5,'#0e1430',5,240));const q=G(K.mountains(-90,5,'#0e1430',9,240));q.rotation.y=PI;s.add(q);
 s.add(ringfort(0));
 // the king's pyre, waiting to be lit
 const lw=M({map:TX.wood('#4a3020',3)}),py=G();for(let r=0;r<6;r++)for(let k=0;k<4;k++){const a=r%2?PI/2:0,o=(k-1.5)*.35;py.add(cyl(.07,.08,1.8-r*.18,lw,[r%2?o:0,.1+r*.16,r%2?0:o],[PI/2,a,0]))}py.position.set(0,0,2.4);s.add(ink(py));
 // the stone of destiny
 s.add(ink(G(cyl(.28,.34,1.6,M({color:'#8a8a84',map:TX.dirt(1,1)}),[3.2,.8,2.0],[0,0,.04],{n:16}))));
 // Slane's fire on the far horizon (+z)
 s.slane=glow('rgba(255,150,60,1)',6);s.slane.position.set(-8,2.4,80);s.add(s.slane);s.slane2=glow('rgba(255,220,150,1)',1.4);s.slane2.position.copy(s.slane.position);s.add(s.slane2);
 s.add(new T.HemisphereLight('#4a5a90','#101018',1.0));s.moon=dirL(s,[14,20,24],1.7,'#9ab0ff',14,[0,1,2]);
 s.warm=new T.PointLight('#ff8a3a',0,40,1.2);s.warm.position.set(-4,4,24);s.add(s.warm);
 s.king=king();s.dr=[0,1,2].map(druid);s.wr=[...Array(6)].map((_,i)=>warrior(i));[s.king,...s.dr,...s.wr].forEach(p=>s.add(p.g));
 s.crowd=[];for(let i=0;i<10;i++){const w=warrior(i+3);w.sp.visible=false;const a=-1.2+i/9*2.4;w.g.position.set(Math.sin(a)*3.8,0,2.4+Math.cos(a)*3.8);w.g.rotation.y=PI+a;s.add(w.g);s.crowd.push(w)}
 s.fill=new T.PointLight('#9ab0e0',3,9,1.4);s.add(s.fill);s.tick=t=>{sk.tick(t);const f=1+.1*Math.sin(t*9)+.06*Math.sin(t*21);s.slane.scale.setScalar(6*f);s.warm.intensity=s.warm.userData.i?s.warm.userData.i*f:0};return s};
S.church=()=>{const s=new T.Scene();s.fog=new T.FogExp2('#0a0806',.03);const sm=M({map:stoneT('#6a6258',3,2,'#2a2420')});
 s.add(box(14,.2,14,M({map:stoneT('#6a6058',6,6,'#2a2420')}),[0,-.1,0]),box(14,8,.4,sm,[0,4,-4]),box(.4,8,14,sm,[-4.5,4,0]),box(.4,8,14,sm,[4.5,4,0]),box(14,.4,14,M({color:'#2a2018'}),[0,7,0]));
 // round-headed window with dawn light
 const wv=G(mesh(new T.PlaneGeometry(.9,1.6),new T.MeshBasicMaterial({color:'#ffd8a0'}),[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.45,24,0,PI),new T.MeshBasicMaterial({color:'#ffd8a0'}),[0,.8,0],[0,0,0],1,{c:0,r:0}));wv.position.set(-1.6,3.4,-3.79);s.add(wv);const wl=dirL(s,[-3,8,-12],1.0,'#ffc890',8,[0,0,0]);s.wl=wl;
 // the Easter candle: white, with a red cross, five grains and alpha and omega
 const ct=tex(256,512,(x,w,h)=>{x.fillStyle='#f4eee0';x.fillRect(0,0,w,h);x.fillStyle='#b81e1e';x.fillRect(w/2-10,120,20,240);x.fillRect(w/2-70,190,140,20);x.font='bold 60px serif';x.textAlign='center';x.fillText('Α',w/2,100);x.fillText('Ω',w/2,430);x.fillStyle='#d8a040';x.font='bold 30px serif';x.fillText('2  0',w/2-60,170);x.fillText('2  6',w/2+60,170)});
 const cd=G(cyl(.12,.12,1.5,M({map:ct,roughness:.5,emissive:'#3a2008',emissiveIntensity:.25}),[0,.75,0],[0,PI,0]),cyl(.25,.18,.12,M({color:'#b08a40',metalness:.75,roughness:.35}),[0,-.06,0]),cyl(.05,.08,1.1,M({color:'#b08a40',metalness:.75,roughness:.35}),[0,-.65,0]),cyl(.35,.4,.1,M({color:'#b08a40',metalness:.75,roughness:.35}),[0,-1.2,0]));for(const[a,b] of[[0,.9],[0,.62],[0,.36],[-.13,.62],[.13,.62]]){const ang=a/.12;cd.add(sph(.022,M({color:'#c02020'}),[Math.sin(ang)*.122,b,Math.cos(ang)*.122]))}
 const fl=mesh(new T.SphereGeometry(.04,16,12),new T.MeshBasicMaterial({color:'#fff2c0'}),[0,1.62,0],[0,0,0],[1,2.4,1],{c:0});cd.add(fl);const fi=mesh(new T.SphereGeometry(.022,12,10),new T.MeshBasicMaterial({color:'#ffffff'}),[0,1.6,0],[0,0,0],[1,2,1],{c:0});cd.add(fi);fl.material.color.set('#ffb848');const fg=glow('rgba(255,200,120,.9)',1.2);fg.position.y=1.65;cd.add(fg);const cl=new T.PointLight('#ffae62',8,12,1.5);cl.position.y=1.8;cl.castShadow=true;cl.shadow.mapSize.set(1024,1024);cl.shadow.bias=-.004;cd.add(cl);cd.position.set(1.2,1.25,-1.6);s.add(ink(cd));s.cd=cd;s.cf=[fl,fg,cl];
 // the scriptorium desk
 const dw=M({map:TX.wood('#5a3a22',4)});const desk=G(box(1.2,.06,.8,dw,[0,.95,0],[-.3,0,0]),box(.08,.95,.08,dw,[-.5,.47,.3]),box(.08,.95,.08,dw,[.5,.47,.3]),box(.08,1.1,.08,dw,[-.5,.55,-.3]),box(.08,1.1,.08,dw,[.5,.55,-.3]),box(.7,.01,.5,M({map:vell()}),[0,.99,.02],[-.3,0,0]));desk.position.set(-1.4,0,-.4);s.add(ink(desk));s.desk=desk;
 s.dc=K.candle();s.dc.position.set(-.85,1.0,-.75);s.add(s.dc);s.add(ink(G(cyl(.05,.05,.12,M({color:'#2a2a30'}),[-1.95,1.02,-.55]))));
 s.add(new T.HemisphereLight('#6a5a4a','#0a0806',.5));const fil=new T.PointLight('#ffb070',3,6,1.5);fil.position.set(1.3,2.6,-.4);s.add(fil);
 s.mon=muirchu();s.add(s.mon.g);s.quill=ink(G(cyl(.006,.004,.3,M({color:'#f4f0e8'}),[0,.15,0]),mesh(new T.ConeGeometry(.03,.22,6),M({color:'#f4f0e8'}),[0,.24,0],[0,0,0],[1,1,.2])));s.add(s.quill);
 s.tick=t=>{s.dc.tick(t);const k=1+.08*Math.sin(t*10)+.05*Math.sin(t*23);fl.scale.set(1,2.4*k,1);cl.intensity=8*k};return s};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
// ======== SCENES
const sc=[];let cache={};const get=k=>cache[k]||(cache[k]=k=='plain'?S.plain():k=='dark'?S.plain('dark'):k=='dawn'?S.plain('dawn'):k=='tara'?S.tara():S.church());
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
const H0=hfP(0,0);
const RING=[...Array(9)].map((_,i)=>{const a=PI*.35+i/9*PI*1.3+(i==8?.05:0);return[Math.sin(a)*2.6,Math.cos(a)*2.6]});
// summit: everyone around the fire. f = fire 0..1
function summit(s,t,f,o={}){s.tick(t);s.fire.k=f;s.fire.tick(t,f);hideAll(s);const p=s.pat;p.g.visible=true;on(p,0,2.0,PI);p.arms([-.3,.85,.15],[.3,.95,.2]);p.staff();p.face(t,{open:.85,ly:-.1});p.hd.rotation.set(0,0,0);
 s.mk.forEach((m,i)=>{m.g.visible=o.mk!==0;const[x,z]=RING[i];on(m,x,z,Math.atan2(-x,-z));m.arms([-.15,1.0,.3],[.15,1.0,.3]);m.face(t+i,{open:.85,awe:.3*f,smile:.2*f});m.hd.rotation.set(0,0,0)})}
function hideAll(s){[s.pat,...s.mk,s.king,...s.dr,...s.wr,s.erc,...s.dv,s.fawn].forEach(p=>p.g.visible=false);s.ch.forEach(c=>c.g.visible=false)}
// the meeting on the plain below the hill
const MZ=-20;
function meet(s,t,o={}){s.tick(t);s.fire.k=1;s.fire.tick(t,1);hideAll(s);
 const p=s.pat;p.g.visible=true;on(p,0,MZ+1.8,PI);p.arms([-.3,.85,.15],[.3,.95,.2]);p.staff();p.face(t,{open:.85});p.hd.rotation.set(0,0,0);
 s.mk.forEach((m,i)=>{if(i>4)return;m.g.visible=true;on(m,(i-2)*.9+(i==2?0:0),MZ+3.2+Math.abs(i-2)*.3,PI);m.arms([-.15,1.0,.3],[.15,1.0,.3]);m.face(t+i,{open:.85});m.hd.rotation.set(0,0,0)});
 s.ch.forEach((c,i)=>{c.g.visible=true;on(c,i?3.0:-1.2,MZ-4.5-(i?1.5:0),-PI/2+(i?.3:-.1));c.pose(t,0)});
 const k=s.king;k.g.visible=true;s.ch[0].g.updateMatrixWorld(true);k.g.position.copy(s.ch[0].g.localToWorld(V(0,.6,0)));k.g.rotation.set(0,s.ch[0].g.rotation.y+PI/2-PI/2,0);k.g.rotation.y=PI*0-.05;k.arms([-.3,.95,.25],[.3,.95,.25]);k.face(t,{open:.8,stern:.8});k.hd.rotation.set(0,0,0);
 s.dr.forEach((d,i)=>{d.g.visible=true;on(d,-2.8-i*.9,MZ-3.2+i*.4,.3);d.arms([-.3,.9,.2],[.3,1.0,.25]);d.staff();d.face(t+i,{open:.7,stern:.6})});
 s.wr.forEach((w,i)=>{w.g.visible=true;const x=[1.2,2.4,4.8,-4.6,-.2,5.6][i],z=MZ-3.0-[0,.4,.2,.9,1.6,1.2][i];on(w,x,z,-.05*x);w.arms([-.3,1.0,.2],[.3,.85,.1]);w.spear();w.face(t+i,{open:.85,stern:.6})});
 const e=s.erc;e.g.visible=o.erc!==0;on(e,1.8,MZ-2.0,-.25);e.arms([-.3,.85,.1],[.3,.85,.1]);e.face(t,{open:.85})}
const st2=st;
// 0 One fire. On one hill. — fire bursts on the summit
add(0,P(0,2).s-.15,'plain',(s,t,u)=>{const f=ss(.35,1.2,t);summit(s,t,f,{mk:0});s.pat.g.visible=f>0;s.pat.arms([-.3,1.7,.5],[.3,1.7,.5]);s.pat.st.visible=false;s.pat.face(t,{open:.9,ly:.6,awe:.4});const c=sh(t,.006);look([lerp(9,6.5,u)+c[0],H0+lerp(1.5,2.4,u)+c[1],lerp(14,10,u)],[0,H0+1.4,0],lerp(30,34,u))});
// 1 ...and the king's law said whoever lit it would die — the king of Tara before his dark pyre
add(P(0,2).s-.15,st(1),'tara',(s,t,u)=>{s.tick(t);tbase(s,t);s.crowd.forEach(c=>c.g.visible=false);const k=s.king;k.g.position.set(-1.0,0,4.4);k.g.rotation.set(0,.2,0);k.face(t,{open:.75,stern:1,ly:-.2});const c=sh(t,.004);if(t<P(0,3).s-.1)look([lerp(-2.6,-2.2,u)+c[0],1.0,lerp(7.6,7.2,u)],[-.9,1.7,4.4],40);else{const[q,h]=front(k,2.4,.2,-.1);look(q,h,30)}});
function tbase(s,t){s.king.g.visible=true;s.king.g.position.set(-1.0,0,4.4);s.king.g.rotation.set(0,PI-.2,0);s.king.arms([-.3,.95,.25],[.3,.95,.25]);s.king.face(t,{open:.8,stern:.8});s.king.hd.rotation.set(0,0,0);
 s.dr.forEach((d,i)=>{d.g.visible=true;d.g.position.set([1.4,2.3,-2.6][i],0,[4.0,3.2,3.4][i]);d.g.rotation.set(0,[PI-.4,PI-.8,PI+.6][i],0);d.arms([-.3,.9,.2],[.3,1.0,.25]);d.staff();d.face(t+i,{open:.65,stern:.5})});
 s.wr.forEach((w,i)=>{w.g.visible=true;w.g.position.set([-3.4,-4.2,3.6,4.4,-2.2,2.8][i],0,[1.6,.4,1.2,0,-.2,-.4][i]);w.g.rotation.set(0,PI*.15*([-3.4,-4.2,3.6,4.4,-2.2,2.8][i]>0?-1:1)+PI*0,0);w.arms([-.3,1.0,.2],[.3,.85,.1]);w.spear();w.face(t+i,{open:.8,stern:.5})});s.slane.visible=s.slane2.visible=false;s.warm.userData.i=0;s.crowd.forEach(c=>c.g.visible=true)}
// 2 Ireland. The fifth century. The night before Easter. — title over the moonlit land
add(st(1),st(2),'plain',(s,t,u)=>{s.tick(t);s.fire.k=0;s.fire.tick(t,0);hideAll(s);look([lerp(-22,-16,u),lerp(14,12,u),lerp(30,26,u)],[-4,3,-30],44)});
// 3 At Tara, the High King held a pagan feast — the ringfort from above
add(st(2),P(2,1).s-.15,'tara',(s,t,u)=>{s.tick(t);tbase(s,t);look([lerp(16,13,u),lerp(15,12,u),lerp(22,18,u)],[0,1,0],40)});
add(P(2,1).s-.15,P(2,3).s-.15,'tara',(s,t,u)=>{s.tick(t);tbase(s,t);const k=s.king;k.g.rotation.y=PI*0+.1;const[q,h]=front(k,lerp(3.9,3.4,u),-.4,-.05);look(q,h,32)});
// 4 no fire could burn before his own — a druid's unlit torch beside the pyre
add(P(2,3).s-.15,st(3),'tara',(s,t,u)=>{s.tick(t);tbase(s,t);const d=s.dr[0];d.g.position.set(.9,0,3.3);d.g.rotation.set(0,-.3,0);d.face(t,{open:.6,stern:.7,lx:-.4});s.crowd.forEach(c=>c.g.visible=false);s.dr[1].g.visible=s.dr[2].g.visible=false;s.king.g.visible=false;look([lerp(-1.4,-1.0,u),1.35,6.6],[.4,1.0,2.8],44)});
// 5 but across the plain, on the Hill of Slane — the dark hill, a tiny group on top
add(st(3),P(3,2).s-.15,'plain',(s,t,u)=>{summit(s,t,0);s.pat.face(t,{open:.85});look([lerp(2,4,u),lerp(2.2,3.0,u),lerp(-30,-26,u)],[0,H0+.6,0],lerp(22,20,u))});
// 6 a bishop named Patrick struck a flame — close, kneeling, the spark and the catch
add(P(3,2).s-.15,st(4),'plain',(s,t,u)=>{const f=ss(STRIKE,STRIKE+1.4,t);summit(s,t,f,{mk:0});const p=s.pat;on(p,0,1.05,PI,-.42);p.hd.rotation.set(.35,0,0);const st_=ss(STRIKE-.7,STRIKE-.05,t)-ss(STRIKE,STRIKE+.3,t);p.arms([-.12,lerp(.62,.8,st_),.5],[.14,lerp(.64,.88,st_),.5]);p.st.visible=false;p.face(t,{open:.9,ly:-.5,awe:.3*f,smile:.15*f});
 if(t<STRIKE-.1)look([2.4,H0+1.3,-1.3],[0,H0+.7,.8],38);else look([lerp(2.6,3.0,u),H0+1.45,lerp(-1.6,-1.9,u)],[0,H0+.85,.5],lerp(40,44,u))});
// 7 It was the Easter fire. Christ, the light, risen from the dark. — the fire roars; companions lift their faces; crane up
add(st(4),st(5),'plain',(s,t,u)=>{summit(s,t,1);const p=s.pat;p.arms([-.4,1.75,.45],[.3,.95,.2]);p.staff();p.face(t,{open:.9,ly:.6,awe:.5,smile:.3});p.hd.rotation.set(-.25,0,0);s.mk.forEach((m,i)=>{m.hd.rotation.set(-.2,0,0);m.face(t+i,{open:.9,ly:.5,awe:.4,smile:.3})});
 if(t<P(4,1).s-.15){look([lerp(1.1,.9,u),H0+1.5,-2.6],[0,H0+1.75,2.0],30)}else{const k=ss(P(4,1).s,st(5),t);look([lerp(2.8,6,k),H0+lerp(1.6,7.5,k),lerp(4.2,9,k)],[0,H0+lerp(1.4,.5,k),0],lerp(38,44,k))}});
// 8 From Tara, the king saw it burning — over his shoulder, a spark on the horizon
add(st(5),P(5,2).s-.15,'tara',(s,t,u)=>{s.tick(t);tbase(s,t);hide(s,'wr','dr');s.slane.visible=s.slane2.visible=true;s.crowd.forEach(c=>c.g.visible=false);const k=s.king;k.g.position.set(.6,0,6.2);k.g.rotation.set(0,0,0);k.face(t,{open:.9,fear:.2});s.warm.userData.i=6;look([.85,2.25,lerp(3.7,4.1,u)],[-1.5,1.6,30],lerp(44,40,u))});
// 9 Who has done this? He shall die. — his face lit orange
add(P(5,2).s-.15,st(6),'tara',(s,t,u)=>{s.tick(t);tbase(s,t);s.slane.visible=s.slane2.visible=true;s.crowd.forEach(c=>c.g.visible=false);s.warm.userData.i=14;const k=s.king;k.g.position.set(.6,0,6.2);k.g.rotation.set(0,.15,0);const sp=(t>P(5,2).s&&t<P(5,2).e)||(t>P(5,3).s&&t<P(5,3).e);k.face(t,{open:1,stern:1,mouth:sp?.15+.25*Math.abs(Math.sin(t*9)):.1});k.arms([-.3,.95,.25],[lerp(.3,.25,ss(P(5,3).s-.3,P(5,3).s,t)),lerp(.95,1.5,ss(P(5,3).s-.3,P(5,3).s,t)),lerp(.25,.5,ss(P(5,3).s-.3,P(5,3).s,t))]);const c=sh(t,.006);const[q,h]=front(k,lerp(2.6,2.2,u),-.25,-.1);look([q[0]+c[0],q[1]+c[1],q[2]],h,30)});
const hide=(s,...k)=>k.forEach(x=>{const o=s[x];(Array.isArray(o)?o:[o]).forEach(p=>(p.g||p).visible=false)});
// 10 the druids' warning
add(st(6),P(6,1).s-.15,'tara',(s,t,u)=>{s.tick(t);tbase(s,t);s.slane.visible=s.slane2.visible=true;s.crowd.forEach(c=>c.g.visible=false);s.warm.userData.i=10;const d=s.dr;d[0].g.position.set(-.2,0,6.4);d[0].g.rotation.set(0,-.3,0);d[1].g.position.set(-1.1,0,5.8);d[1].g.rotation.set(0,-.1,0);s.king.g.position.set(.8,0,6.4);s.king.g.rotation.set(0,.3,0);d[0].face(t,{open:.7,stern:.7,lx:.4});look([lerp(-.4,-.2,u),1.75,lerp(9.6,9.0,u)],[-.2,1.6,6],34)});
add(P(6,1).s-.15,st(7),'tara',(s,t,u)=>{s.tick(t);tbase(s,t);s.slane.visible=s.slane2.visible=true;s.crowd.forEach(c=>c.g.visible=false);s.warm.userData.i=10;const d=s.dr[0];d.g.position.set(-.2,0,6.4);d.g.rotation.set(0,-.3,0);const sp=t<P(6,3).e;d.face(t,{open:.55,stern:.9,mouth:sp?.12+.2*Math.abs(Math.sin(t*8)):.1,lx:.3});d.arms([-.2,1.35,.45],[.3,1.0,.25]);d.staff();const c=sh(t,.004);const[q,h]=front(d,lerp(2.4,2.0,u),.2,-.05);look([q[0]+c[0],q[1]+c[1],q[2]],h,30)});
// 11 nine chariots through the night
add(st(7),st(8),'plain',(s,t,u)=>{s.tick(t);s.fire.k=1;s.fire.tick(t,1);hideAll(s);const z0=lerp(-62,-44,u);s.ch.forEach((c,i)=>{c.g.visible=true;on(c,(i?2.4:-.4),z0-(i?3.2:0),-PI/2);c.g.position.y=hfP(c.g.position.x,c.g.position.z)+.04*Math.sin(t*14+i);c.pose(t,1)});const k=s.king;k.g.visible=true;s.ch[0].g.updateMatrixWorld(true);k.g.position.copy(s.ch[0].g.localToWorld(V(0,.6,0)));k.g.position.y+=.03*Math.sin(t*14);k.g.rotation.set(0,0,0);k.arms([-.3,1.1,.45],[.3,1.1,.45]);k.face(t,{open:.85,stern:1});const w=s.wr[0];w.g.visible=true;w.g.position.copy(s.ch[1].g.localToWorld(V(0,.6,0)));w.g.rotation.set(0,0,0);w.arms([-.3,1.1,.45],[.3,1.1,.45]);w.spear();
 const cx=lerp(-6.8,-6.0,u),c=sh(t,.02);look([cx+c[0],hfP(cx,z0+3)+1.4+c[1],z0+3],[.5,hfP(0,z0)+1.0,z0+1.0],42)});
// 12 Patrick came to meet him on foot, unarmed, singing a psalm
add(st(8),st(9),'plain',(s,t,u)=>{meet(s,t);hide(s,'ch','wr','dr','king','erc');const p=s.pat,z=lerp(MZ+6,MZ+2.4,u);on(p,0,z,PI);p.g.position.y+=walk(p,t,4.2,.15);p.staff();const sp=t>P(8,3).s;p.face(t,{open:.85,mouth:sp?.15+.15*Math.abs(Math.sin(t*5)):.1,smile:.2});s.mk.forEach((m,i)=>{if(i>4)return;on(m,(i-2)*.9,z+1.4+Math.abs(i-2)*.3,PI);m.g.position.y+=walk(m,t+i,4.2,.1)});
 if(t<P(8,1).s-.1)look([lerp(5,3.5,u),hfP(0,z)+2.6,z-7],[0,hfP(0,z)+1.4,z],34);else{const[q,h]=front(p,lerp(3.0,2.6,u),.4,-.1);look(q,h,32)}});
// 13 the psalm: Patrick before the chariots
add(st(9),P(9,2).s-.15,'plain',(s,t,u)=>{meet(s,t,{erc:0});const p=s.pat;p.face(t,{open:.9,mouth:.15+.2*Math.abs(Math.sin(t*6)),smile:.2});look([lerp(-1.4,-1.0,u),hfP(-1,MZ+5)+2.2,MZ+5.5],[0,hfP(0,MZ)+1.3,MZ-4],40)});
add(P(9,2).s-.15,st(10),'plain',(s,t,u)=>{meet(s,t,{erc:0});const p=s.pat;p.face(t,{open:.9,mouth:t<P(9,3).e?.15+.2*Math.abs(Math.sin(t*6)):.1,smile:.3});p.arms([-.3,1.5,.5],[.3,.95,.2]);p.staff();const[q,h]=front(p,lerp(2.7,2.3,u),-.3,-.05);look(q,h,30)});
// 14 no one was to rise; Erc stands
add(st(10),P(10,2).s-.15,'plain',(s,t,u)=>{meet(s,t);const k=s.king;k.arms([-.3,.95,.25],[.25,1.35,.5]);k.face(t,{open:.85,stern:1,mouth:t<P(10,1).e?.1+.2*Math.abs(Math.sin(t*8)):.1});const e=s.erc;on(e,1.8,MZ-2.0,-.25,-.5);e.face(t,{open:.85,ly:.2});look([lerp(6.5,5.6,u),hfP(6,MZ)+2.4,MZ+3.4],[0,hfP(0,MZ)+1.3,MZ-3],38)});
add(P(10,2).s-.15,P(10,4).s-.15,'plain',(s,t,u)=>{meet(s,t);const e=s.erc,k=ss(P(10,2).s,P(10,2).s+.9,t);on(e,1.8,MZ-2.0+k*.6,lerp(-.25,-.1,k),lerp(-.5,0,k));e.face(t,{open:.95,awe:.3,smile:.3*k,ly:.2});s.king.face(t,{open:1,stern:.6,fear:.2,lx:.5});const[q,h]=front(e,lerp(3.0,2.5,u),.5,-.05);look(q,h,32)});
add(P(10,4).s-.15,st(11),'plain',(s,t,u)=>{meet(s,t);const e=s.erc;on(e,1.0,MZ-.6,.6,-.4);e.hd.rotation.set(.35,0,0);e.arms([-.1,1.0,.4],[.1,1.0,.4]);e.face(t,{open:.4,smile:.3,ly:-.4});const p=s.pat;on(p,.5,MZ+.6,PI+.6);p.arms([-.3,1.0,.2],[.35,1.05,.15]);p.staff();p.arms([lerp(-.3,-.2,ss(P(10,4).s,P(10,4).s+.6,t)),lerp(1.0,1.6,ss(P(10,4).s,P(10,4).s+.6,t)),.55],[.3,.95,.2]);p.face(t,{open:.85,smile:.45,ly:-.4});p.halo.visible=true;p.halo.position.set(0,1.85,-.1);p.halo.material.opacity=.4*ss(P(10,4).s,P(10,5).s,t);hide(s,'wr');look([lerp(3.6,3.2,u),hfP(3,MZ)+1.6,MZ+2.2],[.75,hfP(0,MZ)+1.2,MZ],36)});
// 15 darkness fell, the earth shook, the company scattered
add(st(11),st(12),'plain',(s,t,u)=>{meet(s,t);R.toneMappingExposure=lerp(1.15,.6,ss(DARK,DARK+1,t));const q=ss(QUAKE,QUAKE+.3,t),sc_=ss(P(11,3).s,P(11,3).e+.4,t);s.fire.k=lerp(1,.5,ss(DARK,DARK+1,t));s.fire.tick(t,s.fire.k);s.ch.forEach((c,i)=>{c.H.forEach((h,j)=>{h.g.rotation.z=.45*q*Math.abs(Math.sin(t*3+j));h.pose(t,q*.8)})});s.wr.forEach((w,i)=>{const d=V(w.g.position.x,0,w.g.position.z-MZ+5).normalize();w.g.position.x+=d.x*sc_*4;w.g.position.z+=d.z*sc_*4-sc_*3;w.g.rotation.y+=PI*sc_;w.face(t+i,{open:1,fear:.8*q})});s.dr.forEach((d,i)=>{d.g.position.x-=sc_*3;d.face(t+i,{open:1,fear:.7*q})});s.king.face(t,{open:1,fear:.7*q});s.mk.forEach((m,i)=>m.face(t+i,{open:.9,awe:.3}));
 const c=sh(t*6,.05*q*(1-.5*sc_));look([lerp(6.5,6,u)+c[0],hfP(6,MZ)+2.6+c[1],MZ+5],[0,hfP(0,MZ)+1.2,MZ-3],44)});
// 16 Lóegaire knelt, murder in his heart
add(st(12),P(12,2).s-.15,'plain',(s,t,u)=>{meet(s,t);hide(s,'wr','ch','dr','erc');const k=s.king;on(k,0,MZ-1.0,0,-.48);k.hd.rotation.set(.25,0,0);k.arms([-.15,1.15,.4],[.15,1.15,.4]);const sly=ss(P(12,1).s,P(12,1).s+.6,t);k.face(t,{open:lerp(.6,.5,sly),stern:.7*sly,lx:.6*sly,ly:-.2});if(t<P(12,1).s-.1)look([lerp(-3.2,-2.8,u),hfP(-3,MZ)+1.4,MZ+1.6],[0,hfP(0,MZ)+1.1,MZ-.6],36);else{const[q,h]=front(k,2.3,.3,-.05);look(q,h,28)}});
// 17 he invited Patrick to Tara, meaning to kill him on the road — men with spears in the dark
add(P(12,2).s-.15,st(13),'plain',(s,t,u)=>{s.tick(t);s.fire.k=.3;s.fire.tick(t,.3);hideAll(s);s.wr.forEach((w,i)=>{w.g.visible=true;on(w,5+(i%3)*.9,-34-(i>2?1.4:0)+(i%3)*.3,-PI/2+.2);w.arms([-.3,1.0,.25],[.3,.85,.1]);w.spear();w.face(t+i,{open:.6,stern:1,lx:-.5})});s.king.g.visible=true;on(s.king,7.6,-35,-PI/2);s.king.face(t,{open:.6,stern:1,lx:-.5});s.king.arms([-.3,.95,.25],[.3,.95,.25]);look([lerp(1.4,1.8,u),hfP(1,-31)+1.4,-29.5],[6,hfP(6,-34)+1.3,-34.6],34)});
// 18 Patrick blessed his companions: eight men and a boy
add(st(13),st(14),'dawn',(s,t,u)=>{s.tick(t);s.fire.k=0;s.fire.tick(t,0);hideAll(s);const p=s.pat;p.g.visible=true;on(p,0,-12,PI);const b=ss(BLESS-.4,BLESS+.4,t);p.arms([-.25,lerp(.9,1.75,b),lerp(.2,.5,b)],[.3,.95,.2]);p.staff();p.face(t,{open:.7,smile:.3});p.halo.visible=true;p.halo.position.set(0,1.85,-.1);p.halo.material.opacity=.5*b;
 s.mk.forEach((m,i)=>{m.g.visible=true;const a=-1.1+i/8*2.2;on(m,Math.sin(a)*2.2,-12-1.2-Math.cos(a)*1.0,0);m.hd.rotation.set(.3,0,0);m.arms([-.08,1.12,.32],[.08,1.12,.32]);m.face(t+i,{open:.3,ly:-.4})});
 if(t<P(13,1).s-.1)look([lerp(-3.2,-2.6,u),hfP(-3,-9)+1.9,-8.4],[0,hfP(0,-12)+1.4,-13],36);else look([lerp(1.2,.6,u),hfP(0,-18)+lerp(4.6,4.2,u),-18.6],[0,hfP(0,-13)+.9,-12.9],40)});
// 19 the king watched the road. No bishop passed. Only eight deer, and a fawn.
const DZ=-30;
function deerRun(s,t,base){s.dv.forEach((d,i)=>{d.g.visible=true;const x=lerp(-14,22,clamp((t-base-i*.18)/4.2))+(i%3)*.4,z=DZ+1.2+(i%4)*.55-(i>3?.4:0);on(d,x,z,0);d.g.position.y+=0;d.pose(t,1,i*1.3)});const f=s.fawn;f.g.visible=true;const x=lerp(-14,22,clamp((t-base-1.6)/4.4));on(f,x,DZ+1.8,0);f.pose(t,1,.7)}
add(st(14),P(14,2).s-.15,'dawn',(s,t,u)=>{s.tick(t);s.fire.k=0;s.fire.tick(t,0);hideAll(s);s.king.g.visible=true;on(s.king,7.6,DZ-1.2,-PI/2+.2);s.king.arms([-.3,.95,.25],[.3,.95,.25]);s.king.face(t,{open:.8,stern:.8,lx:-.6});s.wr.slice(0,3).forEach((w,i)=>{w.g.visible=true;on(w,8.4+i*.8,DZ-2+i*.3,-PI/2+.3);w.arms([-.3,1.0,.25],[.3,.85,.1]);w.spear();w.face(t+i,{open:.7,stern:.8,lx:-.5})});
 if(t<P(14,1).s-.1)look([lerp(4.6,5.0,u),hfP(4,DZ)+1.75,DZ+1.6],[7.6,hfP(7,DZ)+1.7,DZ-1.2],30);else look([lerp(14,12,u),hfP(13,DZ)+1.6,DZ+4.5],[0,hfP(0,DZ)+1.0,DZ],38)});
add(P(14,2).s-.15,st(15),'dawn',(s,t,u)=>{s.tick(t);s.fire.k=0;s.fire.tick(t,0);hideAll(s);deerRun(s,t,DEER);s.king.g.visible=true;on(s.king,7.6,DZ-1.2,-PI/2+.2);s.king.face(t,{open:1,awe:.5,lx:-.6});s.king.arms([-.3,.95,.25],[.3,.95,.25]);s.wr.slice(0,3).forEach((w,i)=>{w.g.visible=true;on(w,8.4+i*.8,DZ-2+i*.3,-PI/2+.3);w.arms([-.3,1.0,.25],[.3,.85,.1]);w.spear();w.face(t+i,{open:1,awe:.4})});const k=clamp((t-DEER)/4.5);const cx=lerp(-2,9,k);look([cx-1.0,hfP(cx,DZ+6)+.9,DZ+6.2],[cx+1.2,hfP(cx,DZ)+.9,DZ+1],34)});
// 20 the Deer's Cry: the herd on the ridge against the sunrise
add(st(15),st(16),'dawn',(s,t,u)=>{s.tick(t);s.fire.k=0;s.fire.tick(t,0);hideAll(s);s.dv.forEach((d,i)=>{d.g.visible=true;const x=24+i*1.4+((t*1.6)%1)*0,z=DZ-6+(i%2)*.6;on(d,x+u*5,z,0);d.pose(t,.75,i)});s.fawn.g.visible=true;on(s.fawn,26.6+u*5,DZ-5.2,0);s.fawn.pose(t,.75,.4);look([lerp(22,24,u),hfP(22,DZ+6)+.4,DZ+8],[38,hfP(30,DZ-6)+2.4,DZ-12],36)});
// 21 a legend, written two centuries later by the monk Muirchú
add(st(16),P(16,3).s-.15,'church',(s,t,u)=>{s.tick(t);s.cd.visible=false;const m=s.mon;m.g.position.set(-1.4,-.45,.25);m.g.rotation.set(0,PI,0);m.hd.rotation.set(.35,0,0);const w=Math.sin(t*6);m.arms([-.12+.03*w,1.48,.36+.02*Math.cos(t*6)],[.25,1.42,.4]);m.face(t,{open:.5,ly:-.6});const h=m.hR.getWorldPosition(V());s.quill.position.copy(h);s.quill.rotation.set(-.6,0,.3);look([lerp(-.3,-.5,u),1.75,-1.9],[-1.4,1.25,0],lerp(38,34,u))});
// 22 but the fire it tells of did spread — dawn over the land, fires on every hill
add(P(16,3).s-.15,st(17),'dawn',(s,t,u)=>{s.tick(t);s.fire.k=.8;s.fire.tick(t,.8);hideAll(s);s.pat.g.visible=true;on(s.pat,.6,1.8,PI+.3);s.pat.arms([-.3,.85,.15],[.3,.95,.2]);s.pat.staff();s.pat.face(t,{open:.85,smile:.3});s.far.forEach((q,i)=>{q.visible=true;const k=ss(P(16,3).s+q.k*1.8,P(16,3).s+q.k*1.8+.5,t);q.material.opacity=k;q.scale.setScalar(k*(3+q.k*5)*(1+.08*Math.sin(t*9+i)))});s.pat.g.visible=false;look([lerp(1,-1,u),H0+lerp(3.0,3.6,u),lerp(4,5,u)],[-3,H0-3,-40],46)});
// 23 the druids were right — the summit fire still burning
add(st(17),st(18),'dawn',(s,t,u)=>{s.tick(t);s.fire.k=.9;s.fire.tick(t,.9);hideAll(s);s.far.forEach(q=>{q.visible=true;q.material.opacity=1;q.scale.setScalar(3+q.k*5)});look([lerp(5.2,4.4,u),H0+1.8,lerp(5.2,4.4,u)],[0,H0+1.2,0],40)});
// 24 it was never put out — the Easter candle
add(st(18),vo.total,'church',(s,t,u)=>{s.tick(t);s.cd.visible=true;s.mon.g.visible=false;s.quill.visible=false;s.desk.visible=false;s.dc.visible=false;const k=ss(st(18),vo.total,t);look([lerp(1.25,1.45,k),lerp(2.7,2.9,k),lerp(-.5,1.4,k)],[1.2,lerp(2.82,2.5,k),-1.6],lerp(26,38,k))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(DIE|LAW|DEATH|MURDER|KILL|PAGAN|CHARIOTS|DARKNESS|SHOOK|SCATTERED|DRUIDS|WARNING)$/,GOLD=/^(FIRE|FLAME|PATRICK|EASTER|CHRIST|LIGHT|RISEN|LORD|ERC|BELIEVED|BISHOP|DEER|FAWN|BLESSED|SLANE|TARA|IRELAND|LEGEND|MUIRCHÚ|NEVER|SPREAD|PSALM|CRY)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(8,4,10,.2)');g.addColorStop(1,'rgba(8,4,10,.75)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0e0604';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[STRIKE,SEEN,QUAKE,DARK,BLESS,DEER,CANDLE];window.total=vo.total;
const EXP={plain:1.15,dark:1.3,dawn:1.0,tara:1.2,church:1.35};
const T0=P(1,0).s-.1,T1=st(2)-.1;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.3;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[STRIKE,.35],[BLESS,.3],[CANDLE+.2,.2]]){const fz=t-z;if(fz>0&&fz<.8){x.fillStyle=`rgba(255,226,170,${a*Math.exp(-fz*5)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0e0604';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT',-220,70,'#fff','rgba(255,255,255,.5)','14px');ln('PATRICK',-95,150,'#ffc93a','rgba(255,200,80,.8)','6px');ln('AND THE',20,60,'#fff','rgba(255,255,255,.5)','10px');ln('EASTER FIRE',115,104,'#ff7a30','rgba(255,120,40,.8)','4px');ln('IRELAND · 5TH CENTURY',215,40,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,0).e+.9,P(18,0).e+2.0,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
