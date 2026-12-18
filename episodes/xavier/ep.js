// Saint Francis Xavier and the crab of Baranura (Moluccas, 1546): lit 3D cartoon
import * as K from './kit3d.js';const{T,W,H,PI,V,clamp,lerp,ss,rnd,M,TX,tex,mesh,box,sph,cyl,G,limb,ink}=K;
const vo=await(await fetch('vo.json')).json(),L=vo.lines,P=(i,j=0)=>L[i].parts[j];
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;
await Promise.all([900,800,700].map(w=>document.fonts.load(`${w} 80px Mont`)));
const cam=new T.PerspectiveCamera(38,W/H,.03,400);
const look=(p,q,f=38)=>{cam.position.set(...p);cam.fov=f;cam.up.set(0,1,0);cam.lookAt(...q);cam.updateProjectionMatrix()};
const sh=(t,a=.012)=>[a*Math.sin(t*1.3)+a*.5*Math.sin(t*2.9),a*Math.sin(t*1.7+1)];
const dirL=(s,p,i=2.2,c='#fff',r=9,tg=[0,0,0])=>{const l=new T.DirectionalLight(c,i);l.position.set(...p);l.target.position.set(...tg);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const k=l.shadow.camera;k.left=k.bottom=-r;k.right=k.top=r;k.near=.5;k.far=160;l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.radius=3;s.add(l,l.target);return l};
const st=i=>L[i].start-.22;
const soft=(c)=>tex(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64)});
const glow=(c,sz)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.scale.setScalar(sz);return s};
// ======== key moments
const FL0=P(0,1).s+.3,FL1=P(4,1).s+.45,FL2=P(6,0).s+.2,DIP=P(5,3).s+.35,WAVE=P(6,0).s+.45,SLIP=P(6,1).s+.7,EMERGE=P(10,0).s+.5,ARRIVE=P(12,1).e-.2,KNEEL=P(13,0).s+.15,TAKE=P(13,1).s+.35,BACKT=P(13,2).s,KISS=P(14,0).s+.2;
// ======== textures
const sandT=(rx=30,wet=0)=>tex(512,512,(x,w,h)=>{x.fillStyle=wet?'#b8a078':'#ecdcb4';x.fillRect(0,0,w,h);for(let i=0;i<1100;i++){x.globalAlpha=.22;x.fillStyle=['#d8c49a','#f8ecd0','#c8b088','#e0cca4'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,4+rnd(i+.2)*26,2+rnd(i+.3)*7,0,0,7);x.fill()}x.globalAlpha=1;for(let i=0;i<2500;i++){x.fillStyle=rnd(i+.4)>.5?'rgba(120,96,60,.35)':'rgba(255,255,255,.5)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,1.6,1.6)}for(let i=0;i<40;i++){x.fillStyle='#f4ece0';x.beginPath();x.ellipse(rnd(i+3)*w,rnd(i+4)*h,3,2,rnd(i)*3,0,7);x.fill()}},rx,rx);
const rippleN=(rx=10,a=90)=>{const n=256,t=tex(n,n,(x,w,h)=>{const d=x.createImageData(w,h),q=2*PI/w,hh=(i,j)=>Math.sin(i*q*3+j*q*1)*.6+Math.sin(i*q*1-j*q*4)*.5+Math.sin((i+j)*q*7)*.25+Math.sin(i*q*11-j*q*9)*.12;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=hh(i+1,j)-hh(i-1,j),dy=hh(i,j+1)-hh(i,j-1),k=(j*w+i)*4;d.data[k]=128+dx*a;d.data[k+1]=128+dy*a;d.data[k+2]=255;d.data[k+3]=255}x.putImageData(d,0,0)},rx,rx);t.colorSpace=T.NoColorSpace;return t};
const stoneT=(c='#8a8070',rx=2,ry=2,mort='#3a342c')=>tex(512,512,(x,w,h)=>{x.fillStyle=mort;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.7+rnd(a+r)*.3;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,6);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const thatchT=(rx=3,ry=2)=>tex(256,256,(x,w,h)=>{x.fillStyle='#8a6a36';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.strokeStyle=['#b8944a','#6a4a22','#c8a45a','#7a5a2a'][i%4];x.lineWidth=1+rnd(i)*2;const a=rnd(i+.3)*w,b=rnd(i+.6)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd(i+.9)-.5)*6,b+18+rnd(i)*20);x.stroke()}},rx,ry);
const matT=(c='#c8a868')=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=0;i<16;i++){x.fillStyle=(i+j)%2?'rgba(90,60,20,.25)':'rgba(255,240,200,.15)';x.fillRect(i*16,j*16,16,16)}x.strokeStyle='rgba(60,40,10,.35)';for(let i=0;i<16;i++){x.beginPath();x.moveTo(0,i*16);x.lineTo(w,i*16);x.stroke()}},2,2);
const shellT=()=>tex(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7a1e10');g.addColorStop(.5,'#c8401e');g.addColorStop(1,'#e8783a');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<260;i++){x.globalAlpha=.35;x.fillStyle=['#5a120a','#e89050','#9a2a14','#f0a060'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,2+rnd(i+.2)*9,2+rnd(i+.3)*7,0,0,7);x.fill()}x.globalAlpha=1;for(let i=0;i<500;i++){x.fillStyle='rgba(40,8,4,.4)';x.beginPath();x.arc(rnd(i+.7)*w,rnd(i+.9)*h,1+rnd(i)*1.5,0,7);x.fill()}});
const leafT=()=>tex(128,512,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<34;i++){const y=12+i*14.5,l=lerp(10,58,Math.sin(PI*(i+2)/38));x.strokeStyle=['#3a7a2a','#4a8a32','#2e6a24'][i%3];x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(w/2,y);x.lineTo(w/2-l,y+18);x.moveTo(w/2,y);x.lineTo(w/2+l,y+18);x.stroke()}x.strokeStyle='#8aa04a';x.lineWidth=5;x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()},1,1);
const ringT=()=>tex(128,512,(x,w,h)=>{x.fillStyle='#8a7458';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle=i%2?'rgba(60,44,30,.6)':'rgba(180,160,120,.4)';x.fillRect(0,i*13,w,4+rnd(i)*4)}for(let i=0;i<300;i++){x.fillStyle='rgba(40,30,20,.3)';x.fillRect(rnd(i)*w,rnd(i+.3)*h,2,2)}},1,3);
const causticT=()=>{const t=tex(256,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.strokeStyle='rgba(200,255,255,.9)';x.lineWidth=3;for(let i=0;i<70;i++){const a=rnd(i)*w,b=rnd(i+.4)*h,r=10+rnd(i+.7)*24;x.beginPath();for(let k=0;k<=7;k++){const q=k/7*PI*2;const rr=r*(.7+.5*rnd(i*9+k));x.lineTo(a+Math.cos(q)*rr,b+Math.sin(q)*rr)}x.stroke()}},6,6);return t};
// ======== sky with clouds, sun break and lightning flash
function stormSky(o){const g=G();const u={a:{value:new T.Color(o.top)},b:{value:new T.Color(o.mid)},c:{value:new T.Color(o.bot)},cd:{value:new T.Color(o.cd)},cl:{value:new T.Color(o.cl)},sc:{value:new T.Color(o.sun||'#ffe0a0')},sd:{value:V(...(o.sd||[-.25,.75,-.6])).normalize()},t:{value:0},brk:{value:o.brk||0},cov:{value:o.cov==null?1:o.cov},fl:{value:0},sp:{value:o.speed||1}};
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:u,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;uniform vec3 a,b,c,cd,cl,sc,sd;uniform float t,brk,cov,fl,sp;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*n(p);p=p*2.03+vec2(1.7,9.2);w*=.5;}return s;}
 void main(){vec3 q=normalize(d);float y=q.y;vec3 k=mix(c,b,smoothstep(-.02,.25,y));k=mix(k,a,smoothstep(.2,.85,y));
 vec2 p=q.xz/(max(y,0.)+.18)*1.1+vec2(t*.035,t*.018)*sp;float nn=fb(p);float sun=max(dot(q,sd),0.);
 float hole=brk*smoothstep(.55,.95,sun);float dens=clamp((nn-(1.-cov)*.7-.18-hole*.9)*2.6,0.,1.)*smoothstep(-.06,.1,y);
 vec3 cc=mix(cd,cl,smoothstep(.35,.85,fb(p*1.8+3.1)));cc+=sc*pow(sun,5.)*(.25+brk)*.9*(1.-dens*.5);
 k+=sc*pow(sun,30.)*brk*1.6+sc*pow(sun,4.)*brk*.25;k=mix(k,cc,dens);k+=fl*vec3(.75,.8,1.)*(.25+dens*.8);
 gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}`});g.add(new T.Mesh(new T.SphereGeometry(150,48,32),m));g.u=u;g.tick=t=>u.t.value=t;return g}
function bolt(seed){const g=G(),m=new T.MeshBasicMaterial({color:'#eef4ff',fog:false,transparent:true});const seg=(p,n,w)=>{for(let i=0;i<n;i++){const q=p.clone().add(V((rnd(seed+i*3.1)-.5)*3,-3-rnd(seed+i)*2,(rnd(seed+i*1.7)-.5)*1));const b=mesh(new T.CylinderGeometry(w,w,1,5),m,[0,0,0],[0,0,0],1,{c:0,r:0});K.span(b,p,q);g.add(b);if(rnd(seed+i*9.3)>.7&&w>.12)seg(p.clone(),3,w*.5);p=q}};seg(V(0,0,0),11,.3);return g}
function rays(n,dir,target,len=70,col='255,236,190',spread=7){const g=G(),gt=tex(32,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(${col},0)`);q.addColorStop(.25,`rgba(${col},.9)`);q.addColorStop(.8,`rgba(${col},.5)`);q.addColorStop(1,`rgba(${col},0)`);x.fillStyle=q;x.fillRect(0,0,w,h)});const ms=[];
 for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false,opacity:0});const r=.5+rnd(i+4)*1.4;const c=mesh(new T.CylinderGeometry(r*.3,r,len,16,1,true),m,[0,0,0],[0,0,0],1,{c:0,r:0});const off=V((rnd(i)-.5)*spread,0,(rnd(i+.5)-.5)*spread);c.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize());c.position.copy(target).add(off).addScaledVector(dir.clone().normalize(),len*.5);c.k=.5+rnd(i+.9)*.5;g.add(c);ms.push(c)}
 g.set=(o,t=0)=>{g.visible=o>.005;ms.forEach((c,i)=>c.material.opacity=o*.22*c.k*(1+.3*Math.sin(t*.8+i*2)))};return g}
