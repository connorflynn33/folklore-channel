// Saint Boniface and Donar's Oak at Geismar (Willibald's Life of Boniface, ch. 6): lit 3D cartoon
import * as K from './kit3d.js';const{T,W,H,PI,V,clamp,lerp,ss,rnd,M,TX,tex,mesh,box,sph,cyl,G,limb,ink}=K;
const vo=await(await fetch('vo.json')).json(),L=vo.lines,P=(i,j=0)=>L[i].parts[j];
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
await Promise.all([900,800,700].map(w=>document.fonts.load(`${w} 80px Mont`)));
const cam=new T.PerspectiveCamera(38,W/H,.05,300);
const look=(p,q,f=38)=>{cam.position.set(...p);cam.fov=f;cam.up.set(0,1,0);cam.lookAt(...q);cam.updateProjectionMatrix()};
const sh=(t,a=.012)=>[a*Math.sin(t*1.3)+a*.5*Math.sin(t*2.9),a*Math.sin(t*1.7+1)];
const dirL=(s,p,i=2.2,c='#fff',r=9,tg=[0,0,0])=>{const l=new T.DirectionalLight(c,i);l.position.set(...p);l.target.position.set(...tg);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const k=l.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=.5;k.far=140;l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=3;s.add(l,l.target);return l};
const st=i=>L[i].start-.22;
const soft=(c)=>tex(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64)});
const glow=(c,sz)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.scale.setScalar(sz);return s};
// ======== key moments
const HIT1=P(8,1).s+.2,HIT2=P(8,2).s+.15,WIND=P(9,2).s-.1,SNAP=P(10,0).s+.35,FALL=P(10,1).s+.1,IMPACT=FALL+1.55,BURST=P(10,2).s+.45,FL1=P(2,2).s+.55,FL2=P(7,2).s+.75,KNEEL=P(12,2).s,HEAVEN=P(17,0).s+.1;
// ======== textures
const barkT=(rx=3,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle='#5e5044';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.globalAlpha=.2;x.fillStyle=['#4a3e34','#7a6a5a','#3a3028','#6a5c4c'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,3+rnd(i+.2)*10,10+rnd(i+.3)*40,0,0,7);x.fill()}x.globalAlpha=1;
 for(let i=0;i<46;i++){let a=rnd(i+9)*w;x.strokeStyle='#211a14';x.lineWidth=3+rnd(i)*7;x.beginPath();x.moveTo(a,0);for(let y=0;y<=h;y+=32){a+=(rnd(i*7+y)-.5)*14;x.lineTo(a,y)}x.stroke()}
 for(let i=0;i<40;i++){let a=rnd(i+29)*w;x.strokeStyle='rgba(170,150,120,.35)';x.lineWidth=2;x.beginPath();x.moveTo(a,0);for(let y=0;y<=h;y+=32){a+=(rnd(i*5+y)-.5)*10;x.lineTo(a,y)}x.stroke()}
 for(let i=0;i<60;i++){x.globalAlpha=.25;x.fillStyle='#6a7a3a';x.beginPath();x.ellipse(rnd(i+.11)*w,h*.6+rnd(i+.7)*h*.4,6+rnd(i)*20,4+rnd(i+.4)*10,0,0,7);x.fill()}x.globalAlpha=1},rx,ry);
const ringsT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#d8b880';x.fillRect(0,0,w,h);for(let r=4;r<128;r+=5+rnd(r)*4){x.strokeStyle=`rgba(140,90,40,${.3+rnd(r)*.4})`;x.lineWidth=1.5+rnd(r+.3)*2;x.beginPath();x.ellipse(128+rnd(r)*3,128,r,r*.97,0,0,7);x.stroke()}x.strokeStyle='#6a4a2a';x.lineWidth=10;x.beginPath();x.arc(128,128,124,0,7);x.stroke();x.strokeStyle='rgba(80,50,20,.6)';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(i*1.3)*110,128+Math.sin(i*1.3)*110);x.stroke()}});
const leafGround=(rx=30)=>tex(512,512,(x,w,h)=>{x.fillStyle='#4a5a2e';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.globalAlpha=.25;x.fillStyle=['#3a4a24','#6a6a34','#5a5a2a','#4a4020'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,8+rnd(i+.2)*40,6+rnd(i+.3)*24,rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=1;
 for(let i=0;i<2200;i++){x.strokeStyle=['#7a8a44','#3a4a22','#8a9a50','#5a6a30'][i%4];x.globalAlpha=.5;x.lineWidth=1.3;const a=rnd(i+.11)*w,b=rnd(i+.37)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd(i+.6)*6-3,b-4-rnd(i+.8)*8);x.stroke()}
 for(let i=0;i<420;i++){x.globalAlpha=.85;x.fillStyle=['#c8782a','#a8501e','#d8a040','#8a4a1a','#b88a3a'][i%5];x.save();x.translate(rnd(i+.21)*w,rnd(i+.43)*h);x.rotate(rnd(i)*6);x.beginPath();x.ellipse(0,0,7,4,0,0,7);x.fill();x.restore()}x.globalAlpha=1},rx,rx);
