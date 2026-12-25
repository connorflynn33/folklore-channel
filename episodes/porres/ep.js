// Saint Martin de Porres and the mice of the Holy Rosary convent (Lima, Peru, early 17th century): lit 3D cartoon
import * as K from './kit3d.js';const{T,W,H,PI,V,clamp,lerp,ss,rnd,M,TX,tex,mesh,box,sph,cyl,G,limb,ink,span}=K;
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
const stoneT=(c='#8a8070',rx=2,ry=2,mort='#3a342c')=>tex(512,512,(x,w,h)=>{x.fillStyle=mort;x.fillRect(0,0,w,h);for(let r=0;r<8;r++){let a=-(r%2)*40;while(a<w){const l=60+rnd(r*13+a)*70;x.fillStyle=c;x.globalAlpha=.7+rnd(a+r)*.3;x.beginPath();x.roundRect(a+3,r*64+3,l-6,58,6);x.fill();a+=l}}x.globalAlpha=1;for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.12)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const thatchT=(rx=3,ry=2)=>tex(256,256,(x,w,h)=>{x.fillStyle='#8a6a36';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.strokeStyle=['#b8944a','#6a4a22','#c8a45a','#7a5a2a'][i%4];x.lineWidth=1+rnd(i)*2;const a=rnd(i+.3)*w,b=rnd(i+.6)*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd(i+.9)-.5)*6,b+18+rnd(i)*20);x.stroke()}},rx,ry);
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
function rays(n,dir,target,len=70,col='255,236,190',spread=7){const g=G(),gt=tex(32,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(${col},0)`);q.addColorStop(.25,`rgba(${col},.9)`);q.addColorStop(.8,`rgba(${col},.5)`);q.addColorStop(1,`rgba(${col},0)`);x.fillStyle=q;x.fillRect(0,0,w,h)});const ms=[];
 for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({map:gt,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false,opacity:0});const r=.5+rnd(i+4)*1.4;const c=mesh(new T.CylinderGeometry(r*.3,r,len,16,1,true),m,[0,0,0],[0,0,0],1,{c:0,r:0});const off=V((rnd(i)-.5)*spread,0,(rnd(i+.5)-.5)*spread);c.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize());c.position.copy(target).add(off).addScaledVector(dir.clone().normalize(),len*.5);c.k=.5+rnd(i+.9)*.5;g.add(c);ms.push(c)}
 g.set=(o,t=0)=>{g.visible=o>.005;ms.forEach((c,i)=>c.material.opacity=o*.22*c.k*(1+.3*Math.sin(t*.8+i*2)))};return g}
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
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);const sm=mesh(new T.TorusGeometry(.072,.0095,8,22,PI*.78),new T.MeshBasicMaterial({color:'#7a2a24'}),[0,-.075,.2],[.22,0,PI+PI*.11],1,{c:0});sm.userData.noink=1;hd.add(sm);const gr=G(mesh(new T.CircleGeometry(.082,24,PI,PI),new T.MeshBasicMaterial({color:'#5a1614'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.04,20),new T.MeshBasicMaterial({color:'#e0705e'}),[0,-.05,.001],[0,0,0],[1.1,.55,1],{c:0}),box(.13,.017,.004,new T.MeshBasicMaterial({color:'#fffaf0'}),[0,-.009,.003],[0,0,0],{c:0}));gr.position.set(0,-.085,.212);gr.rotation.x=.26;hd.add(gr);gr.visible=false;
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const am=o.bareArms?sk:cl;const aR=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hR),aL=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hL);
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,cl,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28;const big=smile>.35&&!beard,op=mouth>.26;sm.visible=big&&!op;gr.visible=big&&op;mo.visible=!big;gr.scale.set(1,clamp(.45+mouth*.9,.5,1.1),1);if(big&&!op)sm.scale.set(.8+smile*.35,.55+smile*.5,1)},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
const cloak=(p,col,o={})=>{const m=M({map:TX.cloth(col,4,4,o.border?(x,w,h)=>{x.fillStyle=o.border;x.fillRect(0,h-14,w,14)}:null),side:2});p.g.add(mesh(new T.CylinderGeometry(.27*(o.w||1),.46*(o.w||1),1.18,30,1,true,PI*(o.a0==null?.6:o.a0),PI*(o.span||1.75)),m,[0,.88,-.02],[0,0,0],[1,1,.85]));return m};
const hw=(p,h)=>{p.g.updateMatrixWorld(true);return(h||p.hR).getWorldPosition(V())};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);dist*=2.2;const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
const reset=p=>{p.g.visible=true;p.g.position.set(0,0,0);p.g.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.arms([-.32,.8,.1],[.32,.8,.1]);p.face(0,{})};
const goldM=M({color:'#ffc22e',metalness:.25,roughness:.28,emissive:'#a86400',emissiveIntensity:.55});
// a cape that hangs from the neck, streams back when its wearer runs, and trails
// ======== people
const feetOf=(p,shoe='#4a2a1a',skin='#e0b090')=>{const mk=m=>[-1,1].map(s=>{const f=sph(.085,m,[s*.13,.05,.24],[.8,.62,1.5]);p.g.add(f);return f});p.sho=mk(M({color:shoe}));p.bare=mk(M({color:skin}));p.bare.forEach((f,i)=>{for(let k=0;k<4;k++)f.add(sph(.02,M({color:skin}),[(k-1.5)*.036,-.01,.085-(Math.abs(k-1.2)*.006)],[1,1.3,.7]))});p.barefoot=b=>{p.sho.forEach(f=>f.visible=!b);p.bare.forEach(f=>f.visible=b)};p.barefoot(false);
 p.step=(t,sp=5,a=.16)=>{[0,1].forEach(i=>{const w=Math.sin(t*sp+i*PI);[p.sho[i],p.bare[i]].forEach(f=>{f.position.z=.2+a*w;f.position.y=.05+a*.55*Math.max(0,Math.cos(t*sp+i*PI))})})}};
const talk=(t,a,b,k=.14)=>t>a&&t<b?k+.16*Math.abs(Math.sin(t*9)):.08;
const cobT=(c='#8a7e74',d='#3a3430',rx=6,ry=6)=>tex(512,512,(x,w,h)=>{x.fillStyle=d;x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=-1;i<12;i++){const k=r*13+i;x.fillStyle=[c,'#9a8c7e','#746a64','#a09488'][(rnd(k)*4)|0];x.beginPath();x.roundRect(i*43+(r%2)*21+3+rnd(k+.2)*3,r*42.7+3,36+rnd(k+.5)*4,36,13);x.fill();x.fillStyle='rgba(255,245,225,.13)';x.beginPath();x.ellipse(i*43+(r%2)*21+18,r*42.7+14,11,6,0,0,7);x.fill()}},rx,ry);
const S={};
const hold=(p,o,h,off=[0,0,0])=>{p.g.add(o);const a=p.arms;p.arms=(r,l)=>{a(r,l);o.position.copy(h.position).add(V(...off))};p.arms([-.32,.8,.1],[.32,.8,.1])};

// ======== props
const E3=x=>x*x*(3-2*x);
const tileT=(rx=8,ry=8)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a3420';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=0;i<8;i++){const k=r*8+i;x.fillStyle=['#b4582e','#a44e2a','#c0663a','#9a4a28'][(rnd(k)*4)|0];x.fillRect(i*64+2,r*64+2,60,60);x.fillStyle='rgba(255,220,180,.12)';x.fillRect(i*64+6,r*64+6,30,10)}for(let i=0;i<700;i++){x.fillStyle=`rgba(0,0,0,${rnd(i)*.15})`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const paveT=(rx=10,ry=10)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a6258';x.fillRect(0,0,w,h);for(let r=0;r<10;r++){let a=-(r%2)*25;while(a<w){const l=40+rnd(r*17+a)*40;x.fillStyle=['#b8ab96','#a89a86','#c4b8a2','#9c907e'][(rnd(a+r*3)*4)|0];x.beginPath();x.roundRect(a+2,r*51.2+2,l-4,47,7);x.fill();a+=l}}for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.1)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
// Lima ochre walls with a blue and white tile dado
const wallT=(c='#e2b04a',rx=4,ry=1,dado=1)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,200,.18)','rgba(120,70,20,.12)']);if(dado){const y0=h*.66;x.fillStyle='#f4efe2';x.fillRect(0,y0,w,h-y0);const n=8,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<3;j++){const cx=i*s+s/2,cy=y0+j*s+s/2;if(cy>h)continue;x.strokeStyle='#2a4a9a';x.lineWidth=5;x.beginPath();x.arc(cx,cy,s*.32,0,7);x.stroke();x.fillStyle='#2a4a9a';for(let k=0;k<4;k++){const a=k*PI/2+PI/4;x.beginPath();x.ellipse(cx+Math.cos(a)*s*.18,cy+Math.sin(a)*s*.18,s*.1,s*.05,a,0,7);x.fill()}x.fillStyle='#e8a83a';x.beginPath();x.arc(cx,cy,s*.07,0,7);x.fill();x.strokeStyle='rgba(40,60,120,.5)';x.lineWidth=1.5;x.strokeRect(i*s,y0+j*s,s,s)}x.fillStyle='#2a4a9a';x.fillRect(0,y0-8,w,8)}},rx,ry);
function blotP(x,w,h,cols){for(let i=0;i<260;i++){x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.3)*h,10+rnd(i+.5)*50,6+rnd(i+.7)*20,rnd(i+.9)*3,0,7);x.fill()}}
const whiteT=(rx=2,ry=2)=>tex(256,256,(x,w,h)=>{x.fillStyle='#ece6d8';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.25)','rgba(150,120,80,.08)'])},rx,ry);
const lime=M({map:whiteT(1,1),roughness:.95});
function arcade(len,n,wallMap){ // a run of arches along +x, facing +z, columns at z=0
 const g=G(),col=M({map:whiteT(1,2)}),sp=len/n,ochre=M({map:wallMap});
 for(let i=0;i<=n;i++){const x=-len/2+i*sp;g.add(cyl(.2,.22,2.6,col,[x,1.3,0]),box(.55,.18,.55,col,[x,2.67,0]),box(.55,.2,.55,col,[x,.1,0]))}
 for(let i=0;i<n;i++){const x=-len/2+(i+.5)*sp,r=sp/2-.2;g.add(mesh(new T.TorusGeometry(r,.13,8,24,PI),col,[x,2.76,0],[0,0,0],[1,1,2.2]));
  const s=new T.Shape();s.moveTo(-sp/2,0);s.lineTo(-sp/2,r+.9);s.lineTo(sp/2,r+.9);s.lineTo(sp/2,0);const hl=new T.Path();hl.absarc(0,0,r+.1,0,PI,false);s.holes.push(hl);
  g.add(mesh(new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false}),ochre,[x,2.76,-.25]))}
 g.add(box(len+.6,.25,.7,col,[0,3.8,0]));return g}
function broom(){const g=G(cyl(.022,.026,1.5,M({map:TX.wood('#8a5a32',1)}),[0,.75,0]));const st=M({color:'#c9a055'});g.add(mesh(new T.ConeGeometry(.17,.42,14,1,true),Object.assign(st.clone(),{side:2}),[0,-.12,0],[PI,0,0]),cyl(.04,.05,.1,M({color:'#7a4a2a'}),[0,.08,0]));for(let i=0;i<16;i++){const a=i/16*PI*2;g.add(cyl(.008,.008,.42,st,[Math.cos(a)*.09,-.16,Math.sin(a)*.09],[Math.sin(a)*.3,0,-Math.cos(a)*.3]))}return ink(g)}
function vial(){return ink(G(cyl(.045,.05,.13,M({color:'#1e3a2a',roughness:.15,metalness:.2}),[0,.065,0]),cyl(.018,.022,.05,M({color:'#1e3a2a',roughness:.15}),[0,.15,0]),cyl(.02,.017,.035,M({color:'#a07a50'}),[0,.19,0])))}
function basket(){const w=M({map:tex(128,64,(x,w,h)=>{x.fillStyle='#9a6a32';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=i%2?'#7a4a22':'#b8884a';x.fillRect(0,i*8,w,5)}},4,1),side:2});const g=G(mesh(new T.CylinderGeometry(.22,.17,.2,20,1,true),w,[0,.1,0]),mesh(new T.CircleGeometry(.17,20),w,[0,.005,0],[-PI/2,0,0]),mesh(new T.TorusGeometry(.2,.012,6,24,PI),w,[0,.2,0]));const br=M({color:'#c88a40'});for(let i=0;i<4;i++)g.add(sph(.07,br,[(rnd(i)-.5)*.2,.2,(rnd(i+.4)-.5)*.2],[1,.6,1.2]));return ink(g)}
function bowl(){const g=G(mesh(new T.LatheGeometry([[0,0],[.12,0],[.16,.03],[.19,.08],[.18,.085],[.14,.04],[0,.03]].map(p=>new T.Vector2(...p)),24),M({color:'#a0522d',roughness:.7,side:2})));const cr=M({color:'#d8a050'});for(let i=0;i<9;i++)g.add(sph(.025,cr,[(rnd(i)-.5)*.2,.05,(rnd(i+.4)-.5)*.2],[1,.7,1]));return ink(g)}
// ======== mice
const MZ=['#8e8a8c','#7d746c','#a09a96'];
function mouse(c=0){const g=G(),b=G();g.add(b);const fur=M({color:MZ[c%3],roughness:.85}),pink=M({color:'#e8a0a0'}),blk=new T.MeshBasicMaterial({color:'#08060a'});
 b.add(sph(.07,fur,[0,.07,0],[.9,.78,1.45]),sph(.03,M({color:'#d8d2cc'}),[0,.045,.05],[1.4,.6,1.6],[0,0,0],{c:0}));
 const hd=G();hd.position.set(0,.1,.1);b.add(hd);hd.add(sph(.05,fur,[0,0,0],[.95,.88,1.1]),mesh(new T.ConeGeometry(.032,.07,12),fur,[0,-.012,.06],[PI/2,0,0]),sph(.012,pink,[0,-.012,.098]));
 for(const s of[-1,1]){const e=mesh(new T.CircleGeometry(.04,18),fur,[s*.035,.045,-.005],[0,s*.3,0]);e.add(mesh(new T.CircleGeometry(.028,18),M({color:'#eaa6a8',side:2}),[0,0,.002],[0,0,0],1,{c:0}));e.material=Object.assign(fur.clone(),{side:2});hd.add(e);
  hd.add(sph(.012,blk,[s*.024,.012,.04],1,[0,0,0],{c:0}),sph(.004,new T.MeshBasicMaterial({color:'#fff'}),[s*.021,.017,.051],1,[0,0,0],{c:0}))}
 const q=[];for(let i=0;i<8;i++)q.push(V(0,.05+.03*Math.sin(i*.6),-.09-i*.03));const tl=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),16,.006,5),pink);tl.name='tail';b.add(tl);
 for(const[x,z]of[[-.04,.06],[.04,.06],[-.045,-.05],[.045,-.05]])b.add(sph(.014,pink,[x,.01,z],[1,.6,1.4]));
 ink(b);hd.name='hd';b.name='b';return g}
const MSRC=[0,1,2].map(mouse);
const mclone=i=>{const g=MSRC[i%3].clone(true);g.b=g.getObjectByName('b');g.hd=g.getObjectByName('hd');g.tl=g.getObjectByName('tail');g.scale.setScalar(.95+rnd(i+.3)*.2);return g};
// pose a mouse: walking (sp>0), sniffing, or standing up on its hind legs
const mpose=(m,t,{sp=0,up=0,look=0,sniff=1}={},i=0)=>{const ph=t*(sp?16:2)+i*1.7;m.b.position.y=sp*.012*Math.abs(Math.sin(ph));m.b.rotation.x=-up*1.1;m.b.position.z=-up*.05;m.b.position.y+=up*.03;m.tl.rotation.y=.35*Math.sin(t*(sp?9:3)+i);m.hd.rotation.set(-.12*Math.sin(t*7+i)*sniff+up*.9,look,0)};
// ======== people
function martin(){const p=person({robe:'#f1ece0',skin:'#7a4c34',hair:'#120e0c',beard:2,beardC:'#120e0c',brow:'#120e0c',iris:'#1a0e08',seed:.35,nose:'#6a402c',ns:.036,tufts:1,belt:'#1a1612',beltW:.02});
 p.g.add(mesh(new T.CylinderGeometry(.215,.3,1.32,26,1,true,-.42,.84),M({map:TX.cloth('#f4efe4',2,4),side:2}),[0,.8,.005],[0,0,0],[1.04,1,.86]));
 cloak(p,'#16141a',{w:1.07,a0:.12,span:1.76});p.g.add(mesh(new T.TorusGeometry(.2,.07,10,28),M({map:TX.cloth('#16141a',3,1)}),[0,1.5,-.04],[PI/2+.15,0,0],[1.12,1,1.2]),sph(.17,M({map:TX.cloth('#16141a',2,2)}),[0,1.55,-.2],[1.1,.9,.6]));
 feetOf(p,'#3a2a1e','#7a4c34');p.br=broom();p.g.add(p.br);p.br.visible=false;p.re=()=>{reset(p);p.br.visible=false;p.barefoot(false)};return p}
// broom held in the right hand, sweeping when sw>0
const sweep=(p,t,sw=1)=>{const w=Math.sin(t*3.2)*sw;p.arms([-.18,.95,.42+.06*w],[.12,1.2,.3]);p.br.visible=true;p.g.updateMatrixWorld(true);const a=p.hR.position,th=-.42;p.br.rotation.set(th,0,.1*w);p.br.position.set(a.x-1.1*Math.sin(.1*w)*-1,a.y-1.1*Math.cos(th),a.z-1.1*Math.sin(th))};
const carry=(p)=>{p.arms([-.16,.95,.32],[.12,1.25,.3]);p.br.visible=true;const a=p.hR.position,th=.12;p.br.rotation.set(th,0,.05);p.br.position.set(a.x,a.y-.9*Math.cos(th),a.z-.9*Math.sin(th))};
const FR=[{skin:'#eec0a0',hair:'#c4beb4',beard:0,wide:1.2,iris:'#3a5a7a'},{skin:'#d8a07a',hair:'#3a2618',beard:1,wide:1},{skin:'#c08a60',hair:'#1a1410',beard:0,wide:.95},{skin:'#e8b898',hair:'#8a5a30',beard:3,wide:1.05}];
function friar(i){const o=FR[i];const p=person({robe:'#eee8da',skin:o.skin,hair:o.hair,bald:1,beard:o.beard,beardC:o.hair,brow:i==0?'#a8a098':'#2a1a10',seed:.15+i*.27,iris:o.iris||'#2a1a10',nose:'#c08060',wide:o.wide,belt:'#1a1612',beltW:.02});
 p.hd.add(sph(.2,M({color:o.hair,roughness:.9}),[0,-.06,-.12],[1.12,1.1,.85]));p.g.add(mesh(new T.CylinderGeometry(.215,.3,1.32,26,1,true,-.42,.84),M({map:TX.cloth('#f2ede2',2,4),side:2}),[0,.8,.005],[0,0,0],[1.04*o.wide,1,.86]));
 cloak(p,'#16141a',{w:1.07*o.wide,a0:.12,span:1.76});p.g.add(mesh(new T.TorusGeometry(.2,.07,10,28),M({map:TX.cloth('#16141a',3,1)}),[0,1.5,-.04],[PI/2+.15,0,0],[1.12,1,1.2]));feetOf(p,'#3a2a1e',o.skin);p.re=()=>reset(p);return p}
const sit=(p,d=.55)=>{p.g.position.y-=d};
const kneel=(p,d=.48)=>{p.g.position.y-=d;p.hd.rotation.x=.25};
// ======== light and sky
const SKY={day:{top:'#5a86b8',mid:'#b0c4d4',bot:'#e8e4dc',cd:'#c8ccd4',cl:'#ffffff',sun:'#fff4d0',sd:[.5,.75,.4],cov:.55,brk:.5,speed:.4},
 dawn:{top:'#4a6a9a',mid:'#e8b0a0',bot:'#ffd8b0',cd:'#a08aa0',cl:'#ffd8c0',sun:'#ffc890',sd:[.7,.28,.5],cov:.5,brk:.8,speed:.3},
 gold:{top:'#3a6aa8',mid:'#e8c098',bot:'#ffe0b0',cd:'#c09080',cl:'#ffe0c0',sun:'#ffb860',sd:[-.7,.3,.5],cov:.45,brk:.9,speed:.3},
 dusk:{top:'#1a2048',mid:'#8a5a80',bot:'#f09a70',cd:'#4a3a5a',cl:'#d89090',sun:'#ff9a60',sd:[-.8,.1,.4],cov:.5,brk:.6,speed:.2},
 night:{top:'#04081a',mid:'#0e1838',bot:'#1a2a4a',cd:'#0a1020',cl:'#2a3a5a',sun:'#9ab0ff',sd:[-.5,.6,.5],cov:.3,brk:.2,speed:.2}};
const LT={day:{sun:['#fff2dc',2.6],hemi:['#b8d0f0','#7a5a3a',1.15],fog:['#d8d4cc',.012]},dawn:{sun:['#ffc898',2.3],hemi:['#c0b0d0','#6a4a3a',1.1],fog:['#e8c8b0',.014]},
 gold:{sun:['#ffbe78',2.6],hemi:['#c8b8c8','#6a4a30',1.05],fog:['#e8c8a0',.012]},dusk:{sun:['#ff9a70',1.3],hemi:['#7a6aa8','#2a2034',1.1],fog:['#5a4a6a',.016]},night:{sun:['#8aa8ff',.9],hemi:['#3a4a88','#10121e',.8],fog:['#0c1428',.02]}};
function stars(s,n=600){const st_=points(n,'#fff',.5);for(let i=0;i<n;i++){const a=rnd(i)*PI*2,b=.08+rnd(i+.5)*1.3;st_.p.set([Math.cos(a)*Math.cos(b)*140,Math.sin(b)*140,Math.sin(a)*Math.cos(b)*140],i*3)}st_.material.fog=false;st_.material.sizeAttenuation=true;s.add(st_);return st_}
function light(s,mode,r=14){s.dome=G();s.add(s.dome);s.sky=stormSky(SKY[mode]);s.dome.add(s.sky);const f=LT[mode];s.fog=new T.FogExp2(...f.fog);
 if(mode=='night'){stars(s.dome);const mn=glow('rgba(230,236,255,1)',10);const d=V(...SKY.night.sd).normalize().multiplyScalar(120);mn.position.copy(d);s.dome.add(mn);const m2=mesh(new T.CircleGeometry(2.4,40),new T.MeshBasicMaterial({color:'#f4f6ff',fog:false}),d.toArray());m2.lookAt(0,0,0);s.dome.add(m2)}
 else{const d=V(...SKY[mode].sd).normalize().multiplyScalar(120);const g=glow(mode=='day'?'rgba(255,250,230,1)':'rgba(255,200,120,1)',mode=='day'?16:30);g.position.copy(d);s.dome.add(g)}
 s.add(new T.HemisphereLight(...f.hemi));const d=SKY[mode].sd;s.sun=dirL(s,[d[0]*40,Math.max(d[1],.25)*40,d[2]*40],f.sun[1],f.sun[0],r,[0,0,0]);s.sun.shadow.camera.far=120;
 s.fl=new T.DirectionalLight(mode=='night'?'#8aa0ff':'#fff0e0',mode=='night'?.35:.45);s.add(s.fl,s.fl.target);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 s.tick=t=>{s.sky.tick(t)};s.post=t=>{s.dome.position.copy(cam.position)}}
// ======== the cloister of the Holy Rosary
const DOOR=[-7.1,0],CORNER=[5.3,-5.3];
const PATH=new T.CatmullRomCurve3([V(-7.6,0,.2),V(-6,0,.5),V(-3,0,1.1),V(-.4,0,2.1),V(2,0,1.7),V(3.6,0,-.6),V(4.6,0,-3.4),V(5.2,0,-5.0)]);const PL=PATH.getLength();
const onPath=(d)=>{const u=clamp(d/PL,0,1);const p=PATH.getPointAt(u),tg=PATH.getTangentAt(u);return[p,Math.atan2(tg.x,tg.z)]};
S.cl=(mode='day')=>{const s=new T.Scene();light(s,mode,16);const wm=wallT('#e2b04a',3,1),wm2=wallT('#e2b04a',1,1,0);
 s.add(mesh(new T.PlaneGeometry(60,60),M({map:paveT(16,16),roughness:.9}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 // arcades on four sides, an ochre wall behind each, tiled walk under the arches
 for(let k=0;k<4;k++){const g=G(arcade(16,5,wallT('#e2b04a',1,1,0)));g.position.z=7.3;const w=box(19.4,6.2,.4,M({map:wm}),[0,3.1,10]);const fl=mesh(new T.PlaneGeometry(19,2.6),M({map:tileT(10,1.4)}),[0,.02,8.6],[-PI/2,0,0],1,{c:0});
  const rf=box(19.6,.25,3.2,M({map:TX.wood('#6a3a20',8,1,1)}),[0,4.0,8.6]),tl=box(19.8,.2,3.6,M({map:tileT(12,2)}),[0,4.6,8.6],[-.16,0,0]);const q=G(g,w,fl,rf,tl);q.rotation.y=k*PI/2;s.add(q)}
 s.add(box(1.4,2.4,.3,M({map:TX.wood('#5a2e1a',3)}),[-9.75,1.2,0],[0,PI/2,0]),box(.3,2.7,1.8,lime,[-9.7,1.3,0]));
 // centre: a stone fountain; flower beds; the garden corner with its hedge, a fig tree and the mouse den
 const stn=M({map:stoneT('#cfc4b0',2,1)});const fn=G(cyl(1.3,1.4,.5,stn,[0,.25,0]),cyl(1.15,1.15,.06,M({color:'#3a6a7a',roughness:.1,metalness:.3}),[0,.46,0]),cyl(.16,.2,1.2,stn,[0,.9,0]),cyl(.55,.3,.18,stn,[0,1.5,0]),sph(.13,stn,[0,1.7,0]));s.add(ink(fn));s.water=fn.children[1];
 const leafT=tex(256,256,(x,w,h)=>{x.fillStyle='#2e5a26';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=['#4a8a34','#3a7028','#5aa040','#264a1e'][i%4];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.3)*h,6+rnd(i+.5)*10,3+rnd(i+.6)*5,rnd(i+.7)*3,0,7);x.fill()}},2,2),leaf=M({map:leafT,roughness:.8});
 const bed=(x,z)=>{s.add(cyl(1.3,1.3,.35,stn,[x,.17,z]),cyl(1.2,1.2,.1,M({map:TX.dirt(2,2)}),[x,.36,z]));for(let i=0;i<9;i++){const a=i/9*PI*2,r=.75*rnd(i+x);s.add(ink(sph(.28+rnd(i)*.12,leaf,[x+Math.cos(a)*r,.55,z+Math.sin(a)*r],[1,.8,1])));s.add(sph(.07,M({color:['#e03a6a','#f0c040','#ffffff','#d0306a'][i%4]}),[x+Math.cos(a)*r,.82,z+Math.sin(a)*r],1,[0,0,0],{c:0}))}};bed(-4.2,-4.2);bed(4.2,4.4);bed(-4.2,4.4);
 // a palm in one bed
 const palm=G(cyl(.13,.2,5,M({map:TX.wood('#7a6040',1,1,3)}),[0,2.5,0]));for(let i=0;i<9;i++){const fr=G(mesh(new T.PlaneGeometry(2.2,.5),Object.assign(leaf.clone(),{side:2}),[1.1,0,0],[PI/2,0,0]));fr.position.y=5;fr.rotation.set(0,i/9*PI*2,-.35-.2*rnd(i));palm.add(fr)}palm.position.set(-4.2,.4,-4.2);s.add(palm);
 const hedge=M({map:leafT,roughness:.85});s.add(ink(box(4.2,1.1,.8,hedge,[5.2,.55,-6.6])),ink(box(.8,1.1,3.6,hedge,[6.6,.55,-5.1])));
 const fig=G(cyl(.14,.22,2.2,M({map:TX.wood('#5a4a3a',1)}),[0,1.1,0]));for(let i=0;i<7;i++)fig.add(ink(sph(.7+rnd(i)*.3,leaf,[(rnd(i)-.5)*1.4,2.4+rnd(i+.2)*.8,(rnd(i+.4)-.5)*1.4],[1,.75,1])));fig.position.set(6.2,0,-6.2);s.add(fig);
 const den=G(mesh(new T.SphereGeometry(.55,20,12,0,PI*2,0,PI/2),stn,[0,0,0],[0,0,0],[1.2,.8,1]),mesh(new T.CircleGeometry(.16,20,0,PI),new T.MeshBasicMaterial({color:'#0a0806'}),[0,0,.6],[0,0,0],1,{c:0}));den.position.set(5.6,0,-5.6);den.rotation.y=-PI/4;s.add(ink(den));
 s.bowl=bowl();s.add(s.bowl);
 // beyond the roofs: the bell tower of Santo Domingo, a dome, the brown hills of Lima
 const tw=G(),tm=M({map:wallT('#e8c46a',1,3,0)}),wt=M({map:whiteT(1,1)});tw.add(box(3.4,12,3.4,tm,[0,6,0]),box(3.8,.4,3.8,wt,[0,12.2,0]),box(3,3.2,3,tm,[0,14,0]),box(3.3,.3,3.3,wt,[0,15.7,0]),box(2.4,2.4,2.4,tm,[0,17,0]),mesh(new T.SphereGeometry(1.3,24,12,0,PI*2,0,PI/2),M({color:'#d8d0c0'}),[0,18.2,0]),K.cross(1,'#2a2a2a').translateY(19.4));
 for(const[y,sz]of[[14,1.1],[17,.8]])for(let k=0;k<4;k++){const a=k*PI/2;const ar=mesh(new T.PlaneGeometry(sz,sz*1.6),new T.MeshBasicMaterial({color:'#2a1a10'}),[Math.sin(a)*(sz==1.1?1.52:1.22),y,Math.cos(a)*(sz==1.1?1.52:1.22)],[0,a,0],1,{c:0});tw.add(ar)}
 s.bell=K.bell();s.bell.scale.setScalar(1.3);s.bell.position.set(0,14.6,0);tw.add(s.bell);tw.position.set(-5,0,-14);s.add(ink(tw));
 const dome=G(cyl(3,3,2,tm,[0,1,0]),mesh(new T.SphereGeometry(3,32,16,0,PI*2,0,PI/2),M({color:'#e8d8b8'}),[0,2,0]),cyl(.5,.5,1.2,wt,[0,5.4,0]));dome.position.set(7,4,-17);s.add(dome);
 for(let i=0;i<10;i++){const x=-30+i*6.5+rnd(i)*2,z=-22-rnd(i+.5)*8;s.add(box(5,4+rnd(i+.2)*4,4,M({map:wallT(['#e2b04a','#e8d8c0','#d89a6a','#f0e0c8'][i%4],1,1,0)}),[x,2,z]))}
 const hl=K.mountains(-70,22,'#a88a6a',7,260);s.add(hl);const hl2=K.mountains(-90,34,'#8a7a78',21,300);s.add(hl2);
 s.Mr=martin();s.add(s.Mr.g);s.fr=[0,1,2,3].map(i=>{const p=friar(i);s.add(p.g);return p});s.stool=ink(G(cyl(.25,.22,.5,M({map:TX.wood('#6a3a20',2)}),[0,.25,0])));s.add(s.stool);
 s.sc=ink(G(box(.02,.1,.01,M({color:'#8a8a90',metalness:.8,roughness:.3}),[0,0,0]),mesh(new T.TorusGeometry(.025,.008,6,12),M({color:'#8a8a90',metalness:.8}),[0,-.07,0])));s.add(s.sc);s.bk=basket();s.add(s.bk);
 s.mice=[...Array(56)].map((_,i)=>{const m=mclone(i);m.scale.multiplyScalar(1.3);s.add(m);return m});
 s.dust=points(140,'#fff2d8',.05,soft('rgba(255,245,220,1)'));s.dust.material.opacity=.5;s.dust.material.blending=T.AdditiveBlending;s.add(s.dust);
 s.reset=()=>{s.Mr.re();s.fr.forEach(f=>f.re());[s.Mr,...s.fr].forEach(p=>p.g.visible=false);[s.stool,s.sc,s.bk,s.bowl,s.dust,...s.mice].forEach(o=>o.visible=false);s.bell.rotation.z=0};return s};
// the procession: Martin at distance d along the path, mice behind him
const proc=(s,t,d,{n=56,gap=.3,lead=1.1,sw=1,stop=0}={})=>{const[p,a]=onPath(d);s.at(s.Mr,p.x,p.z,a,walk(s.Mr,t,stop?0:4.6,.15)*0);s.Mr.step(t,stop?0:4.6,stop?0:.14);s.Mr.g.position.y=stop?0:Math.abs(Math.sin(t*4.6))*.02;
 if(sw)sweep(s.Mr,t,sw);else carry(s.Mr);s.Mr.face(t,{open:.85,smile:.55,ly:-.1});
 for(let i=0;i<n;i++){const m=s.mice[i],dd=d-lead-i*gap+.06*Math.sin(i*2.3);if(dd<-.4){m.visible=false;continue}const[q,b]=onPath(Math.max(dd,0));const sd=.12*Math.sin(i*1.9+t*.5);m.visible=true;m.position.set(q.x+Math.cos(b)*sd,0,q.z-Math.sin(b)*sd);m.rotation.y=b;mpose(m,t,{sp:stop?0:1,up:stop?.5+.5*Math.sin(i):0},i)}};
const SPD=1.15;
// ======== the linen room and infirmary
S.rm=(mode='day')=>{const s=new T.Scene();const night=mode=='night';s.add(new T.HemisphereLight(night?'#2a3a6a':'#d8c8b0',night?'#0a0808':'#5a4030',night?.38:1.0));
 const D=3.5,Wd=3.6,Hh=3.8;const wl=M({map:wallT('#ece4d2',2,1)}),wl1=M({map:wallT('#ece4d2',1,1)});
 s.add(mesh(new T.PlaneGeometry(9,9),M({map:tileT(9,9)}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(9,.2,9,M({map:TX.wood('#5a3420',10)}),[0,Hh+.1,0],[0,0,0],{c:0}));for(let i=0;i<6;i++)s.add(box(.22,.25,9,M({map:TX.wood('#4a2a18',1)}),[-3+i*1.2,Hh-.1,0]));
 s.add(box(9,Hh,.2,wl,[0,Hh/2,-D]),box(.2,Hh,9,wl,[Wd,Hh/2,0]),box(9,Hh,.2,wl,[0,Hh/2,D+1.6]));
 // left wall with a window looking onto the garden
 const wy=2.1,wh_=1.3,ww=1.1,wz=-.6;s.add(box(.3,wy-wh_/2,9,wl1,[-Wd,(wy-wh_/2)/2,0]),box(.3,Hh-wy-wh_/2,9,wl1,[-Wd,(Hh+wy+wh_/2)/2,0]),box(.3,wh_,4.5-ww/2+wz,wl1,[-Wd,wy,(-4.5+wz-ww/2)/2]),box(.3,wh_,4.5-ww/2-wz,wl1,[-Wd,wy,(4.5+wz+ww/2)/2]));
 s.add(ink(G(box(.36,.08,ww+.2,M({map:TX.wood('#5a3420',1)}),[-Wd+.05,wy-wh_/2,wz]),box(.32,wh_,.06,M({map:TX.wood('#5a3420',1)}),[-Wd,wy,wz]),box(.32,.06,ww,M({map:TX.wood('#5a3420',1)}),[-Wd,wy,wz]))));
 const vw=mesh(new T.PlaneGeometry(6,4),new T.MeshBasicMaterial({map:tex(512,340,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,night?'#0a1430':'#9ec0e0');q.addColorStop(.55,night?'#1a2a4a':'#e8e0c8');q.addColorStop(.56,night?'#0a140c':'#4a7a34');q.addColorStop(1,night?'#060a06':'#2e5a24');x.fillStyle=q;x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle=night?'rgba(20,40,30,.9)':['#3a6a2a','#5a9040','#2a5020'][i%3];x.beginPath();x.ellipse(rnd(i)*w,h*.5+rnd(i+.3)*h*.15,20+rnd(i+.5)*40,25+rnd(i+.6)*30,0,0,7);x.fill()}if(night){x.fillStyle='#f4f6ff';x.beginPath();x.arc(w*.7,h*.2,18,0,7);x.fill()}}),fog:false}),[-Wd-1.5,wy+.3,wz],[0,PI/2,0],1,{c:0,r:0});s.add(vw);
 // the window light
 const sd=night?V(-1,.55,.25):V(-1,.7,.2);s.sun=dirL(s,sd.clone().multiplyScalar(30).toArray(),night?1.2:3.2,night?'#8aa4ff':'#fff0d4',6,[0,0,0]);s.sun.shadow.camera.far=80;
 s.ray=rays(4,sd,V(-1.2,0,wz+.1),12,night?'170,190,255':'255,236,200',1.2);s.add(s.ray);
 s.fl=new T.DirectionalLight(night?'#7a8ac8':'#fff0e0',night?.25:.35);s.add(s.fl,s.fl.target);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 // shelves of folded linen along the back wall
 const wd=M({map:TX.wood('#6a3e22',2)});const sh_=G();for(let k=0;k<5;k++)sh_.add(box(5.8,.06,.6,wd,[0,.35+k*.6,0]));for(let k=0;k<4;k++)sh_.add(box(.08,3,.6,wd,[-2.9+k*1.933,1.5,0]));sh_.position.set(.3,0,-D+.4);s.add(ink(sh_));
 s.lin=[];const LC=['#f6f2e8','#ece4d0','#f2eee6','#dde4ea','#efe6d6'];for(let k=0;k<5;k++)for(let i=0;i<11;i++){if(rnd(k*11+i)<.12)continue;const h=.08+rnd(k*7+i)*.03,n=1+((rnd(k+i*3)*3)|0);for(let j=0;j<n;j++){const b=box(.44,h,.46,M({map:TX.cloth(LC[(k+i+j)%5],2,2)}),[.3-2.6+i*.5+(rnd(i+j)-.5)*.04,.38+k*.6+j*h+h/2,-D+.42]);s.add(b);s.lin.push(b)}}
 // table, candle, crucifix
 s.tb=ink(G(box(2,.08,1.1,wd,[0,.9,0]),...[[-.9,-.45],[.9,-.45],[-.9,.45],[.9,.45]].map(([x,z])=>box(.08,.9,.08,wd,[x,.45,z]))));s.tb.position.set(-.3,0,.8);s.add(s.tb);
 s.cn=K.candle();s.cn.position.set(-.8,.94,.6);s.cn.l.intensity=s.cn.l.userData.i=night?4:0;s.add(s.cn);s.cn.visible=night;
 s.add(ink(G(box(.07,.7,.05,M({map:TX.wood('#3a2010',1)}),[0,0,0]),box(.4,.07,.05,M({map:TX.wood('#3a2010',1)}),[0,.15,0]))).translateX(1.5).translateY(2.9).translateZ(-D+.12));
 // a bed of the infirmary by the right wall, with a sick brother
 s.bed=ink(G(box(1,.5,2.2,wd,[0,.25,0]),box(.92,.16,2.1,M({map:TX.cloth('#f4f0e6',2,2)}),[0,.55,0]),box(1,.9,.1,wd,[0,.45,-1.1])));s.bed.position.set(1.7,0,-.2);s.add(s.bed);
 s.sick=friar(3);s.add(s.sick.g);s.blank=box(.95,.12,1.4,M({map:TX.cloth('#c8b48a',3,3,(x,w,h)=>{x.fillStyle='#8a3a2a';x.fillRect(0,h*.1,w,8)})}),[1.7,.78,.75]);s.add(ink(G(s.blank)));
 // mouse hole at the base of the back wall
 s.add(mesh(new T.CircleGeometry(.13,20,0,PI),new T.MeshBasicMaterial({color:'#0a0604'}),[-2.9,0,-D+.11],[0,0,0],1,{c:0}));
 // the sheet with holes, held up to the window
 s.sh=mesh(new T.PlaneGeometry(1.5,1.7),new T.MeshStandardMaterial({side:2,alphaTest:.5,roughness:.95,map:tex(512,580,(x,w,h)=>{x.fillStyle='#f6f2e8';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=5){x.fillStyle='rgba(0,0,0,.05)';x.fillRect(i,0,1.5,h);x.fillRect(0,i,w,1.5)}x.fillStyle='rgba(120,90,60,.15)';x.fillRect(0,h/2-2,w,4);x.fillRect(w/2-2,0,4,h);x.globalCompositeOperation='destination-out';for(let i=0;i<34;i++){const cx=40+rnd(i)*(w-80),cy=40+rnd(i+.4)*(h-80),r=8+rnd(i+.7)*30;x.beginPath();for(let k=0;k<14;k++){const a=k/14*PI*2,rr=r*(.7+.35*rnd(i*14+k));x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.9)}x.fill()}})}),[0,0,0],[0,0,0],1,{c:0});s.add(s.sh);
 s.Mr=martin();s.add(s.Mr.g);s.fr=[0,1].map(i=>{const p=friar(i);s.add(p.g);return p});s.vl=vial();s.add(s.vl);s.cup=ink(G(cyl(.05,.04,.1,M({color:'#a0522d'}),[0,.05,0])));s.add(s.cup);
 s.mice=[...Array(14)].map((_,i)=>{const m=mclone(i);s.add(m);return m});
 s.dust=points(160,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=night?.25:.55;s.add(s.dust);
 s.tick=t=>{s.ray.set(1,t);s.cn.tick(t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-2.6+rnd(i)*3.4+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*2.6+t*.04*(rnd(i+.7)-.4))%2.6+2.6)%2.6;p[i*3+2]=-1.6+rnd(i+.8)*2.2}s.dust.geo.attributes.position.needsUpdate=true};s.post=()=>{};
 s.reset=()=>{s.Mr.re();s.fr.forEach(f=>f.re());[s.Mr,...s.fr].forEach(p=>p.g.visible=false);[s.sh,s.vl,s.cup,...s.mice].forEach(o=>o.visible=false);s.sick.re();s.sick.g.position.set(1.7,.72,.65);s.sick.g.rotation.set(-PI/2+.25,0,0);s.sick.face(0,{open:.4})};return s};
const holdMouse=(s,p,m,t,lift=1.2)=>{p.arms([-.07,lift,.42],[.07,lift,.42]);p.g.updateMatrixWorld(true);const a=hw(p).lerp(hw(p,p.hL),.5);m.visible=true;m.position.copy(a).add(V(0,.04,0));m.rotation.y=p.g.rotation.y+PI;m.scale.setScalar(1.1)};
const wdir=p=>{const d=p.g.getWorldDirection(V());d.y=0;return d.normalize()};

const wpos=o=>{o.updateWorldMatrix(true,true);return o.getWorldPosition(V())};
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
const MICE=P(6,0).s,POI=P(7,1).s,HOLES=P(5,2).s,OPEN=st(12),LINE=P(13,3).s,LAST=P(18,3).s;
// 0 hook: the procession across the cloister, seen from above, then at mouse height
add(0,P(0,1).s-.12,'cl:day',(s,t,u)=>{s.tick(t);proc(s,t,8+t*.9,{gap:.25});const e=E3(u);const[p]=onPath(8+t*.9);look([p.x+lerp(5,3,e),lerp(14,7.5,e),p.z+lerp(9,6,e)],[p.x-.6,0,p.z-.4],40)});
add(P(0,1).s-.12,st(1),'cl:day',(s,t,u)=>{s.tick(t);const d=8+t*.9;proc(s,t,d,{gap:.25});const[p,a]=onPath(d-3.0),[q]=onPath(d-1.0);look([p.x-Math.cos(a)*1.7,.6,p.z+Math.sin(a)*1.7],[q.x,.55,q.z],44)});
// 1 Lima, Peru, the sixteen hundreds: the title over the cloister and the bell tower
add(st(1),st(2),'cl:dawn',(s,t,u)=>{s.tick(t);s.bell.rotation.z=.35*Math.sin((t-st(1))*2.6)*Math.exp(-(t-st(1))*.15);const e=E3(u);look([lerp(4.5,3.5,e),lerp(1.8,2.4,e),lerp(5.5,5,e)],[-5,lerp(8,10.5,e),-14],50)});
// 2 Martin, son of a Spanish nobleman and a freed African woman; at first only a servant
const arc=(s,t)=>{s.at(s.Mr,-1,8.4,PI);s.Mr.face(t,{open:.85,smile:.45,ly:.1})};
add(st(2),P(2,2).s-.12,'cl:day',(s,t,u)=>{s.tick(t);arc(s,t);s.Mr.arms([-.1,1.05,.3],[.1,1.05,.3]);const[c,h]=front(s.Mr,lerp(1.25,1.0,u),lerp(-.3,.3,u),-.1);look(c,[h[0],h[1]-.12,h[2]],36)});
add(P(2,2).s-.12,st(3),'cl:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,1.0,9.35,PI);s.Mr.hd.rotation.x=.3;s.Mr.arms([-.1,.95,.3],[.1,.95,.3]);s.Mr.face(t,{open:.5,ly:-.5});
 [0,1].forEach(i=>{const p=s.fr[i+1],x=lerp(-2.0,3.4,u)-i*1.2;s.at(p,x,8.1,PI/2,walk(p,t+i,4.4,.18));p.step(t+i,4.4,.14);p.face(t,{open:.8,ly:.1,lx:.2})});look([.6,1.7,3.6],[.6,1.4,8.6],52)});
// 3 he swept, cut hair, nursed the sick; at last they made him a brother
add(st(3),P(3,1).s-.12,'cl:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,lerp(2,1,u),8.4,-PI/2+.3);sweep(s.Mr,t);s.Mr.face(t,{open:.7,ly:-.5,smile:.3});s.dust.visible=true;const p=s.dust.p;for(let i=0;i<140;i++){p[i*3]=lerp(2,1,u)-.6+rnd(i)*.6;p[i*3+1]=.05+rnd(i+.3)*.6*((t*.5+rnd(i))%1);p[i*3+2]=8.2+(rnd(i+.6)-.5)*.8}s.dust.geo.attributes.position.needsUpdate=true;look([lerp(-2.2,-2.6,u),1.3,9.4],[1.5,.7,8.4],40)});
add(P(3,1).s-.12,P(3,2).s-.12,'cl:day',(s,t,u)=>{s.tick(t);const f=s.fr[3];s.at(f,0,8.4,0);s.stool.visible=true;s.stool.position.set(0,0,8.4);sit(f,.6);f.face(t,{open:.3,smile:.6});f.arms([-.15,.8,.35],[.15,.8,.35]);
 s.at(s.Mr,-.55,8.0,PI*.75);const c=Math.sin(t*14);s.Mr.arms([-.2,1.48,.36],[.15,1.6,.3]);s.Mr.face(t,{open:.75,ly:-.4,smile:.4});s.sc.visible=true;s.sc.position.copy(hw(s.Mr)).add(V(0,.04,0));s.sc.rotation.set(0,0,.2*c);look([-1.0,1.7,4.6],[-.2,1.2,8.2],42)});
add(P(3,2).s-.12,P(3,3).s-.12,'rm:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,2.75,-.6,-PI/2-.25);s.Mr.arms([-.1,1.25,.42],[.25,1.0,.3]);s.cup.visible=true;s.cup.position.copy(hw(s.Mr)).add(V(0,.02,0));s.Mr.face(t,{open:.8,ly:-.3,smile:.4});s.sick.face(t,{open:.6,ly:.3,smile:.2});look([lerp(.1,.3,u),1.8,1.3],[2.2,1.2,-.6],40)});
add(P(3,3).s-.12,st(4),'cl:gold',(s,t,u)=>{s.tick(t);s.at(s.Mr,0,8.2,PI);s.Mr.arms([-.06,1.25,.36],[.06,1.25,.36]);s.Mr.face(t,{open:.7,ly:.2,smile:.6});const R_=[[-1.3,8.7,0],[1.3,8.7,0],[-2.1,7.7,0],[2.1,7.7,0]];s.fr.forEach((f,i)=>{const[x,z,r]=R_[i];s.at(f,x,z,0);f.g.rotation.y=ryTo(x,z,0,8.2);f.face(t,{open:.85,smile:.6})});s.fr[0].arms([-.3,1.35,.45],[.3,1.35,.45]);
 s.bell.rotation.z=.3*Math.sin(t*2.6);const e=E3(u);look([lerp(.4,1.2,e),lerp(1.8,3.6,e),lerp(4.6,3.2,e)],[0,lerp(1.5,1.8,e),8],40)});
// 4 he kept the linen room: shirts and sheets for the sick
add(st(4),st(5),'rm:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.3,.05,0);const w=Math.sin(t*2.4);s.Mr.arms([-.28,1.05+.08*w,.5],[.28,1.05-.08*w,.5]);s.Mr.face(t,{open:.7,ly:-.5,smile:.4});const e=E3(u);look([lerp(.9,.3,e),1.75,lerp(2.9,2.6,e)],[-.3,1.25,-.4],42)});
// 5 one morning, every sheet he unfolded was full of holes
const unf=(s,t,k,up=0)=>{s.at(s.Mr,0,-1.0,0);const y=lerp(1.3,1.95,up);s.Mr.arms([-.5,y,.42],[.5,y,.42]);s.Mr.g.updateMatrixWorld(true);const a=hw(s.Mr).lerp(hw(s.Mr,s.Mr.hL),.5);s.sh.visible=true;s.sh.scale.set(1,lerp(.12,1,k),1);s.sh.position.set(a.x,a.y+.04-.85*lerp(.12,1,k),a.z+.05);s.sh.rotation.set(0,0,0)};
add(st(5),HOLES-.12,'rm:day',(s,t,u)=>{s.tick(t);const k=ss(P(5,1).s,P(5,1).e,t);unf(s,t,k);s.Mr.face(t,{open:.8,smile:.4*(1-k),ly:-.3});look([.9,1.55,2.0],[0,1.2,-.8],40)});
add(HOLES-.12,st(6),'rm:day',(s,t,u)=>{s.tick(t);unf(s,t,1,ss(0,.3,u));s.Mr.face(t,{open:1,fear:.7,mouth:.35});const e=E3(u);look([.15,1.75,lerp(1.1,.7,e)],[0,1.65,-.8],lerp(40,34,e))});
// 6 mice, dozens of them, chewing the cloth for the sick
const shelfMice=(s,t,n,k=1)=>{for(let i=0;i<n;i++){const m=s.mice[i],sl=1+(i%4),x=.3-2.4+((i*1.7)%5.2);const pop=ss(MICE+i*.12,MICE+i*.12+.35,t)*k;m.visible=pop>.01;m.position.set(x+.15*Math.sin(t*.8+i)*(i%2),.38+sl*.6+.17,-3.1+.4*pop);m.rotation.y=(i%3-1)*.6+.3*Math.sin(t*.7+i);mpose(m,t,{sp:i%3==0?1:0,up:i%4==1?.6:0,sniff:1.5},i)}};
add(st(6),P(6,1).s-.12,'rm:day',(s,t,u)=>{s.tick(t);const m=s.mice[0];m.visible=true;const pop=ss(MICE-.1,MICE+.3,t);m.position.set(-.85,.38+1.2+.17+.12*pop,-3.08+.25*pop);m.rotation.y=.3;mpose(m,t,{up:.15,sniff:2},0);m.hd.rotation.y=.3*Math.sin(t*3);look([-.6,1.98,-2.1],[-.85,1.8,-3.0],32)});
add(P(6,1).s-.12,st(7),'rm:day',(s,t,u)=>{s.tick(t);shelfMice(s,t,14);const e=E3(u);look([lerp(.4,0,e),lerp(2.0,1.8,e),lerp(-1.2,-1.6,e)],[-.1,1.6,-3],46)});
// 7 the head nurse: poison, put it down tonight
const fern=(s,t,x,z,r)=>{const f=s.fr[0];s.at(f,x,z,r);return f};
add(st(7),POI-.12,'rm:day',(s,t,u)=>{s.tick(t);const f=fern(s,t,lerp(3.0,1.6,E3(clamp(u*1.4))),1.4,-PI/2-.5);f.arms([-.42,1.0,-.05],[.42,1.0,-.05]);f.step(t,u<.7?4.4:0,.14);f.face(t,{open:.8,stern:.6,mouth:talk(t,P(7,0).s,P(7,0).e)});s.at(s.Mr,-.2,-.4,PI/4);s.Mr.face(t,{open:.85,lx:.4});look([-1.6,1.7,2.6],[1.6,1.6,1.2],40)});
add(POI-.12,st(8),'rm:day',(s,t,u)=>{s.tick(t);const f=fern(s,t,1.6,1.4,-PI/2-.5);const k=ss(POI-.1,POI+.3,t);f.arms([-.36,lerp(1.0,1.7,k),.4],[.3,1.0,.2]);s.vl.visible=true;s.vl.position.copy(hw(f)).add(V(0,.03,0));f.face(t,{open:.8,stern:.8,mouth:talk(t,P(7,1).s,P(7,2).e),ly:.1});const[c,h]=front(f,lerp(1.15,1.0,u),.35,-.05);look(c,[h[0]-.05,h[1]-.1,h[2]],38)});
// 8 but Martin shook his head: the poor little things, they only want to live
add(st(8),P(8,1).s-.12,'rm:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.2,-.4,PI/2-.7);s.Mr.hd.rotation.y=.35*Math.sin((t-st(8))*5)*ss(st(8),st(8)+.3,t)*(1-ss(P(8,0).e-.2,P(8,0).e+.2,t));s.Mr.face(t,{open:.8,smile:.25,ly:-.1});s.Mr.arms([-.12,1.0,.3],[.12,1.0,.3]);const[c,h]=front(s.Mr,1.05,-.3,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(P(8,1).s-.12,st(9),'rm:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.6,-.9,.71);kneel(s.Mr,.55);s.Mr.hd.rotation.x=.45;s.Mr.arms([-.12,.8,.45],[.2,.7,.25]);s.Mr.face(t,{open:.7,ly:-.6,smile:.6,mouth:talk(t,P(8,1).s,P(8,2).e,.1)});const m=s.mice[0];m.visible=true;m.position.set(-.2,0,-.45);m.rotation.y=ryTo(-.2,-.45,-.6,-.9);mpose(m,t,{up:.5,sniff:2},0);look([1.2,.85,-.05],[-.4,.5,-.75],40)});
// 9 that night he caught one mouse in his hands
add(st(9),st(10),'rm:night',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.9,-1.2,PI/4);const k=ss(P(9,1).s,P(9,1).s+.9,t);s.Mr.g.position.y=-.55*(1-k);s.Mr.hd.rotation.x=.4;const m=s.mice[0];
 if(k<.05){s.Mr.arms([-.1,.75,.5],[.1,.75,.5]);m.visible=true;m.position.set(-.6,0,-.85);m.rotation.y=-PI*.75;mpose(m,t,{sniff:2},0)}else holdMouse(s,s.Mr,m,t,lerp(.8,1.15,k));s.Mr.face(t,{open:.8,ly:-.6,smile:.5});look([lerp(.9,.7,u),1.45,lerp(.9,.7,u)],[-.8,1.15,-1.1],42)});
// 10-11 'little brother'... the far end of the garden, every day food
const talkM=(s,t,a,b)=>{s.at(s.Mr,-.9,-1.2,PI/4);s.Mr.hd.rotation.x=.3;const m=s.mice[0];holdMouse(s,s.Mr,m,t,1.32);mpose(m,t,{up:.35,sniff:.5,look:.5+.15*Math.sin(t*1.3)},0);m.rotation.y=PI/4-PI/2;s.Mr.face(t,{open:.8,ly:-.45,smile:.5,mouth:talk(t,a,b,.1)});return m};
add(st(10),st(11),'rm:night',(s,t,u)=>{s.tick(t);talkM(s,t,P(10,0).s,P(10,1).e);const[c,h]=front(s.Mr,lerp(.95,.8,u),-.15,-.15);look(c,[h[0],h[1]-.2,h[2]],34)});
add(st(11),P(11,2).s-.12,'rm:night',(s,t,u)=>{s.tick(t);const m=talkM(s,t,P(11,0).s,P(11,1).e);m.rotation.y=PI/4;m.hd.rotation.set(.35+.06*Math.sin(t*6),0,0);s.Mr.g.updateMatrixWorld(true);const q=wpos(m),d=wdir(s.Mr);look([q.x+d.x*.62,q.y+.16,q.z+d.z*.62],[q.x,q.y+.1,q.z],38)});
add(P(11,2).s-.12,st(12),'rm:night',(s,t,u)=>{s.tick(t);talkM(s,t,P(11,2).s,P(11,3).e);s.Mr.arms([-.07,1.32,.42],[.4,1.6,-.05]);const m=s.mice[0];holdMouse(s,s.Mr,m,t,1.32);s.Mr.arms([-.07,1.32,.42],[-.4,1.55,.45]);m.position.copy(hw(s.Mr)).add(V(0,.05,0));s.Mr.face(t,{open:.8,lx:-.6,ly:0,smile:.6,mouth:talk(t,P(11,2).s,P(11,3).e,.1)});look([.6,1.7,.4],[-1.3,1.6,-1.4],42)});
// 12 he opened his hands; the mouse ran off into the dark
add(st(12),P(12,1).s-.12,'rm:night',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.9,-1.2,PI/4);kneel(s.Mr,.55);s.Mr.hd.rotation.x=.5;const k=ss(OPEN+.2,OPEN+.9,t);s.Mr.arms([-.07-.12*k,.62,.45],[.07+.12*k,.62,.45]);s.Mr.g.updateMatrixWorld(true);const a=hw(s.Mr).lerp(hw(s.Mr,s.Mr.hL),.5);const m=s.mice[0];m.visible=true;m.position.set(a.x,Math.max(0,a.y-.05),a.z);m.rotation.y=PI/4;mpose(m,t,{up:.3*(1-k),sniff:1.5},0);s.Mr.face(t,{open:.8,ly:-.6,smile:.6});look([.5,1.05,.8],[-.6,.55,-.85],40)});
add(P(12,1).s-.12,st(13),'rm:night',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.9,-1.2,PI/4);kneel(s.Mr,.55);s.Mr.arms([-.2,.62,.45],[.2,.62,.45]);s.Mr.face(t,{open:.8,ly:-.4,lx:-.5,smile:.6});const m=s.mice[0];m.visible=true;const k=clamp(u*1.25);const a=V(-.75,0,-1.0),b=V(-2.9,0,-3.35);m.position.copy(a.clone().lerp(b,E3(k)));m.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);m.visible=k<.98;mpose(m,t,{sp:1},0);const mp=a.clone().lerp(b,E3(Math.min(k,.8)));look([mp.x+.75,.32,mp.z+.85],[mp.x-.35,.1,mp.z-.45],44)});
// 13 next morning the friars saw them coming, out of the walls, a long grey line
const mob=(s,t)=>{const R_=[[-5.8,7.9],[-4.6,8.1],[-5.2,7.0]];[0,1,2].forEach((j,i)=>{const f=s.fr[j];const[x,z]=R_[i];s.at(f,x,z,ryTo(x,z,-7,1));f.face(t+i,{open:1,awe:.9,fear:.25,mouth:.35});f.arms([-.3,1.1+.1*i,.4],[.3,1.1,.4])})};
add(st(13),P(13,2).s-.12,'cl:dawn',(s,t,u)=>{s.tick(t);mob(s,t);const e=E3(u);look([lerp(-6.9,-6.6,e),1.6,lerp(5.4,5.8,e)],[-5.3,1.55,7.9],40)});
add(P(13,2).s-.12,st(14),'cl:dawn',(s,t,u)=>{s.tick(t);const d0=(t-P(13,2).s+.2)*SPD;for(let i=0;i<30;i++){const m=s.mice[i],dd=d0-i*.3;if(dd<0)continue;const[q,b]=onPath(dd*.6);m.visible=true;m.position.set(q.x,0,q.z+.12*Math.sin(i*1.9));m.rotation.y=b;mpose(m,t,{sp:1},i)}look([-4.6,.7,2.6],[-6.6,.2,.4],42)});
// 14 marching across the cloister behind a brother with a broom, to the garden corner
const D14=t=>2+(t-st(14))*SPD*1.3;
add(st(14),P(14,1).s-.12,'cl:day',(s,t,u)=>{s.tick(t);proc(s,t,D14(t),{});mob(s,t);const e=E3(u);const[pp]=onPath(D14(t)-2.5);look([pp.x+3,lerp(13,10,e),pp.z+9],[pp.x,0,pp.z],40)});
add(P(14,1).s-.12,st(15),'cl:day',(s,t,u)=>{s.tick(t);const d=lerp(PL-7,PL-.6,ss(0,.8,u));proc(s,t,d,{stop:u>.8});const[pp]=onPath(d-1.5);look([lerp(.6,1.0,u),1.8,lerp(-6.0,-5.8,u)],[lerp(pp.x,4.6,.5),.5,lerp(pp.z,-4.0,.5)],46)});
// 15 Martin kept his promise; every day, a meal for the mice
const corner=(s,t,n=26,k=1)=>{s.bowl.visible=true;s.bowl.position.set(5.0,0,-4.8);for(let i=0;i<n;i++){const m=s.mice[i],a=i/n*PI*2+.3*rnd(i),r=.38+.42*rnd(i+.5)+.25*(i%3);m.visible=true;const kk=ss(i*.04,.4+i*.04,k);m.position.set(5.0+Math.cos(a)*lerp(1.6,r,kk),0,-4.8+Math.sin(a)*lerp(1.6,r,kk));m.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));mpose(m,t,{sp:kk<1?1:0,up:i%5==0?.5:0,sniff:1.5},i)}};
add(st(15),P(15,1).s-.12,'cl:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,4.3,-4.1,ryTo(4.3,-4.1,5,-4.8));kneel(s.Mr,.5);s.Mr.hd.rotation.x=.45;s.Mr.arms([-.1,.75,.5],[.1,.75,.5]);s.Mr.face(t,{open:.8,ly:-.6,smile:.7});corner(s,t,26,u);look([lerp(6.7,6.5,u),1.7,lerp(-2.5,-2.8,u)],[4.6,.4,-4.6],42)});
add(P(15,1).s-.12,st(16),'cl:gold',(s,t,u)=>{s.tick(t);const x=lerp(1.5,4.2,u),z=lerp(-1.2,-3.9,u);s.at(s.Mr,x,z,ryTo(x,z,5,-4.8),walk(s.Mr,t,4.4,0));s.Mr.step(t,4.4,.14);s.Mr.arms([-.36,.85,.12],[.3,.9,.12]);s.bk.visible=true;s.bk.position.copy(hw(s.Mr)).add(V(0,-.25,0));s.Mr.face(t,{open:.85,smile:.6});
 for(let i=0;i<16;i++){const m=s.mice[i],a=i/16*PI*2;const k=ss(.2+i*.02,.7+i*.02,u);m.visible=true;const tx=x+Math.cos(a)*.7,tz=z+Math.sin(a)*.7;m.position.set(lerp(5+Math.cos(a)*.6,tx,k),0,lerp(-4.8+Math.sin(a)*.6,tz,k));m.rotation.y=Math.atan2(tx-5,tz+4.8);mpose(m,t,{sp:k>0&&k<1?1:0,up:k>=1?.7:0},i)}
 look([5.5,1.6,-5.3],[x,.9,z],42)});
// 16 and the story says, not one came back to his linen room
add(st(16),st(17),'rm:day',(s,t,u)=>{s.tick(t);s.at(s.Mr,-.3,.05,0);const w=Math.sin(t*2.4);s.Mr.arms([-.28,1.05+.08*w,.5],[.28,1.05-.08*w,.5]);s.Mr.face(t,{open:.75,ly:-.4,smile:.6});const e=E3(u);look([lerp(.2,1.4,e),lerp(1.6,2.3,e),lerp(2.0,3.6,e)],[-.3,1.2,-.8],lerp(38,48,e))});
// 17 a story his brothers told; he died in Lima in 1639; a saint in 1962
add(st(17),st(18),'cl:dusk',(s,t,u)=>{s.tick(t);s.at(s.Mr,-1.5,8.2,PI);s.Mr.arms([-.06,1.25,.36],[.06,1.25,.36]);s.Mr.face(t,{open:.6,ly:.3,smile:.4});const e=E3(u);look([4,lerp(1.8,3.5,e),lerp(4,6,e)],[-4,lerp(3,11,e),-12],48)});
// 18 Martin of Charity: room in it even for a mouse
add(st(18),vo.total,'cl:gold',(s,t,u)=>{s.tick(t);s.stool.visible=true;s.stool.position.set(4.4,0,-4.4);s.at(s.Mr,4.4,-4.4,ryTo(4.4,-4.4,2,-2));sit(s.Mr,.55);const m=s.mice[30];s.Mr.hd.rotation.x=.25;holdMouse(s,s.Mr,m,t,1.2);mpose(m,t,{up:.3,sniff:1,look:-.3},3);m.rotation.y=s.Mr.g.rotation.y;
 s.Mr.face(t,{open:.85,ly:-.4,smile:.75});s.bowl.visible=true;s.bowl.position.set(3.7,0,-3.6);for(let i=0;i<14;i++){const mm=s.mice[i],a=i/14*PI*2;mm.visible=true;mm.position.set(4.0+Math.cos(a)*(.5+.4*rnd(i)),0,-3.9+Math.sin(a)*(.5+.4*rnd(i)));mm.rotation.y=a*1.3;mpose(mm,t,{up:i%4==0?.6:0},i)}
 const e=E3(clamp(u*1.15));const[c,h]=front(s.Mr,lerp(1.2,1.5,ss(0,.3,u)),.2,-.1);const far=[2.5,4.5,3];look([lerp(c[0],far[0],ss(.45,1,u)),lerp(c[1],far[1],ss(.45,1,u)),lerp(c[2],far[2],ss(.45,1,u))],[lerp(h[0],-5,ss(.5,1,u)),lerp(h[1]-.25,11,ss(.5,1,u)),lerp(h[2],-14,ss(.5,1,u))],lerp(38,46,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(HOLES|POISON|MICE|CHEWING|HUNDREDS)$/,GOLD=/^(MARTIN|PORRES|LIMA|PERU|ROSARY|BROTHER|BROOM|CHARITY|SAINT|GARDEN|FOOD|PROMISE|LINEN|SICK|MOUSE|LIVE|HANDS|FAMILY|1639|1962)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(4,10,18,.2)');g.addColorStop(1,'rgba(4,10,18,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[MICE,POI,HOLES,OPEN,LINE,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'cl:day':.95,'cl:dawn':1.0,'cl:gold':.95,'cl:dusk':1.4,'rm:day':1.0,'rm:night':1.5};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.24;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[HOLES,.12]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,235,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE FRIAR',-230,110,'#fff','rgba(255,255,255,.5)','8px');ln('AND THE MICE',-100,116,'#ffc93a','rgba(255,200,80,.8)','6px');ln('SAINT MARTIN DE PORRES',15,50,'#fff','rgba(255,255,255,.5)','5px');ln('LIMA · 17TH CENTURY',95,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,3).e+1.0,P(18,3).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;