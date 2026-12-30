// Saint Telemachus, the monk in the arena (Theodoret, Ecclesiastical History V.26): lit 3D cartoon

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
const feetOf=(p,shoe='#4a2a1a',skin='#e0b090')=>{const mk=m=>[-1,1].map(s=>{const f=sph(.085,m,[s*.13,.05,.24],[.8,.62,1.5]);p.g.add(f);return f});p.sho=mk(M({color:shoe}));p.bare=mk(M({color:skin}));p.bare.forEach((f,i)=>{for(let k=0;k<4;k++)f.add(sph(.02,M({color:skin}),[(k-1.5)*.036,-.01,.085-(Math.abs(k-1.2)*.006)],[1,1.3,.7]))});p.barefoot=b=>{p.sho.forEach(f=>f.visible=!b);p.bare.forEach(f=>f.visible=b)};p.barefoot(false);
 p.step=(t,sp=5,a=.16)=>{[0,1].forEach(i=>{const w=Math.sin(t*sp+i*PI);[p.sho[i],p.bare[i]].forEach(f=>{f.position.z=.2+a*w;f.position.y=.05+a*.55*Math.max(0,Math.cos(t*sp+i*PI))})})}};
const talk=(t,a,b,k=.14)=>t>a&&t<b?k+.16*Math.abs(Math.sin(t*9)):.08;
const E3=x=>x*x*(3-2*x);
const tileT=(rx=8,ry=8)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a3420';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=0;i<8;i++){const k=r*8+i;x.fillStyle=['#b4582e','#a44e2a','#c0663a','#9a4a28'][(rnd(k)*4)|0];x.fillRect(i*64+2,r*64+2,60,60);x.fillStyle='rgba(255,220,180,.12)';x.fillRect(i*64+6,r*64+6,30,10)}for(let i=0;i<700;i++){x.fillStyle=`rgba(0,0,0,${rnd(i)*.15})`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const paveT=(rx=10,ry=10)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a6258';x.fillRect(0,0,w,h);for(let r=0;r<10;r++){let a=-(r%2)*25;while(a<w){const l=40+rnd(r*17+a)*40;x.fillStyle=['#b8ab96','#a89a86','#c4b8a2','#9c907e'][(rnd(a+r*3)*4)|0];x.beginPath();x.roundRect(a+2,r*51.2+2,l-4,47,7);x.fill();a+=l}}for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.1)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
function blotP(x,w,h,cols){for(let i=0;i<260;i++){x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.3)*h,10+rnd(i+.5)*50,6+rnd(i+.7)*20,rnd(i+.9)*3,0,7);x.fill()}}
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
 if(mode=='night'||mode=='rn'){stars(s.dome);const mn=glow('rgba(230,236,255,1)',10);const d=V(...SKY[mode].sd).normalize().multiplyScalar(120);mn.position.copy(d);s.dome.add(mn);const m2=mesh(new T.CircleGeometry(2.4,40),new T.MeshBasicMaterial({color:'#f4f6ff',fog:false}),d.toArray());m2.lookAt(0,0,0);s.dome.add(m2)}
 else{const d=V(...SKY[mode].sd).normalize().multiplyScalar(120);const g=glow(mode=='day'?'rgba(255,250,230,1)':'rgba(255,200,120,1)',mode=='day'?16:30);g.position.copy(d);s.dome.add(g)}
 s.add(new T.HemisphereLight(...f.hemi));const d=SKY[mode].sd;s.sun=dirL(s,[d[0]*40,Math.max(d[1],.25)*40,d[2]*40],f.sun[1],f.sun[0],r,[0,0,0]);s.sun.shadow.camera.far=120;
 s.fl=new T.DirectionalLight(mode=='night'||mode=='rn'?'#8aa0ff':'#fff0e0',mode=='night'||mode=='rn'?.35:.45);s.add(s.fl,s.fl.target);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 s.tick=t=>{s.sky.tick(t)};s.post=t=>{s.dome.position.copy(cam.position)}}
