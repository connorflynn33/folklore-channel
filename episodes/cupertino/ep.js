// Saint Joseph of Cupertino, the friar who flew: lit 3D cartoon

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
// ======== Saint Joseph of Cupertino, the friar who flew: skies, textures, people, sets
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
SKY.td={top:'#3a78c8',mid:'#a8d0f0',bot:'#fff2d0',cd:'#e0e4ea',cl:'#ffffff',sun:'#fff0c0',sd:[.5,.55,.5],cov:.3,brk:.8,speed:.25};   // bright Apulian noon
LT.td={sun:['#fff0d4',2.8],hemi:['#c8e0ff','#a08050',1.15],fog:['#f0e8d8',.009]};
SKY.tg={top:'#2e4a9a',mid:'#f0a880',bot:'#ffd890',cd:'#b08090',cl:'#ffd8b0',sun:'#ffb060',sd:[-.2,.35,-.9],cov:.5,brk:1,speed:.3};  // golden evening
LT.tg={sun:['#ffc080',2.4],hemi:['#c0b0e0','#7a5030',1.1],fog:['#f0c8a0',.01]};
SKY.hn={top:'#02030c',mid:'#0c1434',bot:'#24305a',cd:'#080c1c',cl:'#2a3456',sun:'#c0ccff',sd:[.35,.45,-.8],cov:.3,brk:.2,speed:.25};
LT.hn={sun:['#9ab0ff',.8],hemi:['#2a3a7a','#0a0c16',.75],fog:['#0c1228',.018]};
SKY.hg={top:'#4a7ac8',mid:'#f8c8a0',bot:'#fff0c8',cd:'#f0c0b0',cl:'#fff8ee',sun:'#ffe0a0',sd:[.1,.5,-.85],cov:.55,brk:1,speed:.35};
LT.hg={sun:['#ffe0b0',2.6],hemi:['#d0d8ff','#8a6a50',1.2],fog:['#f8e0c8',.008]};
const limeT=(c='#f2ece0',rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.22)','rgba(160,140,110,.08)','rgba(200,180,150,.08)']);x.fillStyle='rgba(120,100,70,.18)';x.fillRect(0,h-18,w,18)},rx,ry);
const checkT=(a='#e8e0d0',b='#5a3a30',n=8,rx=4,ry=4)=>tex(512,512,(x,w,h)=>{const q=w/n;for(let r=0;r<n;r++)for(let i=0;i<n;i++){x.fillStyle=(r+i)%2?a:b;x.fillRect(i*q,r*q,q,q)}blotP(x,w,h,['rgba(255,255,255,.06)','rgba(0,0,0,.05)'])},rx,ry);
const damaskT=(c,d)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle=d;for(let r=0;r<4;r++)for(let i=0;i<4;i++){const a=i*64+(r%2)*32,b=r*64+32;x.beginPath();x.ellipse(a,b,12,24,0,0,7);x.fill();x.beginPath();x.ellipse(a,b,24,8,0,0,7);x.fill()}},4,3);
const fire=(s,pos,sz=1,li=0,col='rgba(255,170,70,1)')=>{const g=G();g.position.set(...pos);const f1=glow(col,.9*sz),f2=glow('rgba(255,236,170,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ffa050',li,10*sz+4,1.6);l.position.y=.3*sz;g.add(l)}g.o=1;g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k*g.o);f2.scale.set(.45*sz*k*g.o+.001,.6*sz*k*g.o+.001,1);if(l)l.intensity=li*k*g.o};g.set=o=>{g.o=o;g.visible=o>.01};s.add(g);return g};
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
const nightSky=(s,mode)=>{stars(s.dome,700);const d=V(...SKY[mode].sd).normalize().multiplyScalar(120);const mn=glow('rgba(230,236,255,1)',12);mn.position.copy(d);s.dome.add(mn);const m2=mesh(new T.CircleGeometry(2.6,40),new T.MeshBasicMaterial({color:'#f4f6ff',fog:false}),d.toArray());m2.lookAt(0,0,0);s.dome.add(m2)};
const halo=(p,y=.04,r=.36)=>{p.halo=mesh(new T.TorusGeometry(r,.03,10,48),goldM,[0,y,-.2],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(r*.92,40),new T.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:.38,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function folk(o={}){const sk=o.skin||'#e0aa86';const p=person({robe:o.robe||'#b89868',skin:sk,hair:o.hair||'#3a2414',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,tufts:o.tufts,nohair:o.nohair,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#4a3018':o.belt,beltW:o.beltW,beltM:o.beltM,iris:o.iris||'#2a1a10',brow:o.brow||'#2a1a0c',nose:o.nose,robeMap:o.robeMap,bh:o.bh,ns:o.ns,armW:o.armW});
 feetOf(p,o.shoe||'#5a3a22',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;if(p.aura)p.aura.visible=false;p.barefoot(!!o.bare);p.g.rotation.order='XYZ';p.g.rotation.z=0;p.g.scale.setScalar(o.sc||1)};return p}
const longBeard=(p,c,l=.34)=>{const m=M({color:c,roughness:.85});const b=mesh(new T.ConeGeometry(.15,l,18),m,[0,-.3-l*.32,.08],[PI+.18,0,0],[1,1,.6]);p.hd.add(b);return b};
const cord=(p,c='#f0ead8')=>{const m=M({color:c});p.g.add(mesh(new T.TorusGeometry(.245,.022,8,30),m,[0,.95,0],[PI/2,0,0],[1,.8,1]));p.g.add(cyl(.018,.018,.62,m,[.12,.62,.25],[.06,0,.05]));for(const y of[.5,.42,.36])p.g.add(sph(.03,m,[.13,y,.27]))};
const hoodBack=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});p.g.add(mesh(new T.SphereGeometry(.2,20,12,0,PI*2,0,PI*.5),m,[0,1.36,-.26],[-2.2,0,0],[1.1,.7,.6]));p.g.add(mesh(new T.CylinderGeometry(.2,.3,.12,26,1,true),m,[0,1.42,-.01],[0,0,0],[1,1,.86]))};
// Joseph: the grey-black habit of the Conventual friars, a white cord, tonsure, short dark beard, wide wondering eyes
function joseph(){const p=folk({robe:'#3a3a40',robeMap:habitT('#3a3a42'),skin:'#e2b08a',hair:'#2a1a10',bald:1,beard:0,beardC:'#2a1a10',seed:.42,wide:.96,belt:0,iris:'#3a2410',brow:'#2a160a',nose:'#cc8e6c',bare:1});
 {const bm=M({color:'#2a1a10',roughness:.9});p.hd.add(sph(.2,bm,[0,-.2,.03],[1.02,.62,.78]),mesh(new T.TorusGeometry(.05,.012,6,12,PI),bm,[0,-.075,.208],[0,0,PI],[1.2,.5,1]))}cord(p);hoodBack(p,'#3a3a42');
 p.aura=glow('rgba(255,226,150,1)',3.2);p.aura.position.y=1.2;p.aura.visible=false;p.g.add(p.aura);halo(p);ink(p.g);return p}
// Giuseppe as a boy: a patched brown tunic, a mop of hair
function boy(){const p=folk({robe:'#9a6a3a',skin:'#ecb890',hair:'#3a2210',seed:.2,wide:.9,belt:'#5a3a1a',iris:'#3a2410',tufts:1,shoe:'#5a3a1a',sc:.66,bare:1});
 p.g.add(box(.16,.14,.02,M({map:TX.cloth('#6a7a4a',1,1)}),[.12,.7,.33],[-.1,0,.2]));ink(p.g);return p}
// Capuchin friars: brown habit, a long pointed hood, long beards
function capuchin(i){const c=['#6a4428','#5e3c22','#73492a'][i%3];const p=folk({robe:c,robeMap:habitT(c),skin:['#d8a47e','#e0b08c','#c8946e'][i%3],hair:['#5a4030','#8a8070','#2a1a10'][i%3],bald:1,beard:1,beardC:['#5a4030','#a8a098','#2a1a10'][i%3],seed:.6+i*.3,wide:1.02,belt:0,bare:1});longBeard(p,['#5a4030','#a8a098','#2a1a10'][i%3],.28);cord(p,'#e8dcc0');
 const m=M({map:TX.cloth(c,2,2),side:2});p.g.add(mesh(new T.ConeGeometry(.2,.5,16,1,true),m,[0,1.7,-.26],[-.9,0,0]));ink(p.g);return p}
// Conventual brothers (grey-black, like Joseph)
function brother(i){const p=folk({robe:'#3e3e46',robeMap:habitT(['#3e3e46','#44424a','#38383e'][i%3]),skin:['#d8a47e','#ecbc9c','#c8946e','#e0b090'][i%4],hair:['#2a1a10','#6a5a4a','#4a2a18'][i%3],bald:1,beard:i%2?1:0,seed:.1+i*.37,wide:1.0+(i%3)*.05,belt:0,bare:1});cord(p);hoodBack(p,'#3e3e46');ink(p.g);return p}
// a bishop: violet choir dress, white rochet, a white mitre with gold bands, grey beard
function bishop(){const p=folk({robe:'#f0ebe0',skin:'#e0b090',hair:'#b8b0a8',bald:1,beard:3,beardC:'#c8c0b8',seed:.77,wide:1.12,belt:0,shoe:'#6a1a3a'});
 cloak(p,'#6a2a6a',{border:'#e0b850',a0:.35,span:1.95,w:1.12});p.g.add(mesh(new T.CylinderGeometry(.27,.36,.34,28,1,true),M({map:TX.cloth('#6a2a6a',2,2),side:2}),[0,1.32,0]));
 const mt=new T.Shape([[-.2,0],[.2,0],[.17,.3],[0,.48],[-.17,.3]].map(q=>new T.Vector2(...q)));const mm=M({color:'#f4efe2'});p.hd.add(mesh(new T.ExtrudeGeometry(mt,{depth:.3,bevelEnabled:false}),mm,[0,.14,-.15]),box(.05,.42,.31,goldM,[0,.36,0]),box(.42,.05,.31,goldM,[0,.17,0]));
 p.g.add(box(.02,.12,.01,goldM,[0,1.2,.3]),box(.07,.02,.01,goldM,[0,1.23,.3]));halo(p);ink(p.g);return p}
// Pope Urban VIII: white cassock, red mozzetta, red camauro, a pointed beard and curled moustache
function pope(){const p=folk({robe:'#f4f0e8',skin:'#e6b896',hair:'#6a5a4a',beard:2,beardC:'#5a4a3a',seed:.9,wide:1.05,belt:'#f8f4ec',beltW:.05,shoe:'#8a1a1a',nose:'#d09070',bh:.028});
 const rm=M({map:TX.cloth('#b01a22',2,2),side:2});p.g.add(mesh(new T.CylinderGeometry(.2,.42,.46,30,1,true),rm,[0,1.24,0],[0,0,0],[1,1,.9]));for(let k=0;k<5;k++)p.g.add(sph(.018,M({color:'#e8d0a0'}),[0,1.4-k*.08,.27-k*.025]));
 p.hd.add(mesh(new T.SphereGeometry(.262,30,16,0,PI*2,0,1.25),rm,[0,.02,-.01],[-.25,0,0]),mesh(new T.TorusGeometry(.25,.035,8,30),M({color:'#f4f0e8'}),[0,-.04,-.08],[PI/2-.25,0,0]));
 p.g.add(cyl(.01,.01,.2,goldM,[0,1.25,.33]),box(.07,.015,.01,goldM,[0,1.3,.335]));ink(p.g);return p}
// a Dominican of the Holy Office: white habit, black cloak and hood
function inquisitor(i){const p=folk({robe:'#eeeae0',skin:['#d8a47e','#e6b896','#c8946e'][i%3],hair:['#2a1a10','#8a8070','#4a2a18'][i%3],bald:1,beard:i==1?3:0,beardC:'#8a8070',seed:.3+i*.4,wide:1.05,belt:'#1a1414',shoe:'#1a1414',brow:'#1a100a'});cloak(p,'#1a1a1e',{a0:.5,span:1.5,w:1.1});hoodBack(p,'#1a1a1e');ink(p.g);return p}
const VF=[['#8a3a2a','#e0aa86','#2a1a10',1,0],['#3a5a7a','#ecbc9c','#3a2414',0,1],['#6a7a3a','#c8946e','#1a1410',2,0],['#a86a2a','#f0c4a4','#7a4a20',0,1],['#5a3a5a','#dcae8a','#8a8070',3,0],['#2a4a4a','#c08a6a','#1a1410',0,1],['#b89a5a','#e0b090','#5a3a20',1,0],['#7a2a3a','#e8b898','#3a2010',0,1],['#4a5a8a','#d09a74','#2a1a10',2,0],['#8a6a4a','#d8a47e','#c0a070',0,1]];
const veil=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});p.hd.add(mesh(new T.SphereGeometry(.29,26,16,0,PI*2,0,PI*.62),m,[0,.02,-.07],[-.98,0,0],[1.04,1.06,1.06]));p.g.add(mesh(new T.CylinderGeometry(.17,.34,.5,26,1,true,PI*.42,PI*1.16),m,[0,1.36,-.03],[0,0,0],[1,1,.86]))};
function villager(i){const[c,sk,h,b,w]=VF[i%VF.length];const p=folk({robe:c,skin:sk,hair:h,beard:w?0:b,seed:.17+i*.31,wide:w?.92:(i%3==0?1.12:1.0),brow:'#2a1a0c',tufts:!w&&i%4==0,belt:w?0:(i%2?'#4a3018':'#2a1a10')});
 if(w){veil(p,['#f0e8d8','#c8a060','#7a3a2a','#e0d8c8'][i%4]);p.g.add(mesh(new T.CylinderGeometry(.27,.37,.5,26,1,true),M({map:TX.cloth('#f0e8d8',2,2),side:2}),[0,.55,.02],[0,0,0],[1,1,.86]))}
 else if(i%3==1)p.hd.add(mesh(new T.CylinderGeometry(.2,.26,.16,20),M({color:['#3a2a1a','#6a2a1a','#2a3a2a'][i%3]}),[0,.2,-.02],[-.1,0,0]));ink(p.g);return p}