// ======== the sea: a displaced grid that follows the camera
const WV=[[.30,.16,-1.05,.55,0],[.15,-.38,-.8,.36,1],[.85,.62,-2.0,.14,2],[1.9,-1.2,-2.9,.05,3]];
const wave=(x,z,t,A)=>{let h=0;for(const[kx,kz,w,a,p]of WV)h+=a*Math.sin(kx*x+kz*z+w*t+p);return h*A};
function sea(o){const N=o.seg||180,S0=o.size||90;const geo=new T.PlaneGeometry(S0,S0,N,N);geo.rotateX(-PI/2);const col=new Float32Array(geo.attributes.position.count*3);geo.setAttribute('color',new T.BufferAttribute(col,3));
 const base=geo.attributes.position.array.slice();const nm=rippleN(14,70);const m=new T.MeshStandardMaterial({vertexColors:true,roughness:o.rough||.22,metalness:.15,normalMap:nm,normalScale:new T.Vector2(.6,.6)});const me=mesh(geo,m,[0,0,0],[0,0,0],1,{c:0});me.frustumCulled=false;
 const deep=new T.Color(o.deep),crest=new T.Color(o.crest),foam=new T.Color(o.foam||'#eef4f4'),shal=new T.Color(o.shallow||o.crest),c=new T.Color();
 const far=mesh(new T.PlaneGeometry(900,900),M({color:o.deep,roughness:o.rough||.22,metalness:.15,normalMap:nm,normalScale:new T.Vector2(.4,.4)}),[0,-o.A*.9-.05,0],[-PI/2,0,0],1,{c:0});
 const g=G(me,far);g.me=me;g.A=o.A;
 g.tick=(t,cx=0,cz=0)=>{const step=S0/N,ox=Math.round(cx/step)*step,oz=Math.round(cz/step)*step,p=geo.attributes.position.array,A=g.A;
  for(let i=0;i<p.length;i+=3){const x=base[i]+ox,z=base[i+2]+oz;let y=wave(x,z,t,A);let sl=1;if(o.shore){const d=o.shore(x,z);y*=clamp(-d*.6+.15,.15,1);sl=clamp(-d*.35)}p[i]=x;p[i+1]=y;p[i+2]=z;const r=Math.hypot(base[i],base[i+2]),edge=ss(S0*.5,S0*.36,r);
   const k=A>0?clamp((y/A-.35)/.7):0;c.copy(deep).lerp(crest,clamp(k*1.2));if(o.foamy)c.lerp(foam,clamp((y/A-.62)*2.4)*o.foamy);if(o.shore){c.copy(shal).lerp(deep,sl);c.lerp(foam,clamp(1-Math.abs(o.shore(x,z)+.05-.12*Math.sin(t*.9))*5)*.85)}c.lerp(deep,1-edge);col[i]=c.r;col[i+1]=c.g;col[i+2]=c.b}
  geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.computeVertexNormals();nm.offset.set(t*.02,t*.035);far.position.x=cx;far.position.z=cz};return g}
// rain streaks around the camera
function rain(n=1600){const p=new Float32Array(n*6),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.LineBasicMaterial({color:'#c8d8e8',transparent:true,opacity:.35,depthWrite:false});const o=new T.LineSegments(geo,m);o.frustumCulled=false;
 o.tick=(t,c)=>{const f=(a,b,w)=>((a-b)%w+w)%w+b;for(let i=0;i<n;i++){const x=f(rnd(i)*24+t*3,c.x-12,24),y=f(rnd(i+.3)*16-t*(14+rnd(i+.6)*6),c.y-8,16),z=f(rnd(i+.6)*24,c.z-12,24);p.set([x,y,z,x-.12,y+.6,z],i*6)}geo.attributes.position.needsUpdate=true};return o}
