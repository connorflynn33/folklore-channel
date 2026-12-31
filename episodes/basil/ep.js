// Saint Basil the Great and the prefect Modestus (Gregory Nazianzen, Oration 43): lit 3D cartoon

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

// ======== Saint Basil and the prefect: skies, textures, props
SKY.cw={top:'#1c2448',mid:'#7a7aa0',bot:'#e8c8b8',cd:'#5a5a78',cl:'#d8c8d0',sun:'#ffb888',sd:[-.8,.14,-.45],cov:.7,brk:.6,speed:.25};   // winter dusk over Caesarea
LT.cw={sun:['#ffb890',1.5],hemi:['#9aa8d8','#4a4058',1.15],fog:['#9a9ab8',.011]};
SKY.vd={top:'#3a5a98',mid:'#d8b0b8',bot:'#ffe4c8',cd:'#b898a8',cl:'#ffe8e0',sun:'#ffd0a0',sd:[.75,.2,-.55],cov:.4,brk:.9,speed:.25};    // winter dawn in the valley
LT.vd={sun:['#ffd4a8',2.4],hemi:['#b8c4e8','#7a6050',1.1],fog:['#e8d4cc',.009]};
SKY.cn={top:'#060a1e',mid:'#1a2448',bot:'#3a4868',cd:'#101830',cl:'#3a4a6a',sun:'#a8b8ff',sd:[-.5,.6,.5],cov:.35,brk:.2,speed:.15};
LT.cn={sun:['#9ab0ff',.9],hemi:['#4a5a98','#141626',.85],fog:['#141c34',.016]};
const marbleT=(c='#ece6da',rx=4,ry=4,v='rgba(120,110,100,.35)')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.12)','rgba(140,120,100,.06)']);for(let i=0;i<14;i++){x.strokeStyle=v;x.lineWidth=1+rnd(i)*2.5;x.beginPath();let a=rnd(i+.2)*w,b=0;x.moveTo(a,b);while(b<h){a+=(rnd(a+b)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}},rx,ry);
const tuffT=(c='#e4cca8',rx=2,ry=4)=>tex(256,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<34;i++){x.fillStyle=['rgba(200,140,90,.18)','rgba(255,245,230,.2)','rgba(150,110,80,.14)'][i%3];x.fillRect(0,i*15+rnd(i)*6,w,4+rnd(i+.3)*8)}blotP(x,w,h,['rgba(255,250,240,.06)','rgba(90,60,40,.06)'])},rx,ry);
const fire=(s,pos,sz=1,li=0)=>{const g=G();g.position.set(...pos);const f1=glow('rgba(255,170,70,1)',.9*sz),f2=glow('rgba(255,230,160,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ff9a50',li,12*sz,1.7);l.position.y=.3*sz;g.add(l)}g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k);f2.scale.set(.45*sz*k,.6*sz*k,1);if(l)l.intensity=li*k};g.set=o=>{f1.material.opacity=o;f2.material.opacity=o;if(l)l.intensity=li*o};s.add(g);return g};
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
const bronze=M({color:'#c8903e',metalness:.7,roughness:.32});
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
// ======== people
const halo=(p,y=.04)=>{p.halo=mesh(new T.TorusGeometry(.36,.034,10,48),goldM,[0,y,-.16],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(.33,40),new T.MeshBasicMaterial({color:'#ffd870',transparent:true,opacity:.4,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function roman(o={}){const sk=o.skin||'#d8a882';const p=person({robe:o.robe||'#c8a878',skin:sk,hair:o.hair||'#2a1a10',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,tufts:o.tufts,nohair:o.nohair,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#5a3a20':o.belt,beltW:o.beltW,beltM:o.beltM,iris:o.iris||'#2a1a10',brow:o.brow||'#1a120c',nose:o.nose,robeMap:o.robeMap,bh:o.bh,ns:o.ns});
 feetOf(p,o.shoe||'#6a4a2a',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;p.barefoot(false);p.g.rotation.order='XYZ';p.g.rotation.z=0;p.g.scale.setScalar(1)};return p}
// a long pointed beard hanging below the jaw
const longBeard=(p,c,l=.34)=>{const m=M({color:c,roughness:.85});const b=mesh(new T.ConeGeometry(.15,l,18),m,[0,-.3-l*.32,.08],[PI+.18,0,0],[1,1,.6]);p.hd.add(b);return b};
// Basil: tall, thin, a long dark beard, a black monk's robe and the white omophorion with black crosses
const omoT=()=>tex(512,64,(x,w,h)=>{x.fillStyle='#f2eee4';x.fillRect(0,0,w,h);x.fillStyle='#1a1414';for(let i=0;i<6;i++){const c=i*w/6+w/12;x.fillRect(c-4,10,8,44);x.fillRect(c-18,24,36,8)}x.fillStyle='#c8a848';x.fillRect(0,0,w,4);x.fillRect(0,h-4,w,4)});
function basil(){const p=roman({robe:'#24201e',skin:'#d4a07c',hair:'#2a1c14',beard:3,beardC:'#2a1c14',seed:.7,wide:.84,belt:0,brow:'#1a100a',nose:'#b87a5a',iris:'#2a1a10',shoe:'#2a1a14',bh:.026});
 longBeard(p,'#2a1c14',.36);
 const om=M({map:omoT(),side:2,roughness:.8});p.g.add(mesh(new T.TorusGeometry(.215,.05,8,30),om,[0,1.44,0],[PI/2,0,0],[1.05,.88,1]));
 const band=mesh(new T.PlaneGeometry(.16,1.0),M({map:tex(64,512,(x,w,h)=>{x.fillStyle='#f2eee4';x.fillRect(0,0,w,h);x.fillStyle='#1a1414';for(const y of[90,250,410]){x.fillRect(w/2-4,y-30,8,60);x.fillRect(w/2-20,y-10,40,8)}x.fillStyle='#c8a848';x.fillRect(0,h-14,w,14)}),side:2}),[0,.92,.235],[-.06,0,0],1,{c:0});p.g.add(band);
 // gold vestment for the liturgy
 p.vest=mesh(new T.CylinderGeometry(.27,.46,1.12,30,1,true),M({map:TX.cloth('#e8d090',4,4,(x,w,h)=>{x.fillStyle='#b8862a';for(let i=0;i<6;i++)x.fillRect(i*44,0,4,h);x.fillStyle='#a8202a';x.fillRect(0,h-16,w,10)}),side:2}),[0,.9,0],[0,0,0],[1,1,.84]);p.g.add(p.vest);p.vest.visible=false;
 halo(p);ink(p.g);const re=p.re;p.re=()=>{re();p.vest.visible=false};return p}
// Modestus, the praetorian prefect: heavy, clean-shaven, grey-haired, a scarlet cloak with a gold brooch and the official's belt
function modestus(){const p=roman({robe:'#eee6d4',skin:'#e0aa86',hair:'#7a7068',seed:.12,wide:1.28,belt:'#c89a3a',beltW:.04,beltM:.6,brow:'#4a4038',nose:'#c88466',iris:'#3a2a1a',shoe:'#3a1a12',bh:.032,ns:.058});
 p.g.add(box(.05,1.25,.01,M({color:'#7a1a2a'}),[-.1,.78,.31]),box(.05,1.25,.01,M({color:'#7a1a2a'}),[.1,.78,.31]));
 cloak(p,'#a8242a',{border:'#e8c050',a0:.5,span:1.62,w:1.18});p.g.add(mesh(new T.CylinderGeometry(.07,.07,.03,20),goldM,[-.26,1.42,.14],[PI/2,0,.3]));
 ink(p.g);return p}
// the emperor Valens: a pearl diadem, a purple cloak over a gold-embroidered tunic
function valens(){const p=roman({robe:'#f0e6cc',skin:'#e4b090',hair:'#5a3a22',seed:.71,wide:1.12,belt:'#d8a838',brow:'#3a2414',nose:'#d0967a',iris:'#3a2a1a',shoe:'#7a1a3a'});
 cloak(p,'#4a1a6a',{border:'#f0c040',a0:.5,span:1.7});p.g.add(sph(.06,goldM,[-.24,1.42,.15]));
 const dia=G(mesh(new T.TorusGeometry(.255,.03,8,40),goldM,[0,0,0],[PI/2,0,0]));for(let i=0;i<10;i++){const a=(i/9-.5)*2.6;dia.add(sph(.03,M({color:'#f4f0e8',roughness:.25}),[Math.sin(a)*.26,0,Math.cos(a)*.26]))}dia.add(sph(.05,M({color:'#c82a3a',roughness:.2,metalness:.3}),[0,.03,.27]));dia.position.set(0,.1,-.01);dia.rotation.x=-.12;p.hd.add(dia);
 // the gift: a gold vessel carried in both hands
 p.gift=ink(G(mesh(new T.LatheGeometry([[0,0],[.08,0],[.1,.05],[.06,.12],[.05,.18],[.12,.28],[.13,.32]].map(q=>new T.Vector2(...q)),24),Object.assign(goldM.clone(),{side:2})),sph(.02,M({color:'#c82a3a'}),[0,.15,.06])));p.gift.visible=false;
 ink(p.g);return p}
// guards: ridge helmet, red tunic, oval shield, spear
function guard(i){const p=roman({robe:['#9a2a24','#8a3a2a'][i%2],skin:['#d09a72','#b8805a','#c89070'][i%3],hair:'#1a1410',beard:i%2?1:0,seed:.2+i*.27,belt:'#3a2a1a',beltW:.035,brow:'#140c08',shoe:'#3a2414'});
 const hm=G(mesh(new T.SphereGeometry(.27,28,14,0,PI*2,0,PI*.55),bronze,[0,.02,-.02]),box(.04,.08,.5,bronze,[0,.27,-.02]),...[-1,1].map(s=>box(.04,.2,.16,bronze,[s*.25,-.1,.04])));p.hd.add(hm);
 p.sp=ink(G(cyl(.018,.022,2.6,M({map:TX.wood('#6a4a2a',1)}),[0,1.3,0]),mesh(new T.ConeGeometry(.045,.24,4),M({color:'#c8ccd0',metalness:.8,roughness:.3}),[0,2.7,0])));p.g.add(p.sp);p.sp.position.set(.42,0,.2);
 const shT=tex(256,256,(x,w,h)=>{x.fillStyle=['#2a4a8a','#c8a038'][i%2];x.fillRect(0,0,w,h);x.strokeStyle='#f0e0b0';x.lineWidth=10;x.beginPath();x.ellipse(w/2,h/2,110,110,0,0,7);x.stroke();x.fillStyle='#f0e0b0';x.beginPath();x.arc(w/2,h/2,22,0,7);x.fill()});
 p.sh=ink(G(mesh(new T.CylinderGeometry(.6,.6,1.1,22,1,true,-.6,1.2),M({map:shT,side:2,roughness:.6}),[0,0,-.6],[0,0,0],[1,1,.9])));p.sh.position.set(-.36,1.0,.1);p.g.add(p.sh);
 p.arms([-.36,1.0,.3],[.42,1.1,.2]);ink(p.g);const re=p.re;p.re=()=>{re();p.arms([-.36,1.0,.3],[.42,1.1,.2])};return p}
const PF=[['#7a6a5a','#d8a47e','#3a2a1a',1],['#5a6a7a','#e8b898','#6a4020',0],['#8a5a3a','#c89474','#1a1410',3],['#6a7a5a','#f0c4a4','#3a2a1a',0],['#a0706a','#dcae8a','#8a8070',3],['#4a6a6a','#c08a6a','#1a1410',1],['#b8a070','#e0b090','#aaa49a',3],['#6a4a6a','#e8b898','#4a3020',0],['#9a6a4a','#d09a74','#2a1a10',2],['#4a5a8a','#d8a47e','#2a1a10',1]];
function folk(i){const[c,sk,h,b]=PF[i%PF.length];const p=roman({robe:c,skin:sk,hair:h,beard:b,seed:.17+i*.31,wide:i%3==0?1.12:.98,brow:h=='#aaa49a'?'#8a847a':'#1a1210',tufts:i==4,belt:i%2?'#5a3a20':0});if(i%3==1)cloak(p,['#5a4a3a','#3a4a5a','#6a3a2a'][i%3],{a0:.45,span:1.6});if(i%4==2)p.hood=hood(p,['#8a7a60','#6a5a7a'][i%2]);ink(p.g);return p}
function deaconP(){const p=roman({robe:'#f2ece0',skin:'#d8a47e',hair:'#3a2414',beard:2,seed:.91,belt:0,brow:'#2a1a10'});p.g.add(mesh(new T.PlaneGeometry(.1,1.2),M({color:'#c8a040',side:2}),[.1,.95,.24],[-.06,0,-.08],1,{c:0}));ink(p.g);return p}
function gregory(){const p=roman({robe:'#3a2e28',skin:'#dcae8a',hair:'#d8d4cc',beard:3,beardC:'#e4e0d8',bald:1,seed:.44,wide:.92,belt:0,brow:'#a8a49c',nose:'#c08a6a',shoe:'#2a1a14'});longBeard(p,'#e4e0d8',.26);p.g.add(mesh(new T.TorusGeometry(.215,.05,8,30),M({map:omoT(),side:2}),[0,1.44,0],[PI/2,0,0],[1.05,.88,1]));halo(p);ink(p.g);return p}
// ======== the prefect's hall: dark porphyry, a high tribunal, braziers, cold light from high windows
S.court=(mode='')=>{const s=new T.Scene();inside(s,['#7a88c8','#3a2018',.55],['#120c10',.03]);const lit=mode=='l';
 const fl=tex(512,512,(x,w,h)=>{for(let r=0;r<4;r++)for(let i=0;i<4;i++){x.fillStyle=(r+i)%2?'#3a2a2a':'#c8bca8';x.fillRect(i*128,r*128,128,128);x.fillStyle=(r+i)%2?'#c8bca8':'#5a2a2a';x.beginPath();x.moveTo(i*128+64,r*128+14);x.lineTo(i*128+114,r*128+64);x.lineTo(i*128+64,r*128+114);x.lineTo(i*128+14,r*128+64);x.fill()}},5,7);
 s.add(mesh(new T.PlaneGeometry(16,28),M({map:fl,roughness:.3}),[0,0,-6],[-PI/2,0,0],1,{c:0}));
 const por=M({map:marbleT('#5a1a22',2,4,'rgba(230,170,170,.25)'),roughness:.35});const wl=M({map:marbleT('#3a2a30',3,1,'rgba(200,180,190,.2)'),roughness:.6});
 s.add(box(14,10,.4,wl,[0,5,7.6]),box(3,5,.1,M({map:TX.wood('#4a2a18',4)}),[0,2.5,7.35]),box(3.6,.4,.3,goldM,[0,5.2,7.3]),box(.4,10,28,wl,[-6.5,5,-6]),box(.4,10,28,wl,[6.5,5,-6]),box(14,10,.4,wl,[0,5,-17]),box(14,.4,28,M({color:'#1a1214'}),[0,10,-6]));
 for(const x of[-4.2,4.2])for(let i=0;i<4;i++){const z=2-i*4;s.add(ink(G(cyl(.36,.4,8,por,[x,4,z],[0,0,0],{n:24}),box(.95,.35,.95,goldM,[x,.17,z]),box(1,.45,1,goldM,[x,8.2,z]))))}
 // the tribunal: steps, a dais, the prefect's seat, a canopy, and a long table with the codicils of office
 const mm=M({map:marbleT('#e0d8c8',1,1),roughness:.4});for(let i=0;i<4;i++)s.add(box(6-i*.5,.32,3.4-i*.4,mm,[0,.16+i*.32,-11+i*.2]));
 const seat=G(box(1.3,.6,.9,goldM,[0,.3,0]),box(1.3,2.4,.16,M({color:'#5a1a22'}),[0,1.6,-.4]),box(1.5,.14,.2,goldM,[0,2.8,-.4]),box(1.1,.16,.8,M({color:'#a8242a'}),[0,.66,.02]));seat.position.set(0,1.28,-11.1);s.add(ink(seat));s.SEAT=[0,1.28+.66,-10.9];
 const can=G(box(3.4,.2,2.2,M({map:TX.cloth('#7a1a2a',2,1,(x,w,h)=>{x.fillStyle='#e8c050';x.fillRect(0,h-20,w,12)})}),[0,5.4,0]),...[[-1.6,-1],[1.6,-1],[-1.6,.9],[1.6,.9]].map(([a,b])=>cyl(.07,.07,4.2,goldM,[a,3.3,b])));can.position.set(0,0,-11);s.add(ink(can));
 const tb=G(box(2.6,.1,.8,M({map:TX.wood('#5a3420',3)}),[0,.95,0]),box(2.5,.9,.7,M({color:'#a8242a'}),[0,.48,0]),box(.3,.04,.4,goldM,[-.6,1.02,0],[0,.2,0]),box(.3,.04,.4,goldM,[.6,1.02,0],[0,-.2,0]));tb.position.set(2.6,1.28,-10.2);tb.rotation.y=-.5;s.add(ink(tb));
 // high windows of cold moonlight
 s.add(dirL(s,[-10,16,6],lit?1.2:.75,'#8aa4ff',12,[0,0,-6]));s.ray=rays(5,V(-.55,.8,.35),V(0,0,-6.8),24,'190,210,255',3);s.add(s.ray);
 s.gold=rays(6,V(-.3,.9,.3),V(0,0,-6.8),20,'255,226,160',1.2);s.add(s.gold);
 for(let i=0;i<4;i++){const z=1-i*4;s.add(mesh(new T.PlaneGeometry(1.2,2.4),new T.MeshBasicMaterial({color:'#3a5a9a'}),[-6.28,7.6,z],[0,PI/2,0],1,{c:0,r:0}))}
 // braziers
 s.br=[[-2.4,-8.4],[2.4,-8.4],[-3.4,-3],[3.4,-3]].map(([x,z])=>{s.add(ink(G(cyl(.05,.12,1.2,bronze,[x,.6,z]),mesh(new T.CylinderGeometry(.45,.25,.35,20),bronze,[x,1.3,z]))));return fire(s,[x,1.62,z],1.1,4.5)});
 // irons glowing in the near brazier, chains, an empty chest, a drawn sword
 s.irons=G();for(let i=0;i<3;i++)s.irons.add(cyl(.02,.02,1.2,M({color:'#2a2422',metalness:.7}),[(i-1)*.08,0,0],[.5,0,(i-1)*.25]),mesh(new T.SphereGeometry(.04,8,6),new T.MeshBasicMaterial({color:'#ff7a2a'}),[(i-1)*.08+(i-1)*.14,-.5,.28]));s.irons.position.set(3.4,1.9,-3);s.add(s.irons);
 const ch=M({color:'#4a4442',metalness:.8,roughness:.4});s.chain=G();for(let i=0;i<14;i++)s.chain.add(mesh(new T.TorusGeometry(.06,.016,6,12),ch,[0,-i*.1,0],[0,i%2?PI/2:0,0]));s.add(s.chain);
 s.chest=ink(G(box(.9,.5,.6,M({map:TX.wood('#5a3a1e',3)}),[0,.25,0]),box(.92,.06,.62,bronze,[0,.5,0]),box(.92,.06,.62,bronze,[0,.05,0])));s.lid=ink(box(.9,.08,.6,M({map:TX.wood('#5a3a1e',3)}),[0,0,.3]));s.lidG=G(s.lid);s.lidG.position.set(0,.52,-.3);s.chest.add(s.lidG);s.add(s.chest);
 s.blade=ink(G(box(.07,1.0,.02,M({color:'#dce0e8',metalness:.9,roughness:.15}),[0,.55,0]),box(.24,.04,.08,goldM,[0,.04,0]),cyl(.025,.025,.2,M({color:'#2a1a10'}),[0,-.08,0])));s.add(s.blade);
 s.B=basil();s.Mo=modestus();s.gd=[0,1,2,3].map(guard);[s.B,s.Mo,...s.gd].forEach(p=>s.add(p.g));
 s.dust=points(160,'#dfe6ff',.03,soft('rgba(230,236,255,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.5;s.add(s.dust);
 s.tick=(t,o={})=>{s.br.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.8:o.ray,t);s.gold.set(o.gold||0,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-3+rnd(i)*6+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*7+t*.04*(rnd(i+.7)-.4))%7+7)%7;p[i*3+2]=-10+rnd(i+.8)*9}s.dust.geo.attributes.position.needsUpdate=true};
 s.reset=()=>{[s.B,s.Mo,...s.gd].forEach(p=>{p.re();p.g.visible=false});s.chain.visible=s.chest.visible=s.blade.visible=false;s.lidG.rotation.x=0};return s};
// ======== Caesarea in winter: walls, flat-roofed houses, a church, Mount Argaeus white behind
const vol=(h,r)=>{const g=new T.ConeGeometry(r,h,90,30,true);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),k=(y+h/2)/h;const f=1+.08*Math.sin(a*5)+.05*Math.sin(a*11+2)+.18*k*k*(1-k)*Math.sin(a*3);p.setXYZ(i,x*f,y,z*f)}g.computeVertexNormals();
 const m=M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#7a6a7a';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle='rgba(240,244,255,.9)';const a=rnd(i)*w;x.beginPath();x.moveTo(a-30,0);x.lineTo(a+30,0);x.lineTo(a+rnd(i+.3)*20-10,h*(.45+rnd(i+.6)*.35));x.fill()}x.fillStyle='#f0f4ff';x.fillRect(0,0,w,h*.32)}),roughness:.9});return mesh(g,m,[0,h/2,0],[0,0,0],1,{c:0})};
S.city=(mode='cw')=>{const s=new T.Scene();light(s,mode,18);
 const sn=K.snowM(18);s.add(K.ground(200,120,sn,(x,z)=>K.hill(x,z)*1.5));
 const ag=vol(46,58);ag.position.set(-20,-2,-150);s.add(ag);s.add(K.mountains(-120,10,mode=='cw'?'#5a5a7a':'#a89ab0',3,400));
 // houses of pale tuff with flat snowy roofs, warm windows
 const PC=['#d8c0a0','#c8a888','#e0d0b4','#b89878','#d0b494'];
 const house=(x,z,w,h,d,i)=>{const g=G(box(w,h,d,M({map:tuffT(PC[i%5],1,1)}),[0,h/2,0]),box(w+.3,.25,d+.3,M({color:'#eef2fa'}),[0,h+.12,0]));for(let k=0;k<2;k++)g.add(mesh(new T.PlaneGeometry(.45,.6),new T.MeshBasicMaterial({color:mode=='cw'||mode=='cn'?'#ffb050':'#3a2a1a'}),[(k-.5)*w*.5,h*.6,d/2+.01],[0,0,0],1,{c:0,r:0}));g.add(mesh(new T.PlaneGeometry(.8,1.4),new T.MeshBasicMaterial({color:'#2a1a10'}),[0,.7,d/2+.01],[0,0,0],1,{c:0,r:0}));g.position.set(x,0,z);return ink(g)};
 for(const sd of[-1,1])for(let i=0;i<7;i++){const z=6-i*5.2;const hh=house(sd*(5.4+rnd(i+sd)*.6),z,4.2,3+rnd(i*3+sd)*2.4,4.4,i+(sd>0?2:0));hh.rotation.y=-sd*PI/2;s.add(hh)}
 // the street of packed snow and cobbles
 s.add(mesh(new T.PlaneGeometry(6,60),M({map:paveT(2,16),color:'#c8ccd8'}),[0,.02,-14],[-PI/2,0,0],1,{c:0}));
 // the church at the end of the street: basilica with a gable, a cross, a lit doorway
 const cg=G(box(8,7,12,M({map:tuffT('#e4d0b0',2,2)}),[0,3.5,0]),box(8.4,.3,12.4,M({color:'#eef2fa'}),[0,7.1,0]));const rf=roofP(8.6,2.4,12.4,M({map:tileT(3,2)}));rf.position.y=7;cg.add(rf);cg.add(box(.25,1.6,.2,goldM,[0,10.2,6]),box(.9,.22,.2,goldM,[0,10.5,6]));
 cg.add(mesh(new T.PlaneGeometry(2.2,3.4),new T.MeshBasicMaterial({color:'#ffb860'}),[0,1.7,6.01],[0,0,0],1,{c:0,r:0}));for(const x of[-2.6,2.6])cg.add(mesh(new T.PlaneGeometry(.8,1.6),new T.MeshBasicMaterial({color:'#ffc070'}),[x,4.6,6.01],[0,0,0],1,{c:0,r:0}));cg.position.set(0,0,-36);s.add(ink(cg));
 const dl=new T.PointLight('#ffa850',8,14,1.6);dl.position.set(0,2,-28.6);s.add(dl);
 // the city wall far off
 for(let i=0;i<14;i++){const a=-1.2+i*.18;s.add(ink(box(5,4,2,M({map:tuffT('#c8b090',2,1)}),[Math.sin(a)*60,2,-Math.cos(a)*60-10],[0,-a,0])))}
 // a doorway where Basil gives out bread
 s.door=[-3.4,1.2];s.lamp=fire(s,[-3.4,2.6,1.9],.5,2.5);
 s.snow=K.snowfall(1800,[24,16,30],.05);s.add(s.snow);
 s.B=basil();s.pf=[0,1,2,3,4,5].map(folk);[s.B,...s.pf].forEach(p=>s.add(p.g));s.bread=ink(G(sph(.12,M({color:'#c8843a'}),[0,0,0],[1,.6,1])));s.add(s.bread);
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.lamp.tick(t);s.snow.tick(t,cam.position,-.3,.5)};
 s.reset=()=>{[s.B,...s.pf].forEach(p=>{p.re();p.g.visible=false});s.bread.visible=false};return s};
// ======== the valley: chimneys of soft rock with dark caps, snow in the hollows, the sun coming up
const vh=(x,z)=>.5*Math.sin(x*.12+z*.09)+.3*Math.sin(x*.33-z*.27)+.1*Math.sin(x*.9+z*.8);
S.valley=(mode='vd')=>{const s=new T.Scene();light(s,mode,16);
 const gm=M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#d8c0a0';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.55)','rgba(240,244,255,.6)','rgba(170,120,80,.12)'])},14,14),roughness:1});s.add(K.ground(200,140,gm,vh));
 const tm=M({map:tuffT('#e8cca4',2,4),roughness:.95}),cap=M({color:'#5a4a40',roughness:.9}),sn=M({color:'#f0f4fc'});
 s.ch=[];for(let i=0;i<34;i++){const a=rnd(i*3.3)*PI*2,r=6+rnd(i*1.7)*30,x=Math.sin(a)*r,z=-Math.cos(a)*r-6;if(Math.abs(x)<3&&z>-8&&z<4)continue;const h=3+rnd(i+.4)*6,w=.7+rnd(i+.8)*1.1;const g=G(mesh(new T.ConeGeometry(w,h,18,6),tm,[0,h/2,0]),sph(w*.7,cap,[0,h+.02,0],[1,.5,1]),sph(w*.66,sn,[0,h+.22,0],[1,.25,1]));if(rnd(i+.2)>.6)g.add(mesh(new T.CircleGeometry(.18,12),new T.MeshBasicMaterial({color:'#2a1a12'}),[0,h*.4,w*.62],[-.2,0,0],[1,1.4,1],{c:0,r:0}));g.position.set(x,vh(x,z)-.2,z);s.add(ink(g))}
 // the rock Basil stands on
 const rk=ink(G(mesh(new T.DodecahedronGeometry(1.6,1),tm,[0,.4,0],[0,0,0],[1.2,.6,1]),sph(.9,sn,[.2,1.15,.1],[1.3,.2,1])));rk.position.set(0,vh(0,-2)-.2,-2);s.add(rk);s.TOP=vh(0,-2)+.95;
 const ag=vol(40,50);ag.position.set(30,-2,-140);s.add(ag);s.add(K.mountains(-100,12,'#a898b0',6,400));
 s.B=basil();s.add(s.B.g);s.birds=G();for(let i=0;i<7;i++){const b=G(mesh(new T.PlaneGeometry(.5,.08),new T.MeshBasicMaterial({color:'#2a2228',side:2}),[0,0,0],[0,0,.3],1,{c:0,r:0}),mesh(new T.PlaneGeometry(.5,.08),new T.MeshBasicMaterial({color:'#2a2228',side:2}),[.45,0,0],[0,0,-.3],1,{c:0,r:0}));s.birds.add(b)}s.add(s.birds);
 const tk=s.tick;s.tick=t=>{tk(t);s.birds.children.forEach((b,i)=>{b.position.set(-20+((t*2+i*3.1)%40),12+i*.6+Math.sin(t+i),-30-i*2);b.children[0].rotation.z=.3+.4*Math.sin(t*8+i);b.children[1].rotation.z=-.3-.4*Math.sin(t*8+i)})};
 s.reset=()=>{s.B.re();s.B.g.visible=false};return s};
// ======== the emperor's map room: a floor mosaic of the East with a little lamp burning in every church
const CITIES=[[-5.2,-2.4],[-3.6,-1],[-4,1.6],[-2.2,-2.8],[-1.2,.4],[-.4,-1.8],[.6,1.6],[1.4,-.6],[2.4,-2.6],[2.2,1.8],[3.4,.2],[4.4,-1.6],[4.8,1.4],[-2.8,2.6],[.2,-3.2]];const CAES=6; // Caesarea
S.maproom=()=>{const s=new T.Scene();inside(s,['#c8c0e0','#3a2a30',.55],['#140e14',.035]);
 const mp=tex(1024,1024,(x,w,h)=>{x.fillStyle='#2a5a8a';x.fillRect(0,0,w,h);for(let i=0;i<3000;i++){x.fillStyle=['#2a5a8a','#3a6a9a','#24507a'][i%3];x.fillRect(rnd(i)*w,rnd(i+.5)*h,9,9)}
  x.fillStyle='#d8b888';x.beginPath();x.moveTo(60,320);for(let k=0;k<=20;k++){const u=k/20;x.lineTo(60+u*900,300+Math.sin(u*9)*40-u*60)}x.lineTo(960,900);x.lineTo(60,900);x.fill();
  for(let i=0;i<5000;i++){const a=rnd(i+.2)*w,b=rnd(i+.7)*h;if(b<330+Math.sin(a/100)*40)continue;x.fillStyle=['#d8b888','#c8a878','#e4c898','#b89868'][i%4];x.fillRect(a,b,8,8)}
  x.fillStyle='#8a7a68';for(let i=0;i<40;i++){const a=rnd(i)*w,b=500+rnd(i+.3)*380;x.beginPath();x.moveTo(a-20,b+12);x.lineTo(a,b-14);x.lineTo(a+20,b+12);x.fill()}
  x.strokeStyle='#3a6aa0';x.lineWidth=7;for(let r=0;r<4;r++){x.beginPath();let a=160+r*220,b=900;x.moveTo(a,b);while(b>360){a+=(rnd(a+b)-.5)*60;b-=40;x.lineTo(a,b)}x.stroke()}x.strokeStyle='#5a3a20';x.lineWidth=6;x.beginPath();x.moveTo(60,320);for(let k=0;k<=20;k++){const u=k/20;x.lineTo(60+u*900,300+Math.sin(u*9)*40-u*60)}x.stroke();x.strokeStyle='#e8c050';x.lineWidth=16;x.strokeRect(8,8,w-16,h-16)},1,1);
 s.add(mesh(new T.PlaneGeometry(12,8),M({map:mp,roughness:.4}),[0,.01,0],[-PI/2,0,0],1,{c:0}));s.add(mesh(new T.PlaneGeometry(30,30),M({map:marbleT('#3a3238',6,6,'rgba(200,190,200,.2)'),roughness:.4}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:plasterT('#4a2a3a',4,1)});s.add(box(.4,9,24,wl,[-8,4.5,0]),box(.4,9,24,wl,[8,4.5,0]),box(16,9,.4,wl,[0,4.5,-9]),box(16,9,.4,wl,[0,4.5,10]));for(const x of[-4,0,4])s.add(mesh(new T.PlaneGeometry(2.2,5),M({map:TX.cloth('#3a2a6a',2,2,(q,w,h)=>{q.fillStyle='#e8c050';q.fillRect(0,h-24,w,14);q.fillRect(0,8,w,8)}),side:2}),[x,4.2,9.75],[0,PI,0],1,{c:0}));
 for(const x of[-6,6])for(let i=0;i<3;i++)s.add(ink(G(cyl(.3,.33,7,M({map:marbleT('#e0d8c8',1,3),roughness:.3}),[x,3.5,-6+i*5]),box(.8,.3,.8,goldM,[x,7,-6+i*5]))));
 s.lamps=CITIES.map(([x,z],i)=>{s.add(ink(G(mesh(new T.LatheGeometry([[0,0],[.08,0],[.1,.04],[.06,.08]].map(q=>new T.Vector2(...q)),14),bronze,[x,.02,z]))));const f=fire(s,[x,.18,z],.35,i==CAES?2.2:.8);return f});
 // the imperial couch and a hanging lamp
 const th=G(box(1.4,.55,.9,goldM,[0,.27,0]),box(1.4,1.6,.16,M({color:'#4a1a6a'}),[0,1.2,-.38]),box(1.2,.14,.8,M({color:'#a8242a'}),[0,.6,.02]));th.position.set(0,0,-7.6);s.add(ink(th));
 s.hang=fire(s,[0,4.2,-2],.9,4);s.add(ink(G(mesh(new T.CylinderGeometry(.35,.18,.3,16),bronze,[0,3.95,-2]),cyl(.01,.01,5,M({color:'#2a2220'}),[0,6.6,-2]))));
 dirL(s,[8,14,10],1.1,'#ffe0c0',10,[0,0,0]);
 s.V=valens();s.Mo=modestus();[s.V,s.Mo].forEach(p=>s.add(p.g));
 s.tick=(t,o={})=>{s.hang.tick(t);s.lamps.forEach((f,i)=>{f.tick(t);let k=1;if(o.out!=null&&i!=CAES){const t0=lerp(o.out[0],o.out[1],rnd(i*7.7));k=1-clamp((t-t0)/.35)}if(o.dark)k=i==CAES?1:0;f.set(k);f.visible=k>.01})};
 s.reset=()=>{[s.V,s.Mo].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== Basil's cell: a cloak on a peg, a few books, an oil lamp, snow at the window
S.cell=()=>{const s=new T.Scene();inside(s,['#7a88c0','#3a2a20',.55],['#100c0a',.04]);
 const wm=M({map:plasterT('#b8a080',2,1)});s.add(mesh(new T.PlaneGeometry(10,10),M({map:paveT(4,4),color:'#a89a88'}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(10,6,.3,wm,[0,3,-2.2]),box(.3,6,8,wm,[-2.4,3,1]),box(.3,6,8,wm,[2.6,3,1]));
 s.add(mesh(new T.PlaneGeometry(.9,1.2),new T.MeshBasicMaterial({color:'#3a5a9a'}),[.9,3.2,-2.04],[0,0,0],1,{c:0,r:0}),box(1.1,.08,.2,M({map:TX.wood('#5a3a22',2)}),[.9,2.58,-2]));
 s.add(dirL(s,[2.5,6,6],.5,'#8aa4ff',6,[0,1,-1]));
 // the peg and the worn cloak
 const cm=M({map:TX.cloth('#4a3a30',3,3,(x,w,h)=>{x.fillStyle='#5a4838';x.fillRect(50,80,60,50);x.fillRect(150,170,50,40);x.strokeStyle='rgba(20,10,5,.6)';x.setLineDash([4,4]);x.lineWidth=2;x.strokeRect(50,80,60,50);x.strokeRect(150,170,50,40)}),side:2});
 s.add(ink(G(cyl(.03,.03,.25,M({color:'#3a2414'}),[-1.2,2.6,-1.95],[PI/2,0,0]),mesh(new T.CylinderGeometry(.08,.42,1.6,18,1,true,PI*.1,PI*1.8),cm,[-1.2,1.85,-1.8],[0,0,0],[1,1,.4]))));
 // the shelf with a few codices and scrolls
 const sh=G(box(1.6,.06,.4,M({map:TX.wood('#5a3a22',2)}),[0,0,0]));[['#6a2a1a',.12],['#2a3a5a',.1],['#5a4a2a',.14]].forEach(([c,w],i)=>sh.add(box(w,.45,.32,M({color:c}),[-.5+i*.17,.26,0],[0,0,i==2?.15:0])));for(let i=0;i<2;i++)sh.add(cyl(.05,.05,.38,M({color:'#e8dcc0'}),[.3+i*.14,.08,0],[PI/2,0,0]));sh.position.set(.6,1.6,-1.85);s.add(ink(sh));
 const tb=ink(G(box(1.4,.08,.7,M({map:TX.wood('#6a4428',3)}),[0,.8,0]),...[[-.6,-.28],[.6,-.28],[-.6,.28],[.6,.28]].map(([a,b])=>box(.07,.8,.07,M({color:'#4a2a18'}),[a,.4,b])),box(.5,.02,.36,M({color:'#ece0c0'}),[.1,.85,.05],[0,.2,0])));tb.position.set(.6,0,-1);s.add(tb);
 s.add(ink(G(mesh(new T.LatheGeometry([[0,0],[.09,0],[.1,.04],[.05,.07],[.03,.07]].map(q=>new T.Vector2(...q)),16),M({color:'#b8683a'}),[.1,.84,-1.15]))));s.lamp=fire(s,[.18,.98,-1.15],.35,1.6);
 s.snow=K.snowfall(200,[1,1.4,.3],.02);s.snow.position.set(.9,3.2,-2.3);s.add(s.snow);
 s.tick=t=>{s.lamp.tick(t);s.snow.tick(t,V(0,0,0),-.1,.25)};s.reset=()=>{};return s};
// ======== the church at Epiphany: a packed nave, candles, a gold apse with a cross, the altar under a canopy
S.church=(mode='')=>{const s=new T.Scene();const fun=mode=='f';inside(s,['#d8c8a8','#3a2a1a',fun?.45:.7],['#1a120c',fun?.03:.022]);
 s.add(mesh(new T.PlaneGeometry(14,34),M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#d8ccb4';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=0;i<8;i++){x.fillStyle=['#c8b898','#e0d4bc','#8a3a2a','#2a4a5a'][(r*3+i)%4];x.beginPath();x.arc(i*64+32,r*64+32,24,0,7);x.fill()}},4,10),roughness:.4}),[0,0,-8],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:plasterT('#c8b088',4,1)});s.add(box(.4,12,34,wl,[-7,6,-8]),box(.4,12,34,wl,[7,6,-8]),box(14,.4,34,M({map:TX.wood('#4a2e1a',8,4,6)}),[0,12,-8]));
 for(const x of[-3.6,3.6])for(let i=0;i<6;i++){const z=4-i*3.4;s.add(ink(G(cyl(.3,.33,7,M({map:marbleT('#ece4d4',1,3),roughness:.3}),[x,3.5,z]),box(.8,.3,.8,goldM,[x,7,z]))))}
 const mos=tex(1024,512,(x,w,h)=>{x.fillStyle='#d8a838';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle=['#e8b840','#c89428','#f0c850','#d8a030'][i%4];x.fillRect(rnd(i)*w,rnd(i+.5)*h,7,7)}x.fillStyle='#1a3a7a';x.beginPath();x.arc(w/2,h*.46,150,0,7);x.fill();for(let i=0;i<50;i++){x.fillStyle='#f8f0c8';x.beginPath();const a=rnd(i)*7,r=rnd(i+.4)*140;x.arc(w/2+Math.cos(a)*r,h*.46+Math.sin(a)*r,4,0,7);x.fill()}x.fillStyle='#f4e8c0';x.fillRect(w/2-12,h*.46-110,24,220);x.fillRect(w/2-70,h*.46-50,140,22);x.fillStyle='#2a6a4a';for(let i=0;i<9;i++){x.beginPath();x.arc(80+i*110,h*.9,30,0,7);x.fill()}});
 s.add(mesh(new T.CylinderGeometry(4.5,4.5,9,40,1,true,PI/2,PI),M({map:mos,side:2,roughness:.4,metalness:.3,emissive:'#6a4a10',emissiveIntensity:.3}),[0,4.5,-24],[0,0,0],1,{c:0}));
 for(let i=0;i<3;i++)s.add(box(6-i*.8,.25,2.6-i*.4,M({map:marbleT('#e8e0d0',1,1)}),[0,.125+i*.25,-19+i*.2]));
 const alt=G(box(1.8,1.1,1,M({map:marbleT('#f0e8dc',1,1)}),[0,.55,0]),box(1.9,.06,1.1,M({map:TX.cloth('#f4efe4',2,2,(x,w,h)=>{x.fillStyle='#c8a040';x.fillRect(0,h-20,w,12)})}),[0,1.12,0]));
 for(const[a,b]of[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]])alt.add(cyl(.08,.08,3,M({map:marbleT('#5a2a2a',1,2)}),[a,1.5,b]));alt.add(box(2.8,.25,2,goldM,[0,3.1,0]),mesh(new T.ConeGeometry(1.7,.9,4),M({color:'#2a5a4a'}),[0,3.7,0],[0,PI/4,0]));alt.position.set(0,.75,-18.6);s.add(ink(alt));s.ALT=[0,.75,-17.7];
 // candles: big stands by the altar and many small ones along the nave
 s.fires=[];for(const x of[-1.8,1.8]){s.add(ink(cyl(.06,.14,2,goldM,[x,1.75,-17.4])));s.fires.push(fire(s,[x,2.85,-17.4],.6,4))}
 for(let i=0;i<10;i++){const x=(i%2?1:-1)*(5.4),z=3-Math.floor(i/2)*4;s.add(ink(cyl(.04,.1,1.3,bronze,[x,.65,z])));s.fires.push(fire(s,[x,1.4,z],.5,fun?3:2.2))}
 for(let i=0;i<4;i++){const z=1-i*5;s.add(ink(G(mesh(new T.TorusGeometry(.9,.04,6,32),bronze,[0,7.5,z],[PI/2,0,0]),cyl(.01,.01,4,M({color:'#2a2220'}),[0,9.6,z]))));for(let k=0;k<6;k++){const a=k/6*PI*2;s.fires.push(fire(s,[Math.cos(a)*.9,7.65,z+Math.sin(a)*.9],.28,k==0?2.5:0))}}
 s.ray=rays(6,V(-.4,.85,.35),V(0,0,-12),26,'255,230,180',3.5);s.add(s.ray);dirL(s,[-10,20,6],fun?.4:.9,'#ffe0b0',14,[0,0,-10]);
 // the congregation: standing rows on both sides of the nave
 s.cg=[];for(let r=0;r<5;r++)for(let i=0;i<6;i++){const p=folk(r*6+i);const x=(i<3?-1:1)*(1.6+(i%3)*1.05)+(rnd(r*9+i)-.5)*.2,z=-1-r*2.3+(rnd(r*5+i)-.5)*.4;p.home=[x,z];s.cg.push(p);s.add(p.g)}
 s.B=basil();s.V=valens();s.D=deaconP();s.Gr=gregory();[s.B,s.V,s.D,s.Gr].forEach(p=>s.add(p.g));s.add(s.V.gift);
 // the bier at Basil's funeral
 s.bier=ink(G(box(2.2,.7,.9,M({map:TX.wood('#4a2a18',3)}),[0,.35,0]),box(2.3,.12,1,M({color:'#f2ece0'}),[0,.75,0]),box(.08,.5,.06,goldM,[0,1.05,0]),box(.3,.07,.06,goldM,[0,1.15,0])));s.bier.position.set(0,0,-13);s.add(s.bier);
 s.dust=points(160,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.45;s.add(s.dust);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.9:o.ray,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-3+rnd(i)*6+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*7+t*.05*(rnd(i+.7)-.4))%7+7)%7;p[i*3+2]=-18+rnd(i+.8)*18}s.dust.geo.attributes.position.needsUpdate=true;
  s.cg.forEach((q,i)=>{s.at(q,q.home[0],q.home[1],q.home[0]<0?.35:-.35);q.face(t+i,{open:.85,ly:.05,lx:q.home[0]<0?.3:-.3,awe:o.awe||0,mouth:o.sing?.18+.14*Math.abs(Math.sin(t*2.2+i)):.08});if(o.sing)q.hd.rotation.x=-.06;if(o.pray)q.arms([.1,1.15,.32],[-.1,1.12,.32])})};
 s.reset=()=>{[s.B,s.V,s.D,s.Gr,...s.cg].forEach(p=>{p.re();p.g.visible=false});s.V.gift.visible=false;s.bier.visible=false};return s};
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const BZ=-6.9; // where Basil stands before the tribunal
const sitMo=(s,t,f={})=>{s.at(s.Mo,0,-10.7,0,.9);s.Mo.arms(f.point?[-.3,1.75,.62]:[-.4,1.1,.4],[.4,1.1,.4]);s.Mo.face(t,{open:.8,stern:.9,ly:-.25,...f})};
const standB=(s,t,f={})=>{s.at(s.B,0,BZ,PI);s.B.arms([-.12,1.0,.36],[.12,1.0,.36]);s.B.face(t,{open:.85,ly:.35,...f})};
const guards=(s,t)=>{[[-2.3,-7.6,PI/2],[2.3,-7.6,-PI/2],[-2.6,-10.4,.3],[2.6,-10.4,-.3]].forEach(([x,z,r],i)=>{s.at(s.gd[i],x,z,r,i>1?1.28:0);s.gd[i].face(t+i,{open:.8,stern:.8})})};
const court=(s,t,o={})=>{s.tick(t,o);sitMo(s,t,o.mo||{});standB(s,t,o.b||{});guards(s,t);if(o.halo!=null){s.B.halo.visible=o.halo>.01;s.B.halo.scale.setScalar(Math.max(.001,o.halo))}};
const MO=()=>{const h=V(0,1.82+.9,-10.7);return h};
const BH=()=>V(0,1.82,BZ);
const vwalk=(s,t,z,stag=0)=>{const V_=s.V;const b=walk(V_,t,3.4,.04);s.at(V_,0,z,PI,b*(1-stag));V_.step(t,stag?1.5:3.4,.1);V_.arms([-.13,1.2,.42],[.13,1.2,.42]);V_.gift.visible=true;V_.g.updateMatrixWorld(true);const m=hw(V_,V_.hR).lerp(hw(V_,V_.hL),.5);V_.gift.position.set(m.x,m.y-.12,m.z);V_.face(t,{open:.9,ly:.3,fear:stag*.4,mouth:.1+stag*.2})};
const altarB=(s,t,f={})=>{s.at(s.B,0,-19.45,0,.75);s.B.vest.visible=true;s.B.arms([-.35,1.45,.45],[.35,1.45,.45]);s.B.face(t,{open:.7,ly:.1,...f})};
// 0 hook: obey the emperor or lose everything; one frail bishop
add(0,p_(0,2),'court:',(s,t,u)=>{court(s,t,{mo:{mouth:talk(t,P(0,0).s,P(0,1).e,.1)}});const e=E3(u);look([lerp(.5,.25,e),lerp(1.3,1.6,e),lerp(-7.2,-8.0,e)],[0,lerp(2.6,2.75,e),-10.7],lerp(40,34,e))});
add(p_(0,2),st(1),'court:',(s,t,u)=>{court(s,t);const e=E3(u);look([lerp(3.4,2.8,e),lerp(6.4,7.2,e),lerp(-12.6,-13.2,e)],[0,1.0,BZ],lerp(40,34,e))});
// 1 title: Caesarea in Cappadocia, around 371
add(st(1),st(2),'city:cw',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(-.5,.5,e),lerp(2.4,6,e),lerp(8,4,e)],[0,lerp(4,9,e),-80],46)});
// 2 the emperor Valens backed a teaching that denied Christ was truly God
add(st(2),p_(2,2),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V;s.at(V_,-1,4.6,PI);V_.arms([-.42,1.0,.3],[.42,1.0,.3]);V_.face(t,{open:.8,stern:.7,ly:-.45});const[c,h]=front(V_,lerp(1.2,1.0,u),.4,.15);look(c,[h[0],h[1]-.25,h[2]],38)});
add(p_(2,2),st(3),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V;s.at(V_,-1,4.6,PI);V_.face(t,{});const e=E3(u);look([lerp(-1,-.5,e),lerp(9,8,e),lerp(6.5,5.5,e)],[0,0,lerp(.5,0,e)],44)});
// 3 he wanted every church in the East to obey; many bishops gave way
add(st(3),p_(3,2),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V;const x=lerp(-3,2,u);s.at(V_,x,4.3,PI,walk(V_,t,3,.06));V_.step(t,3,.1);V_.arms([-.3,1.6,.5],[.42,1.0,.3]);V_.face(t,{open:.85,stern:.8,ly:-.4});const e=E3(u);look([x-3.2,2.6,7.8],[x,1.6,3.6],40)});
add(p_(3,2),st(4),'maproom:',(s,t,u)=>{s.tick(t,{out:[P(3,2).s-.2,P(3,2).e+.2]});look([0,lerp(9.5,8.6,u),2.2],[0,0,-.4],50)});
// 4 but in Caesarea there was a bishop named Basil; given his fortune to the poor; frail, and he would not bend
add(st(4),p_(4,1),'maproom:',(s,t,u)=>{s.tick(t,{dark:1});const c=CITIES[CAES];look([c[0]+lerp(1.2,.9,u),.55,c[1]+lerp(1.6,1.2,u)],[c[0],.2,c[1]],36)});
add(p_(4,1),p_(4,2),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B,z=lerp(-9,-6.5,u);s.at(B,.4,z,0,walk(B,t,3.4,.1));B.step(t,3.4,.12);B.face(t,{open:.8,ly:.05});const e=E3(u);look([lerp(1.8,1.4,e),1.3,z+lerp(5,4,e)],[.3,2.0,z],40)});
add(p_(4,2),p_(4,3),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,-1.8,1.4,-PI/2-.2);B.arms([-.15,1.15,.55],[.3,.9,.2]);B.face(t,{open:.8,smile:.45,ly:-.1});B.g.updateMatrixWorld(true);s.bread.visible=true;const h=hw(B,B.hR);s.bread.position.set(h.x,h.y+.05,h.z);
 [[-2.9,1.0,PI/2],[-3.0,2.0,PI/2+.3],[-3.4,.2,PI/2-.2],[-3.6,2.8,PI/2+.5]].forEach(([x,z,r],i)=>{const p=s.pf[i];s.at(p,x,z,r);p.face(t+i,{open:.8,smile:.3,ly:.1});if(i==0)p.arms([-.2,1.15,.5],[.2,1.15,.5])});const e=E3(u);look([lerp(-1.2,-1.5,e),1.7,lerp(4.6,4.0,e)],[-2.5,1.5,1.3],42)});