function kid(i){const p=folk({robe:['#c06a3a','#4a7a9a','#8a9a4a'][i%3],skin:['#ecbc9c','#d8a47e','#f0c8a8'][i%3],hair:['#2a1a10','#6a3a18','#1a1410'][i%3],seed:.5+i*.2,wide:.9,tufts:1,sc:.62,bare:1});ink(p.g);return p}
// the statue of Our Lady: painted wood, a blue mantle with stars, a gold crown, a soft glow
function madonna(){const p=person({robe:'#f4ece0',skin:'#f2dcc8',hair:'#5a3a20',seed:.01,wide:.95,belt:'#d8b060',iris:'#3a3040',brow:'#5a3a20',nose:'#e8c0a8'});veil(p,'#2a4aa0');cloak(p,'#2a4aa0',{border:'#e8c060',a0:.5,span:1.05});
 p.hd.add(mesh(new T.CylinderGeometry(.19,.15,.14,12,1,true),goldM,[0,.27,-.02]),...[0,1,2,3,4,5].map(k=>mesh(new T.ConeGeometry(.03,.09,6),goldM,[Math.sin(k*PI/3)*.18,.38,Math.cos(k*PI/3)*.18-.02])));
 p.face(0,{open:.4,ly:-.35,smile:.25});p.arms([-.14,1.1,.36],[.14,1.1,.36]);p.g.add(box(.9,.5,.9,M({map:TX.wood('#c8a050',3),metalness:.3,roughness:.4}),[0,-.25,0]));halo(p,.04,.42);p.halo.visible=true;ink(p.g);return p}
const olive=(seed)=>{const tm=M({map:TX.wood('#5a4a3a',2),roughness:1}),lm=M({color:'#7a8a5a',roughness:.95}),lm2=M({color:'#5a6a44',roughness:.95});const g=G();
 for(let k=0;k<3;k++){const a=k*2.1+seed;g.add(cyl(.09,.16,1.6,tm,[Math.sin(a)*.12,.75,Math.cos(a)*.12],[Math.sin(a)*.25,0,Math.cos(a)*.25]))}
 for(let i=0;i<8;i++){const a=rnd(seed+i)*PI*2,r=.4+rnd(seed+i+.3)*.6;g.add(sph(.45+rnd(seed+i+.6)*.3,i%2?lm:lm2,[Math.cos(a)*r,1.7+rnd(seed+i+.9)*.6,Math.sin(a)*r],[1,.65,1]))}return ink(g)};