function points(n,col,size,map){const p=new Float32Array(n*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));const m=new T.PointsMaterial({size,color:col,transparent:true,depthWrite:false,map});const o=new T.Points(geo,m);o.frustumCulled=false;o.p=p;o.geo=geo;return o}
// ======== people
function person(o={}){const{robe='#e8e0cc',skin='#e0b090',hair='#1a1410',beard=0,seed=0,robeMap}=o;const g=G(),sk=M({color:skin}),cl=M({map:robeMap||TX.cloth(robe,6,6),roughness:.9});
 const wd=o.wide||1;const pts=[[.36,0],[.35,.1],[.29,.5],[.24*wd,.9],[.26*wd,1.12],[.27*wd,1.34],[.19,1.47],[.08,1.52]].map(p=>new T.Vector2(p[0],p[1]));const body=mesh(new T.LatheGeometry(pts,40),cl,[0,0,0],[0,0,0],[1,1,.8]);g.add(body);
 if(o.belt)g.add(mesh(new T.TorusGeometry(.24*wd,o.beltW||.022,8,30),M({color:o.belt,metalness:o.beltM||0,roughness:.5}),[0,.95,0],[PI/2,0,0],[1,.8,1]));
 g.add(cyl(.07,.075,.14,sk,[0,1.56,0]));
 const hd=G();hd.position.y=1.82;g.add(hd);
 hd.add(sph(.24,sk,[0,0,0],[1,1.05,.88]),sph(o.ns||.045,M({color:o.nose||'#c88a6a'}),[0,-.03,.215],[1,.9,1.1]),sph(.045,sk,[-.23,-.01,0],[.5,1,.8]),sph(.045,sk,[.23,-.01,0],[.5,1,.8]));
 const hm=M({color:hair,roughness:.85});
 if(o.bald)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.5),hm,[0,-.01,-.03],[-2.0,0,0],[1.03,1.04,.98]));
 else if(hair&&!o.nohair)hd.add(mesh(new T.SphereGeometry(.255,36,20,0,PI*2,0,1.6),hm,[0,.02,-.03],[-1.05,0,0],[1.03,1.04,.98]),sph(.245,hm,[0,-.04,-.07],[1.03,.92,.82]));
 if(o.tufts)for(let i=0;i<9;i++){const a=(i/8-.5)*2.2;hd.add(sph(.07,hm,[Math.sin(a)*.17,.2+.03*Math.cos(a*3),Math.cos(a)*.12+.02],[1,.7,1]))}
 const bm=M({color:o.beardC||hair,roughness:.85});
 if(beard==1)hd.add(sph(.2,bm,[0,-.17,.05],[1.03,.8,.82]),mesh(new T.TorusGeometry(.06,.022,8,16,PI),bm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 if(beard==2)hd.add(mesh(new T.TorusGeometry(.085,.018,8,16,PI),bm,[0,-.075,.205],[0,0,PI],[1.15,.5,1]),sph(.05,bm,[0,-.25,.14],[1,1.6,.8]),...[-1,1].map(s=>mesh(new T.ConeGeometry(.02,.12,8),bm,[s*.1,-.09,.2],[0,0,s*1.9])));
 if(beard==3)hd.add(sph(.21,bm,[0,-.19,.05],[1.02,1.0,.8]),mesh(new T.TorusGeometry(.065,.024,8,16,PI),bm,[0,-.08,.205],[0,0,PI],[1,.6,1]));
 const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.08,.04,.185);const w=sph(.064,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.42]);const p=G(mesh(new T.CircleGeometry(.03,24),new T.MeshBasicMaterial({color:o.iris||'#24160e'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#fff'}),[.01,.011,.001],[0,0,0],1,{c:0}));p.position.z=.028;const lid=mesh(new T.SphereGeometry(.068,24,12,0,PI*2,0,PI/2),sk,[0,0,0],[0,0,0],[1,1.1,.48]);e.add(w,p,lid);hd.add(e);const bw=box(.09,o.bh||.022,.02,M({color:o.brow||'#1a120c'}),[s*.08,.14,.205]);hd.add(bw);return{w,p,lid,bw,s,e}});
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const am=o.bareArms?sk:cl;const aR=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hR),aL=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hL);
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,cl,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
const cloak=(p,col,o={})=>{const m=M({map:TX.cloth(col,4,4,o.border?(x,w,h)=>{x.fillStyle=o.border;x.fillRect(0,h-14,w,14)}:null),side:2});p.g.add(mesh(new T.CylinderGeometry(.27*(o.w||1),.46*(o.w||1),1.18,30,1,true,PI*(o.a0==null?.6:o.a0),PI*(o.span||1.75)),m,[0,.88,-.02],[0,0,0],[1,1,.85]));return m};
// the crucifix: dark wood, an ivory figure, small brass ends
function crucifix(s=1){const w=M({color:'#6a3e22',roughness:.55}),iv=M({color:'#f2e6c8',roughness:.45}),br=M({color:'#d8a83a',metalness:.8,roughness:.3});
 const g=G(box(.03,.22,.016,w,[0,0,0]),box(.14,.028,.016,w,[0,.05,0]),sph(.007,br,[0,.112,0]),sph(.007,br,[-.072,.05,0]),sph(.007,br,[.072,.05,0]),sph(.007,br,[0,-.112,0]));
 const fig=G(cyl(.008,.006,.07,iv,[0,.0,0]),box(.11,.012,.008,iv,[0,.049,0]),sph(.012,iv,[0,.07,.002]),cyl(.005,.004,.05,iv,[0,-.055,0]));fig.position.z=.012;g.add(fig);ink(g);g.scale.setScalar(s);return g}
function xavier(){const p=person({robe:'#1c1a20',skin:'#e6b48e',hair:'#2a1a10',beard:1,beardC:'#3a2416',seed:.15,brow:'#24160c',iris:'#3a2a1a',nose:'#cf9272',belt:'#2c2830',beltW:.035,tufts:1});
 cloak(p,'#16141a',{a0:.7,span:1.6});p.g.add(mesh(new T.TorusGeometry(.18,.06,10,28),M({map:TX.cloth('#1a181e',3,1)}),[0,1.47,-.01],[PI/2-.1,0,0],[1,.9,1]));
 // the cord at his neck and the crucifix that hangs there
 p.g.add(mesh(new T.TorusGeometry(.14,.005,4,24,PI),M({color:'#5a3a1a'}),[0,1.4,.13],[PI/2+.55,PI,0]));p.cx=crucifix(1);p.g.add(p.cx);p.chest=()=>{p.cx.position.set(0,1.21,.255);p.cx.rotation.set(-.2,0,0);p.cx.scale.setScalar(.9)};p.chest();
 ink(p.g);return p}
function rodrigues(old){const p=person({robe:old?'#3a2a26':'#8a2a22',skin:old?'#e8bc9a':'#e4b08a',hair:old?'#d0ccc4':'#3a2414',beard:2,beardC:old?'#e0dcd4':'#3a2414',seed:.4,wide:1.12,brow:old?'#b8b4ac':'#2a1a0c',iris:'#4a5a6a',belt:'#2a1a10',beltW:.035,tufts:!old});
 if(!old){cloak(p,'#5a4a32',{w:1.12,a0:.72,span:1.55});const st=M({color:'#c8ccd4',metalness:.85,roughness:.3});const hm=G(mesh(new T.SphereGeometry(.27,32,16,0,PI*2,0,PI/2),st,[0,0,0],[0,0,0],[1,.95,1.12]),mesh(new T.LatheGeometry([[.25,0],[.33,.01],[.38,.05],[.4,.09]].map(q=>new T.Vector2(...q)),36),Object.assign(st.clone(),{side:2}),[0,0,0],[0,0,0],[1,1,1.25]),box(.02,.1,.42,st,[0,.27,0]));hm.position.set(0,.1,-.01);hm.rotation.x=-.08;p.hd.add(hm);
  // a white falling collar and a sword hilt
  p.g.add(mesh(new T.CylinderGeometry(.12,.22,.06,24),M({color:'#efe8da'}),[0,1.5,0]));p.g.add(ink(G(cyl(.015,.015,.22,M({color:'#2a1a10'}),[.32,.95,.1],[0,0,.9]),mesh(new T.TorusGeometry(.05,.01,6,16,PI),M({color:'#c8a040',metalness:.8,roughness:.3}),[.36,1.0,.1],[0,0,.9])))) }
 else{cloak(p,'#2a2224',{a0:.7,span:1.6});p.g.add(mesh(new T.CylinderGeometry(.12,.2,.05,24),M({color:'#efe8da'}),[0,1.5,0]))}
 ink(p.g);return p}
const SKN=['#a8704a','#8a5a3a','#b07a50','#9a6440'],SAR=['#8a3a2a','#2a4a6a','#6a5a2a','#3a5a3a'];
function rower(i){const p=person({robe:SAR[i%4],skin:SKN[i%4],hair:'#120c08',beard:i%3==1?2:0,beardC:'#120c08',seed:i*.23+.1,bareArms:1,armW:1.1,belt:'#d8c8a0',iris:'#1a100a',nose:'#8a5030',robeMap:TX.cloth(SAR[i%4],5,5,(x,w,h)=>{x.fillStyle='rgba(255,230,180,.35)';for(let k=0;k<8;k++){x.beginPath();x.arc(rnd(k+i)*w,rnd(k+i+.5)*h,10,0,7);x.fill()}})});
 p.hd.add(mesh(new T.TorusGeometry(.235,.055,10,28),M({map:TX.cloth(['#c83a2a','#e8dcc0','#d8a030','#2a6a8a'][i%4],2,1)}),[0,.1,-.01],[PI/2-.12,0,0],[1,1,1]));
 const pd=ink(G(cyl(.022,.022,1.5,M({map:TX.wood('#8a6038',1)}),[0,0,0]),mesh(new T.SphereGeometry(.15,16,10),M({color:'#7a5030'}),[0,-.85,0],[0,0,0],[.9,1.6,.18])));p.g.add(pd);p.pd=pd;ink(p.g);return p}
// ======== the crab
function crab(){const g=G(),sm=M({map:shellT(),roughness:.45,bumpMap:shellT(),bumpScale:2}),lm=M({color:'#c4441e',roughness:.5}),tip=M({color:'#2a120a',roughness:.4}),pale=M({color:'#f0b070',roughness:.5});
 const body=G();g.add(body);body.position.y=.17;
 const cg=new T.SphereGeometry(.2,40,24);const pa=cg.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);let yy=y*(y>0?.42:.32);const fr=z>0?1+.25*(z/.2)**2*Math.max(0,1-Math.abs(x)/.2):1;pa.setXYZ(i,x*1.2*(1+.06*Math.sin(z*40)),yy+.008*Math.sin(x*60)*Math.sin(z*50),z*.82*fr*(1-.08*(Math.abs(x)/.24)))}cg.computeVertexNormals();body.add(mesh(cg,sm));
 body.add(sph(.15,pale,[0,-.04,0],[1.4,.25,1]));
 // eyes on stalks
 const eyes=[-1,1].map(s=>{const e=G(cyl(.008,.01,.06,lm,[0,.03,0]),sph(.017,M({color:'#0a0606',roughness:.15}),[0,.066,0]),sph(.005,new T.MeshBasicMaterial({color:'#fff'}),[.007*s,.074,.012]));e.position.set(s*.045,.06,.16);body.add(e);return e});
 // walking legs, four each side
 const legs=[];for(const s of[-1,1])for(let k=0;k<4;k++){const r=V(s*.2,.0,.07-k*.065);const l=limb(body,lm,.022,.014,.17,.2,G(mesh(new T.ConeGeometry(.012,.07,6),tip,[0,.03,0])));legs.push({l,s,k,r})}
 // claws: upper arm, forearm and a pincer, posed by hand
 const claw=s=>{const c=G();const palm=sph(.06,lm,[0,0,0],[1.35,.75,.7]);const f1=G(mesh(new T.ConeGeometry(.022,.1,8),lm,[0,.05,0]),mesh(new T.ConeGeometry(.012,.03,6),tip,[0,.1,0]));f1.position.set(.06,.02,0);f1.rotation.z=-PI/2;const f2=G(mesh(new T.ConeGeometry(.018,.08,8),lm,[0,.04,0]),mesh(new T.ConeGeometry(.01,.025,6),tip,[0,.08,0]));f2.position.set(.06,-.02,0);f2.rotation.z=-PI/2;c.add(palm,f1,f2);c.f1=f1;c.f2=f2;c.scale.x=-s;return c};
 const seg=()=>mesh(new T.CylinderGeometry(.024,.03,1,12),lm);
 const cl=[-1,1].map(s=>{const h=claw(s),u1=seg(),u2=seg(),j=sph(.03,lm);body.add(h,u1,u2,j);return{h,u1,u2,j,s}});
 const cr=crucifix(1.15);g.add(cr);ink(g);
 const o={g,body,eyes,legs,cl,cr,holding:1,
  // walk: phase ph, sp 0..1 ; lift raises the claws
  pose(t,ph=0,sp=0){body.position.y=.17+.012*Math.sin(ph*2)*sp;body.rotation.z=.04*Math.sin(ph)*sp;
   legs.forEach(({l,s,k,r})=>{const q=ph+(k%2?PI:0)+(s>0?PI/2:0),fy=sp*Math.max(0,Math.sin(q))*.06,fz=sp*.05*Math.cos(q);const f=V(s*(.38-k*.015),-.17+fy,.12-k*.1+fz);l.set(V(r.x,r.y,r.z),f,V(s*.3,1,0))});
   eyes.forEach((e,i)=>e.rotation.z=.15*Math.sin(t*2+i));
   cl.forEach(({h,u1,u2,j,s})=>{const sh_=V(s*.13,.0,.14),el=o.holding?V(s*.21,.05,.26):V(s*.24,.0,.27),wr=o.holding?V(s*.075,.1,.33):V(s*.16,.03,.38);K.span(u1,sh_,el);K.span(u2,el,wr);j.position.copy(el);h.position.copy(wr);h.rotation.set(0,o.holding?0:-s*.6,o.holding?s*.5:0);const op=o.holding?.08:.3+.1*Math.sin(t*3);h.f1.rotation.z=-PI/2+op;h.f2.rotation.z=-PI/2-op});
   if(o.holding){cr.visible=true;g.updateMatrixWorld(true);cr.position.set(0,.39+body.position.y-.17,.36);cr.rotation.set(0,0,body.rotation.z*.5)}}};
 o.pose(0);return o}
// ======== boat: a long outrigger kora-kora with a thatched shelter
function boat(){const g=G(),hm=M({map:TX.wood('#7a5232',6,2,1),roughness:.85}),dk=M({map:TX.wood('#9a7048',8,1,1)}),bm=M({map:TX.wood('#6a4a2a',2)}),th=M({map:thatchT(3,2),side:2});
 const hg=new T.SphereGeometry(1,40,16,0,PI*2,PI/2,PI/2);const hull=mesh(hg,Object.assign(hm.clone(),{side:2}),[0,.15,0],[0,0,0],[3.3,.62,.72]);g.add(hull);
 g.add(box(5.6,.05,1.2,dk,[0,.1,0]));g.add(mesh(new T.TorusGeometry(1,.04,8,60),bm,[0,.15,0],[PI/2,0,0],[3.3,.72,1]));
 for(const s of[-1,1]){g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(s*3.0,.15,0),V(s*3.45,.4,0),V(s*3.6,.95,0),V(s*3.4,1.3,0)]),16,.07,8),bm));g.add(mesh(new T.ConeGeometry(.12,.3,8),M({color:'#b8341e'}),[s*3.42,1.4,0]))}
 // painted band
 g.add(mesh(new T.TorusGeometry(1,.025,6,60),M({color:'#c8a040'}),[0,.06,0],[PI/2,0,0],[3.15,.69,1]));
 // outriggers
 for(const z of[-2.3,2.3]){g.add(cyl(.11,.11,5.2,bm,[0,-.05,z],[0,0,PI/2]));for(const s of[-1,1])g.add(mesh(new T.ConeGeometry(.11,.4,10),bm,[s*2.8,-.05,z],[0,0,-s*PI/2]))}
 for(const x of[-1.6,0,1.6]){g.add(cyl(.05,.05,4.8,bm,[x,.25,0],[PI/2,0,0]));for(const z of[-2.3,2.3])g.add(cyl(.04,.04,.35,bm,[x,.08,z]))}
 // shelter at the stern
 const sh_=G();sh_.position.set(-1.9,0,0);g.add(sh_);for(const x of[-.6,.6])for(const z of[-.5,.5])sh_.add(cyl(.035,.035,1.5,bm,[x,.85,z]));sh_.add(mesh(new T.CylinderGeometry(.75,.75,1.5,20,1,true,-PI/2,PI),th,[0,1.6,0],[0,0,PI/2],[1,1,.9]));
 // lantern under the shelter
 const ln=G(cyl(.07,.08,.18,M({color:'#3a2a1a',metalness:.5,roughness:.5}),[0,0,0]),mesh(new T.SphereGeometry(.06,12,10),new T.MeshBasicMaterial({color:'#ffd890'}),[0,-.02,0],[0,0,0],1,{c:0,r:0}));ln.position.set(.62,1.45,0);sh_.add(ln);const lg=glow('rgba(255,180,90,.9)',.9);ln.add(lg);const ll=new T.PointLight('#ffa050',5,8,1.5);ln.add(ll);g.lamp=ll;g.lg=lg;g.ln=ln;
 // mast and a woven sail (furled in the storm)
 const mast=G(cyl(.05,.06,4.0,bm,[0,2,0]));mast.position.set(.6,0,0);g.add(mast);const sail=mesh(new T.PlaneGeometry(2.2,2.6,8,8),M({map:matT('#c8a868'),side:2}),[0,2.35,.06],[0,PI/2,0]);mast.add(sail);g.sail=sail;mast.add(cyl(.03,.03,2.6,bm,[0,3.65,0],[PI/2,0,0]));const furl=cyl(.12,.12,2.4,M({map:matT('#b89858')}),[0,3.55,0],[PI/2,0,0]);mast.add(furl);g.furl=furl;
 ink(g);return g}