const wdir=p=>{const d=p.g.getWorldDirection(V());d.y=0;return d.normalize()};
const wpos=o=>{o.updateWorldMatrix(true,true);return o.getWorldPosition(V())};
const S={};
const hood=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});const h=mesh(new T.SphereGeometry(.3,24,14,0,PI*2,0,PI*.62),m,[0,.02,-.04],[-.55,0,0],[1.05,1.05,1.05]);p.hd.add(h);p.g.add(mesh(new T.CylinderGeometry(.22,.4,.5,24,1,true),m,[0,1.36,-.01],[0,0,0],[1,1,.85]));return h};
function tree(seed){const w=M({map:TX.wood('#3a2c24',1)}),g=G(cyl(.12,.2,3.2,w,[0,1.6,0]));for(let i=0;i<7;i++){const a=rnd(seed+i)*PI*2,y=1.6+rnd(seed+i+.5)*1.5,l=.9+rnd(seed+i+.7)*.8;const b=cyl(.03,.06,l,w,[Math.cos(a)*l*.35,y+l*.3,Math.sin(a)*l*.35],[Math.sin(a)*.9,0,-Math.cos(a)*.9]);g.add(b)}return ink(g)}
const brickT=(c='#b8613a',rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle='#d8c8a8';x.fillRect(0,0,w,h);for(let r=0;r<32;r++){let a=-(r%2)*16;while(a<w){x.fillStyle=c;x.globalAlpha=.7+rnd(r*31+a)*.3;x.fillRect(a+1,r*16+1,30,14);a+=32}}x.globalAlpha=1;blotP(x,w,h,['rgba(255,230,190,.08)','rgba(60,30,10,.08)'])},rx,ry);
const plasterT=(c,rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,245,220,.15)','rgba(90,60,30,.1)']);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,h-20,w,20)},rx,ry);
const habitT=c=>TX.cloth(c,6,6,(x,w,h)=>{x.fillStyle='rgba(0,0,0,.13)';for(let i=0;i<8;i++)x.fillRect(i*32+rnd(i)*10,0,6,h)});
const archShape=(w,H,spring,r)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,H);s.lineTo(w/2,H);s.lineTo(w/2,0);s.lineTo(r,0);s.lineTo(r,spring);s.absarc(0,spring,r,0,PI,false);s.lineTo(-r,0);s.closePath();return s};
const roofP=(w,h,d,m)=>{const s=new T.Shape([[-w/2,0],[w/2,0],[0,h]].map(p=>new T.Vector2(...p)));return mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m,[0,0,-d/2])};
const pyr=(w,h,m)=>mesh(new T.ConeGeometry(w*.71,h,4,1),m,[0,h/2,0],[0,PI/4,0]);
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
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
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const FIGHT=[];
const CLASH=t=>{const k=Math.round((t*3.1-PI/2)/PI);return(k*PI+PI/2)/3.1};
// world point at angle a on the ellipse of circle-space radius r
const ep=(a,r,y=0)=>[Math.sin(a)*r*KX,y,Math.cos(a)*r];
// gladiator pose: sw 0 guard, .5 sword high, 1 cut forward
const GUARD=[-.32,1.2,.42],HIGH=[-.18,1.9,.3],CUT=[-.06,1.42,.88];
function gpose(p,s,x,z,ry,t,o={}){const{sw=0,sp=0,amp=0,face={},shield=1,down=0}=o;s.at(p,x,z,ry);p.vis(true);const a=ss(0,.5,sw),b=ss(.5,1,sw);const h=down?[-.38,.92,.28]:[0,1,2].map(i=>lerp(lerp(GUARD[i],HIGH[i],a),CUT[i],b));p.arms(h,shield?[.3,1.12,.5]:[.3,.82,.12]);p.g.updateMatrixWorld(true);const hh=hw(p,p.hR),sh=p.g.localToWorld(V(-.25,1.4,0));const d=hh.clone().sub(sh).normalize();if(!down)d.y+=.9;else d.add(V(0,0,0).addScaledVector(wdir(p),.5));p.hold(d);p.shield.visible=!!shield;p.stance(t,sp,amp);p.face(t,{open:.8,stern:.7,...face})}
const fight=(s,t,k=1)=>{const th=.35*Math.sin(t*.45),c=Math.cos(th),n=Math.sin(th);const d=1.25+.15*Math.sin(t*1.1);const ph=t*3.1;const s1=.5+.5*Math.sin(ph),s2=.5+.5*Math.sin(ph+PI);
 gpose(s.g1,s,FC[0]-c*d,FC[2]-n*d,Math.atan2(c,n),t,{sw:s1*k,sp:3,amp:.06,face:{stern:.8,mouth:.12+.2*s1}});gpose(s.g2,s,FC[0]+c*d,FC[2]+n*d,Math.atan2(-c,-n),t,{sw:s2*k,sp:3,amp:.06,face:{stern:.9,mouth:.12+.2*s2}});
 const fr=((ph-PI/2)/PI)%1,on=k>.5&&(fr<.12||fr>.94);if(on){const a=s.g1.sword.localToWorld(V(0,.7,0)),b=s.g2.sword.localToWorld(V(0,.7,0));const m=a.lerp(b,.5);s.spark.forEach((g,i)=>{g.visible=true;g.position.copy(m);g.material.opacity=1-clamp(Math.min(fr,1-fr)*8);g.scale.setScalar((i?.7:1.4)*(1+Math.sin(t*60)*.2))})}};