const plate=()=>mesh(new T.CylinderGeometry(.16,.12,.025,20),M({color:'#f0ece0',roughness:.35}),[0,0,0]);
const book=(w=.5,d=.36)=>{const g=G(box(w,.04,d,M({color:'#6a2418'}),[0,0,0]));const pg=tex(256,192,(x,ww,hh)=>{x.fillStyle='#f4ead0';x.fillRect(0,0,ww,hh);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(ww/2-2,0,4,hh);x.fillStyle='#a82a1a';x.font='bold 34px serif';x.fillText('B',14,40);x.fillText('L',ww/2+14,40);x.fillStyle='#2a1a10';for(let i=0;i<9;i++){x.fillRect(i<1?44:14,22+i*18,ww/2-28-(i<1?30:0)-rnd(i)*20,5);x.fillRect(ww/2+(i<1?44:14),22+i*18,ww/2-28-(i<1?30:0)-rnd(i+4)*20,5)}});g.pg=mesh(new T.PlaneGeometry(w*.96,d*.94),M({map:pg,roughness:.8}),[0,.024,0],[-PI/2,0,0],1,{c:0});g.add(g.pg);return g};
const verseGlow=()=>{const g=glow('rgba(255,220,120,1)',.5);g.visible=false;return g};
// ======== Copertino: white lime-washed houses with flat roofs, a baroque church, olive groves, a stone street
S.town=(mode='td')=>{const s=new T.Scene();light(s,mode,16);if(mode=='tn')nightSky(s,mode);
 s.add(K.ground(300,80,M({map:tex(512,512,(x,w,h)=>{x.fillStyle='#a88a5a';x.fillRect(0,0,w,h);blotP(x,w,h,['#b89a68aa','#8a6a42aa','#c8aa78aa','#7a7a4a88'])},24,24),roughness:1}),(x,z)=>Math.abs(x)<9&&z>-24&&z<16?0:.4*Math.sin(x*.05+z*.07)+.2*Math.sin(x*.13-z*.11)));
 s.add(mesh(new T.PlaneGeometry(6,40),M({map:paveT(2,12),color:'#e8dcc0'}),[0,.02,-4],[-PI/2,0,0],1,{c:0}));
 const HC=['#f4efe4','#f0e6d4','#f8f2e8','#ece0cc','#f2ead8'],SH=['#3a7a6a','#4a6a9a','#7a4a2a','#3a6a4a'];
 const house=(w,h,d,i)=>{const g=G(box(w,h,d,M({map:limeT(HC[i%5],1,1)}),[0,h/2,0]),box(w+.1,.22,d+.1,M({map:limeT('#e8dcc8',1,1)}),[0,h+.11,0]));
  const dm=new T.Shape();dm.moveTo(-.5,0);dm.lineTo(-.5,1.3);dm.absarc(0,1.3,.5,PI,0,true);dm.lineTo(.5,0);g.add(mesh(new T.ShapeGeometry(dm),M({color:'#3a2616'}),[w*.18,0,d/2+.02],[0,0,0],1,{c:0}));
  for(let k=0;k<2;k++){const x=(k-.5)*w*.5-w*.05;if(Math.abs(x-w*.18)<.7&&h<3.6)continue;g.add(mesh(new T.PlaneGeometry(.5,.7),new T.MeshBasicMaterial({color:mode=='tn'?'#ffb050':'#2a2420'}),[x,h*.7,d/2+.02],[0,0,0],1,{c:0,r:0}),box(.26,.72,.04,M({color:SH[(i+k)%4]}),[x-.38,h*.7,d/2+.04]),box(.26,.72,.04,M({color:SH[(i+k)%4]}),[x+.38,h*.7,d/2+.04]))}
  if(i%4==1)g.add(mesh(new T.SphereGeometry(.9,20,10,0,PI*2,0,PI/2),M({map:limeT('#f4efe4',1,1)}),[-w*.2,h+.2,0]));
  if(i%3==0)for(let k=0;k<3;k++)g.add(mesh(new T.CylinderGeometry(.12,.09,.2,10),M({color:'#b8683a'}),[(k-1)*.35,h+.32,d/2-.2]),sph(.14,M({color:'#4a8a3a'}),[(k-1)*.35,h+.5,d/2-.2]));return ink(g)};
 for(const sd of[-1,1])for(let i=0;i<5;i++){const z=10-i*4.4;const hh=house(3.8,3+rnd(i*3+sd)*1.8,4,i+(sd>0?2:0));hh.position.set(sd*5.4,0,z);hh.rotation.y=-sd*PI/2;s.add(hh)}
 for(let i=0;i<26;i++){const a=rnd(i*5.1)*PI*2,r=10+rnd(i*2.3)*8;const x=Math.sin(a)*r,z=-2+Math.cos(a)*r;if(Math.abs(x)<8.5&&z<14&&z>-24)continue;const hh=house(3+rnd(i)*2,2.6+rnd(i+.5)*2,3.4,i);hh.position.set(x,0,z);hh.rotation.y=a;s.add(hh)}
 // the church at the end of the street: a baroque front in honey-coloured stone, a bell tower
 const cs=M({map:stoneT('#d8b880',3,3,'#a88a5a')});const cf=G(box(8,9,1.2,cs,[0,4.5,0]),box(8.6,.5,1.5,cs,[0,9.2,0]));const pd=roofP(6,2.2,1.3,cs);pd.position.set(0,9.4,0);cf.add(pd);
 for(const x of[-2.6,-1.6,1.6,2.6])cf.add(cyl(.28,.3,6.5,M({map:stoneT('#e8c890',1,2,'#b89a68')}),[x,3.25,.75]));
 cf.add(mesh(new T.ShapeGeometry(archShape(2.2,4.2,2.6,1.0)),M({color:'#2a1a10'}),[0,0,.61],[0,0,0],1,{c:0}));
 const dd=M({map:TX.wood('#4a2a16',4)});s.door=box(1.9,3.4,.1,dd,[0,1.7,.66]);cf.add(s.door);
 cf.add(mesh(new T.CircleGeometry(.75,30),new T.MeshBasicMaterial({color:mode=='tn'?'#ffc060':'#3a4a6a'}),[0,6.6,.61],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(.8,.1,8,30),cs,[0,6.6,.62]));
 cf.add(box(.14,1.1,.14,goldM,[0,11.9,0]),box(.6,.14,.14,goldM,[0,12.1,0]));
 const tw=G(box(2.6,13,2.6,cs,[0,6.5,0]),box(2.9,.4,2.9,cs,[0,13.2,0]),mesh(new T.ConeGeometry(1.5,2.6,8),M({map:tileT(2,2)}),[0,14.6,0]));for(const sd of[-1,1])tw.add(mesh(new T.ShapeGeometry(archShape(.9,1.6,1.1,.4)),M({color:'#2a1a10'}),[0,11.2,sd*1.31],[0,sd<0?PI:0,0],1,{c:0}));tw.position.set(5.6,0,-.6);cf.add(tw);
 cf.position.set(0,0,-20);s.add(ink(cf));
 // the olive groves and dry-stone walls around the town
 for(let i=0;i<60;i++){const a=rnd(i+.7)*PI*2,r=26+rnd(i*1.9)*40;const o=olive(i);o.position.set(Math.sin(a)*r,0,Math.cos(a)*r-4);o.scale.setScalar(1.1+rnd(i)*.6);s.add(o)}
 for(const sd of[-1,1]){const o=olive(sd*7);o.position.set(sd*3.2,0,13);s.add(o)}
 const wm=M({map:stoneT('#c8b898',8,1,'#8a7a5a')});for(let i=0;i<8;i++){const a=i/8*PI*2;s.add(box(18,1,.7,wm,[Math.sin(a)*34,.5,Math.cos(a)*34-4],[0,a,0]))}
 s.add(K.mountains(-140,6,mode=='tn'?'#0c1430':mode=='tg'?'#b890a0':'#a8b8c8',11,500));
 // people
 s.J=joseph();s.B=boy();s.kids=[0,1,2].map(kid);s.V=[0,1,2,3,4,5,6,7,8,9].map(villager);s.C=capuchin(0);[s.J,s.B,s.C,...s.kids,...s.V].forEach(p=>s.add(p.g));
 s.bund=ink(G(sph(.16,M({map:TX.cloth('#c8b088',1,1)}),[0,0,0],[1,.8,1]),cyl(.012,.012,.7,M({map:TX.wood('#5a3a1e',1)}),[0,.2,-.15],[.9,0,0])));s.add(s.bund);s.bund.visible=false;
 s.gr=rays(6,V(-.15,.95,-.3),V(0,0,-2),40,'255,228,170',5);s.add(s.gr);
 s.birds=[0,1,2,3,4,5].map(i=>{const m=M({color:'#2a2420'});const b=G(box(.08,.04,.2,m),mesh(new T.PlaneGeometry(.5,.12),m,[-.25,0,0],[-PI/2,0,0],1,{c:0}),mesh(new T.PlaneGeometry(.5,.12),m,[.25,0,0],[-PI/2,0,0],1,{c:0}));b.children[1].material=new T.MeshBasicMaterial({color:'#2a2420',side:2});b.children[2].material=b.children[1].material;s.add(b);return b});
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.gr.set(o.ray||0,t);s.birds.forEach((b,i)=>{const a=t*.3+i*1.1;b.position.set(Math.sin(a)*(9+i)-2,12+i*.8+Math.sin(t+i),-14+Math.cos(a)*(6+i*.5));b.rotation.y=a+PI/2;const f=Math.sin(t*9+i)*.5;b.children[1].rotation.z=f;b.children[2].rotation.z=-f})};
 s.reset=()=>{[s.J,s.B,s.C,...s.kids,...s.V].forEach(p=>{p.re();p.g.visible=false});s.bund.visible=false};return s};