// ======== palms, islands, rocks, corals
function palm(i,h=5){const g=G();const lean=(rnd(i)-.5)*1.4;const pts=[V(0,0,0),V(lean*.3,h*.35,0),V(lean*.75,h*.7,0),V(lean*1.2,h,0)];g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.13,10),M({map:ringT()})));
 const top=G();top.position.copy(pts[3]);g.add(top);const lt=leafT(),lm=new T.MeshStandardMaterial({map:lt,alphaTest:.4,side:2,roughness:.8});
 for(let k=0;k<9;k++){const len=2.2+rnd(i+k)*.8;const geo=new T.PlaneGeometry(.75,len,1,10);geo.translate(0,len/2,0);const pa=geo.attributes.position;for(let j=0;j<pa.count;j++){const y=pa.getY(j);pa.setZ(j,-(y*y)*.18);pa.setX(j,pa.getX(j)*(1-.2*y/len))}geo.computeVertexNormals();const f=mesh(geo,lm,[0,0,0],[0,0,0],1);f.rotation.set(-PI/2+.55+rnd(k+i)*.3,k/9*PI*2,0,'YXZ');top.add(f)}
 for(let k=0;k<3;k++)top.add(sph(.14,M({color:'#5a3a1a'}),[Math.sin(k*2.1)*.16,-.12,Math.cos(k*2.1)*.16]));g.top=top;return g}
function island(seed,r,hh,volc){const g=G();const geo=new T.SphereGeometry(r,40,20,0,PI*2,0,PI/2);const pa=geo.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);const a=Math.atan2(x,z);pa.setXYZ(i,x*(1+.15*Math.sin(a*3+seed)),y/r*hh*(1+.2*Math.sin(a*5+seed*2))*(volc?1:1),z*(1+.12*Math.cos(a*4+seed)))}geo.computeVertexNormals();
 g.add(mesh(geo,M({color:'#3a6a2a',roughness:.95,map:TX.cloth('#3a6a2a',8,8,(x,w,h)=>{for(let i=0;i<200;i++){x.fillStyle=['#2a5a22','#4a7a32','#5a8a3a'][i%3];x.beginPath();x.arc(rnd(i)*w,rnd(i+.4)*h,6+rnd(i)*10,0,7);x.fill()}})})));
 g.add(mesh(new T.CylinderGeometry(r*1.12,r*1.2,.3,40),M({color:'#e8d8b0'}),[0,.0,0]));
 if(volc){const v=mesh(new T.CylinderGeometry(r*.12,r*.55,hh*2.2,30,6),M({color:'#5a5a48',map:TX.cloth('#5a5a48',4,4,(x,w,h)=>{for(let i=0;i<60;i++){x.fillStyle='#3a6a2a';x.fillRect(rnd(i)*w,h*.5+rnd(i+.3)*h*.5,20,30)}})}),[r*.1,hh*1.2,0]);g.add(v)}
 for(let i=0;i<14;i++){const a=rnd(seed+i)*PI*2,rr=r*(.7+rnd(seed+i+.5)*.35);const p=palm(seed*10+i,2.5+rnd(i)*1.5);p.position.set(Math.sin(a)*rr,.1,Math.cos(a)*rr);g.add(p)}return g}
function rock(i,c='#5a5650'){const geo=new T.IcosahedronGeometry(1,2);const pa=geo.attributes.position;for(let k=0;k<pa.count;k++){const v=V(pa.getX(k),pa.getY(k),pa.getZ(k));v.multiplyScalar(1+.25*Math.sin(v.x*3+i)*Math.sin(v.y*4+i*.3)*Math.sin(v.z*3.5));pa.setXYZ(k,v.x,v.y*.6,v.z)}geo.computeVertexNormals();return mesh(geo,M({color:c,roughness:.9,map:TX.dirt(1,1)}))}
function coral(i){const g=G(),c=['#e86a5a','#f0a040','#c84a8a','#e8d070','#6ab8a8'][i%5],m=M({color:c,roughness:.7});const k=i%3;
 if(k==0)for(let j=0;j<7;j++){const a=rnd(i+j)*PI*2;g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,0,0),V(Math.sin(a)*.2,.4,Math.cos(a)*.2),V(Math.sin(a)*.35,.8+rnd(j)*.3,Math.cos(a)*.35)]),8,.05,6),m))}
 else if(k==1)g.add(sph(.4,m,[0,.2,0],[1,.6,1]),sph(.25,m,[.35,.12,.1],[1,.6,1]));
 else for(let j=0;j<5;j++)g.add(mesh(new T.CylinderGeometry(.5-j*.06,.45-j*.06,.05,20),m,[0,.15+j*.12,0],[rnd(j)*.2,0,rnd(j+1)*.2]));return ink(g)}
function fish(i){const c=['#f0c030','#3a8ad8','#f07030','#e8e8f0'][i%4];const g=G(sph(.08,M({color:c}),[0,0,0],[1.6,1,.5]),mesh(new T.ConeGeometry(.06,.1,3),M({color:c}),[-.15,0,0],[0,0,PI/2],[1,1,.3]));return ink(g)}
// ======== SETS
const S={};
// open sea: storm, or calm at dawn among the islands
S.sea=(mode='storm')=>{const s=new T.Scene();s.mode=mode;const storm=mode=='storm',after=mode=='after';
 const SK={storm:{top:'#0c1218',mid:'#1c2a34',bot:'#3a4a54',cd:'#141c24',cl:'#4a5a66',sun:'#c8d8f0',cov:1,brk:0,speed:4},after:{top:'#2a3a4a',mid:'#6a6a70',bot:'#c89a7a',cd:'#3a3a46',cl:'#9a8a8a',sun:'#ffd0a0',cov:.8,brk:.5,sd:[.7,.12,-.7],speed:2},dawn:{top:'#3a6aa8',mid:'#e8a888',bot:'#ffe0b0',cd:'#a07a8a',cl:'#ffd8c0',sun:'#fff0c8',cov:.4,brk:.8,sd:[.8,.15,-.6]}}[mode];
 s.sky=stormSky(SK);s.add(s.sky);s.fog=new T.FogExp2(storm?'#1a2630':after?'#7a7478':'#e8c0a8',storm?.035:after?.018:.006);
 s.sea=sea(storm?{A:1.25,deep:'#0e2630',crest:'#2a5a64',foam:'#d8e8ec',foamy:1}:after?{A:.5,deep:'#1a3a44',crest:'#3a6a70',foamy:.3}:{A:.25,deep:'#1a5a74',crest:'#3a8a98',rough:.15,size:120,seg:160});s.add(s.sea);
 s.boat=boat();s.add(s.boat);s.boat.furl.visible=storm||after;s.boat.sail.visible=!storm&&!after;
 s.xa=xavier();s.ro=rodrigues();s.rw=[0,1,2,3].map(rower);[s.xa,s.ro,...s.rw].forEach(p=>s.boat.add(p.g));
 s.hemi=new T.HemisphereLight(storm?'#6a84a0':after?'#c8b0a0':'#ffd8c0',storm?'#141a20':'#3a4a4a',storm?1.0:1.0);s.add(s.hemi);
 s.key=dirL(s,storm?[-10,20,12]:after?[20,8,-14]:[30,9,-22],storm?1.5:after?1.4:2.4,storm?'#9ab0d8':'#ffc890',10,[0,1,0]);
 s.flash=new T.DirectionalLight('#dce6ff',0);s.flash.position.set(-20,40,-30);s.add(s.flash);
 s.fill=new T.PointLight(storm?'#8aa0c0':'#ffe0c8',storm?3:1.2,9,1.4);s.add(s.fill);
 s.bolts=[bolt(3),bolt(17),bolt(29)];s.bolts[0].position.set(-30,48,-70);s.bolts[1].position.set(34,46,-64);s.bolts[2].position.set(8,50,-80);s.bolts.forEach(b=>{b.visible=false;s.add(b)});
 s.rain=rain();s.add(s.rain);s.rain.visible=storm;
 s.spray=points(160,'#e8f4f8',.12,soft('rgba(255,255,255,.9)'));s.add(s.spray);s.spray.visible=false;
 if(!storm){s.isl=[];const IP=[[-40,-60,9,2.5,1],[30,-80,12,3,0],[70,-40,7,2,0],[-80,-20,10,2.4,0],[10,-140,20,4,1],[-30,60,8,2,0]];IP.forEach(([x,z,r,h,v],i)=>{const q=island(i+1,r,h,v);q.position.set(x,-.2,z);s.add(q);s.isl.push(q)})}
 s.tick=t=>{s.sky.tick(t)};return s};
// boat motion on the waves
function ride(s,t){const b=s.boat,A=s.sea.A;const h=(x,z)=>wave(x,z,t,A);const y=h(0,0)*.85;b.position.set(0,y+.05,0);b.rotation.set(-Math.atan((h(0,1.6)-h(0,-1.6))/3.2)*.7,0,Math.atan((h(3,0)-h(-3,0))/6)*.8)}
const flashK=(t,z)=>{const d=t-z;return d<0||d>.7?0:(d<.08?1:d<.16?.25:d<.24?.8:Math.exp(-(d-.24)*9)*.6)};
const FLS=[FL0,FL1,FL2];
function seaWx(s,t){s.tick(t);s.sea.tick(t,cam.position.x*.5,cam.position.z*.5);ride(s,t);
 const f=s.mode=='storm'?Math.max(...FLS.map(z=>flashK(t,z))):0;s.sky.u.fl.value=f;s.flash.intensity=f*3;s.bolts.forEach((b,i)=>b.visible=flashK(t,FLS[i])>.2);if(s.rain.visible)s.rain.tick(t,cam.position);
 s.boat.lamp.intensity=(s.mode=='storm'?5:2)*(1+.12*Math.sin(t*9)+.08*Math.sin(t*23));s.boat.ln.rotation.z=.25*Math.sin(t*1.7);s.boat.ln.rotation.x=.2*Math.sin(t*1.3)}