const sitT=(s,dy=0)=>s.cseat(s.T,TR,TA,dy);
const CZ=[[6,-.07],[6,-.035],[6,.035],[6,.07],[5,-.07],[7,-.07],[5,.075],[7,-.04],[7,.07]];
const sitCZ=(s,t,o={})=>{const{cheer=0,anger=0,still=0,stand=0}=o;s.cz.forEach((p,i)=>{const[k,da]=CZ[i];const up=stand*(i%3!=2?1:0);s.cseat(p,k,TA+da,up*.55);const w=Math.sin(t*(5+i)+i);if(anger&&(i%2==0||stand)){p.arms([-.2,1.35+.15*w,.75],[.3,.95,.3]);p.face(t+i,{open:.9,stern:1,mouth:.3+.2*Math.abs(w),ly:-.3})}else if(cheer&&i%3!=1){p.arms([-.35,1.9+.15*w,.25],[.35,1.85-.15*w,.25]);p.face(t+i,{open:1,smile:.7,mouth:.35+.25*Math.abs(w),ly:-.35})}else if(still){p.arms([-.12,1.0,.36],[.12,1.0,.36]);p.face(t+i,{open:1,awe:.6,mouth:.25,ly:-.35})}else p.face(t+i,{open:.85,smile:.3,ly:-.3})})};
const camAt=(p,o)=>{p.g.updateMatrixWorld(true);return p.hd.getWorldPosition(V()).toArray()};
const TS=[FC[0]+1.2,FC[2]+1.4]; // where Telemachus stands, and falls
// T climbing over the parapet and dropping to the sand (u 0..1)
const climb=(s,t,u)=>{const T_=s.T;let r,y,lean=0;if(u<.4){const k=E3(u/.4);r=lerp(15.3,14.2,k);y=lerp(3.9,4.5,k)+.25*Math.sin(PI*k);lean=.3*k}else if(u<.75){const k=(u-.4)/.35;r=lerp(14.2,13.2,k);y=lerp(4.5,0,k*k);lean=.3}else{const k=(u-.75)/.25;r=13.2;y=-.35*Math.sin(PI*Math.min(1,k*1.4))*(1-k);lean=.3*(1-k)}const[x,,z]=ep(TA,r);s.at(T_,x,z,Math.atan2(-x,-z),y);T_.g.rotation.x=lean;T_.arms(u<.75?[-.35,1.55,.45]:[-.45,1.2,.35],u<.75?[.35,1.55,.45]:[.45,1.2,.35]);T_.face(t,{open:1,stern:.5,ly:-.3})};
const RUN0=ep(TA,13.2),RUNP=u=>[lerp(RUN0[0],FC[0],E3(u)),lerp(RUN0[2],FC[2]+.2,E3(u))];
const between=(s,t,o={})=>{const{raise=1,froze=0}=o;s.at(s.T,FC[0],FC[2]+.2,0);s.T.arms([-.78,1.5,.25],[.78,1.5,.25]);s.T.face(t,{open:1,stern:.6,mouth:o.mouth||.1});
 gpose(s.g1,s,FC[0]-1.7,FC[2],PI/2,t,{sw:raise?.5:0,face:{stern:froze?0:.8,awe:froze,open:1,fear:froze*.3}});gpose(s.g2,s,FC[0]+1.7,FC[2],-PI/2,t,{sw:raise?.5:0,face:{stern:froze?0:.9,awe:froze,open:1,fear:froze*.3}})};