add(p_(4,3),st(5),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,.4,-6.5,0);B.face(t,{open:.85,stern:.5,ly:.05});const[c,h]=front(B,lerp(1.1,.95,u),.3,-.05);look(c,[h[0],h[1]-.12,h[2]],36)});
// 5 so the emperor sent his prefect Modestus to break him
add(st(5),p_(5,1),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V,Mo=s.Mo;s.at(V_,0,-6.6,0,.05);V_.arms([.25,1.65,.7],[.42,1.0,.3]);V_.face(t,{open:.85,stern:1,mouth:talk(t,P(5,0).s,P(5,0).e,.1)});s.at(Mo,.2,-4.4,PI);Mo.hd.rotation.x=.25;Mo.arms([-.15,1.05,.4],[.15,1.05,.4]);Mo.face(t,{open:.7});const e=E3(u);look([lerp(-2.6,-2.2,e),1.9,lerp(-2.6,-3.0,e)],[0,1.8,-6.2],40)});
add(p_(5,1),st(6),'court:',(s,t,u)=>{court(s,t,{mo:{open:.75,stern:1,smile:.2,ly:-.1}});const c=MO();look([c.x+lerp(.5,.3,u),c.y-.1,c.z+lerp(2.6,2.2,u)],[c.x,c.y-.12,c.z],36)});
// 6 Modestus faced him from his high seat, and named the punishments
add(st(6),p_(6,2),'court:',(s,t,u)=>{court(s,t,{mo:{point:u>.45,mouth:talk(t,P(6,1).s,P(6,1).e,.12)}});const e=E3(u);look([lerp(.6,.55,e),2.0,BZ+lerp(1.4,1.0,e)],[0,2.5,-10.7],lerp(44,40,e))});
add(p_(6,2),p_(6,3),'court:',(s,t,u)=>{court(s,t);const g=s.gd[0];s.at(g,-1.4,-7.2,PI/2+.4);g.arms([-.3,.9,.4],[.3,.9,.4]);s.chest.visible=true;s.chest.position.set(-.9,0,-6.9);s.chest.rotation.y=.3;s.lidG.rotation.x=-1.6*E3(ss(.1,.6,u));look([-.2,1.9,-4.9],[-.9,.4,-6.9],40)});
add(p_(6,3),p_(6,4),'court:',(s,t,u)=>{court(s,t);const g=s.gd[1];s.at(g,1.1,-7.3,-PI/2-.3);g.arms([-.3,1.5,.5],[.3,.9,.3]);g.g.updateMatrixWorld(true);s.chain.visible=true;const h=hw(g,g.hR);s.chain.position.copy(h);s.chain.rotation.z=.25*Math.sin(t*3.2);g.face(t,{stern:1,open:.8});const[c_,hd_]=front(g,1.2,.45,-.25);look(c_,[h.x,h.y-.45,h.z],40)});
add(p_(6,4),p_(6,5),'court:',(s,t,u)=>{court(s,t);const ir=s.irons.position;look([ir.x-lerp(1.3,1.0,u),ir.y+.3,ir.z+lerp(1.3,1.0,u)],[ir.x,ir.y-.35,ir.z],38)});
add(p_(6,5),st(7),'court:',(s,t,u)=>{court(s,t,{ray:1.2});const g=s.gd[3];g.face(t,{stern:1,open:.85});g.g.updateMatrixWorld(true);const k=E3(ss(0,.5,u));g.arms([-.3,lerp(1.0,1.9,k),.45],[.42,1.1,.2]);g.g.updateMatrixWorld(true);s.blade.visible=true;s.blade.position.copy(hw(g,g.hR));s.blade.rotation.set(0,.3,-.2+.2*k);const h=s.blade.position;look([h.x-1.3,h.y+.1,h.z+1.6],[h.x,h.y+.5,h.z],38)});
// 7 Take my goods? I own a worn cloak, and a few books
add(st(7),p_(7,1),'court:',(s,t,u)=>{court(s,t,{b:{open:.8,ly:.3,smile:.15,mouth:talk(t,P(7,0).s,P(7,0).e,.1)}});const[c,h]=front(s.B,lerp(1.0,.9,u),-.35,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(7,1),st(8),'cell:',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(-1.7,.4,e),lerp(1.5,1.6,e),lerp(.6,.5,e)],[lerp(-1.2,.6,e),lerp(1.8,1.5,e),-1.9],40)});
// 8 Exile? The whole earth is God's. Wherever you send me, I am at home.
add(st(8),p_(8,1),'court:',(s,t,u)=>{court(s,t,{mo:{stern:1,mouth:.08}});const c=MO();look([c.x-.4,c.y-.25,c.z+lerp(2.4,2.1,u)],[c.x,c.y-.1,c.z],36)});
add(p_(8,1),p_(8,3),'valley:vd',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-2,.2,s.TOP);B.arms([-.5,1.2,.3],[.5,1.2,.3]);B.face(t,{open:.85,ly:.2});const e=E3(u);look([lerp(-6,-3,e),lerp(2.5,5,e),lerp(16,12,e)],[0,lerp(3,2.4,e),-4],46)});
add(p_(8,3),st(9),'valley:vd',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-2,.2,s.TOP);B.arms([-.5,1.2,.35],[.5,1.2,.35]);B.face(t,{open:.85,smile:.55,ly:.1});const[c,h]=front(B,lerp(1.5,1.3,u),.5,-.15);look(c,[h[0],h[1]-.2,h[2]],38)});
// 9 Torture? This body is so weak, the first blow would finish it.
add(st(9),p_(9,1),'court:',(s,t,u)=>{court(s,t);const ir=s.irons.position;look([ir.x+lerp(.1,-.1,u),ir.y+.2,ir.z+1.4],[ir.x-1.2,ir.y+.6,ir.z-5],42)});
add(p_(9,1),st(10),'court:',(s,t,u)=>{court(s,t,{b:{open:.7,ly:-.5,smile:.25}});s.B.arms([-.14,1.3,.42],[.14,1.3,.42]);const[c,h]=front(s.B,lerp(1.25,1.1,u),.25,-.2);look(c,[h[0],h[1]-.3,h[2]],38)});
// 10 And death? Death would be a kindness. It would only bring me to God sooner.
add(st(10),p_(10,1),'court:',(s,t,u)=>{court(s,t,{mo:{stern:1,open:.9}});s.Mo.hd.rotation.x=.12;const c=MO();look([c.x+.35,c.y-.3,c.z+lerp(2.3,1.9,u)],[c.x,c.y-.15,c.z],36)});
add(p_(10,1),st(11),'court:',(s,t,u)=>{const k=ss(.1,.8,u);court(s,t,{ray:.5,gold:k,halo:E3(k),b:{open:.6,ly:.6,smile:.4}});const[c,h]=front(s.B,lerp(1.6,1.15,u),-.3,-.35);look(c,[h[0],h[1]+.05,h[2]],38)});
// 11 Modestus stared; No one, he said, has ever spoken to me like this
add(st(11),p_(11,1),'court:',(s,t,u)=>{court(s,t,{gold:.4,mo:{stern:0,awe:.8,open:1,mouth:.12}});s.Mo.hd.rotation.x=-.05*E3(u);const c=MO();look([c.x,c.y-.1,c.z+lerp(2.0,1.7,u)],[c.x,c.y-.06,c.z],34)});
add(p_(11,1),st(12),'court:',(s,t,u)=>{court(s,t,{gold:.4,mo:{stern:.5,awe:.3,open:.9,mouth:talk(t,P(11,2).s,P(11,2).e,.12)}});const b=BH();look([b.x-.55,b.y+.15,b.z+.9],[0,2.7,-10.7],32)});
// 12 Perhaps, said Basil, you have never met a bishop.
add(st(12),p_(12,2),'court:',(s,t,u)=>{court(s,t,{gold:.5,b:{open:.8,ly:.4,smile:.35}});const[c,h]=front(s.B,lerp(1.25,1.05,u),.3,-.08);look(c,[h[0],h[1]-.12,h[2]],36)});
add(p_(12,2),st(13),'court:',(s,t,u)=>{court(s,t,{gold:.9,b:{open:1,ly:.4,smile:.3,mouth:talk(t,P(12,2).s,P(12,2).e,.1)}});const[c,h]=front(s.B,lerp(1.1,.9,E3(u)),-.1,-.04);look(c,[h[0],h[1]-.06,h[2]],34)});
// 13 Modestus went back to the emperor; We are beaten, he said, by that bishop
add(st(13),p_(13,1),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V,Mo=s.Mo;s.at(V_,0,-7.2,0,.05);V_.face(t,{open:.85,ly:-.2});const z=lerp(-1,-4.6,E3(clamp(u*1.2)));s.at(Mo,.1,z,PI,u<.8?walk(Mo,t,3,.06):0);Mo.step(t,u<.8?3:0,.1);look([1.5,2.1,z+3.4],[0,1.7,-6.6],42)});
add(p_(13,1),st(14),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V,Mo=s.Mo;s.at(V_,0,-7.2,0,.05);V_.face(t,{open:.9,stern:.9,fear:.15,ly:-.1});s.at(Mo,.1,-4.6,PI);Mo.hd.rotation.x=.3;Mo.arms([-.15,1.05,.4],[.15,1.05,.4]);Mo.face(t,{open:.55,mouth:talk(t,P(13,1).s,P(13,2).e,.12)});const[c,h]=front(V_,lerp(1.4,1.15,u),-.3,-.1);look(c,[h[0],h[1]-.15,h[2]],38)});
// 14 So Valens came himself, on the feast of the Epiphany; the church was packed; the psalms rolled like thunder
add(st(14),p_(14,2),'city:cw',(s,t,u)=>{s.tick(t);const V_=s.V;[0,1,2,3,4,5].forEach(i=>{const p=s.pf[i];const x=[-1.6,1.6,-2.2,2.2,-1,1][i],z=lerp(-14,-22,u)+[0,0,1.6,1.6,3.4,3.4][i];s.at(p,x,z,PI,walk(p,t+i,3.6,.08));p.step(t+i,3.6,.12)});const e=E3(u);look([lerp(.8,.2,e),lerp(1.8,2.6,e),lerp(-6,-12,e)],[0,lerp(3,5,e),-36],44)});
add(p_(14,2),st(15),'church:',(s,t,u)=>{s.tick(t,{sing:1});altarB(s,t);const e=E3(u);look([lerp(.4,0,e),lerp(1.9,4.2,e),lerp(5,-1,e)],[0,lerp(2.2,3.6,e),-20],lerp(48,44,e))});
// 15 Basil at the altar, still as a pillar; the emperor came forward with his gift; he staggered; someone reached out to steady him
add(st(15),p_(15,2),'church:',(s,t,u)=>{s.tick(t,{sing:1});altarB(s,t,{open:.75,ly:.25});const[c,h]=front(s.B,lerp(1.6,1.3,u),.3,-.2);look(c,[h[0],h[1]-.25,h[2]],38)});
add(p_(15,2),p_(15,3),'church:',(s,t,u)=>{s.tick(t,{sing:1,awe:.5});altarB(s,t);const z=lerp(-6,-12,u);vwalk(s,t,z);const e=E3(u);look([lerp(.8,.6,e),1.9,z+lerp(-3.6,-3.2,e)],[0,1.6,z],40)});
add(p_(15,3),p_(15,4),'church:',(s,t,u)=>{s.tick(t,{awe:.8});altarB(s,t);const z=lerp(-12.4,-13.4,E3(u));vwalk(s,t,z,1);const k=E3(ss(.1,.7,u));s.V.g.rotation.order='YXZ';s.V.g.rotation.z=.16*k*Math.sin(t*5)+.1*k;s.V.g.rotation.x=.1*k;s.V.g.position.y-=.1*k;look([1.6,1.7,z-2.6],[0,1.4,z],40)});
add(p_(15,4),st(16),'church:',(s,t,u)=>{s.tick(t,{awe:.8});altarB(s,t);const z=-13.4;vwalk(s,t,z,1);s.V.g.rotation.order='YXZ';s.V.g.rotation.z=lerp(.12,.02,E3(u));s.V.g.position.y-=lerp(.08,0,E3(u));const D=s.D;const k=E3(ss(0,.5,u));s.at(D,lerp(1.8,1.0,k),z-.6,-PI/2-.5);D.arms([-.2,lerp(1.0,1.5,k),lerp(.3,.55,k)],[.3,.9,.2]);D.face(t,{open:.9,awe:.4,ly:.1});look([-1.9,1.8,z-2.8],[.4,1.5,z],40)});
// 16 his closest friend Gregory of Nazianzus told this at Basil's funeral, as he remembered it
add(st(16),p_(16,2),'church:f',(s,t,u)=>{s.tick(t,{pray:1,ray:.4});s.bier.visible=true;const Gr=s.Gr;s.at(Gr,1.8,-14.4,-.6);Gr.arms([-.35,1.45,.5],[.3,.9,.2]);Gr.face(t,{open:.8,ly:-.05,mouth:talk(t,P(16,0).s,P(16,1).e,.08)});const e=E3(u);look([lerp(-2.6,-1.8,e),lerp(2.6,2.2,e),lerp(-6,-8,e)],[.8,1.4,-14],42)});
add(p_(16,2),st(17),'church:f',(s,t,u)=>{s.tick(t,{pray:1,ray:.4});s.bier.visible=true;const Gr=s.Gr;s.at(Gr,1.8,-14.4,-.6);Gr.arms([-.35,1.45,.5],[.3,.9,.2]);Gr.face(t,{open:.75,ly:-.05,mouth:talk(t,P(16,2).s,P(16,3).e,.1)});const[c,h]=front(Gr,lerp(1.3,1.1,u),-.35,-.05);look(c,[h[0],h[1]-.12,h[2]],38)});
// 17 Basil kept his church; and the Church keeps his feast on the second of January
add(st(17),p_(17,1),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-28.8,0);B.arms([-.42,1.3,.4],[.42,1.3,.4]);B.face(t,{open:.85,smile:.45});s.pf.forEach((p,i)=>{s.at(p,[-1.8,1.8,-2.6,2.6,-1,1][i],-25.8+[0,0,-1.4,-1.4,1.1,1.1][i],PI);p.face(t+i,{})});const e=E3(u);look([lerp(2.8,2.2,e),lerp(2.2,2.8,e),lerp(-19.5,-21,e)],[0,3.0,-29],46)});
add(p_(17,1),st(18),'church:',(s,t,u)=>{s.tick(t,{sing:1});altarB(s,t,{open:.7,smile:.3,ly:.2});s.B.halo.visible=true;const e=E3(u);look([lerp(0,.2,e),lerp(1.6,2.0,e),lerp(-11,-13.5,e)],[0,2.4,-19.4],lerp(42,36,e))});
// 18 They threatened to take everything; you cannot rob a man who has already given everything to God
add(st(18),p_(18,1),'court:',(s,t,u)=>{s.tick(t,{ray:1});guards(s,t);[0,1,2,3].forEach(i=>s.gd[i].g.visible=false);const e=E3(u);look([lerp(.4,.2,e),lerp(1.4,1.8,e),lerp(-5.4,-6.8,e)],[0,2.2,-10.9],lerp(42,38,e))});
add(p_(18,1),p_(18,3),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,-1.8,1.4,-PI/2-.2);B.halo.visible=true;B.arms([-.15,1.15,.55],[.3,.9,.2]);B.face(t,{open:.8,smile:.55,ly:-.1});B.g.updateMatrixWorld(true);s.bread.visible=true;const h=hw(B,B.hR);s.bread.position.set(h.x,h.y+.05,h.z);
 [[-2.9,1.0,PI/2],[-3.0,2.0,PI/2+.3],[-3.4,.2,PI/2-.2],[-3.6,2.8,PI/2+.5]].forEach(([x,z,r],i)=>{const p=s.pf[i];s.at(p,x,z,r);p.face(t+i,{open:.85,smile:.5,ly:.1});if(i==0)p.arms([-.2,1.15,.5],[.2,1.15,.5])});const e=E3(u);look([lerp(-1.1,-1.5,e),lerp(1.75,1.9,e),lerp(4.8,4.3,e)],[-2.6,1.6,1.4],lerp(42,46,e))});