const sandT=(rx=30)=>tex(512,512,(x,w,h)=>{x.fillStyle='#d8c49a';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.globalAlpha=.2;x.fillStyle=['#c8b088','#e8d8b0','#b8a078'][i%3];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,6+rnd(i+.2)*30,2+rnd(i+.3)*6,0,0,7);x.fill()}x.globalAlpha=1},rx,rx);
const planks=(c='#7a5432',rx=4,ry=1)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=`rgba(0,0,0,${rnd(i)*.25})`;x.fillRect(i*64,0,64,h);for(let k=0;k<12;k++){x.strokeStyle='rgba(30,15,5,.25)';x.lineWidth=1;const q=i*64+rnd(i*9+k)*64;x.beginPath();x.moveTo(q,0);x.bezierCurveTo(q+5,h*.3,q-5,h*.7,q,h);x.stroke()}x.fillStyle='#2a1a0e';x.fillRect(i*64-2,0,4,h)}},rx,ry);
const shingle=(rx=6,ry=4)=>tex(512,512,(x,w,h)=>{x.fillStyle='#3a2a1e';x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=0;i<10;i++){x.fillStyle=['#6a4a30','#5a3e28','#7a5838','#4e3622'][(rnd(r*10+i)*4)|0];x.fillRect(i*52+(r%2)*26-26,r*43,48,40)}},rx,ry);
const stoneT=(c='#8a8070',rx=2,ry=2,mort='#3a342c')=>tex(512,512,(x,w,h)=>{x.fillStyle=mort;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.7+rnd(a+r)*.3;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,6);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const waterN=(rx=10)=>{const n=256,t=tex(n,n,(x,w,h)=>{const d=x.createImageData(w,h),hh=(a,b)=>Math.sin(a*.098+b*.04)*.6+Math.sin(a*.05-b*.11)*.5+Math.sin((a+b)*.21)*.25+Math.sin(a*.37-b*.29)*.12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=hh(i+1,j)-hh(i-1,j),dy=hh(i,j+1)-hh(i,j-1),k=(j*w+i)*4;d.data[k]=128+dx*90;d.data[k+1]=128+dy*90;d.data[k+2]=255;d.data[k+3]=255}x.putImageData(d,0,0)},rx,rx);t.colorSpace=T.NoColorSpace;return t};
// ======== a storm sky with clouds that can open around the sun, and lightning
function stormSky(o){const g=G();const u={a:{value:new T.Color(o.top)},b:{value:new T.Color(o.mid)},c:{value:new T.Color(o.bot)},cd:{value:new T.Color(o.cd)},cl:{value:new T.Color(o.cl)},sc:{value:new T.Color(o.sun||'#ffe0a0')},sd:{value:V(...(o.sd||[-.25,.75,-.6])).normalize()},t:{value:0},brk:{value:o.brk||0},cov:{value:o.cov==null?1:o.cov},fl:{value:0}};
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:u,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;uniform vec3 a,b,c,cd,cl,sc,sd;uniform float t,brk,cov,fl;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*n(p);p=p*2.03+vec2(1.7,9.2);w*=.5;}return s;}
 void main(){vec3 q=normalize(d);float y=q.y;vec3 k=mix(c,b,smoothstep(-.02,.25,y));k=mix(k,a,smoothstep(.2,.85,y));
 vec2 p=q.xz/(max(y,0.)+.18)*1.1+vec2(t*.035,t*.018);float nn=fb(p);float sun=max(dot(q,sd),0.);
 float hole=brk*smoothstep(.55,.95,sun);float dens=clamp((nn-(1.-cov)*.7-.18-hole*.9)*2.6,0.,1.)*smoothstep(-.06,.1,y);
 vec3 cc=mix(cd,cl,smoothstep(.35,.85,fb(p*1.8+3.1)));cc+=sc*pow(sun,5.)*(.25+brk)*.9*(1.-dens*.5);
 k+=sc*pow(sun,30.)*brk*1.6+sc*pow(sun,4.)*brk*.25;k=mix(k,cc,dens);k+=fl*vec3(.75,.8,1.)*(.25+dens*.8);
 gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}`});g.add(new T.Mesh(new T.SphereGeometry(110,48,32),m));g.u=u;g.tick=t=>u.t.value=t;return g}
// a forked lightning bolt far away
function bolt(seed){const g=G(),m=new T.MeshBasicMaterial({color:'#eef4ff',fog:false,transparent:true});let p=V(0,0,0);const seg=(p,d,n,w)=>{for(let i=0;i<n;i++){const q=p.clone().add(V((rnd(seed+i*3.1)-.5)*3,-3-rnd(seed+i)*2,(rnd(seed+i*1.7)-.5)*1));const b=mesh(new T.CylinderGeometry(w,w,1,5),m,[0,0,0],[0,0,0],1,{c:0,r:0});K.span(b,p,q);g.add(b);if(rnd(seed+i*9.3)>.7&&w>.12)seg(p.clone(),d,3,w*.5);p=q}};seg(p,0,9,.28);g.m=m;return g}
// god rays from the sun direction down onto a target
function rays(n,dir,target,len=70){const g=G(),gt=tex(32,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,236,190,0)');q.addColorStop(.25,'rgba(255,236,190,.9)');q.addColorStop(.8,'rgba(255,236,190,.5)');q.addColorStop(1,'rgba(255,236,190,0)');x.fillStyle=q;x.fillRect(0,0,w,h)});const ms=[];
 for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false,opacity:0});const r=.6+rnd(i+4)*1.6;const c=mesh(new T.CylinderGeometry(r*.25,r,len,16,1,true),m,[0,0,0],[0,0,0],1,{c:0,r:0});const off=V((rnd(i)-.5)*7,0,(rnd(i+.5)-.5)*7);c.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize());c.position.copy(target).add(off).addScaledVector(dir.clone().normalize(),len*.5);c.k=.5+rnd(i+.9)*.5;g.add(c);ms.push(c)}
 g.set=(o,t=0)=>{g.visible=o>.005;ms.forEach((c,i)=>c.material.opacity=o*.22*c.k*(1+.25*Math.sin(t*.8+i*2)))};return g}
// ======== people
function person(o={}){const{robe='#e8e0cc',skin='#e0b090',hair='#1a1410',beard=0,seed=0,robeMap}=o;const g=G(),sk=M({color:skin}),cl=M({map:robeMap||TX.cloth(robe,6,6),roughness:.9});
 const wd=o.wide||1;const pts=[[.36,0],[.35,.1],[.29,.5],[.24*wd,.9],[.26*wd,1.12],[.27*wd,1.34],[.19,1.47],[.08,1.52]].map(p=>new T.Vector2(p[0],p[1]));const body=mesh(new T.LatheGeometry(pts,40),cl,[0,0,0],[0,0,0],[1,1,.8]);g.add(body);
 if(o.belt)g.add(mesh(new T.TorusGeometry(.24*wd,o.beltW||.022,8,30),M({color:o.belt,metalness:o.beltM||0,roughness:.5}),[0,.95,0],[PI/2,0,0],[1,.8,1]));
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
 if(beard==4)hd.add(sph(.22,bm,[0,-.26,.06],[1.0,1.35,.8]),mesh(new T.TorusGeometry(.07,.026,8,16,PI),bm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.08,.04,.185);const w=sph(.064,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.42]);const p=G(mesh(new T.CircleGeometry(.03,24),new T.MeshBasicMaterial({color:o.iris||'#24160e'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#fff'}),[.01,.011,.001],[0,0,0],1,{c:0}));p.position.z=.028;const lid=mesh(new T.SphereGeometry(.068,24,12,0,PI*2,0,PI/2),sk,[0,0,0],[0,0,0],[1,1.1,.48]);e.add(w,p,lid);hd.add(e);const bw=box(.09,o.bh||.022,.02,M({color:o.brow||'#1a120c'}),[s*.08,.14,.205]);hd.add(bw);return{w,p,lid,bw,s,e}});
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const am=o.bareArms?sk:cl;const aR=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hR),aL=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hL);
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,cl,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
const cloak=(p,col,o={})=>{const m=M({map:TX.cloth(col,4,4,o.border?(x,w,h)=>{x.fillStyle=o.border;x.fillRect(0,h-14,w,14)}:null),side:2});p.g.add(mesh(new T.CylinderGeometry(.27*(o.w||1),.46*(o.w||1),1.18,30,1,true,PI*(o.a0==null?.6:o.a0),PI*(o.span||1.75)),m,[0,.88,-.02],[0,0,0],[1,1,.85]));return m};
// a monk's cowl: a hood lying on the shoulders
const cowl=(p,col)=>{const m=M({map:TX.cloth(col,2,2),side:2});p.g.add(mesh(new T.TorusGeometry(.2,.075,10,28),m,[0,1.45,-.02],[PI/2-.15,0,0],[1,.9,1]),mesh(new T.SphereGeometry(.2,20,12,0,PI*2,0,PI/2),m,[0,1.5,-.2],[-1.9,0,0],[1,.9,.7]))};
const woodCross=(p,c='#6a4a2a')=>{const m=M({color:c});const q=ink(G(box(.025,.11,.02,m,[0,0,0]),box(.075,.022,.02,m,[0,.02,0])));q.position.set(0,1.27,.245);q.rotation.x=-.25;p.g.add(q);p.g.add(mesh(new T.TorusGeometry(.13,.006,4,24,PI),M({color:'#3a2a1a'}),[0,1.38,.12],[PI/2+.5,PI,0]))};
function axe(){const w=M({map:TX.wood('#8a6038',2)}),ir=M({color:'#6a6a72',metalness:.8,roughness:.35}),ed=M({color:'#c8ccd4',metalness:.9,roughness:.2});
 const s=new T.Shape([[0,-.05],[.05,-.06],[.2,-.13],[.23,0],[.2,.13],[.05,.06],[0,.05]].map(p=>new T.Vector2(...p)));const bl=mesh(new T.ExtrudeGeometry(s,{depth:.035,bevelEnabled:false}),ir,[0,.9,0],[0,-PI/2,0]);bl.position.x=-.0175;
 const g=G(cyl(.022,.026,1.0,w,[0,.5,0]),box(.06,.1,.08,ir,[0,.9,-.02]),bl,box(.04,.25,.012,ed,[0,.9,.225]));return ink(g)}
function boniface(old){const p=person({robe:'#26232a',skin:old?'#e2b090':'#e4b28e',hair:old?'#e8e4dc':'#6a4a2e',bald:1,beard:old?4:1,beardC:old?'#eeeae2':'#5e4228',seed:.15,brow:old?'#d0ccc4':'#4a3018',iris:'#3a5a7a',nose:'#cc9070',belt:'#cfc0a0',beltW:.03});
 cowl(p,'#2c2930');p.hd.add(mesh(new T.CircleGeometry(.13,24),M({color:old?'#e2b090':'#e4b28e'}),[0,.24,-.02],[-PI/2+.1,0,0],1,{c:0}));
 const pc=G(box(.035,.13,.02,M({color:'#c8a040',metalness:.7,roughness:.35}),[0,0,0]),box(.09,.03,.02,M({color:'#c8a040',metalness:.7,roughness:.35}),[0,.025,0]));pc.position.set(0,1.24,.25);pc.rotation.x=-.25;p.g.add(pc);
 ink(p.g);const ax=axe();p.g.add(ax);p.ax=ax;p.ax.visible=false;
 // book (for the shore)
 p.book=ink(G(box(.32,.06,.42,M({color:'#7a1e1e'}),[0,0,0]),box(.3,.05,.4,M({color:'#efe4c8'}),[.01,0,0]),box(.04,.04,.12,M({color:'#d8b040',metalness:.7,roughness:.3}),[0,.035,0]),box(.12,.04,.04,M({color:'#d8b040',metalness:.7,roughness:.3}),[0,.035,.02])));p.book.visible=false;p.g.add(p.book);
 // swing: psi = angle of the handle around the body, lift = raised
 p.swing=(psi,lift=0)=>{ax.visible=true;const c=V(.24*Math.cos(psi)-.04,1.18+.42*lift,.28+.22*Math.sin(psi));const h=V(Math.cos(psi),.15+.9*lift,Math.sin(psi)).normalize();const m=V(Math.sin(psi),0,-Math.cos(psi));m.addScaledVector(h,-m.dot(h)).normalize();const x=V().crossVectors(h,m);ax.position.copy(c).addScaledVector(h,-.3);ax.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,h,m));p.arms(c.toArray(),c.clone().addScaledVector(h,-.2).toArray())};
 p.carry=()=>{ax.visible=true;ax.position.set(-.26,1.0,.1);ax.rotation.set(-.15,0,.35);p.arms([-.28,1.0,.22],[.3,.85,.12])};
 p.hold=()=>{p.book.visible=true;p.book.position.set(0,1.35,.42);p.book.rotation.set(-1.1,0,0);p.arms([-.15,1.3,.4],[.15,1.3,.4])};return p}
function monk(i){const p=person({robe:['#4a3a2c','#2e2a30','#5a4634','#3a3028'][i%4],skin:['#e0b090','#d8a880','#e8c0a0','#c89470'][i%4],hair:['#3a2a1a','#8a6a40','#2a1a10','#5a4a3a'][i%4],bald:1,beard:[0,2,1,0][i%4],seed:i*.17+.05,belt:'#c0b090'});cowl(p,['#3e3024','#28242a','#4a3a2a','#302820'][i%4]);p.hd.add(mesh(new T.CircleGeometry(.13,24),p.sk,[0,.24,-.02],[-PI/2+.1,0,0],1,{c:0}));ink(p.g);return p}
const VC=['#7a5a3a','#4a6a5a','#8a3a2a','#5a5a7a','#6a7a3a','#a8885a','#6a4a5a','#3a5a6a','#8a6a2a','#5a3a2a','#7a7a5a','#4a4a3a'];
function villager(i){const fem=i%3==1;const p=person({robe:VC[i%12],skin:['#e8c0a0','#e0b090','#d8a880','#f0c8a8','#c89470'][i%5],hair:fem?['#c8a070','#6a4a2a','#a8501a','#3a2a1a'][i%4]:['#c8a060','#5a3a1a','#b8601a','#2a1a10','#8a7a60'][i%5],scarf:fem&&i%2==1,beard:fem?0:[1,2,3,1,0][i%5],seed:i*.19+.1,belt:'#3a2a1a',curls:!fem&&i%2,beardC:null});
 if(!fem||i%2==0)cloak(p,['#5a4a3a','#3a4a5a','#6a5a3a','#4a3a3a','#5a6a4a'][i%5],{a0:.7,span:1.6});if(fem&&i%2==0)p.hd.add(mesh(new T.TorusGeometry(.2,.04,8,24),M({color:'#d8c8a0'}),[0,.12,0],[PI/2+.2,0,0]));if(i%4==3)woodCross(p);ink(p.g);return p}
function redbeard(){const p=person({robe:'#6a2a22',skin:'#eab896',hair:'#b8501a',beard:4,beardC:'#b04a18',curls:1,seed:.4,wide:1.2,brow:'#8a3a14',iris:'#4a6a8a',belt:'#c8a050',beltM:.7});
 cloak(p,'#5a4a3a',{w:1.18});p.g.add(mesh(new T.TorusGeometry(.25,.09,10,28),M({color:'#8a7a62',map:TX.cloth('#8a7a62',6,1)}),[0,1.43,-.02],[PI/2,0,0],[1,.9,1]));p.g.add(mesh(new T.TorusGeometry(.12,.02,8,20,PI*1.7),M({color:'#c0c8d0',metalness:.85,roughness:.3}),[0,1.5,.05],[PI/2-.35,0,PI*.65]));ink(p.g);return p}
function convert(i){const p=person({robe:['#8a7a5a','#5a6a7a'][i],skin:['#e0b090','#e8c0a0'][i],hair:['#c8c4bc','#5a3a1a'][i],beard:[3,2][i],beardC:['#d8d4cc',null][i],seed:.6+i*.2,belt:'#3a2a1a'});cloak(p,['#4a5a3a','#6a4a3a'][i],{a0:.7,span:1.6});woodCross(p);ink(p.g);return p}
function willibald(){const p=person({robe:'#4a3a2c',skin:'#e8bc98',hair:'#7a5a34',bald:1,beard:0,seed:.52,belt:'#c0b090',iris:'#3a4a2a'});cowl(p,'#3e3024');p.hd.add(mesh(new T.CircleGeometry(.13,24),p.sk,[0,.24,-.02],[-PI/2+.1,0,0],1,{c:0}));ink(p.g);return p}
function torch(){const g=G(cyl(.025,.03,.7,M({map:TX.wood('#4a3020',1)}),[0,.35,0]),cyl(.05,.04,.12,M({color:'#2a1a10'}),[0,.72,0]));ink(g);const f=mesh(new T.ConeGeometry(.07,.28,10,1,true),new T.MeshBasicMaterial({color:'#ffb040',transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}),[0,.9,0],[0,0,0],1,{c:0,r:0});const gl=glow('rgba(255,160,70,.9)',1.0);gl.position.y=.9;const l=new T.PointLight('#ff9a4a',4,9,1.6);l.position.y=1.0;g.add(f,gl,l);g.tick=t=>{const k=1+.15*Math.sin(t*13+g.id)+.1*Math.sin(t*27);f.scale.set(1,k,1);l.intensity=4*k;gl.scale.setScalar(1.0*k)};return g}
const hw=(p,h)=>{p.g.updateMatrixWorld(true);return(h||p.hR).getWorldPosition(V())};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);dist*=1.3;const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
// ======== the oak
const NOTCH=1.2,SEG=2.1;
function oak(){const g=G(),bk=M({map:barkT(3,1),bumpMap:barkT(3,1),bumpScale:4,roughness:.95}),rg=M({map:ringsT()});
 const disp=(geo,y0,r0)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i)+y0,a=Math.atan2(x,z),r=Math.hypot(x,z);if(r<1e-3)continue;const k=1+.07*Math.sin(a*5+y*.9)+.05*Math.sin(a*11-y*1.7)+.03*Math.sin(a*3+y*3.1);p.setX(i,x*k);p.setZ(i,z*k)}geo.computeVertexNormals();return geo};
 // root flare and stump stay put
 const fl=new T.LatheGeometry([[0,NOTCH],[1.18,NOTCH],[1.22,.9],[1.35,.5],[1.75,.15],[2.2,0],[0,0]].map(p=>new T.Vector2(...p)),48);disp(fl,0);g.add(mesh(fl,bk));
 g.add(mesh(new T.CircleGeometry(1.16,40),rg,[0,NOTCH+.002,0],[-PI/2,0,0],1,{c:0}));
 for(let i=0;i<7;i++){const a=i/7*PI*2+.3;const rt=mesh(new T.CylinderGeometry(.12,.32,2.4,10),bk,[Math.sin(a)*1.8,.18,Math.cos(a)*1.8],[0,0,0]);rt.quaternion.setFromUnitVectors(V(0,1,0),V(Math.sin(a),-.18,Math.cos(a)).normalize());g.add(rt)}
 // offerings: ribbons tied round the trunk and bowls at the foot
 const off=G();g.add(off);const offT=G();offT.position.y=-NOTCH;const rib=['#b83a2a','#e8dcc0','#3a6a8a','#d8a030'];for(let i=0;i<4;i++){offT.add(mesh(new T.TorusGeometry(1.2,.03,6,48),M({color:rib[i]}),[0,2.4+i*.18,0],[PI/2,0,0]))}
 for(let i=0;i<10;i++){const a=i/10*PI*2;offT.add(box(.07,.7+rnd(i)*.4,.01,M({color:rib[i%4],side:2}),[Math.sin(a)*1.22,2.1-rnd(i)*.2,Math.cos(a)*1.22],[0,a,0]))}
 for(let i=0;i<5;i++){const a=.2+i*.35-.7;const b=G(cyl(.16,.1,.1,M({color:'#8a5a3a'}),[0,.05,0]),sph(.06,M({color:['#c83a2a','#d8a030','#7a9a3a'][i%3]}),[0,.12,0]),sph(.05,M({color:'#c83a2a'}),[.06,.11,.03]));b.position.set(Math.sin(a)*2.0,.05,Math.cos(a)*2.0);off.add(b)}
 // the notch: a pale wedge cut that deepens with each stroke
 const nT=k=>tex(256,128,(x,w,h)=>{x.clearRect(0,0,w,h);const cw=34+k*30,ch=14+k*12;x.fillStyle='#d8aa66';x.beginPath();x.moveTo(w/2-cw,h/2-ch*.2);x.lineTo(w/2+cw,h/2-ch*.2);x.lineTo(w/2+cw*.8,h/2+ch);x.lineTo(w/2-cw*.8,h/2+ch);x.closePath();x.fill();x.fillStyle='#2a1a0c';x.beginPath();x.moveTo(w/2-cw,h/2-ch*.2);x.lineTo(w/2+cw,h/2-ch*.2);x.lineTo(w/2+cw*.9,h/2-ch*.8);x.lineTo(w/2-cw*.9,h/2-ch*.8);x.closePath();x.fill();x.fillStyle='#a87840';x.fillRect(w/2-cw*.8,h/2+ch-4,cw*1.6,4)});
 const patch=k=>{const geo=new T.CylinderGeometry(1.16,1.16,.5,24,4,true,PI/2-.4,.8);disp(geo,NOTCH+.14,1.16);const p=geo.attributes.position;for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)*1.012);p.setZ(i,p.getZ(i)*1.012)}const m=mesh(geo,new T.MeshStandardMaterial({map:nT(k),transparent:true,alphaTest:.3,roughness:.9,side:2}),[0,NOTCH+.14,0],[0,0,0],1,{c:0});return m};
 const nt=G(patch(0),patch(1));g.add(nt);
 // the falling part: four equal logs and the crown, on a pivot at the cut
 const pv=G();pv.position.y=NOTCH;g.add(pv);pv.add(offT);const segs=[];
 for(let i=0;i<4;i++){const r0=1.16-i*.09,r1=1.16-(i+1)*.09;const geo=disp(new T.CylinderGeometry(r1,r0,SEG,40,6),NOTCH+SEG*(i+.5),r0);const s=mesh(geo,[bk,rg,rg]);s.position.y=SEG*(i+.5);s.rp=V((rnd(i+3)-.5),0,(rnd(i+7)-.5));pv.add(s);segs.push(s)}
 const cr=G();cr.position.y=SEG*4;cr.scale.setScalar(1.35);pv.add(cr);
 const BR=[];for(let i=0;i<9;i++){const a=i/9*PI*2+rnd(i)*.4,len=3.4+rnd(i+.4)*2.2,up=.4+rnd(i+.7)*.8;const q=[V(0,-.4,0),V(Math.sin(a)*len*.35,up*.9+.3,Math.cos(a)*len*.35),V(Math.sin(a)*len*.75,up*1.8+.6,Math.cos(a)*len*.75),V(Math.sin(a)*len,up*2.2+1.6+rnd(i)*1.2,Math.cos(a)*len)];cr.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),16,.32-.05*rnd(i),10),bk));BR.push(q)}
 cr.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,-.4,0),V(.3,2,.2),V(-.2,4.5,0)]),12,.45,10),bk));
 const LC=['#6a6a2a','#8a6a24','#a8742a','#5a5a22','#7a5a1e','#9a8030'];const lm=LC.map(c=>M({color:c,roughness:.9}));
 for(let i=0;i<46;i++){const b=BR[i%9],u=.55+rnd(i+.2)*.5,p=b[2].clone().lerp(b[3],u);p.x+=(rnd(i)-.5)*2.2;p.y+=(rnd(i+.4)-.3)*1.6;p.z+=(rnd(i+.8)-.5)*2.2;const r=1.0+rnd(i+.6)*.9;const geo=new T.IcosahedronGeometry(r,2);const pa=geo.attributes.position;for(let k=0;k<pa.count;k++){const v=V(pa.getX(k),pa.getY(k),pa.getZ(k));v.multiplyScalar(1+.18*Math.sin(v.x*4+i)*Math.sin(v.y*5+i*.3)*Math.sin(v.z*4.5));pa.setXYZ(k,v.x,v.y,v.z)}geo.computeVertexNormals();cr.add(mesh(geo,lm[i%6],[p.x,p.y,p.z],[rnd(i)*3,rnd(i+1)*3,0],[1,.8,1]))}
 for(let i=0;i<5;i++){const p=V((rnd(i+40)-.5)*3,4.5+rnd(i+41)*1.5,(rnd(i+42)-.5)*3);cr.add(mesh(new T.IcosahedronGeometry(1.4,2),lm[i%6],[p.x,p.y,p.z]))}
 ink(g);
 // fall: k 0..1 ; split 0..1
 const o={g,pv,segs,cr,off,nt,set(t){const sn=ss(SNAP,SNAP+.25,t);cr.rotation.set(.1*sn*Math.sin(t*20)*(1-ss(SNAP+.2,SNAP+.8,t)),0,-.07*sn);cr.position.x=.1*sn;
  const f=clamp((t-FALL)/(IMPACT-FALL)),fa=f*f*f*.55+f*f*.45;pv.rotation.z=fa*(PI/2-.06);const bo=t>IMPACT?.04*Math.exp(-(t-IMPACT)*6)*Math.sin((t-IMPACT)*40):0;pv.rotation.z+=bo;
  const sp=ss(BURST-.1,BURST+.5,t);segs.forEach((s,i)=>{s.position.y=SEG*(i+.5)+sp*(i*.55-.2);s.position.x=-sp*.08*i;s.rotation.set(sp*s.rp.x*.25,sp*(s.rp.z*.4),sp*s.rp.x*.06)});cr.position.y=SEG*4+sp*2.4;cr.rotation.x+=sp*.25;
  const n=ss(HIT1,HIT1+.05,t)*.6+ss(HIT2,HIT2+.05,t)*.4;nt.children[0].visible=t>HIT1&&t<HIT2;nt.children[1].visible=t>=HIT2;nt.visible=t>HIT1}};return o}
// ======== particles: blowing leaves, chips, dust
function leaves(n=420){const p=new Float32Array(n*3),c=new Float32Array(n*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));const LC=['#c8782a','#a8501e','#d8a040','#8a6a24','#b88a3a'].map(x=>new T.Color(x));for(let i=0;i<n;i++){const q=LC[i%5];c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b}geo.setAttribute('color',new T.BufferAttribute(c,3));
 const m=new T.PointsMaterial({size:.13,vertexColors:true,transparent:true,depthWrite:false,map:tex(32,32,x=>{x.fillStyle='#fff';x.beginPath();x.ellipse(16,16,14,7,.6,0,7);x.fill()})});const o=new T.Points(geo,m);o.frustumCulled=false;
 o.tick=(t,w,c=V(0,5,0),bx=[30,14,30])=>{const f=(a,b,w)=>((a-b)%w+w)%w+b;for(let i=0;i<n;i++){p[i*3]=f(rnd(i)*bx[0]-w*t*(2+3*rnd(i+.1))+.4*Math.sin(t*2+i),c.x-bx[0]/2,bx[0]);p[i*3+1]=f(rnd(i+.3)*bx[1]-t*(.6+rnd(i+.7)*.6)+w*1.2*Math.sin(t*1.3+i*.7),c.y-bx[1]/2,bx[1]);p[i*3+2]=f(rnd(i+.6)*bx[2]+.6*Math.cos(t*1.7+i)*(1+w),c.z-bx[2]/2,bx[2])}geo.attributes.position.needsUpdate=true;m.opacity=clamp(.25+w*.75)};return o}
function burst(n,col,size,map){const p=new Float32Array(n*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({size,color:col,transparent:true,depthWrite:false,map});const o=new T.Points(geo,m);o.frustumCulled=false;o.p=p;o.geo=geo;return o}
// ======== SETS
const S={};
const hfG=(x,z)=>.12*Math.sin(x*.2+z*.13)+.1*Math.sin(x*.07-z*.21)+.04*Math.sin(x*.5+z*.4)+Math.max(0,Math.hypot(x,z)-22)*.09;
const onG=(o,x,z,ry=0,dy=0)=>{const g=o.g||o;g.position.set(x,hfG(x,z)+dy,z);g.rotation.set(0,ry,0);return o};
function beech(i){const g=G(),tall=6+rnd(i)*3;g.add(cyl(.18,.3,tall,M({color:'#8a8478',map:TX.cloth('#8a8478',1,4)}),[0,tall/2,0],[(rnd(i)-.5)*.1,0,(rnd(i+1)-.5)*.1]));const C=['#c8782a','#d89a3a','#a85a22','#8a6a2a','#b88a30','#6a6a2a'];for(let k=0;k<7;k++)g.add(sph(1.1+rnd(i+k)*.8,M({color:C[(i+k)%6]}),[(rnd(i*3+k)-.5)*2.6,tall-.5+rnd(i+k*.3)*2.2,(rnd(i*5+k)-.5)*2.6],[1,.85,1]));return ink(g)}
function spruce(i){const g=G(cyl(.15,.22,2,M({color:'#4a3a2a'}),[0,1,0]));for(let k=0;k<4;k++)g.add(mesh(new T.ConeGeometry(1.8-k*.38,2.2,10),M({color:['#2a3a2a','#2f4430'][k%2]}),[0,2.2+k*1.3,0]));return ink(g)}
function chapel(){const g=G(),wm=M({map:planks('#7a5432',4,1)}),rm=M({map:shingle(6,4)}),tr=M({map:TX.wood('#5a3a22',2)});const w=3.2,h=2.6,d=4.4,rh=2.0;
 g.add(box(w,h,d,wm,[0,h/2,0]));const sl=Math.hypot(w/2+.3,rh),an=Math.atan2(rh,w/2+.3);for(const q of[-1,1]){const r=box(sl,.14,d+.6,rm,[q*(w/4+.08),h+rh/2,0],[0,0,-q*an]);g.add(r)}
 const gs=new T.Shape([[-w/2,0],[w/2,0],[0,rh]].map(p=>new T.Vector2(...p)));for(const z of[d/2,-d/2])g.add(mesh(new T.ShapeGeometry(gs),Object.assign(wm.clone(),{side:2}),[0,h,z]));
 g.add(box(.9,1.7,.06,M({map:TX.wood('#4a2a18',3)}),[0,.85,d/2+.03]),box(1.1,.12,.1,tr,[0,1.76,d/2+.05]),box(.12,1.8,.1,tr,[-.5,.9,d/2+.05]),box(.12,1.8,.1,tr,[.5,.9,d/2+.05]));
 const cm=M({map:TX.wood('#5a3a22',1)});g.add(box(.1,.9,.1,cm,[0,h+rh+.35,d/2+.25]),box(.5,.1,.1,cm,[0,h+rh+.5,d/2+.25]));
 // two crossed keys for Saint Peter over the door
 const km=M({color:'#d8b040',metalness:.8,roughness:.3});const key=a=>{const k=G(box(.04,.5,.03,km,[0,0,0]),mesh(new T.TorusGeometry(.07,.02,6,16),km,[0,.3,0]),box(.12,.04,.03,km,[.05,-.2,0]),box(.08,.04,.03,km,[.03,-.12,0]));k.rotation.z=a;return k};const ks=G(key(.6),key(-.6));ks.position.set(0,2.15,d/2+.05);g.add(ks);
 const wn=mesh(new T.PlaneGeometry(.4,.6),new T.MeshBasicMaterial({color:'#ffb050'}),[w/2+.01,1.5,0],[0,PI/2,0],1,{c:0,r:0});g.add(wn);g.wn=wn;return ink(g)}
S.grove=(mode='storm')=>{const s=new T.Scene();s.mode=mode;const night=mode=='night',gold=mode=='gold',after=mode=='after'||gold;
 const SK={storm:{top:'#22242e',mid:'#3e4252',bot:'#6a6c78',cd:'#2c2c36',cl:'#7a7a88',sun:'#ffe6b0',brk:0},night:{top:'#03050c',mid:'#08101e',bot:'#142034',cd:'#0a0e18',cl:'#2a3248',sun:'#a8b8e0',cov:.75,brk:0},gold:{top:'#2a4a7a',mid:'#c8906a',bot:'#ffd09a',cd:'#6a4a5a',cl:'#ffb890',sun:'#ffd8a0',cov:.55,brk:.6,sd:[.6,.18,-.8]},after:{top:'#22242e',mid:'#3e4252',bot:'#6a6c78',cd:'#2c2c36',cl:'#7a7a88',sun:'#ffe6b0',brk:0}}[mode];
 s.sky=stormSky(SK);s.add(s.sky);s.fog=new T.FogExp2(night?'#0a1020':gold?'#d8a888':'#5a5e6c',night?.03:gold?.012:.02);
 const gt=leafGround(36);s.add(K.ground(240,260,M({map:gt,bumpMap:gt,bumpScale:1.5}),hfG));
 for(let i=0;i<70;i++){const a=rnd(i+2)*PI*2,r=15+rnd(i+.7)*38;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<3.5&&z>9)continue;const q=rnd(i+9)>.78?spruce(i):beech(i);q.position.set(x,hfG(x,z)-.1,z);q.scale.setScalar(.85+rnd(i)*.5);s.add(q)}
 for(let i=0;i<30;i++){const a=rnd(i+30)*PI*2,r=7+rnd(i+.3)*9;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<2.5&&z>8)continue;const b=sph(.35+rnd(i)*.3,M({color:['#5a6a2a','#7a6a2a','#4a5a24'][i%3]}),[x,hfG(x,z)+.15,z],[1,.6,1]);s.add(ink(G(b)))}
 for(let i=0;i<8;i++){const a=rnd(i+60)*PI*2,r=5+rnd(i+.2)*8;const x=Math.sin(a)*r,z=Math.cos(a)*r;s.add(ink(G(box(.5,.35,.4,M({color:'#7a7870',map:TX.dirt(1,1)}),[x,hfG(x,z)+.12,z],[rnd(i),rnd(i+1),0]))))}
 K.tufts(s,700,hfG,i=>{const a=rnd(i+.13)*PI*2,r=2.4+rnd(i+.71)*20;return[Math.sin(a)*r,Math.cos(a)*r]},night?'#3a4a2a':'#7a8a44');
 const pm=M({map:TX.dirt(2,20),color:'#9a8a6a'});const pg=new T.PlaneGeometry(1.8,40,4,80);pg.rotateX(-PI/2);const pa=pg.attributes.position;for(let i=0;i<pa.count;i++){const z=pa.getZ(i)+28,x=pa.getX(i)+.8*Math.sin(z*.15);pa.setXYZ(i,x,hfG(x,z)+.03,z)}pg.computeVertexNormals();s.add(mesh(pg,pm,[0,0,0],[0,0,0],1,{c:0}));
 // lights
 s.hemi=new T.HemisphereLight(night?'#2a3658':gold?'#ffd0a0':'#9aa4b8',night?'#0a0a10':'#3a3428',night?.55:gold?1.1:.95);s.add(s.hemi);
 s.sun=dirL(s,night?[-12,20,8]:gold?[30,10,-30]:[-10,22,14],night?.7:gold?2.8:1.3,night?'#8aa0d8':gold?'#ffb070':'#c0cadc',16,[0,2,0]);
 s.beam=dirL(s,[-6,30,-18],0,'#ffe2a8',14,[0,1,0]);s.beam.shadow.mapSize.set(1024,1024);
 s.flash=new T.DirectionalLight('#dce6ff',0);s.flash.position.set(-20,40,-30);s.add(s.flash);
 s.fill=new T.PointLight(night?'#ffb070':'#c8d0e8',night?1.5:2.5,9,1.4);s.add(s.fill);
 // oak or what is left of it
 s.oak=oak();s.add(s.oak.g);if(after){s.oak.pv.visible=false;s.oak.off.visible=false;s.oak.nt.visible=false;s.ch=chapel();s.ch.position.set(-5.5,hfG(-5.5,-3),-3);s.ch.rotation.y=.55;s.add(s.ch)}
 s.rays=rays(7,V(-.25,.75,-.6),V(0,0,0));s.add(s.rays);s.rays.set(0);
 s.bolts=[bolt(3),bolt(17)];s.bolts[0].position.set(-30,48,-70);s.bolts[1].position.set(34,46,-64);s.bolts[1].rotation.y=.4;s.bolts.forEach(b=>{b.visible=false;s.add(b)});
 s.lv=leaves();s.add(s.lv);s.lv.visible=!night;
 s.chips=burst(40,'#e8c890',.06);s.add(s.chips);s.dust=burst(80,'#a89478',1.0,soft('rgba(255,255,255,.55)'));s.add(s.dust);
 // cast
 s.bon=boniface();s.mk=[0,1,2].map(monk);s.cv=[0,1].map(convert);s.red=redbeard();s.vl=[...Array(18)].map((_,i)=>villager(i));
 s.all=[s.bon,...s.mk,...s.cv,s.red,...s.vl];s.all.forEach(p=>s.add(p.g));
 s.tor=[];if(night)for(let i=0;i<6;i++){const q=torch();s.add(q);s.tor.push(q)}
 s.tick=(t)=>{s.sky.tick(t);s.tor.forEach(q=>q.tick(t))};return s};
const hideAll=s=>{s.all.forEach(p=>{p.g.visible=false;p.hd.rotation.set(0,0,0);p.face(0)});s.bon.ax.visible=false;s.bon.book.visible=false};
// flashes of lightning: k 0..1 at time t
const flashK=(t,z)=>{const d=t-z;return d<0||d>.7?0:(d<.08?1:d<.16?.25:d<.24?.8:Math.exp(-(d-.24)*9)*.6)};
function weather(s,t,o={}){s.tick(t);const f=Math.max(flashK(t,FL1),flashK(t,FL2),o.fl||0);s.sky.u.fl.value=f;s.flash.intensity=f*3.5;s.bolts[0].visible=flashK(t,FL1)>.2;s.bolts[1].visible=flashK(t,FL2)>.2;
 const w=o.wind==null?.15:o.wind;s.lv.tick(t,w,V(cam.position.x*.6,5,cam.position.z*.6));const b=o.brk||0;if(s.mode!='gold'&&s.mode!='night')s.sky.u.brk.value=b;s.rays.set(o.rays==null?b:o.rays,t);s.beam.intensity=2.6*b;s.sun.intensity=(s.mode=='storm'||s.mode=='after')?lerp(1.3,.9,b):s.sun.intensity;s.hemi.intensity=(s.mode=='storm'||s.mode=='after')?lerp(.95,1.15,b):s.hemi.intensity;
 if(s.mode=='storm'){s.oak.set(t);// chips at each stroke and dust when it lands
  const cp=s.chips.p;let any=0;for(let i=0;i<40;i++){const z=i<20?HIT1:HIT2,d=t-z;if(d>0&&d<1.2){any=1;const a=rnd(i)*1.4-.7,v=2+rnd(i+.3)*2.5;cp[i*3]=1.25+Math.cos(a)*v*d;cp[i*3+1]=NOTCH+.15+(1.5+rnd(i+.6)*2)*d-4.9*d*d;cp[i*3+2]=Math.sin(a)*v*d}else cp[i*3+1]=-50}s.chips.geo.attributes.position.needsUpdate=true;s.chips.visible=any;
  const dp=s.dust.p,dd=t-IMPACT;s.dust.visible=dd>0&&dd<6;if(s.dust.visible){for(let i=0;i<80;i++){const along=1+rnd(i)*12,sp=1+rnd(i+.4)*2;const e=1-Math.exp(-dd*1.6);dp[i*3]=-along+(rnd(i+.2)-.5)*sp*e*2;dp[i*3+1]=.3+rnd(i+.5)*1.6*e+.2*dd;dp[i*3+2]=(rnd(i+.8)-.5)*(2+sp*e*3)}s.dust.geo.attributes.position.needsUpdate=true;s.dust.material.opacity=.55*Math.exp(-dd*.45)*clamp(dd*5)}}}
// crowd ring: the side the oak falls toward (-x) is left open
const RING=[...Array(18)].map((_,i)=>{const a=-.45+i/17*(PI*1.55),r=7.2+(i%3)*1.1;return[Math.sin(a)*r,Math.cos(a)*r]});
const BX=1.35,BZ=1.2;
function crowd(s,t,o={}){s.vl.forEach((v,i)=>{v.g.visible=true;const[x,z]=RING[i];onG(v,x,z,Math.atan2(-x,-z));v.arms([-.3,.82,.12],[.3,.82,.12]);v.face(t+i,{open:.8,stern:o.stern||0,awe:o.awe||0,ly:o.ly||0,lx:0})});
 const r=s.red;r.g.visible=true;onG(r,3.4,6.0,Math.atan2(-3.4,-6.0));r.arms([-.3,.85,.15],[.3,.85,.15]);r.face(t,{open:.8,stern:o.stern||0});
 s.cv.forEach((c,i)=>{c.g.visible=true;onG(c,[5.4,6.3][i],[2.6,1.4][i],Math.atan2(-[5.4,6.3][i],-[2.6,1.4][i]));c.arms([-.15,1.0,.3],[.15,1.0,.3]);c.face(t+i,{open:.85})});
 s.mk.forEach((m,i)=>{m.g.visible=true;onG(m,[5.6,6.4,4.6][i],[4.6,3.2,5.6][i],-2.3+i*.2);m.arms([-.15,1.0,.3],[.15,1.0,.3]);m.face(t+i,{open:.85})})}
function bonAt(s,t){const b=s.bon;b.g.visible=true;onG(b,BX,BZ,PI);b.face(t,{open:.85});return b}
S.scrip=()=>{const s=new T.Scene();s.fog=new T.FogExp2('#0a0806',.03);const sm=M({map:stoneT('#7a7062',3,2)});
 s.add(box(14,.2,14,M({map:stoneT('#6a6058',6,6)}),[0,-.1,0]),box(14,8,.4,sm,[0,4,-3]),box(.4,8,14,sm,[-4,4,0]),box(.4,8,14,sm,[4,4,0]),box(14,.4,14,M({color:'#2a2018'}),[0,7,0]));
 const wv=G(mesh(new T.PlaneGeometry(.7,1.3),new T.MeshBasicMaterial({color:'#5a78b8'}),[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.35,24,0,PI),new T.MeshBasicMaterial({color:'#5a78b8'}),[0,.65,0],[0,0,0],1,{c:0,r:0}));wv.position.set(1.4,3.0,-2.79);s.add(wv);dirL(s,[3,7,-10],.5,'#7a98d8',8,[0,0,0]);
 // a standing lectern with the open book
 const dw=M({map:TX.wood('#5a3a22',4)});const pageT=(draw)=>tex(256,320,(x,w,h)=>{x.fillStyle='#efe4c8';x.fillRect(0,0,w,h);x.fillStyle='#3a2a1a';for(let r=0;r<16;r++)for(let i=0;i<7;i++)if(rnd(r*7+i+(draw?50:0))>.12&&!(draw&&r>3&&r<12))x.fillRect(18+i*32,24+r*18,12+rnd(r+i)*14,4);if(draw){x.fillStyle='#5a3a1a';x.fillRect(118,120,20,100);x.fillStyle='#7a8a2a';x.beginPath();x.arc(128,110,54,0,7);x.fill();x.fillStyle='#a8742a';x.beginPath();x.arc(100,100,26,0,7);x.arc(156,96,28,0,7);x.fill();x.strokeStyle='#c8a030';x.lineWidth=4;x.strokeRect(60,60,136,170)}else{x.fillStyle='#a02020';x.fillRect(18,22,22,26)}});
 const lec=G(box(.08,1.2,.08,dw,[0,.6,0]),box(.5,.06,.5,dw,[0,.03,0]),box(.9,.05,.62,dw,[0,1.28,0],[.45,0,0]));const bk=G(mesh(new T.PlaneGeometry(.38,.5),M({map:pageT(0)}),[-.2,0,0],[0,.08,0],1,{c:0}),mesh(new T.PlaneGeometry(.38,.5),M({map:pageT(1)}),[.2,0,0],[0,-.08,0],1,{c:0}));bk.position.set(0,1.33,.02);bk.rotation.x=-PI/2+.45;lec.add(bk);s.add(ink(lec));s.lec=lec;
 s.dc=K.candle();s.dc.position.set(.55,1.0,-.15);s.add(s.dc);s.add(ink(G(cyl(.07,.09,1.0,dw,[.55,.5,-.15]))));s.add(ink(G(cyl(.05,.05,.12,M({color:'#2a2a30'}),[-.35,1.4,-.1]))));
 s.add(new T.HemisphereLight('#6a5a4a','#0a0806',.45));const fil=new T.PointLight('#ffb070',2.5,6,1.5);fil.position.set(.4,2.4,1.2);s.add(fil);
 s.wil=willibald();s.add(s.wil.g);s.quill=ink(G(cyl(.006,.004,.3,M({color:'#f4f0e8'}),[0,.15,0]),mesh(new T.ConeGeometry(.03,.22,6),M({color:'#f4f0e8'}),[0,.24,0],[0,0,0],[1,1,.2])));s.add(s.quill);
 s.tick=t=>s.dc.tick(t);return s};
S.shore=()=>{const s=new T.Scene();s.fog=new T.FogExp2('#e0b0a0',.012);const sk=stormSky({top:'#3a4a7a',mid:'#d8a0a0',bot:'#ffdcb0',cd:'#8a6a80',cl:'#ffc8b0',sun:'#fff0c8',cov:.45,brk:.7,sd:[0,.08,-1]});s.add(sk);
 const hf=(x,z)=>z>-2?.4+.9*Math.sin(x*.25+z*.3)*.5+Math.max(0,z-3)*.12+.3*Math.sin(x*.6):-.2+(z+2)*.3;const gt=sandT(30);const gr=K.ground(200,220,M({map:gt}),(x,z)=>Math.max(-1,hf(x,z)));s.add(gr);
 const wm=M({color:'#5a7a9a',roughness:.15,metalness:.4,normalMap:waterN(30),normalScale:new T.Vector2(.5,.5)});const sea=mesh(new T.PlaneGeometry(300,200),wm,[0,0,-104],[-PI/2,0,0],1,{c:0});s.add(sea);s.wm=wm;
 const sun=glow('rgba(255,220,170,1)',30);sun.position.set(0,6,-100);s.add(sun);
 K.tufts(s,900,(x,z)=>Math.max(-1,hf(x,z)),i=>[(rnd(i+.13)-.5)*40,1+rnd(i+.71)*14],'#8a9a5a');
 for(let i=0;i<5;i++){const h=G(cyl(1.4,1.4,1.4,M({map:planks('#6a5038',3,1)}),[0,.7,0],[0,0,0],{n:20}),mesh(new T.ConeGeometry(1.9,1.8,20),M({color:'#8a7448'}),[0,2.2,0]));h.position.set(-14+i*5.5+rnd(i)*2,hf(-14+i*5.5,16+rnd(i)*4),16+rnd(i)*4);s.add(ink(h))}
 s.add(new T.HemisphereLight('#ffd8c8','#6a5a4a',1.0));dirL(s,[0,6,-30],2.2,'#ffc8a0',12,[0,0,4]);s.fill=new T.PointLight('#ffe0c8',1.5,9,1.4);s.add(s.fill);
 s.bon=boniface(1);s.mk=[0,1,2].map(monk);[s.bon,...s.mk].forEach(p=>s.add(p.g));s.hf=hf;s.tick=t=>{sk.tick(t);wm.normalMap.offset.set(t*.01,t*.02)};return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>cache[k]||(cache[k]=k=='scrip'?S.scrip():k=='shore'?S.shore():S.grove(k));
const add=(a,b,set,f)=>sc.push({a,b,set,f});
// 0 One monk. One axe. — Boniface under the storm, axe on his shoulder, looking up
add(0,P(0,2).s-.15,'storm',(s,t,u)=>{weather(s,t);hideAll(s);const b=bonAt(s,t);onG(b,4.6,6.4,PI+.6);b.carry();b.face(t,{open:.9,ly:.55,stern:.3});b.hd.rotation.set(-.25,0,0);const c=sh(t,.006);
 if(t<P(0,1).s-.1){const[q,h]=front(b,lerp(2.5,2.2,u*1.6),-.5,-.15);look([q[0]+c[0],q[1]+c[1],q[2]],h,30)}else{const h=hw(b);look([h[0]+c[0]-.2,h[1]+.35+c[1],h[2]+1.5],[h[0]+.2,h[1]+.15,h[2]],30)}});
// 1 And the holiest tree in all of Hesse — up the trunk into the crown
add(P(0,2).s-.15,st(1),'storm',(s,t,u)=>{weather(s,t,{wind:.25});hideAll(s);const k=ss(0,1,u);look([lerp(5.5,7.5,k),lerp(1.0,2.2,k),lerp(4.5,10,k)],[0,lerp(3,9,k),0],lerp(44,50,k))});
// 2 Germany. Around the year 723. — title over the forest and the clearing
add(st(1),st(2),'storm',(s,t,u)=>{weather(s,t,{wind:.2});hideAll(s);look([lerp(-26,-20,u),lerp(22,19,u),lerp(30,26,u)],[0,5,0],42)});
// 3 At Geismar stood a giant oak — villagers small beneath it
add(st(2),P(2,1).s-.15,'storm',(s,t,u)=>{weather(s,t);hideAll(s);[0,3,5,8].forEach((j,i)=>{const v=s.vl[j];v.g.visible=true;onG(v,[3.2,-2.4,4.4,1.6][i],[3.0,4.2,-.4,5.0][i],[-.9,2.6,-1.6,3.0][i]);v.face(t+i,{open:.8,ly:.4});v.hd.rotation.set(-.2,0,0)});look([lerp(3,4,u),1.4,lerp(17,15,u)],[0,5.6,0],46)});
// 4 sacred to Donar, the god of thunder — low under the crown, lightning
add(P(2,1).s-.15,st(3),'storm',(s,t,u)=>{weather(s,t,{wind:.35});hideAll(s);const c=sh(t*3,.03*flashK(t,FL1));look([lerp(-3.4,-3.0,u)+c[0],1.0+c[1],lerp(5.4,5.0,u)],[1.2,9,-.5],lerp(56,52,u))});
// 5 offerings by torchlight
const NT=[[4.8,5.2],[3.2,6.4],[6.2,3.6],[-1.5,5.8],[1.4,7.0],[5.6,6.6]];
function nightCrowd(s,t,u){hideAll(s);NT.forEach(([x,z],i)=>{const v=s.vl[[0,1,2,4,6,9][i]];v.g.visible=true;const zz=z-u*1.4;onG(v,x-u*.4,zz,Math.atan2(-x,-zz));v.g.position.y+=walk(v,t+i,3.6,.12);v.arms([-.3,.85,.15],[.22,1.15,.38]);v.face(t+i,{open:.75,ly:.35});const q=s.tor[i];v.g.updateMatrixWorld(true);q.position.copy(v.hL.getWorldPosition(V()));q.position.y-=.25})}
add(st(3),P(3,1).s-.15,'night',(s,t,u)=>{s.tick(t);weather(s,t,{wind:0});nightCrowd(s,t,u);look([lerp(9.5,8.5,u),2.8,lerp(12,10.5,u)],[0,2.0,0],40)});
// even the baptized came back: a man with a wooden cross kneels with a bowl
add(P(3,1).s-.15,st(4),'night',(s,t,u)=>{s.tick(t);weather(s,t,{wind:0});nightCrowd(s,t,.6);const v=s.vl[3];v.g.visible=true;onG(v,1.65,2.0,PI+.75,-.45);v.hd.rotation.set(.15,0,0);v.arms([-.1,1.0,.42],[.1,1.0,.42]);v.face(t,{open:.55,ly:.3,lx:-.3});const b=s.vl[11];b.g.visible=true;onG(b,2.5,2.7,PI+.8);b.arms([-.3,.85,.15],[.22,1.15,.38]);b.face(t,{open:.7,ly:.3});const q=s.tor[0];q.position.copy(hw(b,b.hL));q.position.y-=.25;
 const[p,h]=front(v,lerp(2.2,1.8,u),-.55,.1);look(p,h,lerp(34,30,u))});
// 6 a monk from England on the forest road
add(st(4),P(4,2).s-.15,'storm',(s,t,u)=>{weather(s,t);hideAll(s);const b=s.bon;b.g.visible=true;const z=lerp(26,22.5,u);onG(b,.8*Math.sin(z*.15),z,PI);b.g.position.y+=walk(b,t,4,.14);b.carry();b.face(t,{open:.85,ly:.2});s.mk.forEach((m,i)=>{m.g.visible=true;const zz=z+1.4+i*1.1;onG(m,.8*Math.sin(zz*.15)+(i%2?.5:-.5),zz,PI);m.g.position.y+=walk(m,t+i,4,.12)});
 if(t<P(4,1).s-.1)look([lerp(-3.6,-3.0,u),2.2,z-6.5],[.3,1.4,z+1.5],38);else{const[q,h]=front(b,lerp(2.9,2.6,u),.6,-.05);look(q,h,32)}});
// 7 The Pope had given him a new name. Boniface.
add(P(4,2).s-.15,st(5),'storm',(s,t,u)=>{weather(s,t);hideAll(s);const b=s.bon;b.g.visible=true;onG(b,.4,21.8,PI+.2);b.carry();const k=ss(P(4,3).s-.2,P(4,3).s+.4,t);b.face(t,{open:.85,ly:.35,smile:.3*k});b.hd.rotation.set(-.1*k,0,0);const[q,h]=front(b,lerp(1.9,1.6,u),-.3,0);look(q,h,30)});
// 8 the converts' advice
function council(s,t){hideAll(s);const b=s.bon;b.g.visible=true;onG(b,5.2,11.5,PI-.6);b.carry();s.cv.forEach((c,i)=>{c.g.visible=true;onG(c,[4.0,4.7][i],[10.6,9.9][i],[.75,.35][i])});}
add(st(5),P(5,1).s-.15,'storm',(s,t,u)=>{weather(s,t);council(s,t);const c=s.cv[0];const sp=t<P(5,0).e;c.face(t,{open:.85,mouth:sp?.12+.2*Math.abs(Math.sin(t*8)):.1,lx:.3});c.arms([-.3,.85,.15],[.25,1.05,.4]);s.cv[1].face(t,{open:.85,lx:.4});s.bon.face(t,{open:.85,lx:-.4});look([lerp(1.2,1.6,u),1.9,lerp(14.8,14.4,u)],[4.7,1.6,10.8],36)});
add(P(5,1).s-.15,st(6),'storm',(s,t,u)=>{weather(s,t,{wind:.25});council(s,t);const c=s.cv[1];const sp=t<P(5,2).e;c.face(t,{open:.9,mouth:sp?.12+.2*Math.abs(Math.sin(t*8)):.1,stern:.3});c.arms([-.3,.85,.15],[lerp(.25,.1,ss(P(5,1).s,P(5,1).s+.4,t)),lerp(1.0,1.75,ss(P(5,1).s,P(5,1).s+.4,t)),lerp(.2,.75,ss(P(5,1).s,P(5,1).s+.4,t))]);s.cv[0].face(t,{open:.85,ly:.4});s.bon.face(t,{open:.9,ly:.6,stern:.4});s.bon.hd.rotation.set(-.2,0,0);
 look([lerp(8.8,8.4,u),1.6,lerp(13.4,12.8,u)],[0,lerp(3.0,6.0,u),0],46)});
// 9 the whole countryside came to watch — crane over the ring
add(st(6),st(7),'storm',(s,t,u)=>{weather(s,t);hideAll(s);crowd(s,t,{stern:.3});s.vl.forEach((v,i)=>{const k=clamp(1-u*1.4+rnd(i)*.4);const[x,z]=RING[i];onG(v,x*(1+k*.6),z*(1+k*.6),Math.atan2(-x,-z));v.g.position.y+=k>0?walk(v,t+i,3.8,.12):0});const b=bonAt(s,t);b.carry();look([lerp(5,6.5,u),lerp(6,10,u),lerp(12.5,12,u)],[0,1.2,0],46)});
// 10 they cursed him under their breath
add(st(7),P(7,1).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:.3});hideAll(s);crowd(s,t,{stern:.9});const r=s.red;r.face(t,{open:.6,stern:1,mouth:.12+.12*Math.abs(Math.sin(t*9)),lx:-.4});[2,4].forEach(j=>s.vl[j].face(t+j,{open:.6,stern:1,mouth:.1+.1*Math.abs(Math.sin(t*8+j))}));bonAt(s,t).carry();
 if(t<P(7,0).s+.9){const[q,h]=front(r,lerp(2.1,1.9,u*2),.35,-.05);look(q,h,30)}else{const v=s.vl[2];const[q,h]=front(v,1.9,-.35,-.05);look(q,h,30)}});
// 11 they waited for the thunder to strike him down — faces turned up, lightning
add(P(7,1).s-.15,st(8),'storm',(s,t,u)=>{weather(s,t,{wind:.4});hideAll(s);crowd(s,t,{ly:.6,stern:.4});s.vl.forEach(v=>v.hd.rotation.set(-.3,0,0));s.red.hd.rotation.set(-.3,0,0);s.red.face(t,{open:.95,ly:.7,stern:.5});const b=bonAt(s,t);b.carry();b.face(t,{open:.85,ly:-.1});const c=sh(t*3,.03*flashK(t,FL2));look([lerp(9,8.2,u)+c[0],1.1+c[1],lerp(9.5,8.8,u)],[1.5,3.6,2],46)});
// 12 Boniface lifted the axe
const swingAt=(b,t)=>{const z=[HIT1,HIT2];let psi=3.7,lift=1;for(const h of z){const d=t-h;if(d>-.75&&d<=0){const k=ss(-.75,-.45,d)*0+clamp((d+.75)/.75);const e=k<.6?0:((k-.6)/.4)**2;psi=lerp(3.7,1.45,e);lift=lerp(1,0,e)}else if(d>0&&d<.55){const k=ss(0,.55,d);psi=lerp(1.45,3.7,k);lift=lerp(0,1,k)}}if(t>HIT2+.55){const k=ss(HIT2+.55,HIT2+1.2,t);psi=lerp(3.7,3.6,k);lift=lerp(1,.0,k)}return[psi,lift]};
add(st(8),P(8,1).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:.3});hideAll(s);crowd(s,t,{stern:.6});const b=bonAt(s,t);const k=ss(P(8,0).s,P(8,0).e,t);b.swing(lerp(3.2,3.7,k),k);b.face(t,{open:.9,stern:.5,lx:-.2});look([lerp(3.9,3.7,u),1.0,lerp(-1.4,-1.2,u)],[1.3,1.9,1.0],44)});
// 13 One stroke. Another.
add(P(8,1).s-.15,P(8,3).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:.3});hideAll(s);crowd(s,t,{stern:.6});const b=bonAt(s,t);const[ps,lf]=swingAt(b,t);b.swing(ps,lf);b.face(t,{open:.9,stern:.7,lx:-.3});const imp=Math.max(Math.exp(-Math.max(0,t-HIT1)*14)*(t>HIT1?1:0),Math.exp(-Math.max(0,t-HIT2)*14)*(t>HIT2?1:0));const c=sh(t*9,.025*imp);
 if(t<P(8,2).s-.1)look([lerp(4.2,4.0,u)+c[0],1.7+c[1],-2.0],[1.2,1.45,.7],42);else look([3.3+c[0],.6+c[1],-1.7],[1.1,1.6,.6],42)});
// 14 Only a small notch in the trunk.
add(P(8,3).s-.15,st(9),'storm',(s,t,u)=>{weather(s,t,{wind:.3});hideAll(s);const b=bonAt(s,t);b.swing(3.6,0);b.face(t,{open:.85,ly:-.2});look([lerp(2.9,2.7,u),1.45,lerp(-.9,-.75,u)],[1.2,1.3,0],lerp(36,32,u))});
// 15 And then, says his biographer — stillness; he looks up
add(st(9),P(9,2).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:lerp(.1,.4,u)});hideAll(s);crowd(s,t,{stern:.4});const b=bonAt(s,t);b.swing(3.6,0);b.face(t,{open:.9,ly:.55});b.hd.rotation.set(-.3*u,0,0);s.vl.forEach(v=>v.face(t,{open:.9,ly:.3}));look([lerp(3.6,3.4,u),1.6,lerp(-.3,-.1,u)],[1.35,1.9,1.2],34)});
// 16 a wind came down from heaven — clouds open, the light falls, the crown heaves
add(P(9,2).s-.15,st(10),'storm',(s,t,u)=>{const w=ss(WIND,WIND+1.2,t);weather(s,t,{wind:.4+w*1.6,brk:w});hideAll(s);crowd(s,t,{awe:.6*w,ly:.5});s.vl.forEach(v=>v.hd.rotation.set(-.3,0,0));s.oak.cr.rotation.z=.05*w*Math.sin(t*3.1);s.oak.cr.rotation.x=.04*w*Math.sin(t*2.3);const b=bonAt(s,t);b.swing(3.6,0);const c=sh(t*2,.02*w);look([lerp(4.2,3.8,u)+c[0],1.3+c[1],lerp(5.4,5.0,u)],[-.4,lerp(8,11,u),-2],lerp(56,58,u))});
// 17 The great crown snapped.
add(st(10),P(10,1).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:1.6,brk:1});hideAll(s);s.oak.cr.rotation.z+=.05*Math.sin(t*3.1);const c=sh(t*8,.05*Math.exp(-Math.max(0,t-SNAP)*3)*(t>SNAP?1:0));look([lerp(10,9.4,u)+c[0],lerp(8.5,9.0,u)+c[1],lerp(11,10.4,u)],[0,10.6,0],42)});
// 18 the whole oak came crashing down
add(P(10,1).s-.15,P(10,3).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:1.2,brk:1});hideAll(s);crowd(s,t,{fear:.6,awe:.5});s.vl.forEach((v,i)=>v.face(t+i,{open:1,fear:.6*ss(FALL,IMPACT,t),awe:.4}));const b=bonAt(s,t);b.swing(3.6,0);b.face(t,{open:1,awe:.6,ly:.4});const imp=t>IMPACT?Math.exp(-(t-IMPACT)*3.5):0;const c=sh(t*10,.09*imp);look([lerp(4.5,4.0,u)+c[0],lerp(4.0,3.4,u)+c[1],lerp(26,24.5,u)],[-5.5,lerp(6.5,2.6,ss(FALL,IMPACT+.3,t)),-.5],50)});
// 19 into four pieces, all of equal length
add(P(10,3).s-.15,st(11),'storm',(s,t,u)=>{weather(s,t,{wind:.4,brk:1});hideAll(s);look([lerp(-2,-6,u),lerp(5.6,5.0,u),lerp(8.4,7.8,u)],[lerp(-4,-7.5,u),.9,0],46)});
// 20 No one else had touched it.
add(st(11),st(12),'storm',(s,t,u)=>{weather(s,t,{wind:.2,brk:1});hideAll(s);crowd(s,t,{awe:.7});const b=bonAt(s,t);b.swing(3.55,0);b.face(t,{open:.9,awe:.3});b.hd.rotation.set(.15,-.3,0);look([lerp(-2.0,-1.4,u),1.7,lerp(5.4,5.0,u)],[1.2,1.3,.6],40)});
// 21 the men who had been cursing fell silent
add(st(12),P(12,2).s-.15,'storm',(s,t,u)=>{weather(s,t,{wind:.15,brk:1});hideAll(s);crowd(s,t,{awe:.8});const r=s.red;r.face(t,{open:1,awe:.9,ly:-.1,lx:-.3});const[q,h]=front(r,lerp(2.4,2.0,u),-.3,-.05);look(q,h,30)});
// 22 They believed, and blessed God — they kneel, the light on them
add(P(12,2).s-.15,st(13),'storm',(s,t,u)=>{weather(s,t,{wind:.15,brk:1});hideAll(s);crowd(s,t,{awe:.4});const k=ss(KNEEL,KNEEL+.9,t);[s.red,...s.vl].forEach((v,i)=>{const kk=clamp(k*1.4-rnd(i)*.4);v.g.position.y-=.45*kk;v.hd.rotation.set(.3*kk,0,0);v.arms([-.1,lerp(.82,1.05,kk),lerp(.12,.42,kk)],[.1,lerp(.82,1.05,kk),lerp(.12,.42,kk)]);v.face(t+i,{open:lerp(.9,.4,kk),smile:.3*kk,ly:-.3*kk})});const b=bonAt(s,t);b.swing(3.55,0);b.face(t,{open:.8,smile:.4});
 look([lerp(-2.2,-3.0,u),lerp(2.6,3.4,u),lerp(12.5,13.5,u)],[2.6,.9,4.2],40)});
// 23 the little wooden chapel for Saint Peter
add(st(13),st(14),'gold',(s,t,u)=>{weather(s,t,{wind:.15,rays:0});hideAll(s);const b=s.bon;b.g.visible=true;onG(b,-3.6,1.6,PI+.7);b.arms([-.3,.85,.15],[.3,.85,.15]);b.face(t,{open:.85,smile:.4,ly:.3});s.mk.forEach((m,i)=>{m.g.visible=true;onG(m,-2.0+i*.9,2.6+i*.4,PI+.5);m.face(t+i,{open:.85,smile:.3,ly:.3})});[0,2,4,7].forEach((j,i)=>{const v=s.vl[j];v.g.visible=true;onG(v,-1.0+i*1.1,4.2+i*.5,PI+.3);v.face(t+i,{open:.85,smile:.3,ly:.3})});
 look([lerp(3.6,2.4,u),lerp(2.0,3.2,u),lerp(10,8.8,u)],[-5.2,2.4,-2.6],44)});
// 24 Willibald writing
add(st(14),P(14,3).s-.15,'scrip',(s,t,u)=>{s.tick(t);const m=s.wil;m.g.position.set(0,0,.75);m.g.rotation.set(0,PI,0);m.hd.rotation.set(.4,0,0);const w=Math.sin(t*6);m.arms([-.12+.03*w,1.34,.48+.02*Math.cos(t*6)],[.22,1.36,.42]);m.face(t,{open:.5,ly:-.6});const h=m.hR.getWorldPosition(V());s.quill.position.copy(h);s.quill.rotation.set(-.6,0,.3);look([lerp(-1.7,-1.5,u),1.8,lerp(-1.3,-1.0,u)],[0,1.55,.4],lerp(38,34,u))});
// 25 A miracle story, handed on by the Church — the page with the oak
add(P(14,3).s-.15,st(15),'scrip',(s,t,u)=>{s.tick(t);s.wil.g.visible=false;s.quill.visible=false;look([lerp(.25,.22,u),lerp(2.15,1.95,u),lerp(.75,.6,u)],[.18,1.32,0],lerp(34,28,u))});
// 26 Frisia: an old man with a book on the shore at dawn
add(st(15),st(16),'shore',(s,t,u)=>{s.tick(t);const b=s.bon;const x=lerp(-1.5,1.5,u);b.g.position.set(x,s.hf(x,2)+.0,2);b.g.rotation.set(0,PI/2,0);b.g.position.y+=walk(b,t,3.4,.08);b.hold();b.face(t,{open:.8,smile:.3,lx:-.2});s.mk.forEach((m,i)=>{const xx=x-1.3-i*1.1,zz=2.6+(i%2)*.7;m.g.position.set(xx,s.hf(xx,zz),zz);m.g.rotation.set(0,PI/2,0);m.g.position.y+=walk(m,t+i,3.4,.1)});
 if(t<P(15,1).s-.1)look([x+2,3.2,12],[x,1.4,-4],40);else{const[q,h]=front(b,2.4,-.9,0);look([q[0],q[1],q[2]],[h[0],h[1]-.1,h[2]],32)}});
// 27 They had waited for the thunder god to answer — the stump beside the chapel under the storm
add(st(16),st(17),'after',(s,t,u)=>{weather(s,t,{wind:.3,brk:0});hideAll(s);look([lerp(5.4,4.8,u),lerp(2.0,2.3,u),lerp(7.0,6.0,u)],[-1.2,1.1,-.8],40)});
// 28 Heaven answered instead.
add(st(17),vo.total,'after',(s,t,u)=>{const k=ss(HEAVEN-.2,HEAVEN+2.0,t);weather(s,t,{wind:.2,brk:k});s.ch.wn.material.color.set('#ffb050');hideAll(s);look([lerp(4.8,6.4,u),lerp(2.3,5.0,u),lerp(6.0,10,u)],[-2.6,lerp(1.4,4.0,u),-2],lerp(40,46,u))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(DONAR|THUNDER|CURSED|CURSING|STRIKE|DOWN|OFFERINGS|TORCHLIGHT)$/,GOLD=/^(BONIFACE|HEAVEN|WIND|AXE|OAK|CHAPEL|PETER|MIRACLE|MARTYR|BELIEVED|BLESSED|POPE|CHURCH|FOUR|CRASHING|SNAPPED|WILLIBALD|PREACHING|MONK|WINFRID|HOLIEST|BAPTIZED|NOTCH)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,6,12,.2)');g.addColorStop(1,'rgba(6,6,12,.72)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[HIT1,HIT2,WIND,SNAP,FALL,IMPACT,BURST,FL1,FL2,KNEEL,HEAVEN];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={storm:1.4,night:1.4,gold:1.05,after:1.4,scrip:1.35,shore:1.0};
const T0=P(1,0).s-.1,T1=st(2)-.1;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);S0.all&&S0.all.forEach(p=>{p.g.position.y=0});R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.28;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const fk=Math.max(flashK(t,FL1),flashK(t,FL2));if(fk>0&&(s.set=='storm')){x.fillStyle=`rgba(220,230,255,${.25*fk})`;x.fillRect(0,0,W,H)}
 for(const [z,a] of[[IMPACT,.25],[HEAVEN+.3,.18],[WIND+.4,.15]]){const fz=t-z;if(fz>0&&fz<.8){x.fillStyle=`rgba(255,236,190,${a*Math.exp(-fz*5)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT',-220,70,'#fff','rgba(255,255,255,.5)','14px');ln('BONIFACE',-95,138,'#ffc93a','rgba(255,200,80,.8)','6px');ln('AND THE',20,60,'#fff','rgba(255,255,255,.5)','10px');ln('THUNDER OAK',115,100,'#9ac8ff','rgba(120,170,255,.8)','4px');ln('GEISMAR · AROUND AD 723',215,40,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(17,0).e+1.0,P(17,0).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