const stoneT0=P(13,2).s-.2,stoneT1=P(13,3).s+.6;
const fallen=(s,t)=>{s.at(s.T,TS[0],TS[1],.4,.3);s.T.g.rotation.order='YXZ';s.T.g.rotation.z=PI/2;s.T.arms([-.35,.95,.45],[.35,.8,.3]);s.T.face(t,{open:0})};
const stoneO=()=>[stoneT0,stoneT1];
// 0 hook: the crowd roaring; one small monk climbs down into the arena
add(0,p_(0,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t);const e=E3(u);look([lerp(7,4,e),lerp(13.5,11.5,e),lerp(25,22,e)],[FC[0],lerp(1.5,.8,e),FC[2]-1],lerp(42,38,e))});
add(p_(0,1),st(1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.7}});fight(s,t);climb(s,t,clamp(u*1.1+.05));const w=ep(TA,6.6);const e=E3(u);look([w[0]-1.8,lerp(1.5,1.1,e),w[2]],[RUN0[0]+.2,lerp(3.8,2.6,e),RUN0[2]],50)});
// 1 title: Rome, New Year's Day, 404
add(st(1),st(2),'street:',(s,t,u)=>{const bob=(i)=>walk(s.cz[i],t+i,4,.12);s.cz.forEach((p,i)=>{const x=(i%3-1)*2.2+(rnd(i)-.5),z=lerp(4,-2,u)-Math.floor(i/3)*2.4;s.at(p,x,z,PI,bob(i));p.step(t+i,4,.14);p.face(t+i,{smile:.4})});const e=E3(u);look([lerp(1.5,-.5,e),lerp(2.2,3.4,e),lerp(10,8,e)],[0,lerp(5,9,e),-60],46)});
// 2 the emperors were Christian now; but one old cruelty had never ended
add(st(2),p_(2,1),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,s.THR[0],s.THR[2],0,s.THR[1]-.55+.1);H.arms([-.42,.95,.34],[.42,.95,.34]);H.face(t,{open:.85,ly:.05});const e=E3(u);look([lerp(.6,.3,e),lerp(2.4,2.2,e),lerp(-3,-5.2,e)],[0,lerp(2.6,1.9,e),-10.6],38)});
add(p_(2,1),st(3),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.25}});const g=s.g1;gpose(g,s,-AX+.8,0,PI/2,t,{down:1,face:{stern:1,ly:0}});const e=E3(u);look([-AX+lerp(7,4.6,e),lerp(1.3,1.6,e),lerp(2.2,1.2,e)],[-AX,1.7,0],40)});
// 3 in the arena men still fought each other to the death; while the crowd cheered
add(st(3),p_(3,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t);const a=lerp(-.25,.2,E3(u));look([FC[0]+Math.sin(a)*5.4,lerp(1.1,1.5,u),FC[2]+Math.cos(a)*5.4],[FC[0],1.6,FC[2]],40)});
add(p_(3,2),st(4),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});sitCZ(s,t,{cheer:1});const c=ep(TA,13.0,4.1);const e=E3(u);look([c[0],lerp(5.0,5.6,e),c[2]],[ep(TA,21)[0],lerp(5.6,7.2,e),ep(TA,21)[2]],lerp(46,42,e))});
// 4 emperors had tried to ban it; the crowds would not let it go
add(st(4),p_(4,1),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,.6,-7.6,-.3);H.arms([-.22,1.3,.42],[.22,1.3,.42]);s.scroll.visible=true;s.scroll.position.copy(hw(H,H.hR).lerp(hw(H,H.hL),.5));s.scroll.rotation.set(0,-.3,0);H.face(t,{open:.8,stern:.8,ly:-.4});const[c,h]=front(H,lerp(1.15,1.0,u),.35,-.05);look(c,[h[0],h[1]-.15,h[2]],36)});
add(p_(4,1),st(5),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t);const e=E3(u);look([FC[0]+lerp(-2,1,e),.6,FC[2]+6.5],[FC[0],lerp(5,7,e),-24],lerp(52,48,e))});
// 5 far away in the East lived a monk named Telemachus; he prayed, he fasted, and owned almost nothing
add(st(5),p_(5,1),'desert:dd',(s,t,u)=>{const e=E3(u);look([lerp(6,3.5,e),lerp(3.4,2.4,e),lerp(8,4.5,e)],[-.2,lerp(2.8,2.0,e),-8.5],46)});
add(p_(5,1),p_(5,2),'desert:dd',(s,t,u)=>{const T_=s.T;s.at(T_,-.4,-7.4,.15,s.dune(-.4,-7.4));T_.arms([-.32,.85,.15],[.3,.85,.15]);s.stf.visible=true;holdAt(s.stf,T_,T_.hL,-.3);T_.arms([-.32,.82,.12],[.34,1.05,.3]);holdAt(s.stf,T_,T_.hL,-.3);T_.face(t,{open:.85,smile:.35,ly:.05});const[c,h]=front(T_,lerp(1.5,1.2,u),-.5,-.1);look(c,[h[0],h[1]-.25,h[2]],38)});
add(p_(5,2),p_(5,4),'desert:dd',(s,t,u)=>{const T_=s.T;s.at(T_,1.8,-6.6,PI,s.dune(1.8,-6.6)-.48);T_.hd.rotation.x=.25;pray(T_);T_.face(t,{open:.15});const e=E3(u);look([lerp(4.3,4.1,e),lerp(1.5,1.6,e),lerp(-8.3,-8.5,e)],[1.7,1.0,-6.8],46)});
add(p_(5,4),st(6),'desert:dd',(s,t,u)=>{const T_=s.T;s.at(T_,-2.2,-6.4,.5,s.dune(-2.2,-6.4)-.55);T_.arms([-.3,.9,.35],[.3,.9,.35]);T_.face(t,{open:.7,smile:.35,ly:-.3});const e=E3(u);look([lerp(.8,1.6,e),lerp(1.4,1.9,e),lerp(-2.6,-1.6,e)],[-2.4,.7,-7.0],42)});
// 6 he came west to Rome, a stranger in a plain robe
add(st(6),p_(6,1),'desert:dk',(s,t,u)=>{const T_=s.T;const x=lerp(4,1,u);s.at(T_,x,8,-PI/2,s.dune(x,8)+walk(T_,t,4,.1));T_.step(t,4,.14);s.stf.visible=true;T_.arms([-.3,.85,.1],[.36,1.05,.32]);holdAt(s.stf,T_,T_.hL,-.3);T_.face(t,{open:.8,ly:.1});const e=E3(u);look([x-lerp(3.4,2.6,e),lerp(1.0,1.3,e),8+lerp(3.4,3.0,e)],[x-.5,s.dune(x,8)+1.7,8],42)});
add(p_(6,1),st(7),'street:',(s,t,u)=>{const T_=s.T;const z=lerp(2,0,u);s.at(T_,.6,z,PI,walk(T_,t,3.6,.1));T_.step(t,3.6,.12);T_.face(t,{open:1,awe:.6,ly:.6,lx:.1});s.cz.slice(0,6).forEach((p,i)=>{const x=[-2.4,2.6,-1.4,3.2,-3.4,1.8][i],zz=lerp(1,-2,u)-[0,1.4,2.8,-1.6,3.2,4.4][i];s.at(p,x,zz,PI,walk(p,t+i,4.2,.12));p.step(t+i,4.2,.14);p.face(t+i,{smile:.4})});const[c,h]=front(T_,lerp(2.3,2.0,u),.6,-.3);look(c,[h[0],h[1]+.1,h[2]],46)});
// 7 the whole city was going to the games; so he went with them
add(st(7),p_(7,1),'street:',(s,t,u)=>{s.cz.forEach((p,i)=>{const x=(i%3-1)*2.3+(rnd(i+2)-.5),z=lerp(-4,-10,u)-Math.floor(i/3)*2.2;s.at(p,x,z,PI,walk(p,t+i,4.4,.12));p.step(t+i,4.4,.14);p.face(t+i,{smile:.5})});const T_=s.T;s.at(T_,.4,lerp(-1.5,-7.5,u),PI,walk(T_,t,4.2,.1));T_.step(t,4.2,.12);const e=E3(u);look([lerp(-1,1,e),lerp(2.4,2.9,e),lerp(5.5,3,e)],[0,lerp(5,8,e),-60],44)});
add(p_(7,1),st(8),'street:',(s,t,u)=>{const T_=s.T,z=lerp(-14,-17,u);s.at(T_,-.8,z,PI,walk(T_,t,3.8,.1));T_.step(t,3.8,.12);T_.face(t,{open:.85,ly:.2});[0,1,2,3].forEach(i=>{const p=s.cz[i+3];s.at(p,[1.6,2.8,-2.6,3.2][i],z-[3,5,6.5,8][i],PI,walk(p,t+i,4,.12));p.step(t+i,4,.14);p.face(t+i,{smile:.5})});look([-.3,2.0,z+3.0],[-.8,2.8,z-12],46)});
// 8 he sat high in the stands; and watched two men walk out to kill each other
add(st(8),p_(8,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.3}});sitT(s);s.T.face(t,{open:.85,ly:-.3,lx:-.3});s.T.arms([-.2,.95,.36],[.2,.95,.36]);sitCZ(s,t,{});const[c,h]=front(s.T,lerp(1.9,1.5,u),.3,.05);look(c,[h[0],h[1]-.3,h[2]],40)});
add(p_(8,1),st(9),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.8}});sitT(s);sitCZ(s,t,{cheer:.6});[s.g1,s.g2].forEach((g,i)=>{const x=lerp(-20,-12,u)+i*.2,z=i?-1.2:1.2;gpose(g,s,x,z,PI/2,t,{sw:0,sp:4,amp:.12,face:{stern:.9}})});const h=V(...camAt(s.T)),f=wdir(s.T);look([h.x-f.x*.35,h.y+.8,h.z-f.z*.35],[lerp(-17,-11,u),.8,0],lerp(30,26,u))});
// 9 swords flashed; the crowd roared; and Telemachus stood up
add(st(9),p_(9,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t*1.2);look([FC[0]-.6,1.5,FC[2]+3.8],[FC[0],1.75,FC[2]],44)});
add(p_(9,1),p_(9,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t*1.2);sitT(s);sitCZ(s,t,{cheer:1});const e=E3(u);look([FC[0]-3,lerp(.6,1.2,e),FC[2]-4],[ep(TA,20)[0],lerp(6,7,e),ep(TA,20)[2]],lerp(50,46,e))});
add(p_(9,2),st(10),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});const k=E3(ss(.1,.55,u));sitT(s,.55*k);s.T.arms([-.2,lerp(.95,.8,k),lerp(.36,.15,k)],[.2,lerp(.95,.8,k),lerp(.36,.15,k)]);s.T.face(t,{open:1,stern:.6*k,ly:-.4});sitCZ(s,t,{cheer:1});const[c,h]=front(s.T,1.5,.2,lerp(-.75,-.4,k));look(c,[h[0],h[1]-lerp(.6,.1,k),h[2]],38)});
// 10 he climbed down over the wall, onto the sand; and ran between the swords
add(st(10),p_(10,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.9}});fight(s,t*1.2);climb(s,t,u);const w=ep(TA,7);look([w[0]+1.6,lerp(1.4,1.1,u),w[2]],[RUN0[0],lerp(3.6,2.2,E3(u)),RUN0[2]],50)});
add(p_(10,2),st(11),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.8}});fight(s,t*1.2,1-ss(.85,1,u));const[x,z]=RUNP(u);s.at(s.T,x,z,Math.atan2(FC[0]-RUN0[0],FC[2]-RUN0[2]),walk(s.T,t,9,.4)*1.6);s.T.step(t,9,.3);s.T.face(t,{open:1,stern:.6});const cz=lerp(z-4.5,z-4,u);look([x+lerp(-1.6,-1,u),1.1,cz],[x,1.5,z],44)});
// 11 Stop! In the name of Christ, stop!
add(st(11),p_(11,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.4}});between(s,t,{mouth:talk(t,P(11,0).s,P(11,0).e,.5)});const[c,h]=front(s.T,1.25,.1,-.05);look(c,[h[0],h[1]-.1,h[2]],40)});
add(p_(11,1),p_(11,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.15}});between(s,t,{mouth:talk(t,P(11,1).s,P(11,1).e,.3)});const e=E3(u);look([FC[0]+lerp(.3,.1,e),.55,FC[2]-lerp(3.2,2.8,e)],[FC[0],2.0,FC[2]+.2],50)});
add(p_(11,2),st(12),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:0,still:ss(0,.4,u)}});between(s,t,{mouth:talk(t,P(11,2).s,P(11,2).e,.6)});const[c,h]=front(s.T,lerp(.95,.85,u),-.15,-.02);look(c,[h[0],h[1]-.06,h[2]],38)});
// 12 the two fighters froze; for a moment the whole arena went quiet
add(st(12),p_(12,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{still:1}});between(s,t,{froze:1});const g=s.g2;g.face(t,{open:1,awe:.9,lx:-.4});g.g.updateMatrixWorld(true);const h=g.hd.getWorldPosition(V());look([h.x-lerp(2.6,2.3,u),h.y-.12,h.z+lerp(2.5,2.2,u)],[h.x-.3,h.y-.3,h.z],40)});
add(p_(12,1),st(13),'arena:ad',(s,t,u)=>{s.tick(t,{c:{still:1}});between(s,t,{froze:1,raise:0});const e=E3(u);look([FC[0]+lerp(2,-2,e),lerp(14,16,e),FC[2]+lerp(16,18,e)],[FC[0],0,FC[2]-3],lerp(48,52,e))});
// 13 the crowd turned on him; furious that their show was spoiled; they threw stones; until the peacemaker lay still
add(st(13),p_(13,1),'arena:as',(s,t,u)=>{s.tick(t,{c:{anger:1,stand:1}});sitCZ(s,t,{anger:1,stand:1});const c=ep(TA,13.0,4.4);look([c[0]+.4,lerp(6.6,6.3,u),c[2]],[ep(TA,21)[0],lerp(7.0,7.3,u),ep(TA,21)[2]],44)});
add(p_(13,1),p_(13,2),'arena:as',(s,t,u)=>{s.tick(t,{c:{anger:1,stand:1}});sitCZ(s,t,{anger:1,stand:1});s.at(s.T,TS[0],TS[1],0);s.T.arms([-.5,1.3,.4],[.5,1.3,.4]);s.T.face(t,{open:1,ly:.4});[s.g1,s.g2].forEach((g,i)=>gpose(g,s,FC[0]+(i?3.2:-2.6),FC[2]-3,i?-.9:.9,t,{sw:0,face:{open:1,fear:.5}}));const e=E3(u);look([TS[0]+lerp(2.4,2.0,e),1.3,TS[1]-lerp(4.2,3.6,e)],[TS[0]-.4,lerp(5,6,e),20],50)});
add(p_(13,2),p_(13,3),'arena:as',(s,t,u)=>{s.tick(t,{c:{anger:1,stand:1},stones:stoneO()});s.at(s.T,TS[0],TS[1],0);pray(s.T);s.T.face(t,{open:.35,ly:.2});[s.g1,s.g2].forEach((g,i)=>gpose(g,s,FC[0]+(i?3.2:-3.2),FC[2]-2.2,i?-.6:.6,t,{sw:0,face:{open:1,fear:.6}}));const e=E3(u);look([TS[0]-lerp(1.8,2.4,e),lerp(1.6,1.9,e),TS[1]-lerp(5.5,6.5,e)],[TS[0],2.2,TS[1]+4],46)});
add(p_(13,3),st(14),'arena:as',(s,t,u)=>{s.tick(t,{c:{still:1,stand:1},stones:stoneO(),ray:ss(.2,1,u)});fallen(s,t);[s.g1,s.g2].forEach((g,i)=>gpose(g,s,FC[0]+(i?3.2:-3.2),FC[2]-2.2,i?-.6:.6,t,{sw:0,shield:0,face:{open:1,awe:.8}}));const e=E3(u);look([TS[0]+lerp(1,0,e),lerp(9,12,e),TS[1]+lerp(6.5,7.5,e)],[TS[0],0,TS[1]-.4],lerp(40,44,e))});
// 14 Honorius heard of it; counted Telemachus among the martyrs; and ended the gladiator fights
add(st(14),p_(14,1),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,s.THR[0],s.THR[2],0,s.THR[1]-.55+.1);H.arms([-.42,.95,.34],[.42,.95,.34]);H.face(t,{open:.9,fear:.2,ly:-.15,mouth:.12});const M_=s.ms;s.at(M_,.9,-8.4,PI-.25,-.48);M_.hd.rotation.x=.3;M_.arms([-.2,1.1,.45],[.2,1.1,.45]);M_.face(t,{open:.6,mouth:talk(t,P(14,0).s+.4,P(14,0).e,.12)});const e=E3(u);look([lerp(2.6,2.2,e),lerp(1.8,1.9,e),lerp(-5.4,-6.2,e)],[0,1.5,-9.6],40)});
add(p_(14,1),p_(14,2),'arena:ak',(s,t,u)=>{s.tick(t,{ray:1,dropped:1});const T_=s.T;s.at(T_,TS[0],TS[1],.25);pray(T_);T_.halo.visible=true;T_.halo.scale.setScalar(Math.max(.001,E3(ss(.15,.5,u))));T_.face(t,{open:.55,smile:.45,ly:.2});const[c,h]=front(T_,lerp(1.25,1.05,u),.35,-.1);look(c,[h[0],h[1]-.12,h[2]],38)});
add(p_(14,2),st(15),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;const k=E3(ss(0,.35,u));s.at(H,s.THR[0],s.THR[2]+.25*k,0,(s.THR[1]-.55+.1)*(1-k));H.arms([-.3,lerp(.95,1.65,k),lerp(.34,.55,k)],[.42,.95,.34]);H.face(t,{open:.9,stern:.8});const e=E3(u);look([lerp(.4,.2,e),lerp(1.3,1.1,e),lerp(-6.2,-6.8,e)],[0,2.0,-10.4],40)});
// 15 Theodoret wrote this down; historians argue; the Church keeps his feast on the first of January
add(st(15),p_(15,2),'arena:ak',(s,t,u)=>{s.tick(t,{dropped:1,grille:lerp(3,0,ss(.1,.8,u))});const e=E3(u);look([FC[0]-1.2+lerp(0,.8,e),.45,FC[2]+2.6],[-AX,1.6,0],lerp(40,36,e))});
add(p_(15,2),p_(15,3),'arena:ak',(s,t,u)=>{s.tick(t,{dropped:1,grille:0});const e=E3(u);look([lerp(18,10,e),lerp(17,20,e),lerp(16,22,e)],[0,0,0],48)});
add(p_(15,3),st(16),'desert:dd',(s,t,u)=>{const e=E3(u);look([lerp(3.6,3.2,e),lerp(1.0,1.2,e),lerp(-4.4,-5.0,e)],[1.8,lerp(.7,1.0,e),-7.6],40)});
// 16 he carried no sword; he only stepped between two; and Rome put its swords away
add(st(16),p_(16,1),'arena:ak',(s,t,u)=>{s.tick(t,{ray:1,dropped:1});const T_=s.T;s.at(T_,TS[0],TS[1],.25);T_.arms([-.12,1.0,.36],[.12,1.0,.36]);T_.halo.visible=true;T_.face(t,{open:.75,smile:.5,ly:.1});const[c,h]=front(T_,lerp(1.5,1.25,u),-.35,-.15);look(c,[h[0],h[1]-.2,h[2]],38)});
add(p_(16,1),p_(16,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{still:1}});between(s,t,{froze:1});const e=E3(u);look([FC[0]+lerp(-.4,.4,e),1.0,FC[2]+lerp(5.6,5,e)],[FC[0],1.7,FC[2]],44)});
add(p_(16,2),vo.total,'arena:ak',(s,t,u)=>{s.tick(t,{dropped:1,grille:0});const e=E3(clamp(u*1.1));look([FC[0]+lerp(.6,12,e),lerp(.6,22,e),FC[2]+lerp(2.4,28,e)],[FC[0]+lerp(-.2,0,e),lerp(.1,1,e),FC[2]+lerp(-.2,-8,e)],lerp(36,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
sc.forEach((s,i)=>{if(/fight\(s/.test(s.f.toString()))FIGHT.push([s.a,s.b])});

// ======== CAPTIONS + GRADE
const RED=/^(BLOOD|DEATH|KILL|STONES|SWORDS|SWORD|CRUELTY|FURIOUS|ROARED|ROARING|STOP|FLASHED|ARENA|FIGHTS|GLADIATOR)$/,GOLD=/^(TELEMACHUS|CHRIST|ROME|MONK|MARTYRS|PEACEMAKER|CHURCH|EAST|PRAYED|HONORIUS|THEODORET|JANUARY|FEAST|QUIET|CHRISTIAN|BETWEEN|AWAY|FASTED|NEW|YEAR'S)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(16,10,6,.16)');g.addColorStop(1,'rgba(16,10,6,.6)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[stoneT0,stoneT1];window.FIGHT=FIGHT;window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'arena:ad':.92,'arena:as':1.12,'arena:ak':1.05,'street:':.95,'desert:dd':1.05,'desert:dk':1.0,'palace:':1.15};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE MONK',-230,130,'#fff','rgba(255,255,255,.5)','8px');ln('IN THE ARENA',-90,112,'#ff4a5a','rgba(255,60,80,.8)','8px');ln('SAINT TELEMACHUS',30,58,'#ffc93a','rgba(255,200,80,.8)','4px');ln('ROME · NEW YEAR’S DAY · 404',110,38,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,3).e+.8,P(16,3).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