add(p_(18,3),vo.total,'valley:vd',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-2,.2,s.TOP);B.halo.visible=true;pray(B);B.face(t,{open:.3,smile:.3,ly:.3});const e=E3(clamp(u*1.15));look([lerp(1.2,10,e),lerp(2.6,14,e),lerp(2.2,20,e)],[0,lerp(2.6,3,e),lerp(-2,-10,e)],lerp(38,52,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(EVERYTHING|BREAK|CONFISCATION|EXILE|TORTURE|DEATH|BLOW|BEATEN|STAGGERED|DENIED|OBEY|EMPEROR|THREATENED|ROB)$/,GOLD=/^(BASIL|BISHOP|GOD|GOD'S|CHRIST|CHURCH|CAESAREA|CAPPADOCIA|POOR|KINDNESS|HOME|EPIPHANY|PSALMS|THUNDER|ALTAR|PILLAR|GREGORY|NAZIANZUS|FEAST|JANUARY|BEND|FRIEND|STEADY)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(8,8,18,.16)');g.addColorStop(1,'rgba(8,8,18,.6)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[0,0];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'court:':1.25,'city:cw':1.0,'maproom:':1.15,'valley:vd':1.0,'cell:':.85,'church:':1.05,'church:f':1.15};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(|court\(s/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE BISHOP',-250,124,'#fff','rgba(255,255,255,.5)','8px');ln('WHO WOULD',-120,104,'#fff','rgba(255,255,255,.5)','8px');ln('NOT BEND',0,124,'#ff4a5a','rgba(255,60,80,.8)','8px');ln('SAINT BASIL THE GREAT',110,56,'#ffc93a','rgba(255,200,80,.8)','4px');ln('CAESAREA · CAPPADOCIA · c. 371',185,36,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,3).e+.6,P(18,3).e+1.7,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