// crew poses inside the boat (local coords: bow is +x)
function crew(s,t,o={}){const st=o.storm;const X=s.xa,Ro=s.ro;
 X.g.visible=true;X.g.position.set(1.6,.12,0);X.g.rotation.set(0,o.xr==null?PI/2:o.xr,0);X.hd.rotation.set(0,0,0);X.chest();X.arms([-.3,.85,.15],[.3,.85,.15]);X.face(t,{open:.85,ly:.2});
 Ro.g.visible=true;Ro.g.position.set(.3,.12,-.15);Ro.g.rotation.set(0,o.rr==null?PI/2:o.rr,0);Ro.hd.rotation.set(0,0,0);Ro.arms(st?[-.34,.7,.25]:[-.3,.85,.15],st?[.34,.7,.25]:[.3,.85,.15]);Ro.face(t,{open:.85,fear:st?.5:0});
 s.rw.forEach((r,i)=>{r.g.visible=true;const x=[-.6,-1.4,-2.2,-2.9][i],z=i%2?.25:-.25;r.g.position.set(x,-.45,z);r.g.rotation.set(0,PI/2,0);r.hd.rotation.set(0,0,0);const ph=t*(st?2.6:1.6)+i*.4;const sd=i%2?1:-1;
  if(st&&o.cling){r.pd.visible=false;r.arms([-.33,.85,.3],[.33,.85,.3]);r.face(t+i,{open:1,fear:.8,mouth:.3,ly:.4});r.hd.rotation.set(-.2,0,0)}
  else{r.pd.visible=true;const a=Math.sin(ph),c=Math.cos(ph);const top=V(sd*.32,1.25+.1*c,.35+.35*a),low=V(sd*.45,.55+.1*c,.2+.4*a);r.arms(sd<0?top.toArray():[ -.28,1.0,.2],sd<0?[.3,.95,.25]:top.toArray());const d=V().subVectors(low,top).normalize();r.pd.position.copy(top).addScaledVector(d,.2);r.pd.quaternion.setFromUnitVectors(V(0,-1,0),d);r.arms(top.toArray(),V(sd*.2,.85,.3).addScaledVector(d,.3).toArray());r.face(t+i,{open:.8,fear:st?.4:0,stern:st?.4:0})}})}
const hw=(p,h)=>{p.g.updateMatrixWorld(true);return(h||p.hR).getWorldPosition(V())};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);dist*=1.3;const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
// underwater
S.deep=()=>{const s=new T.Scene();s.background=new T.Color('#06324a');s.fog=new T.FogExp2('#0a4a64',.09);
 const gt=sandT(10);const fl=K.ground(80,120,M({map:gt,color:'#c8d8d0'}),(x,z)=>.12*Math.sin(x*1.4+z*.3)*Math.sin(z*.9)+.05*Math.sin(x*3.1));s.add(fl);
 const ct=causticT();const cm=mesh(new T.PlaneGeometry(80,80),new T.MeshBasicMaterial({map:ct,transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false}),[0,.2,0],[-PI/2,0,0],1,{c:0,r:0});s.add(cm);s.ct=ct;
 for(let i=0;i<22;i++){const a=rnd(i+3)*PI*2,r=2.6+rnd(i+.4)*9;const q=rock(i,['#4a5a5a','#5a5a4a','#3a4a4a'][i%3]);q.position.set(Math.sin(a)*r,0,Math.cos(a)*r-2);q.scale.setScalar(.3+rnd(i)*.6);s.add(ink(G(q)))}
 for(let i=0;i<26;i++){const a=rnd(i+33)*PI*2,r=2.8+rnd(i+.7)*8;const q=coral(i);q.position.set(Math.sin(a)*r,0,Math.cos(a)*r-2);q.scale.setScalar(.5+rnd(i+1)*.7);s.add(q)}
 const sf=mesh(new T.PlaneGeometry(200,200),new T.MeshBasicMaterial({color:'#8ae0f0',side:2,transparent:true,opacity:.85,map:ct,fog:false}),[0,9,0],[PI/2,0,0],1,{c:0,r:0});s.add(sf);s.sf=sf;
 s.add(new T.HemisphereLight('#8ad8f0','#0a2a3a',1.2));s.key=dirL(s,[2,20,3],1.6,'#bff0ff',8,[0,0,0]);
 s.rays=rays(9,V(.15,1,.1),V(0,0,-1),22,'190,240,255',8);s.add(s.rays);
 s.cx=crucifix(1);s.add(s.cx);s.bub=points(70,'#e8ffff',.05,soft('rgba(255,255,255,.9)'));s.add(s.bub);
 s.fish=[0,1,2,3,4,5].map(i=>{const f=fish(i);s.add(f);return f});
 s.tick=t=>{s.ct.offset.set(t*.03,t*.02);s.rays.set(.9,t);s.fish.forEach((f,i)=>{const a=t*.3+i*1.1,r=2.4+i*.4;f.position.set(Math.sin(a)*r,1.2+.6*Math.sin(i*2+t*.5),Math.cos(a)*r-2);f.rotation.y=a+PI})};return s};
// the shore of Baranura
const shoreD=(x,z)=>z+.25*Math.sin(x*.4)+.15*Math.sin(x*1.1+1);
const hB=(x,z)=>{const d=shoreD(x,z);return d<0?d*.12:d*.07+.04*Math.sin(x*.7+z*.5)+Math.max(0,z-9)*.25};
S.beach=(mode='dawn')=>{const s=new T.Scene();s.mode=mode;const dusk=mode=='dusk';
 s.sky=stormSky(dusk?{top:'#1a2448',mid:'#c86a5a',bot:'#ffb070',cd:'#4a3048',cl:'#ff9a70',sun:'#ffc080',cov:.45,brk:.9,sd:[0,.06,-1]}:{top:'#4a7ab8',mid:'#f0b898',bot:'#ffe8c0',cd:'#b08a9a',cl:'#ffe0c8',sun:'#fff4d0',cov:.4,brk:.9,sd:[.3,.1,-1]});s.add(s.sky);
 s.fog=new T.FogExp2(dusk?'#c08070':'#f0d0b8',dusk?.012:.009);
 const gt=sandT(40);s.add(K.ground(160,260,M({map:gt,bumpMap:gt,bumpScale:1.2,roughness:.95}),hB));
 const sg=sea({A:.1,deep:dusk?'#2a4a6a':'#1a7a90',crest:dusk?'#5a6a8a':'#3aa8b0',shallow:dusk?'#8a8aa0':'#6ad0c8',foam:'#f4f8f4',rough:.12,size:70,seg:170,shore:shoreD});s.add(sg);s.sea=sg;
 // palms and rocks inland, a beached boat, Baranura's hill
 for(let i=0;i<26;i++){const x=-30+i*2.4+rnd(i)*1.5,z=8+rnd(i+.5)*7;const p=palm(i,4+rnd(i+.3)*2.5);p.position.set(x,hB(x,z)-.05,z);p.rotation.y=rnd(i)*6;s.add(p)}
 for(let i=0;i<9;i++){const x=-18+i*4.5+rnd(i)*2,z=-.4+rnd(i+.2)*1.5;const q=rock(i+40,'#4a4440');q.position.set(x,hB(x,z),z);q.scale.setScalar(.3+rnd(i)*.5);if(Math.abs(x-.5)>2.5)s.add(ink(G(q)))}
 K.tufts(s,500,hB,i=>[-30+rnd(i+.13)*60,6+rnd(i+.71)*8],'#6a8a3a');
 const hill=mesh(new T.SphereGeometry(30,40,20,0,PI*2,0,PI/2),M({color:'#2a5a2a',roughness:.95}),[10,-2,60],[0,0,0],[1.6,.55,1]);s.add(hill);
 const bt=boat();bt.position.set(-13,.05,1.0);bt.rotation.set(0,-.3,.06);bt.furl.visible=true;bt.sail.visible=false;bt.lamp.intensity=0;bt.lg.visible=false;s.add(bt);
 if(dusk){const mt=K.mountains(-120,9,'#5a3a52',7,260);s.add(mt);const m2=K.mountains(-100,5,'#6a4458',21,240);s.add(m2)}
 else{const i1=island(3,9,2.4,1);i1.position.set(-50,-.3,-70);s.add(i1);const i2=island(5,6,1.8,0);i2.position.set(40,-.3,-90);s.add(i2)}
 s.hemi=new T.HemisphereLight(dusk?'#ffb090':'#ffe8d0',dusk?'#4a3a4a':'#8a7a6a',dusk?.8:1.1);s.add(s.hemi);
 s.key=dirL(s,dusk?[-4,5,-30]:[14,8,-26],dusk?2.2:2.8,dusk?'#ffa070':'#ffd8a8',8,[0,0,2]);s.fill=new T.PointLight('#ffe8d8',1.3,9,1.4);s.add(s.fill);
 s.rays=rays(8,V(.3,.25,-1),V(0,.5,2),60,'255,230,180',6);s.add(s.rays);
 s.xa=xavier();s.ro=rodrigues();s.cb=crab();[s.xa,s.ro].forEach(p=>s.add(p.g));s.add(s.cb.g);
 s.foot=points(40,'#c8b088',.12,soft('rgba(255,255,255,.9)'));
 s.bub=points(40,'#ffffff',.06,soft('rgba(255,255,255,.9)'));s.add(s.bub);
 s.tick=t=>{s.sky.tick(t);s.sea.tick(t,cam.position.x*.3,Math.min(cam.position.z*.3,-4)-8);s.rays.set(dusk?.25:.55,t)};return s};
