// Saint Genevieve and the Huns (Life of Saint Genevieve): lit 3D cartoon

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
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const GZ=-12.6; // where Genevieve stands, between the carts and the gate
const gat=(s,t,f={},ry=0)=>{s.at(s.G,0,GZ,ry);s.G.face(t,{open:.85,ly:.05,...f})};
// the townsmen around the carts: loading sacks
const MEN=[[-2.4,2.6,PI/2],[-.1,1.2,-PI/2],[2.5,-3.4,-PI/2],[.3,-4.6,PI/2],[-.9,-6.6,-PI/2],[-.8,-5.0,-PI/2+.3],[2.2,-7.2,-PI/2-.4],[-1.9,-6.0,.6]];
const load=(s,t,k=1)=>s.men.forEach((m,i)=>{const[x,z,r]=MEN[i];s.at(m,x,z,r);const w=.5+.5*Math.sin(t*2.6+i*1.3);m.arms([-.28,lerp(.9,1.5,w*k),.42],[.28,lerp(.9,1.5,w*k),.42]);m.hd.rotation.x=.15*w*k;m.face(t+i,{open:.8,stern:.4,ly:-.1})});
const crowd=(s,t,f={})=>s.men.forEach((m,i)=>{const x=(i%4-1.5)*1.25+(rnd(i)-.5)*.3,z=GZ+4.2+Math.floor(i/4)*1.3;s.at(m,x,z,PI+(x*-.08));m.face(t+i,{open:.85,ly:.05,...f})});
// 0 hook: an army of Huns; Paris packing to run; one woman told them: stay, and pray
add(0,p_(0,1),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.ride(t,t,-9,-5,1,1,.8);const e=E3(u);look([lerp(8,7,e),lerp(.8,1.1,e),lerp(3,2,e)],[lerp(-3,2,e),1.6,-6],42)});
add(p_(0,1),p_(0,2),'paris:pd',(s,t,u)=>{s.tick(t);load(s,t);const e=E3(u);look([lerp(-2.9,-2.6,e),2.0,lerp(6.2,5.4,e)],[-1.2,1.2,1.6],42)});
add(p_(0,2),st(1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:ss(P(0,3).s-.3,P(0,3).s+.4,t)*.9});gat(s,t,{mouth:talk(t,P(0,3).s,P(0,4).e,.1),ly:.1});crowd(s,t);s.men.forEach(m=>m.g.visible=false);const[c,h]=front(s.G,lerp(1.5,1.0,E3(u)),.2,-.05);look(c,[h[0],h[1]-.12,h[2]],38)});
// 1 title: Paris, 451
add(st(1),st(2),'paris:pd',(s,t,u)=>{s.tick(t);load(s,t);const e=E3(u);look([lerp(6,3,e),lerp(20,14,e),lerp(22,16,e)],[0,lerp(0,1.5,e),lerp(-6,-9,e)],46)});
// 2 Attila the Hun was burning his way across Gaul; word came that Paris was next
add(st(2),p_(2,1),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.at(s.At,-2,-10,.3);s.At.arms([-.4,1.0,.35],[.42,1.0,.2]);s.At.face(t,{open:.8,stern:1,ly:-.05,lx:-.2});const[c,h]=front(s.At,lerp(1.25,1.05,u),-.5,-.05);look(c,[h[0],h[1]-.15,h[2]],38)});
add(p_(2,1),p_(2,2),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.ride(t,t-p_(2,1),-20,-21,1,.9,1.1);const e=E3(u);look([lerp(-7,-8,e),lerp(2.2,2.6,e),lerp(-15,-17,e)],[-14,2.6,-30],44)});
add(p_(2,2),st(3),'paris:pd',(s,t,u)=>{s.tick(t);const m0=s.men[0];const z=lerp(-9,-2,u);s.at(m0,.4,z,0,walk(m0,t,7,.4));m0.step(t,7,.2);m0.face(t,{open:1,fear:.6,mouth:.35});s.men.slice(1).forEach((m,i)=>{const[x,zz]=MEN[i+1];s.at(m,x,zz,ryTo(x,zz,.4,z));m.face(t+i,{open:1,fear:.4,ly:.05})});look([lerp(2.6,2.2,u),2.4,z+4.6],[.4,1.5,z],42)});
// 3 men loaded their carts, ready to flee with everything they owned
add(st(3),p_(3,1),'paris:pd',(s,t,u)=>{s.tick(t);load(s,t,1.2);const e=E3(u);look([lerp(3.2,2.6,e),lerp(1.5,1.7,e),lerp(-.2,-1.6,e)],[1.4,1.2,-4],40)});
add(p_(3,1),st(4),'paris:pd',(s,t,u)=>{s.tick(t);s.carts.forEach((c,i)=>{c.position.z=s.CP[i][1]-u*1.6});s.men.forEach((m,i)=>{const[x,z]=MEN[i];s.at(m,x*.7,z-u*1.6,PI,walk(m,t+i,4.2,.1));m.step(t+i,4.2,.12);m.face(t+i,{open:.8,ly:.05})});const e=E3(u);look([lerp(.5,.2,e),lerp(2.6,2.2,e),lerp(10,7.5,e)],[0,1.8,-14],42)});
// 4 but a woman named Genevieve stood in their way; since she was a girl she had given her life to God
add(st(4),p_(4,1),'paris:pd',(s,t,u)=>{s.tick(t);const k=E3(clamp(u*1.4));s.at(s.G,lerp(-3.2,0,k),GZ,lerp(PI/2,0,k),k<1?walk(s.G,t,4,.15):0);s.G.step(t,k<1?4:0,.12);s.G.face(t,{open:.85,ly:.05});look([2.4,1.7,GZ+5],[-.6,1.5,GZ],40)});
add(p_(4,1),p_(4,2),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.6});gat(s,t,{stern:.2});s.G.arms([-.6,1.15,.2],[.6,1.15,.2]);crowd(s,t,{fear:.15});const e=E3(u);look([lerp(1.2,.8,e),lerp(3.4,3.0,e),GZ+lerp(10,8.5,e)],[0,1.5,GZ],38)});
add(p_(4,2),st(5),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.5});gat(s,t,{open:.45,ly:-.2});pray(s.G);const k=E3(u);const m=wpos(s.G.medal);const[c,h]=front(s.G,lerp(.55,1.25,k),.15,lerp(-.55,-.05,k));look(c,[lerp(m.x,h[0],k),lerp(m.y,h[1]-.1,k),lerp(m.z,h[2],k)],36)});
// 5 Do not run, she said. Fast. Pray. God will spare this city.
add(st(5),p_(5,1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.5});gat(s,t,{mouth:talk(t,P(5,0).s,P(5,0).e,.1),ly:.1});s.G.arms([-.35,1.3,.5],[.35,1.0,.3]);crowd(s,t);const e=E3(u);look([lerp(-1.6,-1.3,e),1.75,GZ+lerp(4.2,3.6,e)],[0,1.6,GZ],38)});
add(p_(5,1),p_(5,2),'paris:pd',(s,t,u)=>{s.tick(t);crowd(s,t,{fear:.2,stern:.3});gat(s,t);const m=s.men[1];const[c,h]=front(m,lerp(1.0,.9,u),.3,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(5,2),p_(5,3),'paris:pd',(s,t,u)=>{s.tick(t);crowd(s,t,{awe:.2});gat(s,t);const m=s.men[6];const[c,h]=front(m,lerp(1.0,.9,u),.35,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(5,3),st(6),'paris:pd',(s,t,u)=>{s.tick(t,{ray:1.2});gat(s,t,{ly:.5,open:.9,smile:.2,mouth:talk(t,P(5,3).s,P(5,3).e,.1)});s.G.arms([-.5,1.7,.45],[.5,1.7,.45]);const e=E3(u);look([lerp(.7,.5,e),lerp(1.2,1.0,e),GZ+lerp(2.3,1.9,e)],[0,2.2,GZ],40)});
// 6 she gathered the women of Paris in the baptistery, and they prayed through the nights and days
add(st(6),p_(6,2),'bapt:',(s,t,u)=>{s.tick(t);s.pray(t);s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.hd.rotation.x=.25;s.G.face(t,{open:.3,ly:-.3});const e=E3(u);look([lerp(4.6,4.0,e),lerp(3.6,3.0,e),lerp(4.6,4.0,e)],[0,.5,0],48)});
add(p_(6,2),st(7),'bapt:',(s,t,u)=>{s.tick(t,{gold:.5*u});s.pray(t,{sing:1});s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.hd.rotation.x=.1;s.G.face(t,{open:.35+.2*u,ly:.2,mouth:.1});const[c,h]=front(s.G,lerp(1.2,1.0,u),.35,.05);look(c,[h[0],h[1]-.1,h[2]],36)});
// 7 but the men were afraid, and fear turned ugly; a false prophet; some began to talk of killing her
add(st(7),p_(7,2),'paris:pn',(s,t,u)=>{s.tick(t);crowd(s,t,{stern:.9,fear:.3});[1,2,5,6].forEach((j,i)=>{s.men[j].arms([-.3,1.6,.4],[.3,.9,.2]);s.torch(i,s.men[j])});const e=E3(u);look([lerp(-.5,.5,e),1.7,GZ+lerp(1.6,2.2,e)],[0,1.7,GZ+6],42)});
add(p_(7,2),p_(7,3),'paris:pn',(s,t,u)=>{s.tick(t);crowd(s,t,{stern:1});[1,2,5,6].forEach((j,i)=>{s.men[j].arms([-.3,1.6,.4],[.3,.9,.2]);s.torch(i,s.men[j])});const m=s.men[0];m.arms([-.3,1.7,.7],[.3,.9,.2]);m.face(t,{stern:1,open:.9,mouth:talk(t,P(7,2).s,P(7,2).e,.14)});const[c,h]=front(m,lerp(1.1,.95,u),.4,-.05);look(c,[h[0]-.1,h[1]-.05,h[2]],38)});
add(p_(7,3),st(8),'paris:pn',(s,t,u)=>{s.tick(t);crowd(s,t,{stern:1});[1,2,5,6].forEach((j,i)=>{s.men[j].arms([-.3,1.6,.4],[.3,.9,.2]);s.torch(i,s.men[j])});gat(s,t,{open:.8,fear:.1,ly:.1});s.G.arms([-.12,1.05,.36],[.12,1.05,.36]);const e=E3(u);look([lerp(.5,.2,e),lerp(2.0,1.8,e),GZ-lerp(3.4,4.2,e)],[0,1.5,GZ+4],42)});
// 8 then a traveller came up the road from Auxerre: the archdeacon of the great bishop Germanus
add(st(8),p_(8,2),'gaul:gd',(s,t,u)=>{s.tick(t);const A=s.A,z=lerp(-14,-8,u);s.at(A,.5,z,0,walk(A,t,3.6,.12));A.step(t,3.6,.14);A.face(t,{open:.85,ly:.05});const e=E3(u);look([lerp(-1.6,-1.0,e),lerp(1.0,1.3,e),z+lerp(6,5,e)],[.4,1.9,z],40)});
add(p_(8,2),st(9),'gaul:gd',(s,t,u)=>{s.tick(t);const A=s.A,z=lerp(-8,-6.5,u);s.at(A,.5,z,0,walk(A,t,3.6,.12));A.step(t,3.6,.14);A.face(t,{open:.85,ly:.1,smile:.1});const[c,h]=front(A,1.1,.35,-.05);look(c,[h[0],h[1]-.1,h[2]],38)});
// 9 years before, Germanus had blessed her when she was a little girl; now the old bishop was dead, and he had sent her blessed bread
add(st(9),p_(9,3),'gaul:gd',(s,t,u)=>{s.tick(t);const Ge=s.Ge,gi=s.girl;s.at(gi,6,-2,-PI/2+.3);gi.g.scale.setScalar(.62);gi.medal.visible=u>.55;gi.face(t,{open:.95,ly:.6,smile:.3});s.at(Ge,7.2,-1.6,-PI/2-.3);Ge.halo.visible=true;Ge.hd.rotation.x=.35;const k=E3(ss(.1,.5,u));Ge.arms([-.15,lerp(1.0,1.15,k),lerp(.3,.55,k)],[.3,.9,.2]);Ge.face(t,{open:.6,smile:.4,ly:-.5});const e=E3(u);look([lerp(4.4,4.7,e),1.4,lerp(1.6,1.2,e)],[6.6,1.2,-1.8],40)});
add(p_(9,3),st(10),'gaul:gd',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,.5,-6,0);A.arms([-.13,1.1,.42],[.13,1.1,.42]);A.face(t,{open:.7,ly:-.35});A.g.updateMatrixWorld(true);s.bread.visible=true;const m=hw(A,A.hR).lerp(hw(A,A.hL),.5);s.bread.position.set(m.x,m.y+.04,m.z);const e=E3(u);look([lerp(1.3,.9,e),lerp(1.9,1.8,e),-6+lerp(1.5,1.1,e)],[.5,1.3,-5.8],38)});
// 10 Leave her alone, he told them. Germanus knew her. She belongs to God.
add(st(10),p_(10,1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.4});crowd(s,t,{fear:.2,awe:.3});gat(s,t,{ly:.05},0);s.at(s.A,1.4,GZ+1.6,-.15);s.A.arms([-.5,1.6,.45],[.5,1.6,.45]);s.A.face(t,{open:.95,stern:.6,mouth:talk(t,P(10,0).s,P(10,0).e,.12)});const e=E3(u);look([lerp(-1.2,-.8,e),3.1,GZ+lerp(6.6,5.8,e)],[1.2,1.8,GZ+1.6],40)});
add(p_(10,1),st(11),'paris:pd',(s,t,u)=>{const k=ss(.3,.8,u);s.tick(t,{ray:.5+.8*k});gat(s,t,{open:.8,smile:.35*k,ly:-.2},.9);s.at(s.A,1.15,GZ+.75,ryTo(1.15,GZ+.75,0,GZ));s.A.arms([-.13,1.2,.5],[.13,1.2,.5]);s.A.face(t,{open:.8,smile:.3});s.A.g.updateMatrixWorld(true);s.bread.visible=true;const m=hw(s.A,s.A.hR).lerp(hw(s.A,s.A.hL),.5);s.bread.position.set(m.x,m.y+.04,m.z);s.G.arms([-.1,1.15,.45],[.1,1.15,.45]);s.G.halo.visible=k>.01;s.G.halo.scale.setScalar(Math.max(.01,k));const e=E3(u);look([lerp(-1.75,-1.5,e),lerp(1.9,1.85,e),GZ+lerp(4.0,3.6,e)],[.58,1.55,GZ+.38],40)});
// 11 the anger broke; the carts stood still; and Paris stayed, and prayed
add(st(11),p_(11,1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.6});crowd(s,t,{open:.5,ly:-.4});s.men.forEach(m=>{m.hd.rotation.x=.3*E3(u)});const e=E3(u);look([lerp(-.3,.2,e),2.3,GZ+lerp(.4,.8,e)],[0,1.4,GZ+5],42)});
add(p_(11,1),p_(11,2),'paris:pd',(s,t,u)=>{s.tick(t);s.carts.forEach((c,i)=>c.position.z=s.CP[i][1]-1.6);const e=E3(u);look([lerp(1.6,1.2,e),lerp(4.6,4.0,e),lerp(9.5,8,e)],[0,.8,-4],44)});
add(p_(11,2),st(12),'bapt:',(s,t,u)=>{s.tick(t,{gold:.8});s.pray(t,{men:1,sing:1});s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.halo.visible=true;s.G.face(t,{open:.3,ly:-.3});const e=E3(u);look([lerp(-.4,.4,e),lerp(4.6,4.2,e),lerp(-6.2,-5.8,e)],[0,.6,1.5],46)});
// 12 and Attila turned away; his army never came to Paris; it marched south, on Orleans
add(st(12),p_(12,2),'gaul:gm',(s,t,u)=>{s.tick(t,{tor:1,torZ:-30});const k=E3(ss(.35,.85,u));s.at(s.At,0,-6,lerp(PI,PI/2+.6,k),gh(0,-6));s.At.hd.rotation.y=-.3*k;s.At.arms(k>.5?[-.3,1.6,.7]:[-.4,1.0,.35],[.42,1.0,.2]);s.At.face(t,{open:.8,stern:1,ly:-.05});look([lerp(1.4,1.8,u),1.6,-6+lerp(2.4,2.0,u)],[0,1.9,-6],40)});
add(p_(12,2),st(13),'gaul:gm',(s,t,u)=>{s.tick(t,{tor:1,torZ:-34,torX:-(t-p_(12,2))*4});s.ride(t,t-p_(12,2),10,-14,-1,.8,1.1);const e=E3(u);look([lerp(8,10,e),lerp(2.0,3.4,e),lerp(2,4,e)],[lerp(4,-6,e),1.6,-16],44)});
// 13 so says her Life, written eighteen years after her death; historians still argue why Attila turned
add(st(13),p_(13,3),'bapt:',(s,t,u)=>{s.tick(t,{ray:.4});const e=E3(u);const L_=s.lec.position;look([L_.x+lerp(.5,.35,e),lerp(1.95,1.85,e),L_.z+lerp(.95,.75,e)],[L_.x,1.3,L_.z],38)});
add(p_(13,3),st(14),'paris:pm',(s,t,u)=>{s.tick(t);s.carts.forEach((c,i)=>c.position.z=s.CP[i][1]-1.6);const e=E3(u);look([lerp(-9,-6,e),lerp(16,15,e),lerp(-32,-33,e)],[0,1,-4],44)});
// 14 once on a dark night the wind blew out her candle; she took it in her hand, and it lit again
const walkers=(s,t,z,still)=>{const G_=s.G;s.at(G_,0,z,PI,still?0:walk(G_,t,3.2,.05));G_.step(t,still?0:3.2,.1);G_.arms([-.1,1.2,.38],[.3,.9,.2]);[[-.95,.5],[.95,.7]].forEach(([x,dz],i)=>{const w=s.Wm[i];s.at(w,x,z+dz,PI,still?0:walk(w,t+i,3.2,.12));w.step(t+i,still?0:3.2,.1);w.face(t+i,{open:.85,ly:.05})});G_.g.updateMatrixWorld(true);const h=hw(G_,G_.hR).lerp(hw(G_,G_.hL),.5);s.cdl.visible=true;s.cdl.position.set(h.x,h.y+.1,h.z);s.cf.visible=s.cf.o>.01;s.cf.position.set(h.x,h.y+.3,h.z);s.cf.tick(t);return h};
add(st(14),p_(14,2),'gaul:gn',(s,t,u)=>{s.tick(t);s.cf.set(1);const z=lerp(-2,-5,u);walkers(s,t,z);s.G.face(t,{open:.85,ly:.05});const e=E3(u);look([lerp(.8,.6,e),2.0,z+lerp(3.8,3.4,e)],[0,1.2,z-10],44)});
add(p_(14,2),p_(14,3),'gaul:gn',(s,t,u)=>{s.tick(t);const o=1-ss(.15,.35,u);s.cf.set(o);const h=walkers(s,t,-5.4,1);s.G.face(t,{open:1,fear:.3*(1-o),ly:-.1});s.Wm.forEach((w,i)=>w.face(t+i,{open:1,fear:.6*(1-o)}));const[c,hh]=front(s.G,lerp(1.2,1.0,u),.2,-.2);look(c,[hh[0],hh[1]-.35,hh[2]],38)});
add(p_(14,3),st(15),'gaul:gn',(s,t,u)=>{s.tick(t);const k=ss(.35,.55,u);s.cf.set(k*(1+.5*Math.exp(-(u-.5)*10)*(u>.5)));const h=walkers(s,t,-5.4,1);s.G.arms([-.1,1.25,.42],[.1,1.2,.42]);s.G.halo.visible=k>.01;s.G.halo.scale.setScalar(Math.max(.01,k));s.G.face(t,{open:.7+.2*k,smile:.35*k,ly:-.35});s.Wm.forEach((w,i)=>w.face(t+i,{open:1,awe:k,ly:.05}));const[c,hh]=front(s.G,lerp(1.05,1.25,u),-.25,-.2);look(c,[hh[0],hh[1]-.3,hh[2]],38)});
// 15 Paris made her its patron, and keeps her feast on the third of January
add(st(15),st(16),'paris:pm',(s,t,u)=>{s.tick(t,{ray:1});gat(s,t,{open:.85,smile:.45,ly:.1},PI);s.G.halo.visible=true;s.G.arms([-.45,1.35,.4],[.45,1.35,.4]);const e=E3(u);look([lerp(.8,.4,e),lerp(1.4,1.8,e),GZ-lerp(5.6,4.4,e)],[0,2.2,GZ],42)});
// 16 fear told Paris to run; a woman told it to pray; Paris still remembers which one was right
add(st(16),p_(16,1),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.ride(t,t-st(16),-9,-9,1,1,1.0);const e=E3(u);look([0,lerp(1.0,1.3,e),5],[0,1.6,-10],lerp(44,40,e))});
add(p_(16,1),p_(16,2),'bapt:',(s,t,u)=>{s.tick(t,{gold:1});s.pray(t,{men:1});s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.halo.visible=true;s.G.hd.rotation.x=.05;s.G.face(t,{open:.45,ly:.3,smile:.2});const[c,h]=front(s.G,lerp(1.2,1.0,u),-.3,.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(16,2),vo.total,'paris:pm',(s,t,u)=>{s.tick(t,{ray:.8});s.carts.forEach((c,i)=>c.position.z=s.CP[i][1]-1.6);gat(s,t,{open:.8,smile:.4},PI);s.G.halo.visible=true;pray(s.G);const e=E3(clamp(u*1.1));look([lerp(.6,10,e),lerp(1.8,18,e),GZ-lerp(3.2,31,e)],[0,lerp(2,0,e),lerp(GZ,-4,e)],lerp(40,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(HUNS|RUN|ATTILA|BURNING|FLEE|FEAR|UGLY|FALSE|PROPHET|KILLING|NEXT|ARMY|DEAD|ANGER)$/,GOLD=/^(GENEVIEVE|GOD|PRAY|PRAYED|STAY|STAYED|FAST|BAPTISTERY|GERMANUS|BLESSED|BREAD|CANDLE|LIT|PATRON|FEAST|JANUARY|AUXERRE|SPARE|LIFE|PARIS|WOMAN|ARCHDEACON)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(10,8,20,.16)');g.addColorStop(1,'rgba(10,8,20,.6)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[0,0];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'gaul:gs':1.15,'gaul:gd':1.0,'gaul:gm':1.05,'gaul:gn':1.35,'paris:pd':1.15,'paris:pn':1.3,'paris:pm':1.0,'bapt:':1.2};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE HUNS',-250,124,'#ff4a5a','rgba(255,60,80,.8)','8px');ln('ARE COMING.',-120,100,'#fff','rgba(255,255,255,.5)','8px');ln('SHE SAID: STAY.',0,92,'#fff','rgba(255,255,255,.5)','6px');ln('SAINT GENEVIEVE',110,62,'#ffc93a','rgba(255,200,80,.8)','4px');ln('PARIS · AD 451',185,38,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,3).e+.6,P(16,3).e+1.7,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