// ======== the friary kitchen: a low stone vault, a hearth, copper pans, a table of stacked plates
S.kit=()=>{const s=new T.Scene();inside(s,['#c8b8a8','#3a2a20',.55],['#1a1210',.03]);
 s.add(mesh(new T.PlaneGeometry(12,12),M({map:tileT(6,6),roughness:.6}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:limeT('#d8ccb4',3,1),side:2});s.add(mesh(new T.CylinderGeometry(3.6,3.6,12,24,1,true,PI/2,PI),wl,[0,2.4,0],[PI/2,0,0],[1,1,.9],{c:0}));s.add(box(7.4,6,.3,wl,[0,3,-5]),box(7.4,6,.3,wl,[0,3,5.6]));
 s.add(box(.3,2.2,12,wl,[-3.5,1.1,0]),box(.3,2.2,12,wl,[3.5,1.1,0]));
 // the hearth with a fire and a pot
 const st=M({map:stoneT('#8a7a64',2,1)});s.add(ink(G(box(2.6,.6,1.2,st,[0,.3,-4.3]),box(.4,2.2,1.2,st,[-1.3,1.1,-4.3]),box(.4,2.2,1.2,st,[1.3,1.1,-4.3]),box(3,.5,1.4,st,[0,2.3,-4.25]))));
 s.fires=[fire(s,[0,.75,-4.3],1.1,6)];s.add(ink(G(sph(.35,M({color:'#2a2624',metalness:.5,roughness:.5}),[0,1.2,-4.3],[1,.8,1]))));
 const cu=M({color:'#c8703a',metalness:.75,roughness:.3});for(let k=0;k<5;k++)s.add(ink(G(cyl(.22-k*.02,.2-k*.02,.16,cu,[-3.2,1.5+k*.05,-3+k*.75],[0,0,PI/2]),cyl(.015,.015,.3,cu,[-3.2,1.65,-3+k*.75]))));
 s.add(ink(G(box(2.8,.08,1.1,M({map:TX.wood('#7a5230',5)}),[0,.95,-.6]),...[[-1.3,-.2],[1.3,-.2],[-1.3,-1],[1.3,-1]].map(([x,z])=>box(.1,.95,.1,M({map:TX.wood('#5a3a20',1)}),[x,.47,z-.0])))));
 s.add(ink(G(box(.08,2.2,2.6,M({map:TX.wood('#6a4a2a',3)}),[3.2,1.1,-2.5]),...[.7,1.3,1.9].map(y=>box(.5,.05,2.6,M({map:TX.wood('#6a4a2a',3)}),[3.0,y,-2.5])))));
 for(let k=0;k<6;k++)s.add(mesh(new T.CylinderGeometry(.12,.1,.24,14),M({color:['#c8a070','#a86a3a','#e0d4b8'][k%3]}),[3.0,.87+(k%2)*.6,-3.4+k*.35]));
 s.pl=[];for(let k=0;k<8;k++){const p=plate();s.add(p);s.pl.push(p)}
 s.shards=[];for(let k=0;k<14;k++){const m=mesh(new T.CircleGeometry(.07+rnd(k)*.05,3),M({color:'#f0ece0',side:2,roughness:.35}),[0,0,0],[-PI/2,0,rnd(k)*6]);s.add(m);s.shards.push(m)}
 s.win=mesh(new T.PlaneGeometry(1,1.4),new T.MeshBasicMaterial({color:'#fff4d8'}),[3.33,3.2,1.2],[0,-PI/2,0],1,{c:0,r:0});s.add(s.win);
 dirL(s,[10,8,2],1.2,'#fff0d8',8,[0,0,0]);s.ray=rays(3,V(1,.7,0),V(0,0,1),14,'255,236,200',1.5);s.add(s.ray);
 s.J=joseph();s.Cs=[0,1].map(capuchin);[s.J,...s.Cs].forEach(p=>s.add(p.g));
 s.tick=t=>{s.fires.forEach(f=>f.tick(t));s.ray.set(.8,t)};
 s.stack=(p,drop=0)=>{p.g.updateMatrixWorld(true);const h=hw(p,p.hR).lerp(hw(p,p.hL),.5);s.pl.forEach((q,k)=>{const d=clamp(drop*1.6-k*.06),ph=1-d;q.visible=d<.98;const dz=k*.06;q.position.set(h.x+(rnd(k)-.5)*d*1.4,lerp(h.y+.05+k*.03,.02,d*d),h.z+.2+(rnd(k+.5)-.2)*d*1.1);q.rotation.set(d*rnd(k+.2)*4,0,d*rnd(k+.4)*3)});s.shards.forEach((m,k)=>{m.visible=drop>.6;m.position.set(h.x+(rnd(k+.1)-.5)*1.8,.01,h.z+.2+(rnd(k+.3)-.3)*1.5)})};
 s.reset=()=>{[s.J,...s.Cs].forEach(p=>{p.re();p.g.visible=false});s.pl.forEach(q=>q.visible=false);s.shards.forEach(m=>m.visible=false)};return s};
// ======== the halls: the bishop's study (b), the Pope's audience room (p), the Holy Office (i)
S.hall=(mode='b')=>{const s=new T.Scene();const pp=mode=='p',iq=mode=='i';inside(s,iq?['#6a7090','#1a1414',.45]:['#d0c0b0','#3a2a20',.6],iq?['#0a0a12',.04]:['#1a1210',.025]);
 s.add(mesh(new T.PlaneGeometry(16,16),M({map:checkT(pp?'#f0e8dc':'#d8d0c0',pp?'#8a2a2a':'#4a4a4a',8,5,5),roughness:.3}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const wall=M({map:pp?damaskT('#8a1a22','#a8323a'):iq?stoneT('#5a5650',4,2,'#2a2624'):damaskT('#3a5a4a','#4a6a58'),side:2});
 s.add(box(14,7,.3,wall,[0,3.5,-5]),box(.3,7,12,wall,[-6,3.5,0]),box(.3,7,12,wall,[6,3.5,0]),box(14,.5,12,M({map:TX.wood('#4a2a18',8)}),[0,7,0]));
 s.add(box(14,.4,.34,goldM,[0,6.7,-4.9]),box(14,.5,.34,M({map:TX.wood('#5a3420',6)}),[0,.25,-4.9]));
 s.win=[];for(const x of[-3.6,3.6]){s.add(ink(G(box(1.6,3.2,.1,M({color:'#2a1a10'}),[x,3.6,-4.8]))));const w=mesh(new T.PlaneGeometry(1.4,3),new T.MeshBasicMaterial({color:iq?'#8a9ac0':'#fff0d0'}),[x,3.6,-4.72],[0,0,0],1,{c:0,r:0});s.add(w)}
 dirL(s,[-4,9,8],iq?.5:1.0,iq?'#9ab0ff':'#fff0d8',8,[0,0,0]);s.ray=rays(4,V(0,.8,.6),V(0,0,-1),14,iq?'180,200,255':'255,236,200',3);s.add(s.ray);
 s.fires=[];
 if(mode=='b'){s.add(ink(G(box(2.6,.08,1.3,M({map:TX.wood('#6a3a20',5)}),[0,1.0,-1.5]),box(2.4,.9,1.1,M({map:TX.wood('#4a2a18',4)}),[0,.5,-1.5]))));s.bk=book(.56,.4);s.bk.position.set(0,1.07,-1.2);s.add(ink(s.bk));s.vg=verseGlow();s.add(s.vg);
  const bc=G(box(3,4,.5,M({map:TX.wood('#4a2a18',4)}),[0,2,0]));for(let r=0;r<4;r++)for(let k=0;k<12;k++)bc.add(box(.18,.7,.36,M({color:['#7a2a1a','#2a4a3a','#8a6a2a','#3a2a4a'][(r+k)%4]}),[-1.3+k*.22,.6+r*.95,.12]));bc.position.set(-3.6,0,-4.5);s.add(ink(bc));
  for(const x of[-.9,.9]){const c=K.candle();c.position.set(x,1.05,-1.8);c.scale.setScalar(1.6);s.add(c);s.fires.push(fire(s,[x,1.5,-1.8],.35,1.4))}
  s.chair=ink(G(box(.9,.1,.8,M({color:'#6a2a6a'}),[0,.6,0]),box(.9,1.6,.1,M({map:TX.wood('#4a2a18',2)}),[0,1.3,-.4])));s.chair.position.set(0,0,-2.6);s.add(s.chair)}
 if(pp){const dz=G(box(3.4,.4,2.4,M({color:'#8a1a22'}),[0,.2,0]),box(3.6,.2,2.6,goldM,[0,.02,0]));dz.position.set(0,0,-3.4);s.add(ink(dz));
  s.add(ink(G(box(1.2,.12,1,M({color:'#c8283a'}),[0,1.0,0]),box(1.2,2.0,.14,goldM,[0,1.9,-.45]),box(1.0,1.7,.02,M({color:'#c8283a'}),[0,1.85,-.37]),box(.14,.6,1,goldM,[-.6,1.2,0]),box(.14,.6,1,goldM,[.6,1.2,0]))).translateZ(-3.6).translateY(.4));
  const cn=G(box(2.8,.3,1.8,goldM,[0,0,0]),mesh(new T.PlaneGeometry(2.8,5),M({map:damaskT('#b01a22','#c83a3a'),side:2}),[0,-2.4,-.9],[0,0,0],1,{c:0}));cn.position.set(0,5.8,-3.6);s.add(ink(cn));
  for(const x of[-2.9,2.9]){const c=K.candle();c.position.set(x,0,-3.4);c.scale.setScalar(5);s.add(c);s.fires.push(fire(s,[x,1.25,-3.4],.55,2))}}
 if(iq){s.add(ink(G(box(4.4,.08,1.3,M({color:'#1a1a1e'}),[0,1.0,-2.6]),box(4.4,.95,1.2,M({color:'#1e1c20'}),[0,.5,-2.6]))));const cr=K.cross(1.6,'#2a1a10');cr.position.set(0,3,-4.7);s.add(ink(cr));s.bk=book(.5,.36);s.bk.position.set(-.9,1.07,-2.4);s.add(ink(s.bk));
  for(const x of[-1.9,1.9]){const c=K.candle();c.position.set(x,1.05,-2.3);c.scale.setScalar(1.6);s.add(c);s.fires.push(fire(s,[x,1.5,-2.3],.35,1.6))}}
 s.J=joseph();s.Bi=bishop();s.P=pope();s.I=[0,1,2].map(inquisitor);s.Bs=[0,1,2,3].map(brother);[s.J,s.Bi,s.P,...s.I,...s.Bs].forEach(p=>s.add(p.g));
 s.gold=rays(5,V(0,1,.15),V(0,0,0),16,'255,226,160',1.2);s.add(s.gold);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.6:o.ray,t);s.gold.set(o.gold||0,t);if(o.gold&&o.gp)s.gold.position.set(o.gp[0],0,o.gp[2])};
 s.reset=()=>{[s.J,s.Bi,s.P,...s.I,...s.Bs].forEach(p=>{p.re();p.g.visible=false});if(s.vg)s.vg.visible=false};return s};
// ======== the church: a nave of white and gold, columns, a gilded altarpiece, the statue of Our Lady above the altar
S.church=(mode='m')=>{const s=new T.Scene();inside(s,['#d8d0e0','#4a3420',.55],['#1a1418',.022]);
 s.add(mesh(new T.PlaneGeometry(14,34),M({map:checkT('#ece4d4','#8a6a5a',8,4,10),roughness:.3}),[0,0,-4],[-PI/2,0,0],1,{c:0}));
 const wl=M({map:limeT('#f2ead8',2,1),side:2});s.add(box(.4,10,34,wl,[-6,5,-4]),box(.4,10,34,wl,[6,5,-4]),box(12,10,.4,wl,[0,5,12]));
 s.add(mesh(new T.CylinderGeometry(6,6,34,30,1,true,PI/2,PI),M({map:limeT('#f4eee2',4,1),side:2,emissive:'#3a3028',emissiveIntensity:.5}),[0,10,-4],[PI/2,0,0],[1,.55,1],{c:0,r:0}));
 for(let k=0;k<6;k++)s.add(mesh(new T.TorusGeometry(6,.16,8,30,PI),goldM,[0,10,8-k*4],[0,0,0],[1,.55,1],{c:0}));
 for(let k=0;k<5;k++)for(const x of[-3.8,3.8])s.add(ink(G(cyl(.32,.36,6.4,M({map:stoneT('#e8dcc4',1,2,'#c8b89a')}),[x,3.2,6-k*4]),box(.9,.5,.9,goldM,[x,6.6,6-k*4]),box(.9,.5,.9,M({color:'#e8dcc4'}),[x,.25,6-k*4]))));
 s.win=[];for(let k=0;k<4;k++)for(const x of[-5.78,5.78]){s.add(mesh(new T.PlaneGeometry(1.2,2.6),new T.MeshBasicMaterial({color:'#fff0d0'}),[x,7.4,5-k*4],[0,x<0?PI/2:-PI/2,0],1,{c:0,r:0}))}
 // the apse: an altar, a gilded altarpiece with a painting, the statue above it
 s.add(box(12,10,.4,M({map:limeT('#ece2cc',1,1)}),[0,5,-14]));
 const alt=G(box(3,1.1,1.1,M({map:stoneT('#e8dcc8',2,1,'#c8b898')}),[0,.55,0]),box(3.2,.08,1.2,M({color:'#f8f4ec'}),[0,1.12,0]),box(3.1,.5,.02,M({map:TX.cloth('#c8a040',4,1)}),[0,.8,.57]),box(1.6,.3,.4,goldM,[0,1.3,-.3]));alt.position.set(0,.3,-11);s.add(ink(alt));
 s.add(box(5,.3,3.2,M({map:stoneT('#d8ccb8',2,1)}),[0,.15,-11.2]));
 const ret=G(box(5.4,6.5,.4,goldM,[0,4.2,0]),box(2.6,3.2,.1,M({map:tex(256,320,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2a3a6a');q.addColorStop(1,'#6a4a3a');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='#f0d890';x.beginPath();x.arc(w/2,h*.3,50,0,7);x.fill();x.fillStyle='#e8e0d0';x.fillRect(w/2-6,h*.3-36,12,200);x.fillRect(w/2-40,h*.3,80,12)})}),[0,3.6,.22]));
 for(const x of[-2.2,2.2])ret.add(cyl(.2,.2,5.5,M({color:'#6a2a2a',metalness:.2,roughness:.4}),[x,3.8,.3]));const rp=roofP(5.6,1.2,.5,goldM);rp.position.y=7.4;ret.add(rp);ret.position.set(0,0,-13.4);s.add(ink(ret));
 s.mad=madonna();s.mad.g.position.set(0,6.1,-12.9);s.mad.g.scale.setScalar(1.15);s.add(s.mad.g);
 s.fires=[];for(const x of[-1.3,-.7,.7,1.3]){const c=K.candle();c.position.set(x,1.42,-11.2);c.scale.setScalar(2);s.add(c);s.fires.push(fire(s,[x,1.95,-11.2],.32,x==-1.3||x==1.3?1.8:0))}
 for(let k=0;k<4;k++){const z=4-k*4,x=k%2?2.6:-2.6;s.add(cyl(.008,.008,3,M({color:'#2a2220'}),[x,8.1,z]),mesh(new T.CylinderGeometry(.3,.13,.22,12),M({color:'#c8983a',metalness:.6,roughness:.35}),[x,6.6,z]));s.fires.push(fire(s,[x,6.82,z],.42,2.2))}
 // benches
 for(let k=0;k<5;k++)for(const x of[-2,2])s.add(ink(G(box(2.6,.08,.5,M({map:TX.wood('#5a3a20',4)}),[x,.55,6-k*1.7]),box(2.6,.7,.06,M({map:TX.wood('#4a2a18',4)}),[x,.8,6.24-k*1.7]))));
 dirL(s,[-10,12,4],1.4,'#fff0d8',10,[0,0,-4]);s.ray=rays(5,V(-.6,.7,.15),V(0,0,-4),24,'255,236,200',6);s.add(s.ray);s.gold=rays(6,V(0,1,-.1),V(0,0,-11),20,'255,226,160',1.5);s.add(s.gold);
 s.J=joseph();s.Bs=[0,1,2,3,4,5].map(brother);s.Bi=bishop();s.V=[0,1,2,3,4,5,6,7,8,9].map(villager);[s.J,s.Bi,...s.Bs,...s.V].forEach(p=>s.add(p.g));
 s.dust=points(160,'#fff4d8',.035,soft('rgba(255,244,216,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.5;s.add(s.dust);
 s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?.8:o.ray,t);s.gold.set(o.gold||0,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-5+rnd(i)*10+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*8+t*.05*(rnd(i+.7)-.4))%8+8)%8;p[i*3+2]=-12+rnd(i+.8)*18}s.dust.geo.attributes.position.needsUpdate=true};
 s.crowd=(t,f={},z0=3.2)=>s.V.forEach((v,i)=>{const x=(i%5-2)*.95+(rnd(i)-.5)*.3,z=z0+Math.floor(i/5)*1.2;s.at(v,x,z,PI+x*.06);v.face(t+i,{open:.85,ly:.35,...f})});
 s.choir=(t,f={})=>s.Bs.forEach((b,i)=>{const sd=i%2?1:-1,z=-8.8+Math.floor(i/2)*1.1;s.at(b,sd*2.4,z,-sd*PI/2+sd*.25);b.face(t+i,{open:.5,ly:-.2,...f})});
 s.reset=()=>{[s.J,s.Bi,...s.Bs,...s.V].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== a friar's cell: whitewashed walls, a small window, a crucifix, a plank bed, a desk with a candle
S.cell=(mode='n')=>{const s=new T.Scene();inside(s,mode=='n'?['#4a5a9a','#1a1418',.45]:['#c8b8a8','#3a2a20',.55],['#0a0a12',.03]);
 s.add(mesh(new T.PlaneGeometry(8,8),M({map:tileT(5,5),roughness:.7}),[0,0,0],[-PI/2,0,0],1,{c:0}));const wl=M({map:limeT('#e8e0d0',2,1),side:2});
 s.add(box(6,4.2,.2,wl,[0,2.1,-2.2]),box(.2,4.2,6,wl,[-2.4,2.1,0]),box(.2,4.2,6,wl,[2.4,2.1,0]),mesh(new T.PlaneGeometry(6,6),M({map:TX.wood('#4a3a2a',8)}),[0,4.1,0],[PI/2,0,0],1,{c:0}));
 s.win=mesh(new T.PlaneGeometry(.8,1),new T.MeshBasicMaterial({color:mode=='n'?'#3a4a8a':'#fff0d0'}),[2.29,2.6,-.6],[0,-PI/2,0],1,{c:0,r:0});s.add(s.win);s.add(ink(G(box(.1,1.1,.1,M({map:TX.wood('#4a2a18',1)}),[2.28,2.6,-.6]),box(.1,.1,.9,M({map:TX.wood('#4a2a18',1)}),[2.28,2.6,-.6]))));
 const cr=K.cross(1.0,'#3a2414');cr.position.set(0,1.9,-2.08);s.add(ink(cr));s.add(ink(G(box(.08,.34,.04,M({color:'#e8c8a0'}),[0,2.5,-2.02]),box(.5,.06,.04,M({color:'#e8c8a0'}),[0,2.62,-2.02]))));
 s.add(ink(G(box(.9,.35,2.1,M({map:TX.wood('#5a3a20',4)}),[-1.8,.18,.2]),box(.8,.06,2,M({map:TX.cloth('#8a7a5a',2,2)}),[-1.8,.38,.2]))));
 s.add(ink(G(box(1.3,.06,.7,M({map:TX.wood('#6a4a2a',4)}),[1.4,.9,-1.5]),...[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].map(([x,z])=>box(.07,.9,.07,M({map:TX.wood('#4a2a18',1)}),[1.4+x,.45,-1.5+z])))));
 s.bk=book(.5,.36);s.bk.position.set(1.3,.95,-1.45);s.bk.rotation.y=-.3;s.add(ink(s.bk));s.vg=verseGlow();s.add(s.vg);
 const c=K.candle();c.position.set(1.85,.93,-1.65);c.scale.setScalar(1.6);s.add(c);s.fires=[fire(s,[1.85,1.35,-1.65],.35,mode=='n'?2.4:.8)];
 s.quill=ink(G(box(.32,.004,.24,M({color:'#efe4c8'}),[0,0,0]),box(.3,.004,.22,M({color:'#f4ead4'}),[.02,.006,.02]),cyl(.004,.01,.3,M({color:'#f0f0f0'}),[.18,.08,0],[0,0,-.9]),cyl(.03,.03,.05,M({color:'#1a1a1a'}),[-.15,.03,-.1]),cyl(.06,.06,.01,M({color:'#a01a1a'}),[.05,.012,.06])));s.quill.position.set(1.0,.94,-1.35);s.add(s.quill);s.quill.visible=false;
 dirL(s,[10,6,-2],mode=='n'?.6:1.0,mode=='n'?'#9ab0ff':'#fff0d8',5,[0,0,0]);s.ray=rays(2,V(1,.55,-.1),V(0,0,-.5),10,mode=='n'?'180,200,255':'255,236,200',.6);s.add(s.ray);s.gold=rays(4,V(0,1,0),V(0,0,0),10,'255,226,160',.8);s.add(s.gold);
 s.J=joseph();s.add(s.J.g);s.tick=(t,o={})=>{s.fires.forEach(f=>f.tick(t));s.ray.set(o.ray==null?(mode=='n'?.45:.8):o.ray,t);s.gold.set(o.gold||0,t)};
 s.reset=()=>{s.J.re();s.J.g.visible=false;s.vg.visible=false;s.quill.visible=false};return s};
// ======== the hills of the Marche: a lonely friary on a crag, a winding mule path; the sky above (hg) with clouds
const hh=(x,z)=>{const d=Math.hypot(x,z+30);return 9*Math.exp(-d*d/300)+1.2*Math.sin(x*.09+z*.05)+.8*Math.sin(x*.21-z*.17)+.2*Math.sin(x*.7+z*.6)};
S.hill=(mode='hn')=>{const s=new T.Scene();light(s,mode,20);const night=mode=='hn';if(night)nightSky(s,mode);
 s.add(K.ground(300,160,M({map:tex(512,512,(x,w,h)=>{x.fillStyle=night?'#1a2420':'#6a7a44';x.fillRect(0,0,w,h);blotP(x,w,h,night?['#222e28aa','#141c18aa','#2a3430aa']:['#7a8a4aaa','#8a8a52aa','#5a6a3aaa','#a89a60aa'])},24,24),roughness:1}),hh));
 const pm=M({color:night?'#0e1a16':'#3a5a2a',roughness:.9});for(let i=0;i<70;i++){const a=rnd(i+.3)*PI*2,r=8+rnd(i*1.7)*50,x=Math.sin(a)*r,z=-30+Math.cos(a)*r;if(Math.abs(x)<2.4&&z>-26)continue;const cz=mesh(new T.ConeGeometry(.7,3.6+rnd(i)*2,10),pm,[x,hh(x,z)+1.8,z]);s.add(ink(G(cz)))}
 s.add(mesh(new T.PlaneGeometry(2,34,1,34).rotateX(-PI/2).translate(0,0,-13),M({map:TX.dirt(2,12),color:night?'#5a5a6a':'#c8b090'}),[0,0,0],[0,0,0],1,{c:0}));{const g=s.children[s.children.length-1].geometry,p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,hh(p.getX(i),p.getZ(i))+.05);g.computeVertexNormals()}
 // the friary on the crag
 const fy=hh(0,-30);const lm=M({map:limeT('#e0d8c8',2,1)});const fr=G(box(8,3.4,5,lm,[0,1.7,0]),box(3.2,5,3.2,lm,[-3,2.5,-.4]));const r1=roofP(8.6,1.6,5.4,M({map:tileT(3,2)}));r1.position.y=3.4;fr.add(r1);const r2=roofP(3.6,1.4,3.6,M({map:tileT(2,2)}));r2.position.set(-3,5,-.4);fr.add(r2);
 fr.add(box(1,1.6,.3,lm,[2.6,4.6,2.5]),mesh(new T.ShapeGeometry(archShape(.6,1.2,.9,.28)),M({color:'#1a1410'}),[2.6,4.1,2.66],[0,0,0],1,{c:0}),box(.1,.6,.1,goldM,[2.6,5.7,2.5]),box(.36,.1,.1,goldM,[2.6,5.8,2.5]));
 for(const x of[-1,1,3])fr.add(mesh(new T.PlaneGeometry(.5,.7),new T.MeshBasicMaterial({color:night?'#ffb050':'#2a2420'}),[x,2.2,2.52],[0,0,0],1,{c:0,r:0}));fr.position.set(0,fy,-30);s.add(ink(fr));
 s.add(K.mountains(-150,26,night?'#0a1228':'#a8a8c8',13,520),K.mountains(-110,14,night?'#0e182a':'#8a9aa8',17,420));
 s.J=joseph();s.Bs=[0,1].map(brother);[s.J,...s.Bs].forEach(p=>s.add(p.g));
 s.lan=fire(s,[0,0,0],.4,night?3:0);s.lan.visible=false;s.lb=ink(G(box(.16,.22,.16,M({color:'#3a2a1a',metalness:.4}),[0,0,0])));s.add(s.lb);s.lb.visible=false;
 s.clouds=[];if(!night)for(let i=0;i<30;i++){const c=glow('rgba(255,248,236,1)',8+rnd(i)*10);c.material.blending=T.NormalBlending;c.material.opacity=.7;c.position.set((rnd(i)-.5)*80,16+rnd(i+.4)*14,-10-rnd(i+.8)*60);s.add(c);s.clouds.push(c)}
 s.gold=rays(7,V(.1,1,-.2),V(0,10,-10),50,'255,226,160',6);s.add(s.gold);
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.lan.tick(t);s.gold.set(o.gold||0,t);s.clouds.forEach((c,i)=>c.position.x+=0)};
 s.reset=()=>{[s.J,...s.Bs].forEach(p=>{p.re();p.g.visible=false});s.lan.visible=false;s.lb.visible=false};
 s.lantern=p=>{p.g.updateMatrixWorld(true);const h=hw(p,p.hR);s.lb.visible=true;s.lb.position.set(h.x,h.y-.1,h.z);s.lan.visible=true;s.lan.position.set(h.x,h.y-.1,h.z)};return s};
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const beg=p=>p.arms([.06,1.25,.42],[-.06,1.25,.42]);
// Joseph in flight: arms open, feet hanging, a glow around him
const fly=(s,p,x,z,ry,h,t,k=1,f={})=>{s.at(p,x,z,ry,h+.04*Math.sin(t*1.6)*k);const a=E3(clamp(k));p.arms([lerp(-.3,-.62,a),lerp(.85,1.6,a),lerp(.1,.35,a)],[lerp(.3,.62,a),lerp(.85,1.6,a),lerp(.1,.35,a)]);p.aura.visible=a>.02;p.aura.material.opacity=.55*a;p.aura.scale.setScalar(3.2+.2*Math.sin(t*2));p.hd.rotation.x=-.35*a;p.g.rotation.x=-.08*a;p.face(t,{open:1,awe:a,ly:.7*a,mouth:.1+.3*a,smile:.2*a,...f})};
const JA=-9.4; // Joseph at the altar in the church
// 0 hook: he broke the dishes; forgot his prayers; failed at everything; and then, he began to fly
add(0,p_(0,1),'kit:',(s,t,u)=>{s.tick(t);s.at(s.J,0,1,0);const d=ss(.3,.7,u);s.J.arms([-.18,lerp(1.05,.8,d),lerp(.42,.2,d)],[.18,lerp(1.05,.8,d),lerp(.42,.2,d)]);s.stack(s.J,d);s.J.face(t,{open:1,fear:.7*d,mouth:.1+.35*d,ly:-.4*d});const e=E3(u);look([lerp(1.5,1.2,e),lerp(1.7,1.4,e),lerp(4.2,3.6,e)],[0,lerp(1.5,.9,e),.8],40)});
add(p_(0,1),p_(0,2),'church:m',(s,t,u)=>{s.tick(t);s.choir(t,{mouth:0});s.Bs.forEach((b,i)=>{pray(b);b.face(t+i,{open:.4,ly:-.3,mouth:.12+.1*Math.abs(Math.sin(t*2.2+i))})});s.at(s.J,-2.4,-5.5,PI/2+.25);s.J.face(t,{open:1,ly:.8,lx:.3,mouth:.42});s.J.hd.rotation.x=-.3;const[c,h]=front(s.J,lerp(1.2,1.0,u),.55,-.05);look(c,[h[0],h[1]-.05,h[2]],40)});
add(p_(0,2),p_(0,3),'kit:',(s,t,u)=>{s.tick(t);s.at(s.J,0,1,-.3);s.J.arms([-.2,.8,.2],[.2,.8,.2]);s.J.hd.rotation.x=.35;s.J.face(t,{open:.5,ly:-.5,fear:.3});s.stack(s.J,1);const C=s.Cs[0];s.at(C,1.6,2.2,-PI/2-.4);C.arms([-.3,.9,.2],[.45,1.5,.7]);C.face(t,{stern:1,open:.9,mouth:talk(t,P(0,2).s,P(0,2).e,.14)});const e=E3(u);look([lerp(-1.6,-1.9,e),1.9,lerp(4.6,5.2,e)],[.8,1.2,1.4],42)});
add(p_(0,3),p_(0,4),'church:m',(s,t,u)=>{s.tick(t,{gold:.4*u});s.at(s.J,0,JA,PI);s.J.face(t,{open:.9,ly:.4});s.J.hd.rotation.x=-.2;pray(s.J);const e=E3(u);look([lerp(.6,.3,e),lerp(1.2,1.0,e),JA+lerp(4.2,3.4,e)],[0,lerp(2,4,e),-12],44)});
add(p_(0,4),st(1),'church:m',(s,t,u)=>{const k=ss(0,.7,u);s.tick(t,{gold:.3+.5*k});const h=lerp(0,1.7,E3(k));fly(s,s.J,0,JA,PI,h,t,k);const e=E3(u);look([lerp(.9,1.3,e),lerp(1.5,2.2,e),JA-lerp(2.6,3.2,e)],[0,h+1.5,JA],46)});
// 1 title: Copertino, in the south of Italy, 1603
add(st(1),st(2),'town:td',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(14,8,e),lerp(26,15,e),lerp(26,19,e)],[0,lerp(0,2,e),lerp(-8,-12,e)],46)});
// 2 Giuseppe Desa, the boy the village laughed at; the Gaper, staring at nothing, mouth wide open
const kids=(s,t,z,laugh=1)=>s.kids.forEach((k,i)=>{const x=[-1.6,-.9,1.4][i],zz=z+[.8,1.6,1.1][i];s.at(k,x,zz,ryTo(x,zz,0,z));k.arms(i==1?[-.3,.8,.1]:[-.35,1.2,.55],[.3,.8+.1*Math.sin(t*8+i),.2]);k.face(t+i,{open:.8,smile:laugh*.9,mouth:laugh*(.2+.2*Math.abs(Math.sin(t*7+i)))});k.g.position.y+=laugh*.03*Math.abs(Math.sin(t*7+i))});
add(st(2),p_(2,2),'town:td',(s,t,u)=>{s.tick(t);const z=lerp(2,0,u);s.at(s.B,0,z,0,walk(s.B,t,3.6,.12));s.B.step(t,3.6,.1);s.B.face(t,{open:1,ly:.5,mouth:.3});kids(s,t,z);const e=E3(u);look([lerp(2.4,2.0,e),1.3,z+lerp(4.2,3.6,e)],[0,.9,z],40)});
add(p_(2,2),st(3),'town:td',(s,t,u)=>{s.tick(t);s.at(s.B,0,0,.15);s.B.hd.rotation.x=-.35;s.B.face(t,{open:1,ly:.9,lx:.2,mouth:.5});kids(s,t,0,1-ss(.7,1,u));const[c,h]=front(s.B,lerp(.62,.52,E3(u)),.2,-.1);look(c,[h[0],h[1]+.05,h[2]],38)});
// 3 the friars sent him away; too clumsy; too slow; he begged to stay, even as a servant
const DZ=-18.4;
add(st(3),p_(3,1),'town:td',(s,t,u)=>{s.tick(t);s.at(s.C,.5,DZ,.1);s.C.arms([-.3,.85,.1],[.2,1.3,.9]);s.C.face(t,{stern:.8,open:.85,mouth:talk(t,P(3,0).s,P(3,0).e,.12)});const k=E3(u);s.at(s.J,-.4,DZ+lerp(1.6,2.6,k),PI+.5,walk(s.J,t,3,.1)*(k<1?1:0));s.J.step(t,3,.1);s.J.hd.rotation.x=.35;s.J.face(t,{open:.5,ly:-.5});s.J.arms([-.3,.85,.1],[.32,1.0,.2]);holdAt(s.bund,s.J,s.J.hL,.1);s.bund.visible=true;look([lerp(3.2,2.8,k),1.7,DZ+lerp(5.2,4.6,k)],[0,1.5,DZ+.6],42)});
add(p_(3,1),p_(3,3),'town:td',(s,t,u)=>{s.tick(t);s.at(s.C,.5,DZ,.1);s.C.arms([-.3,.85,.1],[.3,.85,.1]);s.C.hd.rotation.y=.25*Math.sin(t*5);s.C.face(t,{stern:1,open:.8,mouth:talk(t,P(3,1).s,P(3,2).e,.1)});const[c,h]=front(s.C,lerp(.95,.85,u),-.3,-.05);look(c,[h[0],h[1]-.1,h[2]],38)});
add(p_(3,3),st(4),'town:td',(s,t,u)=>{s.tick(t);s.at(s.C,.5,DZ,.1);s.C.arms([-.3,.85,.1],[.3,.85,.1]);s.C.face(t,{open:.9,stern:.3*(1-u),ly:-.3});s.at(s.J,.3,DZ+1.4,PI);kneel(s.J);beg(s.J);s.J.hd.rotation.x=-.25;s.J.face(t,{open:1,ly:.5,fear:.2,mouth:talk(t,P(3,3).s,P(3,4).e,.1)});const e=E3(u);look([lerp(-2.0,-1.6,e),lerp(1.2,1.4,e),DZ+lerp(3.6,3.0,e)],[.4,1.3,DZ+.8],40)});
// 4 he longed to be a priest, but he could barely read; he knew one verse well: blessed is the womb that bore you
add(st(4),p_(4,2),'cell:d',(s,t,u)=>{s.tick(t);s.at(s.J,1.35,-.6,PI+.3);s.J.arms([-.15,1.05,.42],[.15,1.05,.42]);s.J.hd.rotation.x=.45;s.J.face(t,{open:.9,ly:-.6,lx:.2*Math.sin(t*1.5),stern:.4,mouth:.12+.05*Math.sin(t*3)});const e=E3(u);look([lerp(-.7,-.5,e),lerp(1.6,1.5,e),lerp(-1.5,-1.7,e)],[1.3,1.35,-.6],44)});
add(p_(4,2),st(5),'cell:d',(s,t,u)=>{const g=ss(P(4,4).s-.1,P(4,4).s+.6,t);s.tick(t,{gold:g*.8});s.at(s.J,1.35,-.6,PI+.3);s.J.arms([-.15,1.05,.42],[.15,1.05,.42]);const b=s.bk.position;s.vg.visible=g>.01;s.vg.position.set(b.x-.05,b.y+.06,b.z);s.vg.scale.setScalar(.6*g+.01);const e=E3(u);look([b.x+lerp(-.15,-.08,e),b.y+lerp(.75,.55,e),b.z+lerp(.55,.4,e)],[b.x,b.y,b.z-.02],38)});
// 5 on the day of his exam the bishop opened the book at random and read out that very verse
add(st(5),p_(5,1),'hall:b',(s,t,u)=>{s.tick(t);s.at(s.Bi,0,-2.2,0);s.Bi.face(t,{open:.7,ly:-.2,stern:.4});s.Bi.arms([-.2,1.0,.5],[.2,1.0,.5]);s.at(s.J,0,.4,PI);s.J.face(t,{open:1,fear:.5});s.J.arms([-.12,1.0,.36],[.12,1.0,.36]);const e=E3(u);look([lerp(1.6,1.2,e),lerp(2.0,1.85,e),lerp(2.9,2.4,e)],[0,1.6,-1.8],40)});
add(p_(5,1),p_(5,2),'hall:b',(s,t,u)=>{s.tick(t);s.at(s.Bi,0,-2.2,0);s.Bi.arms([-.2,1.05,lerp(.5,.75,Math.abs(Math.sin(u*PI*2)))],[.2,1.0,.6]);s.Bi.hd.rotation.x=.4;s.Bi.face(t,{open:.6,ly:-.6});const b=s.bk.position;const e=E3(u);look([b.x+lerp(.6,.4,e),b.y+lerp(.9,.7,e),b.z+lerp(.9,.7,e)],[b.x,b.y,b.z-.05],40)});
add(p_(5,2),st(6),'hall:b',(s,t,u)=>{const g=ss(.2,.6,u);s.tick(t,{gold:g*.5,gp:[0,0,.4]});s.at(s.Bi,0,-2.2,0);s.Bi.hd.rotation.x=.3;s.Bi.face(t,{open:.7,ly:-.5,mouth:talk(t,P(5,2).s,P(5,3).e,.1)});s.at(s.J,0,.4,PI);s.J.arms([-.12,1.0,.36],[.12,1.0,.36]);s.J.face(t,{open:1,awe:g,smile:.5*g,mouth:.1+.3*g,ly:.1});const[c,h]=front(s.J,lerp(1.0,.85,E3(u)),.3,-.05);look(c,[h[0],h[1]-.1,h[2]],38)});
// 6 at the last exam the first men answered so well that the bishop passed them all, Joseph too
const line=(s,t,f={})=>{s.Bs.forEach((b,i)=>{s.at(b,-1.8+i*1.0,.5+Math.abs(i-1.5)*.2,PI);b.face(t+i,{open:.8,ly:.1})});s.at(s.J,2.3,.9,PI-.2);s.J.face(t,{open:1,fear:.5,...f})};
add(st(6),p_(6,2),'hall:b',(s,t,u)=>{s.tick(t);line(s,t);const b=s.Bs[0];b.arms([-.5,1.3,.5],[.2,.9,.2]);b.face(t,{open:.85,smile:.3,mouth:talk(t,P(6,1).s,P(6,1).e,.12)});s.at(s.Bi,0,-2.2,0);s.Bi.face(t,{open:.8,smile:.35*u,ly:-.1,lx:-.5});const e=E3(u);look([lerp(-1.8,-1.4,e),lerp(2.4,2.3,e),lerp(-3.7,-3.9,e)],[0,1.5,.6],44)});
add(p_(6,2),st(7),'hall:b',(s,t,u)=>{s.tick(t,{gold:.3*ss(.5,1,u),gp:[2.3,0,.9]});line(s,t,{awe:ss(.4,.8,u),smile:.5*ss(.5,1,u),fear:.5*(1-u)});s.at(s.Bi,0,-2.2,0);const w=Math.sin(t*5);s.Bi.arms([-.3,.9,.2],[.55+.15*w,1.35,.55]);s.Bi.face(t,{open:.85,smile:.6,mouth:talk(t,P(6,2).s,P(6,3).e,.12)});const e=E3(u);look([lerp(-2.8,-2.2,e),lerp(2.1,1.9,e),lerp(3.8,3.2,e)],[.6,1.5,-.6],42)});
// 7 in 1628 the boy they called the Gaper became a priest
add(st(7),p_(7,2),'church:s',(s,t,u)=>{s.tick(t,{gold:.4});s.at(s.Bi,0,-10.2,0);s.Bi.arms([-.15,1.55,.55],[.15,1.55,.55]);s.Bi.face(t,{open:.5,ly:-.5});s.at(s.J,0,-9.4,PI);kneel(s.J);pray(s.J);s.J.face(t,{open:.3,ly:-.4});s.choir(t);s.Bs.forEach(pray);const e=E3(u);look([lerp(1.3,1.0,e),lerp(2.0,1.8,e),lerp(-6.0,-6.6,e)],[0,1.3,-9.8],40)});
add(p_(7,2),st(8),'church:s',(s,t,u)=>{const k=E3(ss(0,.5,u));s.tick(t,{gold:.4+.6*k});s.at(s.Bi,0,-10.6,0);s.Bi.face(t,{open:.8,smile:.5});s.at(s.J,0,-9.4,0,lerp(-.48,0,k));s.J.arms([-.3,lerp(1.1,1.3,k),.4],[.3,lerp(1.1,1.3,k),.4]);s.J.face(t,{open:.9,smile:.7*k,ly:.2});const[c,h]=front(s.J,lerp(1.2,1.0,u),-.3,-.1);look(c,[h[0],h[1]-.15,h[2]],38)});
// 8 then the wonders began; at the name of Jesus, at a hymn, at a picture of Our Lady, he would cry out and rise into the air
add(st(8),p_(8,1),'church:m',(s,t,u)=>{s.tick(t);s.choir(t);s.Bs.forEach(pray);s.at(s.J,0,JA,PI);pray(s.J);const e=E3(u);look([lerp(-2.6,-2.0,e),lerp(3.6,3.0,e),lerp(-3,-4,e)],[0,1.2,-10],44)});
add(p_(8,1),p_(8,4),'church:m',(s,t,u)=>{const k=ss(0,1,u);s.tick(t,{gold:.3*k});s.at(s.J,0,JA,0);s.J.arms([-.12,1.15,.38],[.12,1.15,.38]);s.J.hd.rotation.x=-.2*k;s.J.face(t,{open:.8+.2*k,awe:k,ly:.5*k,mouth:.1+.1*k});const[c,h]=front(s.J,lerp(1.1,.8,E3(u)),.25,-.05);look(c,[h[0],h[1]-.05,h[2]],38)});
add(p_(8,4),p_(8,5),'church:m',(s,t,u)=>{s.tick(t,{gold:.6});s.at(s.J,0,JA,0);s.J.arms([-.5,1.6,.4],[.5,1.6,.4]);s.J.hd.rotation.x=-.35;s.J.face(t,{open:1,awe:1,ly:.8,mouth:.65});const[c,h]=front(s.J,lerp(.9,1.2,u),.2,-.1);look(c,[h[0],h[1]-.1,h[2]],40)});
add(p_(8,5),st(9),'church:m',(s,t,u)=>{const k=E3(ss(0,.8,u));s.tick(t,{gold:.6+.6*k});fly(s,s.J,0,JA,0,lerp(0,2.2,k),t,1);s.choir(t,{open:1,awe:1,ly:.8,mouth:.35});s.Bs.forEach(b=>{b.hd.rotation.x=-.3;b.arms([-.3,1.2,.5],[.3,1.2,.5])});const e=E3(u);look([lerp(3,3.6,e),lerp(1.0,.8,e),JA+lerp(5,5.6,e)],[0,lerp(2,3.6,e),JA],46)});
// 9 witnesses swore to it, again and again; even Pope Urban VIII said he would testify himself
add(st(9),p_(9,2),'church:m',(s,t,u)=>{s.tick(t,{gold:1});fly(s,s.J,0,JA,0,2.2,t,1);s.choir(t,{open:1,awe:1,ly:.8,mouth:.3});const b=s.Bs[1];s.at(b,2.0,-7.2,-PI/2-.5);b.arms([-.3,1.5,.4],[.3,1.2,.5]);b.hd.rotation.x=-.3;b.face(t,{open:1,awe:1,ly:.8,mouth:.35});const[c,h]=front(b,lerp(1.0,.85,u),.5,-.05);look(c,[h[0],h[1]+.1,h[2]],40)});
add(p_(9,2),st(10),'hall:p',(s,t,u)=>{const k=E3(ss(.1,.5,u));s.tick(t,{gold:.8*k,gp:[0,0,-.6]});s.at(s.P,0,-3.0,0,.4);s.P.arms([lerp(-.3,-.5,k),lerp(.85,1.3,k),lerp(.2,.55,k)],[lerp(.3,.5,k),lerp(.85,1.3,k),lerp(.2,.55,k)]);s.P.face(t,{open:1,awe:k,ly:.5*k,mouth:.1+.25*k,lx:-.1});fly(s,s.J,0,-1.5,PI,lerp(0,.9,k),t,k);const e=E3(u);look([lerp(4.4,3.9,e),lerp(2.0,2.2,e),lerp(-2.0,-2.3,e)],[-.2,1.9,-2.3],46)});
// 10 at Assisi, it was said, he flew over the heads of the crowd to a statue of Our Lady, and hung there, lost in joy
add(st(10),p_(10,1),'church:a',(s,t,u)=>{s.tick(t,{gold:.3});s.crowd(t,{ly:.4},1.2);s.at(s.J,0,7.6,PI);s.J.face(t,{open:1,ly:.6});const e=E3(u);look([lerp(1.6,1.2,e),lerp(2.6,2.8,e),lerp(-5.4,-6.2,e)],[0,1.6,4],46)});
add(p_(10,1),p_(10,3),'church:a',(s,t,u)=>{const k=E3(u);s.tick(t,{gold:.3+.5*k});s.crowd(t,{ly:.8,awe:1,open:1,mouth:.35},1.2);s.V.forEach((v,i)=>{v.hd.rotation.x=-.35;if(i%3==0)v.arms([-.35,1.5,.45],[.35,1.5,.45])});const z=lerp(7.2,-11.0,k),y=lerp(.3,5.2,E3(clamp(u*1.3)));fly(s,s.J,0,z,PI,y,t,1);look([2.4,y+.9,z-3.2],[0,y+1.2,z+1.2],50)});
add(p_(10,3),st(11),'church:a',(s,t,u)=>{s.tick(t,{gold:.45});s.crowd(t,{ly:.8,awe:1,open:1},1.2);fly(s,s.J,-1.0,-11.4,PI*.8,5.4,t,1,{open:.4,smile:.8,mouth:.2,ly:.4});s.J.halo.visible=true;const e=E3(u);look([lerp(2.6,2.1,e),lerp(7.2,7.5,e),lerp(-7.2,-7.9,e)],[-.5,7.1,-12.2],44)});
// 11 the crowds grew too big; the Inquisition questioned him, and did not condemn him; but he was hidden away, from friary to friary
add(st(11),p_(11,1),'town:td',(s,t,u)=>{s.tick(t);s.V.forEach((v,i)=>{const x=(i%5-2)*.9+(rnd(i)-.5)*.4,z=DZ+2+Math.floor(i/5)*1.1+rnd(i+.3)*.4;s.at(v,x,z,PI+(rnd(i)-.5)*.4);v.arms(i%2?[-.35,1.5,.55]:[-.3,.85,.1],i%3?[.35,1.5,.55]:[.3,.85,.1]);v.face(t+i,{open:.9,ly:.4,mouth:.15+.15*Math.abs(Math.sin(t*4+i))})});s.kids.forEach((k,i)=>{s.at(k,-3+i*2.7,DZ+4.5,PI)});const e=E3(u);look([lerp(-3.2,-2.4,e),lerp(3.6,3.0,e),DZ+lerp(10,8.6,e)],[0,1.6,DZ+1],42)});
add(p_(11,1),p_(11,3),'hall:i',(s,t,u)=>{s.tick(t,{ray:.5});s.I.forEach((q,i)=>{s.at(q,(i-1)*1.3,-3.3,0);q.face(t+i,{stern:i==1?.6*(1-ss(.5,.8,u)):.8,open:.8,mouth:i==1?talk(t,P(11,1).s,P(11,1).e,.12):.08,ly:-.05})});s.I[1].arms([-.3,.85,.1],[.35,1.2,.6]);s.at(s.J,0,-.4,PI);s.J.arms([-.12,1.0,.36],[.12,1.0,.36]);s.J.hd.rotation.x=.25;s.J.face(t,{open:.6,ly:-.3});const e=E3(u);look([lerp(1.4,.9,e),lerp(1.8,1.7,e),lerp(1.6,1.2,e)],[0,1.5,-3],42)});
add(p_(11,3),st(12),'hill:hn',(s,t,u)=>{s.tick(t);const z=lerp(-10,-18,u);[s.J,s.Bs[0]].forEach((p,i)=>{const zz=z-i*1.2;s.at(p,i?.45:-.35,zz,PI,walk(p,t+i,3.2,.1)+hh(0,zz));p.step(t+i,3.2,.1);p.face(t+i,{open:.7})});s.lantern(s.Bs[0]);const e=E3(u);look([lerp(2.4,1.9,e),hh(0,z)+lerp(2.2,2.6,e),z+lerp(4.6,4.2,e)],[0,hh(0,z-3)+1.5,z-3],44)});
// 12 he did not complain; he prayed, and he kept on rising
add(st(12),p_(12,2),'cell:n',(s,t,u)=>{s.tick(t);s.at(s.J,.6,-.2,PI/2+.3);kneel(s.J);pray(s.J);s.J.hd.rotation.x=-.1;s.J.face(t,{open:.35,ly:.3,smile:.2});const e=E3(u);look([lerp(2.15,2.1,e),lerp(1.45,1.35,e),lerp(-.2,-.4,e)],[.6,1.05,-.2],44)});
add(p_(12,2),st(13),'cell:n',(s,t,u)=>{const k=E3(ss(.1,.8,u));s.tick(t,{gold:.7*k});fly(s,s.J,.6,-.2,PI/2+.3,lerp(-.48,.55,k),t,k,{open:.5,smile:.6,ly:.5});const e=E3(u);look([2.15,lerp(1.0,.9,e),lerp(-.1,.2,e)],[.6,lerp(1.3,2.1,e),-.2],50)});
// 13 he died at Osimo in 1663; sworn testimony for his cause; some doubt them; the Church made him a saint
add(st(13),p_(13,2),'hill:hn',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(-8,-6,e),hh(0,-22)+lerp(5,6,e),lerp(-14,-16,e)],[0,hh(0,-30)+3,-30],44)});
add(p_(13,2),p_(13,4),'cell:d',(s,t,u)=>{s.tick(t);s.quill.visible=true;const q=s.quill.position;const e=E3(u);look([q.x+lerp(.2,.1,e),q.y+lerp(.8,.6,e),q.z+lerp(.7,.5,e)],[q.x+.1,q.y,q.z-.1],40)});
add(p_(13,4),p_(13,5),'cell:d',(s,t,u)=>{s.tick(t,{ray:.2});s.quill.visible=true;const q=s.quill.position;look([q.x-.6,q.y+.9,q.z+1.2],[q.x+.2,q.y,q.z-.2],42)});
add(p_(13,5),st(14),'church:s',(s,t,u)=>{s.tick(t,{gold:1.2});s.at(s.J,0,JA,0);s.J.halo.visible=true;s.J.arms([-.3,1.25,.42],[.3,1.25,.42]);s.J.face(t,{open:.7,smile:.6,ly:.1});const e=E3(u);look([lerp(.6,.3,e),lerp(1.4,1.6,e),JA+lerp(4.6,3.6,e)],[0,lerp(1.6,1.9,e),JA],42)});
// 14 today he is the patron of students who fear their exams, and of all who fly
add(st(14),p_(14,2),'cell:d',(s,t,u)=>{const g=ss(0,.6,u);s.tick(t,{gold:.6*g});s.at(s.J,1.35,-.6,PI+.3);s.J.halo.visible=true;s.J.arms([-.15,1.05,.42],[.15,1.05,.42]);s.J.hd.rotation.x=.3;s.J.face(t,{open:.8,ly:-.4,smile:.5});const b=s.bk.position;s.vg.visible=true;s.vg.position.set(b.x,b.y+.06,b.z);s.vg.scale.setScalar(.5+.2*g);const e=E3(u);look([lerp(-.7,-.5,e),lerp(1.6,1.5,e),lerp(-1.5,-1.7,e)],[1.3,1.4,-.6],44)});
add(p_(14,2),st(15),'hill:hg',(s,t,u)=>{s.tick(t,{gold:.8});const z=lerp(-4,-12,u);fly(s,s.J,lerp(-2,2,u),z,.6,hh(0,z)+14,t,1,{open:.6,smile:.8,ly:.3});s.J.halo.visible=true;const e=E3(u);look([lerp(-3,1,e),hh(0,z)+14.6,z+lerp(4.6,4,e)],[lerp(-2,2,u),hh(0,z)+15,z],46)});
// 15 the village called him the Gaper; he was only looking up; and in the end, heaven looked down, and lifted him
add(st(15),p_(15,1),'town:tg',(s,t,u)=>{s.tick(t);s.at(s.B,0,0,0);s.B.face(t,{open:1,ly:.6,mouth:.35});s.B.hd.rotation.x=-.2;kids(s,t,0,1);const e=E3(u);look([lerp(2.6,2.2,e),1.3,lerp(4.2,3.6,e)],[0,.9,0],42)});
add(p_(15,1),p_(15,2),'town:tg',(s,t,u)=>{s.tick(t,{ray:.4*u});s.at(s.B,0,0,.15);s.B.hd.rotation.x=-.4;s.B.face(t,{open:1,ly:1,mouth:.35,smile:.3*u});const[c,h]=front(s.B,lerp(.6,.5,E3(u)),-.2,-.12);look(c,[h[0],h[1]+.08,h[2]],38)});
add(p_(15,2),p_(15,4),'town:tg',(s,t,u)=>{s.tick(t,{ray:.6+.8*u});s.at(s.B,0,0,.15);s.B.hd.rotation.x=-.4;s.B.face(t,{open:1,ly:1,smile:.5});const e=E3(u);look([0,lerp(.5,.4,e),lerp(1.6,1.4,e)],[lerp(0,-.5,e),lerp(8,20,e),lerp(-6,-5,e)],lerp(50,56,e))});
add(p_(15,4),vo.total,'town:tg',(s,t,u)=>{const k=E3(ss(0,.6,u));s.tick(t,{ray:1.4});fly(s,s.J,0,-6,0,lerp(.2,7,k),t,1,{open:.5,smile:.8,ly:.6});s.J.halo.visible=true;const e=E3(clamp(u*1.05));look([lerp(1.2,9,e),lerp(2.2,12,e),lerp(-1.6,16,e)],[0,lerp(2.6,6,e),-6],lerp(44,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(BROKE|DISHES|FORGOT|FAILED|LAUGHED|GAPER|CLUMSY|SLOW|AWAY|BARELY|INQUISITION|DOUBT|FEAR|HIDDEN|EVERYTHING)$/,GOLD=/^(FLY|FLEW|PRIEST|VERSE|BLESSED|JESUS|LADY|AIR|POPE|JOY|RISING|SAINT|HEAVEN|LIFTED|UP|PATRON|WONDERS|PRAYED|RISE|GOSPEL|WITNESSES|COPERTINO|JOSEPH|GIUSEPPE|ASSISI|TESTIFY|CHURCH)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(14,10,20,.14)');g.addColorStop(1,'rgba(14,10,20,.55)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[0,0];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'kit:':1.15,'church:m':.85,'church:a':.85,'church:s':.8,'town:td':.95,'town:tg':1.0,'hall:b':1.15,'hall:p':1.1,'hall:i':1.3,'cell:d':1.15,'cell:n':1.05,'hill:hn':1.35,'hill:hg':.95};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE FRIAR',-240,104,'#fff','rgba(255,255,255,.5)','8px');ln('WHO FLEW',-110,128,'#ffc93a','rgba(255,200,80,.85)','8px');ln('SAINT JOSEPH',10,70,'#fff','rgba(255,255,255,.5)','5px');ln('OF CUPERTINO',90,70,'#fff','rgba(255,255,255,.5)','5px');ln('COPERTINO · ITALY · 1603',175,38,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(15,4).e+.6,P(15,4).e+1.7,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