// the inquiry: a stone room, a table with a Gospel book, candles
S.oath=()=>{const s=new T.Scene();s.fog=new T.FogExp2('#0a0806',.03);const sm=M({map:stoneT('#8a7a66',3,2)});
 s.add(box(14,.2,14,M({map:stoneT('#6a5a4a',6,6)}),[0,-.1,0]),box(14,8,.4,sm,[0,4,-3]),box(.4,8,14,sm,[-4,4,0]),box(.4,8,14,sm,[4,4,0]),box(14,.4,14,M({color:'#2a2018'}),[0,7,0]));
 const wv=G(mesh(new T.PlaneGeometry(.8,1.4),new T.MeshBasicMaterial({color:'#7a9ac8'}),[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.4,24,0,PI),new T.MeshBasicMaterial({color:'#7a9ac8'}),[0,.7,0],[0,0,0],1,{c:0,r:0}));wv.position.set(-1.6,3.2,-2.79);s.add(wv);dirL(s,[-3,7,-10],.6,'#8aa8e0',8,[0,0,0]);
 const dw=M({map:TX.wood('#5a3a22',4)});const tb=G(box(2.4,.08,1.1,dw,[0,1.0,0]),...[[-1.1,-.45],[1.1,-.45],[-1.1,.45],[1.1,.45]].map(([x,z])=>box(.09,1.0,.09,dw,[x,.5,z])),box(2.42,.02,1.12,M({map:TX.cloth('#5a1a1a',4,2)}),[0,1.05,0]));s.add(ink(tb));
 const page=tex(256,320,(x,w,h)=>{x.fillStyle='#efe4c8';x.fillRect(0,0,w,h);x.fillStyle='#3a2a1a';for(let r=0;r<16;r++)for(let i=0;i<6;i++)if(rnd(r*7+i)>.15)x.fillRect(18+i*38,24+r*18,14+rnd(r+i)*16,4);x.fillStyle='#a02020';x.fillRect(18,22,24,28)});
 const bk=ink(G(box(.5,.07,.38,M({color:'#5a1a14'}),[0,0,0]),mesh(new T.PlaneGeometry(.44,.33),M({map:page}),[0,.04,0],[-PI/2,0,0],1,{c:0}),box(.08,.08,.08,M({color:'#d8b040',metalness:.7,roughness:.3}),[0,.03,-.2])));bk.position.set(.55,1.1,.1);s.add(bk);s.bk=bk;
 const doc=ink(G(mesh(new T.PlaneGeometry(.4,.52),M({map:tex(256,320,(x,w,h)=>{x.fillStyle='#eadcb8';x.fillRect(0,0,w,h);x.fillStyle='#2a1a10';for(let r=0;r<18;r++){let a=16;while(a<w-30){const l=8+rnd(r*31+a)*28;x.fillRect(a,20+r*16,l,3);a+=l+6}}x.fillStyle='#8a1a1a';x.beginPath();x.arc(w-40,h-36,16,0,7);x.fill()})}),[0,0,0],[-PI/2,0,0],1,{c:0})));doc.position.set(-.45,1.09,.15);doc.rotation.y=.2;s.add(doc);
 s.cd=[K.candle(),K.candle()];s.cd[0].position.set(-.95,1.06,-.25);s.cd[1].position.set(1.0,1.06,-.3);s.cd.forEach(c=>s.add(c));
 const cr=crucifix(3);cr.position.set(0,1.06+.3,-.4);s.add(cr);s.add(ink(G(box(.2,.05,.12,dw,[0,1.08,-.4]))));
 s.add(new T.HemisphereLight('#6a5a4a','#0a0806',.5));const fil=new T.PointLight('#ffb070',2.2,6,1.5);fil.position.set(.4,2.4,1.6);s.add(fil);
 s.ro=rodrigues(1);s.add(s.ro.g);s.no=person({robe:'#1a1820',skin:'#e8c0a0',hair:'#8a8478',bald:1,beard:0,seed:.7,belt:'#1a1820',iris:'#3a3a3a'});s.no.g.add(mesh(new T.CylinderGeometry(.13,.2,.05,24),M({color:'#efe8da'}),[0,1.5,0]));ink(s.no.g);s.add(s.no.g);
 s.quill=ink(G(cyl(.006,.004,.3,M({color:'#f4f0e8'}),[0,.15,0]),mesh(new T.ConeGeometry(.03,.22,6),M({color:'#f4f0e8'}),[0,.24,0],[0,0,0],[1,1,.2])));s.add(s.quill);
 s.tick=t=>s.cd.forEach(c=>c.tick(t));return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
// helpers for the deep: the crucifix sinking
function sink(s,t,t0,o={}){s.tick(t);const d=Math.max(0,t-t0);const y=Math.max(.06,7.5-d*1.25);s.cx.position.set(.3*Math.sin(d*1.3),y,-1+.2*Math.cos(d*.9));s.cx.rotation.set(o.rest&&y<.1?-PI/2+.08:.3*Math.sin(d*1.7),.5*Math.sin(d*.8),.5*Math.sin(d*1.1)+(o.rest&&y<.1?.3:0));
 const bp=s.bub.p;for(let i=0;i<70;i++){const q=((t*.8+rnd(i))%1),age=q*3;const sx=s.cx.position.x+(rnd(i+.3)-.5)*.3,sy=s.cx.position.y+age*1.6,sz=s.cx.position.z+(rnd(i+.6)-.5)*.3;bp.set([sx+.05*Math.sin(t*5+i),o.nobub?-50:sy,sz],i*3)}s.bub.geo.attributes.position.needsUpdate=true;s.bub.material.opacity=o.nobub?0:.8}
// 0 He lost his crucifix — the boat in the storm, lightning
add(0,P(0,1).s-.1,'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});s.xa.face(t,{open:.9,ly:.3});const b=s.boat;b.updateMatrixWorld(true);const c=sh(t*3,.04);look([lerp(9,7.6,u)+c[0],lerp(3.2,2.6,u)+c[1],lerp(10,8.5,u)],[0,b.position.y+.8,0],44)});
// in a storm at sea — the crucifix tumbling down into the dark
add(P(0,1).s-.1,P(0,2).s-.15,'deep',(s,t,u)=>{sink(s,t,P(0,1).s-1.8);const c=s.cx.position;look([c.x+.5,c.y+.25,c.z+lerp(1.3,1.1,u)],[c.x,c.y-.05,c.z],36)});
// The next day, a crab brought it back
const crabTo=(s,t,x,z,ry,ph,sp)=>{const c=s.cb;c.g.position.set(x,Math.max(hB(x,z),-.25),z);c.g.rotation.set(0,ry,0);c.pose(t,ph,sp)};
const pair=(s,t,o={})=>{const X=s.xa,Ro=s.ro;X.g.visible=Ro.g.visible=true;X.hd.rotation.set(0,0,0);Ro.hd.rotation.set(0,0,0);X.chest()};
add(P(0,2).s-.15,st(1),'beach:dawn',(s,t,u)=>{s.tick(t);s.xa.g.visible=s.ro.g.visible=false;const z=lerp(.2,1.5,u);crabTo(s,t,0,z,0,t*7,1);look([lerp(.5,.35,u),.38,z+lerp(1.6,1.25,u)],[0,.32,z],40)});
// 1 The Spice Islands. The year 1546. — title over the islands at sunrise
add(st(1),st(2),'sea:dawn',(s,t,u)=>{seaWx(s,t);crew(s,t,{});s.boat.position.x=0;look([lerp(-30,-24,u),lerp(26,22,u),lerp(34,28,u)],[0,2,-20],46)});
// 2 Francis Xavier, a Jesuit priest from Navarre — standing in the prow
add(st(2),P(2,2).s-.15,'sea:dawn',(s,t,u)=>{seaWx(s,t);crew(s,t,{xr:PI/2});s.xa.g.position.x=2.2;s.xa.face(t,{open:.85,smile:.25,lx:-.2});
 if(t<P(2,1).s-.1){const b=s.boat;b.updateMatrixWorld(true);look([lerp(8,7,u),lerp(2.6,2.4,u),lerp(-4.5,-4.0,u)],[1.6,b.position.y+1.5,0],40)}else{const[q,h]=front(s.xa,lerp(2.4,2.0,u),-.6,-.05);look(q,h,30)}});
// was sailing between the islands to preach — the boat under sail toward an island
add(P(2,2).s-.15,st(3),'sea:dawn',(s,t,u)=>{seaWx(s,t);crew(s,t,{});const b=s.boat;b.updateMatrixWorld(true);look([lerp(4,2,u),lerp(2.4,2.8,u),lerp(12,11,u)],[-1,b.position.y+1.6,-6],40)});
// 3 With him went a Portuguese man, Fausto Rodrigues
add(st(3),st(4),'sea:dawn',(s,t,u)=>{seaWx(s,t);crew(s,t,{rr:-.35});s.ro.g.position.x=-.3;s.ro.face(t,{open:.85,smile:.35,lx:-.3});const[q,h]=front(s.ro,lerp(2.3,1.9,u),.5,-.05);look(q,h,30)});
// 4 Out on the open sea, a storm broke
add(st(4),P(4,2).s-.15,'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1});const b=s.boat;b.updateMatrixWorld(true);const c=sh(t*3,.03+.05*flashK(t,FL1));look([lerp(-12,-10,u)+c[0],lerp(3.6,3.1,u)+c[1],lerp(8,6.5,u)],[0,b.position.y+.9,0],46)});
// The sailors were sure they would drown
add(P(4,2).s-.15,st(5),'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});const r=s.rw[0];r.g.updateMatrixWorld(true);const h=r.hd.getWorldPosition(V());const c=sh(t*4,.025);look([h.x+lerp(1.9,1.7,u)+c[0],h.y+.35+c[1],h.z-lerp(1.5,1.3,u)],[h.x,h.y-.05,h.z],34)});
// 5 Xavier took the little crucifix he always carried
const lean=(s,t,k,dip)=>{const X=s.xa;X.g.position.set(1.5,.12,.15);X.g.rotation.set(.0,0,0);X.g.rotation.x=.6*k;X.hd.rotation.set(.3*k,0,0);const hr=[lerp(-.1,-.05,k),lerp(1.2,.35,k)-dip*.2,lerp(.35,.95,k)+dip*.08],hl=[lerp(.1,.05,k),lerp(1.2,.37,k)-dip*.2,lerp(.35,.93,k)+dip*.08];X.arms(hr,hl);X.face(t,{open:.7,ly:-.4})};
const holdCx=(X)=>{const a=hw(X,X.hR),b=hw(X,X.hL);X.cx.parent!==X.g&&0;X.g.worldToLocal(a);X.g.worldToLocal(b);X.cx.position.copy(a).lerp(b,.5);X.cx.position.y+=.08;X.cx.rotation.set(0,0,0);X.cx.scale.setScalar(1)};
add(st(5),P(5,2).s-.15,'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});const X=s.xa;X.g.position.set(1.5,.12,.15);X.g.rotation.set(0,PI/2-.9,0);const k=ss(P(5,0).s+.2,P(5,0).s+1.2,t);X.arms([lerp(-.1,-.06,k),lerp(1.15,1.45,k),lerp(.25,.42,k)],[lerp(.1,.06,k),lerp(1.15,1.45,k),lerp(.25,.42,k)]);if(k>.05){X.cx.position.set(0,lerp(1.21,1.55,k),lerp(.25,.5,k));X.cx.rotation.set(-.2*(1-k),0,0)}X.face(t,{open:.9,ly:.2,smile:.1});X.hd.rotation.set(-.1*k,0,0);const[q,h]=front(X,lerp(1.9,1.6,u),-.4,-.1);const c=sh(t*2,.02);look([q[0]+c[0],q[1]+c[1],q[2]],h,32)});
// He leaned over the side and dipped it into the waves, praying
add(P(5,2).s-.15,P(5,4).s-.15,'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});const k=ss(P(5,2).s,P(5,2).s+1,t),dip=ss(DIP-.5,DIP,t);lean(s,t,k,dip);holdCx(s.xa);const b=s.boat;b.updateMatrixWorld(true);const c=sh(t*3,.03);look([lerp(5.4,5.0,u)+c[0],b.position.y+lerp(1.8,1.6,u)+c[1],lerp(3.6,3.3,u)],[1.5,b.position.y+.6,.9],38)});
add(P(5,4).s-.15,st(6),'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});lean(s,t,1,1);holdCx(s.xa);s.xa.face(t,{open:.35,ly:-.5,mouth:.12+.08*Math.abs(Math.sin(t*6))});const[q,h]=front(s.xa,1.5,.6,-.35);const c=sh(t*3,.02);look([q[0]+c[0],q[1]+c[1],q[2]],[h[0],h[1]-.25,h[2]],34)});
// 6 Then a wave struck — spray over the bow; the crucifix slips
add(st(6),P(6,1).s-.15,'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});lean(s,t,1,1);const X=s.xa;const hit=ss(WAVE-.1,WAVE+.3,t)*(1-ss(WAVE+.8,WAVE+1.6,t));X.g.rotation.x=.6-.45*hit;holdCx(X);X.face(t,{open:.9*hit+.3,fear:.4*hit,ly:-.3});
 const b=s.boat;b.rotation.x-=.25*hit;b.updateMatrixWorld(true);const sp=s.spray;sp.visible=t>WAVE-.2;const d=t-WAVE+.2;for(let i=0;i<160;i++){const a=rnd(i)*PI-PI/2,v=2+rnd(i+.4)*4;sp.p.set([1.5+Math.sin(a)*v*d*.5,b.position.y+.2+(3+rnd(i+.7)*3)*d-4.9*d*d,1.6-Math.cos(a)*v*d*.3],i*3)}sp.geo.attributes.position.needsUpdate=true;sp.material.opacity=clamp(1-d*.7)*.9;
 const c=sh(t*7,.06*hit+.02);look([lerp(5.2,4.6,u)+c[0],b.position.y+1.5+c[1],lerp(5.5,5.0,u)],[1.3,b.position.y+.8,.5],44)});
// The crucifix slipped from his hand — close on the hands, then empty
add(P(6,1).s-.15,P(6,2).s-.15,'sea:storm',(s,t,u)=>{seaWx(s,t);crew(s,t,{storm:1,cling:1});lean(s,t,1,1);const X=s.xa;holdCx(X);const sl=ss(SLIP-.1,SLIP+.5,t);X.cx.position.y-=sl*.9;X.cx.position.z+=sl*.3;X.cx.rotation.set(sl*2,sl*1.5,sl);X.cx.visible=sl<.95;X.face(t,{open:.95,fear:.6*sl,ly:-.5});
 const h=hw(X,X.hR);const c=sh(t*3,.015);const by=s.boat.position.y;look([3.8+c[0],by+.8+c[1],3.8],[1.5,by+.05,1.1],38)});
// and was gone — the cross sinking away into the dark water
add(P(6,2).s-.15,st(7),'deep',(s,t,u)=>{sink(s,t,P(6,2).s-1.5);const c=s.cx.position;look([c.x+.3,lerp(7.2,6.6,u),c.z+1.6],[c.x,c.y,c.z],40)});
// 7 They came through the storm alive — the sky clears over the boat
add(st(7),P(7,1).s-.15,'sea:after',(s,t,u)=>{seaWx(s,t);crew(s,t,{});s.rw.forEach(r=>{r.pd.visible=false;r.arms([-.3,.85,.15],[.3,.85,.15]);r.face(t,{open:.6,smile:.1})});s.xa.cx.visible=false;s.xa.g.rotation.set(0,PI/2+.3,0);s.xa.face(t,{open:.6,ly:-.3});s.xa.hd.rotation.set(.3,0,0);const b=s.boat;b.updateMatrixWorld(true);look([lerp(9,8.5,u),lerp(3.6,3.0,u),lerp(-6,-5,u)],[0,b.position.y+.9,0],42)});
// But the cross was at the bottom of the sea
add(P(7,1).s-.15,st(8),'deep',(s,t,u)=>{sink(s,t,-100,{rest:1,nobub:1});const c=s.cx.position;look([c.x+lerp(1.5,.9,u),lerp(.9,.5,u),c.z+lerp(1.6,1.0,u)],[c.x,.05,c.z],38)});
// 8 The next morning, they landed on Baranura
add(st(8),st(9),'beach:dawn',(s,t,u)=>{s.tick(t);pair(s,t);s.cb.g.visible=false;const X=s.xa,Ro=s.ro;const k=ss(0,1,u);X.g.position.set(-10.3+k*1.0,hB(-10.3,1.6),1.6+k*.8);X.g.rotation.set(0,.2,0);X.g.position.y+=walk(X,t,3.6,.12);X.face(t,{open:.85,ly:.2});Ro.g.position.set(-11.2+k*.8,hB(-11.2,1.4),1.3+k*.6);Ro.g.rotation.set(0,.3,0);Ro.g.position.y+=walk(Ro,t+.5,3.6,.12);Ro.face(t,{open:.85});look([lerp(-1,-2,u),lerp(3.2,2.6,u),lerp(10,9,u)],[-10,1.0,0],44)});
// 9 walked along the shore, five hundred paces
const WX=t=>lerp(-9,0,ss(st(9),ARRIVE-3.5,t));
function walkPair(s,t,stop){pair(s,t);const X=s.xa,Ro=s.ro,x=WX(t),go=stop?0:1;X.g.position.set(x,hB(x,2.6),2.6);X.g.rotation.set(0,PI/2,0);if(go)X.g.position.y+=walk(X,t,3.4,.12);else X.arms([-.3,.85,.15],[.3,.85,.15]);Ro.g.position.set(x-1.1,hB(x-1.1,3.1),3.1);Ro.g.rotation.set(0,PI/2,0);if(go)Ro.g.position.y+=walk(Ro,t+.4,3.4,.12);else Ro.arms([-.3,.85,.15],[.3,.85,.15]);X.face(t,{open:.85,ly:.1,lx:-.2});Ro.face(t,{open:.85})}
add(st(9),P(9,2).s-.15,'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t);s.cb.g.visible=false;const x=WX(t);if(t<P(9,1).s-.1){const[q,h]=front(s.xa,2.6,-1.2,-.1);look(q,h,32)}else look([x+1,.25,1.8],[x-1,.25,3.0],40)});
add(P(9,2).s-.15,st(10),'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t);s.cb.g.visible=false;const x=WX(t);look([x+lerp(3,4,u),lerp(7,8,u),lerp(-3,-2,u)],[x-.5,0,2.6],40)});
// 10 Then something came up out of the sea — waterline, bubbles, a shape
const CZ0=-1.6,CZ1=1.65;
const crabZ=t=>lerp(CZ0,CZ1,ss(EMERGE,ARRIVE,t));
function crabWalk(s,t){const z=crabZ(t),mv=t>EMERGE&&t<ARRIVE?1:0;crabTo(s,t,.05,z,0,t*8,mv);const bp=s.bub.p;for(let i=0;i<40;i++){const q=(t*1.2+rnd(i))%1;bp.set([(rnd(i)-.5)*.6,t<EMERGE+.5&&t>EMERGE-1.5?-.02+q*.1:-50,CZ0+(rnd(i+.4)-.5)*.6],i*3)}s.bub.geo.attributes.position.needsUpdate=true}
add(st(10),st(11),'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t,1);crabWalk(s,t);s.ro.face(t,{open:1,awe:.4,ly:-.5,lx:-.3});s.ro.hd.rotation.set(.25,-.3,0);
 if(t<P(10,1).s-.1){const[q,h]=front(s.ro,2.5,-.3,0);look(q,h,32)}else{const z=crabZ(t);look([.9,.35,z+lerp(1.8,1.5,u)],[0,.15,z-.3],38)}});
// 11 A crab. And held upright in its claws, the crucifix.
add(st(11),P(11,1).s-.15,'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t,1);crabWalk(s,t);const z=crabZ(t);look([lerp(.4,.3,u),.3,z+lerp(1.5,1.2,u)],[0,.22,z],34)});
add(P(11,1).s-.15,st(12),'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t,1);crabWalk(s,t);const z=crabZ(t);look([lerp(-.6,-.45,u),lerp(.5,.6,u),z+lerp(1.35,1.15,u)],[0,.33,z+.3],34)});
// 12 It walked straight to Xavier and stopped
add(st(12),st(13),'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t,1);s.xa.g.rotation.set(0,PI,0);s.ro.g.rotation.set(0,PI-.4,0);crabWalk(s,t);s.xa.face(t,{open:1,awe:.5,ly:-.6});s.xa.hd.rotation.set(.35,0,0);s.ro.face(t,{open:1,awe:.6,ly:-.5});s.ro.hd.rotation.set(.3,0,0);look([lerp(2.4,2.6,u),lerp(1.0,1.3,u),lerp(-1.4,-1.6,u)],[0,.5,1.9],44)});
// 13 Xavier fell to his knees, took the cross; the crab went back into the waves
function kneelScene(s,t){walkPair(s,t,1);const X=s.xa;X.g.rotation.set(0,PI,0);s.ro.g.rotation.set(0,PI-.4,0);const k=ss(KNEEL,KNEEL+.8,t);X.g.position.y-=.48*k;X.hd.rotation.set(.35+.15*k,0,0);s.ro.face(t,{open:1,awe:.6,ly:-.4});s.ro.hd.rotation.set(.3,0,0);
 const c=s.cb;const back=ss(BACKT,BACKT+3.2,t);c.holding=t<TAKE?1:0;const z=lerp(CZ1,-1.4,back);const tr=ss(BACKT-.2,BACKT+.4,t);crabTo(s,t,.05+back*.4,z,lerp(0,PI,tr),t*8,back>0&&back<1?1:(tr>0&&tr<1?.6:0));c.g.position.y-=ss(.7,1,back)*.15;
 const g=ss(TAKE-.9,TAKE,t),l=ss(TAKE,TAKE+.9,t);const reach=[V(-.07,1.0,.62),V(.07,1.0,.62)],chest=[V(-.06,1.3,.32),V(.06,1.3,.32)];const hr=V(-.25,.95,.25).lerp(reach[0],g).lerp(chest[0],l),hl=V(.25,.95,.25).lerp(reach[1],g).lerp(chest[1],l);X.arms(hr.toArray(),hl.toArray());
 if(t>=TAKE){c.cr.visible=false;X.cx.visible=true;X.cx.scale.setScalar(1.15);X.cx.position.copy(hr).lerp(hl,.5);X.cx.position.y+=.12;X.cx.rotation.set(-.1,0,0)}else{X.cx.visible=false}X.face(t,{open:lerp(1,.6,l),awe:.5*(1-l),smile:.35*l,ly:-.6+.3*l})}
add(st(13),P(13,2).s-.15,'beach:dawn',(s,t,u)=>{s.tick(t);kneelScene(s,t);if(t<P(13,1).s-.15){const[q,h]=front(s.xa,lerp(2.6,2.3,u*2),.8,-.15);look(q,h,36)}else look([1.3,.6,.2],[0,.55,1.95],38)});
add(P(13,2).s-.15,st(14),'beach:dawn',(s,t,u)=>{s.tick(t);kneelScene(s,t);look([lerp(1.5,2.0,u),lerp(1.5,2.2,u),lerp(4.6,5.6,u)],[.1,.25,lerp(1.2,-.4,u)],40)});
// 14 He kissed the crucifix again and again, and prayed half an hour
add(st(14),P(14,2).s-.15,'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t,1);s.cb.g.visible=false;const X=s.xa;X.g.rotation.set(0,PI,0);X.g.position.y-=.48;const ks=Math.max(0,Math.sin((t-KISS)*2.2));X.hd.rotation.set(.35+.1*ks,0,0);const hc=[V(-.06,1.55+.1*ks,.3),V(.06,1.55+.1*ks,.3)];X.arms(hc[0].toArray(),hc[1].toArray());X.cx.visible=true;X.cx.scale.setScalar(1.15);X.cx.position.set(0,1.67+.1*ks,.33-.05*ks);X.cx.rotation.set(-.4,0,0);X.face(t,{open:.3,smile:.3});s.ro.g.rotation.set(0,PI-.4,0);s.ro.face(t,{open:.9,awe:.4,ly:-.2});const[q,h]=front(X,lerp(2.4,2.1,u),-.5,-.05);look(q,h,32)});
add(P(14,2).s-.15,st(15),'beach:dawn',(s,t,u)=>{s.tick(t);walkPair(s,t,1);s.cb.g.visible=false;const X=s.xa;X.g.rotation.set(0,PI,0);X.g.position.y-=.48;X.hd.rotation.set(.45,0,0);X.arms([-.05,1.25,.3],[.05,1.25,.3]);X.cx.visible=true;X.cx.position.set(0,1.36,.33);X.cx.rotation.set(0,0,0);X.face(t,{open:.15,smile:.2});s.ro.g.position.x+=0;s.ro.g.position.y-=.48*ss(P(14,2).s,P(14,2).s+1,t);s.ro.g.rotation.set(0,PI-.4,0);s.ro.hd.rotation.set(.4,0,0);s.ro.arms([-.05,1.25,.3],[.05,1.25,.3]);s.ro.face(t,{open:.2});look([lerp(-1.5,-2.5,u),lerp(1.6,2.0,u),lerp(-2.8,-4.5,u)],[-.4,.9,2.6],lerp(42,46,u))});
// 15 We have this from Rodrigues, who swore to it under oath
add(st(15),P(15,2).s-.15,'oath',(s,t,u)=>{s.tick(t);const r=s.ro;r.g.position.set(.55,0,.75);r.g.rotation.set(0,PI,0);const k=ss(P(15,1).s,P(15,1).s+.7,t);r.arms([-.3,.85,.15],[lerp(.3,.05,k),lerp(.85,1.2,k),lerp(.15,.62,k)]);r.hd.rotation.set(.1*k,0,0);r.face(t,{open:.85,stern:.2,mouth:t<P(15,1).e&&t>P(15,1).s?.12+.15*Math.abs(Math.sin(t*8)):.1});r.arms([-.25,lerp(.85,1.75,k),lerp(.15,.3,k)],[lerp(.3,.05,k),lerp(.85,1.2,k),lerp(.15,.62,k)]);
 const n=s.no;n.g.position.set(-.6,0,-.8);n.g.rotation.set(0,.2,0);n.arms([-.12,1.2,.42],[.12,1.15,.4]);n.face(t,{open:.8,ly:.3});s.quill.position.copy(hw(n));s.quill.rotation.set(-.6,0,.3);
 if(t<P(15,1).s-.1){const[q,h]=front(r,lerp(2.9,2.6,u*2),-.5,-.25);look(q,h,32)}else look([lerp(2.2,1.9,u),2.0,lerp(3.6,3.2,u)],[0,1.4,0],40)});
add(P(15,2).s-.15,st(16),'oath',(s,t,u)=>{s.tick(t);const r=s.ro;r.g.position.set(.55,0,.75);r.g.rotation.set(0,PI,0);r.arms([-.25,1.75,.3],[.05,1.2,.62]);r.face(t,{open:.85,stern:.2});const n=s.no;n.g.position.set(-.6,0,-.8);n.g.rotation.set(0,.2,0);n.hd.rotation.set(.35,0,0);const w=Math.sin(t*6);n.arms([-.2+.03*w,1.12,.52+.02*Math.cos(t*6)],[.1,1.12,.45]);n.face(t,{open:.5,ly:-.6});s.quill.position.copy(hw(n));s.quill.rotation.set(-.6,0,.3);
 if(t<P(15,3).s-.15)look([lerp(-1.7,-1.5,u),2.1,lerp(1.3,1.1,u)],[-.45,1.1,-.3],38);else look([lerp(-2.4,-2.8,u),2.0,lerp(2.6,3.0,u)],[0,1.4,-.2],40)});
// 16 Six years later he died on an island off China, reaching for one more shore — dusk
add(st(16),P(16,2).s-.15,'beach:dusk',(s,t,u)=>{s.tick(t);s.cb.g.visible=false;s.ro.g.visible=false;const X=s.xa;X.g.visible=true;X.g.position.set(0,hB(0,1.2),1.2);X.g.rotation.set(0,PI,0);X.chest();X.hd.rotation.set(-.05,0,0);X.arms([-.3,.85,.15],[.3,.85,.15]);X.face(t,{open:.8,ly:.2});look([lerp(1.2,.9,u),lerp(1.4,1.6,u),lerp(6.5,5.2,u)],[0,1.6,-6],38)});
add(P(16,2).s-.15,st(17),'beach:dusk',(s,t,u)=>{s.tick(t);s.cb.g.visible=false;s.ro.g.visible=false;const X=s.xa;X.g.visible=true;X.g.position.set(0,hB(0,1.2),1.2);X.g.rotation.set(0,PI,0);X.chest();const k=ss(P(16,2).s,P(16,2).s+1.2,t);X.arms([-.3,.85,.15],[lerp(.3,.35,k),lerp(.85,1.55,k),lerp(.15,.55,k)]);X.face(t,{open:.8,ly:.25,smile:.2});const[q,h]=front(X,lerp(1.9,1.7,u),-.7,0);look(q,[h[0],h[1],h[2]],32)});
// 17 He gave his cross to the sea — from below, looking up at the light
add(st(17),st(18),'deep',(s,t,u)=>{sink(s,t,st(17)-3);const c=s.cx.position;look([c.x+.4,c.y+lerp(1.4,1.1,u),c.z+1.0],[c.x,c.y,c.z],40)});
// 18 And the sea gave it back — the crab at the waterline, then the cross raised at sunrise
add(st(18),P(18,1).s-.15,'beach:dawn',(s,t,u)=>{s.tick(t);s.xa.g.visible=s.ro.g.visible=false;s.cb.holding=1;crabTo(s,t,0,lerp(-.3,.3,u),0,t*7,1);look([.45,.5,lerp(2.2,1.9,u)],[0,.3,-.1],36)});
add(P(18,1).s-.15,vo.total,'beach:dawn',(s,t,u)=>{s.tick(t);s.cb.g.visible=false;s.ro.g.visible=false;const X=s.xa;X.g.visible=true;X.g.position.set(0,hB(0,1.6),1.6);X.g.rotation.set(0,PI,0);X.hd.rotation.set(.12,0,0);X.arms([-.06,1.22,.5],[.06,1.22,.5]);X.cx.visible=true;X.cx.scale.setScalar(1.4);X.cx.position.set(0,1.38,.53);X.cx.rotation.set(0,0,0);X.face(t,{open:.8,smile:.45,ly:-.3});look([lerp(.6,.9,u),lerp(1.0,.8,u),lerp(-2.4,-3.8,u)],[0,lerp(1.9,2.1,u),1.6],lerp(38,42,u))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(STORM|DROWN|STRUCK|GONE|WAVE|SANK)$/,GOLD=/^(XAVIER|FRANCIS|CRUCIFIX|CROSS|CRAB|GOSPEL|KNEES|PRAYER|BACK|RODRIGUES|BARANURA|JESUIT|NAVARRE|OATH|TESTIMONY|SHORE|SPICE|PRAYING|KISSED|UPRIGHT|1546|CHINA)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,8,14,.2)');g.addColorStop(1,'rgba(6,8,14,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[FL0,FL1,FL2,DIP,WAVE,SLIP,EMERGE,ARRIVE,KNEEL,TAKE,BACKT,KISS];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'sea:storm':1.85,'sea:after':1.15,'sea:dawn':1.0,deep:1.2,'beach:dawn':.95,'beach:dusk':1.05,oath:1.35};
const T0=P(1,0).s-.1,T1=st(2)-.1;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 [S0.xa,S0.ro,S0.no,...(S0.rw||[])].forEach(p=>{if(p){p.g.position.y=0;p.g.visible=true;p.g.rotation.set(0,0,0)}});if(S0.xa){S0.xa.cx.visible=true;S0.xa.chest()}if(S0.cb){S0.cb.g.visible=true;S0.cb.holding=1;S0.cb.cr.visible=true}if(S0.spray)S0.spray.visible=false;
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.26;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const fk=Math.max(...FLS.map(z=>flashK(t,z)));if(fk>0&&s.set=='sea:storm'){x.fillStyle=`rgba(220,230,255,${.25*fk})`;x.fillRect(0,0,W,H)}
 for(const [z,a] of[[WAVE,.3],[TAKE,.15],[P(18,1).s,.2]]){const fz=t-z;if(fz>0&&fz<.8){x.fillStyle=`rgba(255,250,235,${a*Math.exp(-fz*5)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT',-230,70,'#fff','rgba(255,255,255,.5)','14px');ln('FRANCIS XAVIER',-110,104,'#ffc93a','rgba(255,200,80,.8)','4px');ln('AND THE',5,60,'#fff','rgba(255,255,255,.5)','10px');ln('CRAB',115,150,'#ff7a4a','rgba(255,120,70,.8)','10px');ln('THE MOLUCCAS · 1546',225,42,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,1).e+1.0,P(18,1).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
