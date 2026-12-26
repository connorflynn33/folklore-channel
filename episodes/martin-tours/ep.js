// Saint Martin of Tours and the cloak at the gate of Amiens (Roman Gaul, 4th century): lit 3D cartoon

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
const E3=x=>x*x*(3-2*x);
const tileT=(rx=8,ry=8)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a3420';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=0;i<8;i++){const k=r*8+i;x.fillStyle=['#b4582e','#a44e2a','#c0663a','#9a4a28'][(rnd(k)*4)|0];x.fillRect(i*64+2,r*64+2,60,60);x.fillStyle='rgba(255,220,180,.12)';x.fillRect(i*64+6,r*64+6,30,10)}for(let i=0;i<700;i++){x.fillStyle=`rgba(0,0,0,${rnd(i)*.15})`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
const paveT=(rx=10,ry=10)=>tex(512,512,(x,w,h)=>{x.fillStyle='#6a6258';x.fillRect(0,0,w,h);for(let r=0;r<10;r++){let a=-(r%2)*25;while(a<w){const l=40+rnd(r*17+a)*40;x.fillStyle=['#b8ab96','#a89a86','#c4b8a2','#9c907e'][(rnd(a+r*3)*4)|0];x.beginPath();x.roundRect(a+2,r*51.2+2,l-4,47,7);x.fill();a+=l}}for(let i=0;i<900;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,250,230'},.1)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,3)}},rx,ry);
// Lima ochre walls with a blue and white tile dado
const wallT=(c='#e2b04a',rx=4,ry=1,dado=1)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,200,.18)','rgba(120,70,20,.12)']);if(dado){const y0=h*.66;x.fillStyle='#f4efe2';x.fillRect(0,y0,w,h-y0);const n=8,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<3;j++){const cx=i*s+s/2,cy=y0+j*s+s/2;if(cy>h)continue;x.strokeStyle='#2a4a9a';x.lineWidth=5;x.beginPath();x.arc(cx,cy,s*.32,0,7);x.stroke();x.fillStyle='#2a4a9a';for(let k=0;k<4;k++){const a=k*PI/2+PI/4;x.beginPath();x.ellipse(cx+Math.cos(a)*s*.18,cy+Math.sin(a)*s*.18,s*.1,s*.05,a,0,7);x.fill()}x.fillStyle='#e8a83a';x.beginPath();x.arc(cx,cy,s*.07,0,7);x.fill();x.strokeStyle='rgba(40,60,120,.5)';x.lineWidth=1.5;x.strokeRect(i*s,y0+j*s,s,s)}x.fillStyle='#2a4a9a';x.fillRect(0,y0-8,w,8)}},rx,ry);
function blotP(x,w,h,cols){for(let i=0;i<260;i++){x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.3)*h,10+rnd(i+.5)*50,6+rnd(i+.7)*20,rnd(i+.9)*3,0,7);x.fill()}}
const whiteT=(rx=2,ry=2)=>tex(256,256,(x,w,h)=>{x.fillStyle='#ece6d8';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.25)','rgba(150,120,80,.08)'])},rx,ry);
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
const wdir=p=>{const d=p.g.getWorldDirection(V());d.y=0;return d.normalize()};
const wpos=o=>{o.updateWorldMatrix(true,true);return o.getWorldPosition(V())};
const S={};
SKY.win={top:'#28324e',mid:'#7c7f98',bot:'#d8a890',cd:'#5a5e78',cl:'#a8aabc',sun:'#ffb07a',sd:[.55,.14,-.8],cov:.8,brk:.55,speed:.5};
LT.win={sun:['#ffbe90',1.5],hemi:['#8e9cc4','#3e3a48',1.15],fog:['#7e8298',.028]};
SKY.vis={top:'#2a1a40',mid:'#c88a50',bot:'#ffe6b0',cd:'#d8a060',cl:'#fff4d8',sun:'#fff0c0',sd:[0,.7,-.7],cov:.55,brk:1,speed:.25};
LT.vis={sun:['#fff0d0',2.2],hemi:['#ffe8c0','#a06a40',1.5],fog:['#f0c890',.02]};
// ======== winter textures and props
const wsnow=M({map:TX.snow(2,2),roughness:.8});
const stn=()=>M({map:stoneT('#a29684',2,2,'#4e463e')});
const mailT=(c1='#7c7e86',band='#a8262c')=>tex(256,256,(x,w,h)=>{x.fillStyle='#e4dcc8';x.fillRect(0,0,w,h);x.fillStyle=band;x.fillRect(0,h*.9,w,h*.05);x.fillStyle=c1;x.fillRect(0,0,w,h*.56);for(let r=0;r<36;r++)for(let i=0;i<34;i++){x.strokeStyle=(r+i)%2?'#5a5c64':'#a4a6ae';x.lineWidth=1.3;x.beginPath();x.arc(i*7.6+(r%2)*3.8,r*4,2.6,0,PI);x.stroke()}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,h*.56,w,3)},3,1);
const ragT=tex(256,256,(x,w,h)=>{x.fillStyle='#8a7258';x.fillRect(0,0,w,h);for(let i=0;i<90;i++){x.fillStyle=['#6a5440','#9a8266','#5a4634','#7a6a50'][i%4];x.fillRect(rnd(i)*w,rnd(i+.3)*h,10+rnd(i+.5)*40,6+rnd(i+.7)*30)}x.fillStyle='#2a2018';for(let i=0;i<8;i++){x.beginPath();x.ellipse(rnd(i+9)*w,rnd(i+3)*h,4+rnd(i)*8,3+rnd(i+1)*6,0,0,7);x.fill()}},2,2);
const capeT=c=>TX.cloth(c,3,1,(x,w,h)=>{x.fillStyle='#e8b844';x.fillRect(0,h-16,w,10);x.fillStyle='rgba(255,220,140,.5)';x.fillRect(0,h-20,w,2)});
const capeM=M({map:capeT('#b3232b'),side:2,roughness:.85});
const halfC=(p,side,w=1.08,m=capeM)=>{const a0=side>0?.1*PI:PI,l=.92*PI;const c=mesh(new T.CylinderGeometry(.27*w,.5*w,1.22,24,1,true,a0,l),m,[0,.86,-.03],[0,0,0],[1,1,.86]);p.g.add(c);return c};
function sword(){const st=M({color:'#d8dee8',metalness:.9,roughness:.22});return ink(G(box(.045,.78,.012,st,[0,.47,0]),mesh(new T.ConeGeometry(.032,.09,4),st,[0,.9,0],[0,PI/4,0],[1,1,.3]),box(.2,.03,.04,M({color:'#c8a040',metalness:.7,roughness:.35}),[0,.07,0]),cyl(.018,.018,.13,M({color:'#3a2418'}),[0,0,0]),sph(.028,M({color:'#c8a040',metalness:.7,roughness:.35}),[0,-.07,0])))}
const helmet=p=>{const m=M({color:'#a8aab2',metalness:.75,roughness:.32});const h=G(mesh(new T.SphereGeometry(.268,30,14,0,PI*2,0,1.5),m,[0,.04,-.03],[-.62,0,0],[1.03,1.04,1]),mesh(new T.TorusGeometry(.2,.022,8,24,PI),M({color:'#c8a040',metalness:.7,roughness:.3}),[0,.2,-.06],[0,PI/2,0],[.8,.75,1.3]));[-1,1].forEach(s=>h.add(box(.03,.2,.12,m,[s*.25,-.08,-.04])));ink(h);p.hd.add(h);return h};
const hood=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});const h=mesh(new T.SphereGeometry(.3,24,14,0,PI*2,0,PI*.62),m,[0,.02,-.04],[-.55,0,0],[1.05,1.05,1.05]);p.hd.add(h);p.g.add(mesh(new T.CylinderGeometry(.22,.4,.5,24,1,true),m,[0,1.36,-.01],[0,0,0],[1,1,.85]));return h};
function torch(){const g=G(cyl(.035,.03,.8,M({map:TX.wood('#4a3020',1)}),[0,0,0],[0,0,-.35]),cyl(.07,.05,.14,M({color:'#2a2018'}),[.13,.36,0]));const f=glow('rgba(255,150,60,1)',1.3);f.position.set(.14,.55,0);const f2=glow('rgba(255,230,160,1)',.45);f2.position.set(.14,.5,0);const l=new T.PointLight('#ff9448',16,13,1.5);l.position.set(.3,.6,.4);g.add(f,f2,l);g.tick=t=>{const k=1+.12*Math.sin(t*13)+.08*Math.sin(t*29.3);f.scale.setScalar(1.3*k);f2.scale.setScalar(.45*k);l.intensity=16*k};return g}
function tree(seed){const w=M({map:TX.wood('#3a2c24',1)}),g=G(cyl(.12,.2,3.2,w,[0,1.6,0]));for(let i=0;i<7;i++){const a=rnd(seed+i)*PI*2,y=1.6+rnd(seed+i+.5)*1.5,l=.9+rnd(seed+i+.7)*.8;const b=cyl(.03,.06,l,w,[Math.cos(a)*l*.35,y+l*.3,Math.sin(a)*l*.35],[Math.sin(a)*.9,0,-Math.cos(a)*.9]);g.add(b)}return ink(g)}
// ======== people
const SKM='#e2b28e';
function soldier(){const p=person({robeMap:mailT(),skin:SKM,hair:'#2a1a10',beard:0,brow:'#2a1a10',iris:'#3a2614',seed:.4,nose:'#c88a6a',belt:'#5a3a22',beltW:.03,tufts:1});
 p.cL=halfC(p,1);p.cR=halfC(p,-1);p.g.add(mesh(new T.TorusGeometry(.2,.06,10,28),capeM,[0,1.5,-.03],[PI/2+.12,0,0],[1.15,1,1.15]));p.clasp=sph(.05,goldM,[-.17,1.47,.15]);p.g.add(p.clasp);
 p.hel=helmet(p);p.scab=ink(G(cyl(.03,.035,.7,M({color:'#3a2418'}),[0,0,0]),cyl(.018,.018,.13,M({color:'#3a2418'}),[0,.42,0]),box(.18,.03,.04,M({color:'#c8a040',metalness:.7}),[0,.36,0])));p.scab.position.set(.3,.7,.1);p.scab.rotation.set(.35,0,.35);p.g.add(p.scab);
 p.sw=sword();p.g.add(p.sw);p.sw.visible=false;feetOf(p,'#4a3020',SKM);
 p.re=()=>{reset(p);p.barefoot(false);p.cL.visible=p.cR.visible=true;p.cL.scale.set(1,1,.86);p.hel.visible=true;p.sw.visible=false;p.scab.children[1].visible=p.scab.children[2].visible=true};return p}
// sword in the right hand: ang 0 = up, positive tips it forward
const swd=(p,ang,roll=0)=>{p.sw.visible=true;p.scab.children[1].visible=p.scab.children[2].visible=false;p.sw.position.copy(p.hR.position);p.sw.rotation.set(ang,0,roll)};
function beggar(){const p=person({robeMap:ragT,skin:'#d4a484',hair:'#5a4a3e',beard:3,beardC:'#5a4a3e',brow:'#3a2a20',bareArms:1,wide:.88,seed:.7,nose:'#b07a5e',iris:'#2a1a10',armW:.85});p.hd.add(sph(.2,M({color:'#5a4a3e'}),[0,.04,-.08],[1.15,1.05,.9]));
 p.bC=halfC(p,-1,1.0);p.bC.scale.set(1.05,1,.95);p.bC.position.y=.9;p.bC.rotation.y=-.5;feetOf(p,'#d4a484','#d4a484');p.barefoot(true);p.re=()=>{reset(p);p.bC.visible=false};return p}
const FOLK=[['#5a6a4a','#e8c09a','#3a2a1a'],['#7a4a3a','#d8a880','#1a1410'],['#3e4a6a','#f0c8a8','#8a6a40'],['#6a5a3a','#c89070','#2a1a10'],['#4a3a4a','#e8b898','#aaa298'],['#5a4a30','#d8a888','#4a3020']];
function folk(i){const[c,sk,h]=FOLK[i];const p=person({robe:c,skin:sk,hair:h,beard:i%3==1?1:0,beardC:h,seed:.2+i*.31,wide:i==3?1.15:1,iris:'#2a1a10'});p.hood=hood(p,c);feetOf(p,'#3a2a1e',sk);p.re=()=>reset(p);return p}
function christ(){const p=person({robe:'#f6f2e8',skin:'#d0a07c',hair:'#4a2e1a',beard:3,beardC:'#4a2e1a',iris:'#2a1a10',seed:.55,nose:'#b88a68',belt:'#d8b860',beltW:.02});const hm=M({color:'#4a2e1a'});[-1,1].forEach(s=>p.hd.add(sph(.12,hm,[s*.19,-.2,-.06],[.7,1.9,.8])));p.hd.add(sph(.22,hm,[0,-.2,-.12],[1.1,1.7,.7]));
 p.cR=halfC(p,-1,1.1,M({map:capeT('#b3232b'),side:2,roughness:.85,emissive:'#5a0a0a',emissiveIntensity:.25}));p.g.add(mesh(new T.TorusGeometry(.2,.06,10,28,PI),capeM,[0,1.5,-.03],[PI/2+.12,0,PI],[1.15,1,1.15]));
 const ha=G(mesh(new T.TorusGeometry(.38,.025,10,48),M({color:'#ffd86a',emissive:'#ffb020',emissiveIntensity:1.4,metalness:.3})),glow('rgba(255,220,130,1)',1.6));ha.position.set(0,.06,-.22);p.hd.add(ha);
 const gl=glow('rgba(255,236,190,1)',5);gl.position.set(0,1.3,-.6);p.g.add(gl);feetOf(p,'#d0a07c','#d0a07c');p.barefoot(true);p.re=()=>reset(p);return p}
const wingM=new T.MeshStandardMaterial({color:'#fffaf0',emissive:'#ffe8b0',emissiveIntensity:.7,side:2,roughness:.6});
const wingG=(()=>{const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.3,.5,.9,.9,1.2,1.1);s.bezierCurveTo(1.0,.6,1.0,.2,.85,-.2);s.bezierCurveTo(.6,-.5,.3,-.6,0,-.3);return new T.ShapeGeometry(s,16)})();
function angel(i){const p=person({robe:['#eef0ff','#fff4e4','#f0f8f4'][i%3],skin:['#f0c8a8','#c89070','#e8b898'][i%3],hair:['#e0b040','#2a1a10','#a06a30'][i%3],tufts:1,seed:.1+i*.23,iris:'#3a2a1a'});
 [-1,1].forEach(s=>{const w=mesh(wingG,wingM,[s*.12,1.35,-.2],[0,s>0?-.5:PI+.5,0],[1,1,1],{c:0});w.userData.noink=1;p.g.add(w);(p.wg=p.wg||[]).push(w)});const gl=glow('rgba(255,240,200,1)',2.6);gl.position.set(0,1.6,-.4);p.g.add(gl);p.re=()=>reset(p);return p}
function elder(o){const p=person({robe:o.robe,skin:o.skin||SKM,hair:o.hair,beard:3,beardC:o.hair,bald:o.bald,brow:o.hair,seed:o.seed||.3,iris:'#2a1a10',nose:'#c08060',wide:o.wide||1,belt:o.belt});if(o.bald)p.hd.add(sph(.2,M({color:o.hair}),[0,-.06,-.12],[1.12,1.1,.85]));if(o.over)p.g.add(mesh(new T.CylinderGeometry(.3,.47,1.05,26,1,true),M({map:TX.cloth(o.over,3,3,o.trim?(x,w,h)=>{x.fillStyle=o.trim;x.fillRect(w*.45,0,w*.1,h)}:null),side:2}),[0,.95,0],[0,0,0],[1,1,.85]));feetOf(p,'#3a2a1e',o.skin||SKM);p.re=()=>reset(p);return p}
function crozier(){const g=M({color:'#d8b050',metalness:.6,roughness:.35});return ink(G(cyl(.022,.022,2.1,M({map:TX.wood('#6a4a2a',1)}),[0,1.05,0]),mesh(new T.TorusGeometry(.12,.025,10,24,PI*1.5),g,[.1,2.17,0],[0,0,-PI*.25]),cyl(.035,.035,.12,g,[0,2.08,0])))}
// a cloak cloth held flat, in two halves that can part
const flatHalf=s=>{const m=mesh(new T.PlaneGeometry(.62,1.05,6,6),M({map:capeT('#b3232b'),side:2,roughness:.85}),[0,0,0],[0,0,0],1,{c:1});return m};
// ======== the gate of Amiens in winter
const GZ=-6;
S.gate=(mode='win')=>{const s=new T.Scene();light(s,mode,16);s.sun.position.set(14,10,-30);
 const gf=(x,z)=>Math.abs(x)<1.9?-.03:.05*Math.sin(x*.7+z*.3)+.04*Math.sin(x*1.9-z*1.3)+.18*clamp((Math.abs(x)-1.9)/4);
 s.add(K.ground(90,90,K.snowM(16),gf));s.add(mesh(new T.PlaneGeometry(3.4,40),M({map:paveT(2,24),color:'#9a98a6',roughness:.95}),[0,.005,14],[-PI/2,0,0],1,{c:0}));
 for(let i=0;i<40;i++){const z=GZ+1+i*.9,sd=i%2?1:-1;s.add(sph(.28+rnd(i)*.2,wsnow,[sd*(1.75+rnd(i+.3)*.2),.02,z],[1.3,.35,1.8],[0,0,0],{c:0}))}
 const sm=stn(),cap=M({color:'#f0f4fa',roughness:.7});
 for(const x of[-3.4,3.4]){s.add(cyl(1.75,1.85,7.6,sm,[x,3.8,GZ]),cyl(1.95,1.95,.35,sm,[x,7.7,GZ]),cyl(1.97,1.97,.1,cap,[x,7.93,GZ]));for(let k=0;k<10;k++){const a=k/10*PI*2;s.add(box(.55,.6,.45,sm,[x+Math.cos(a)*1.75,8.2,GZ+Math.sin(a)*1.75],[0,-a,0]),box(.57,.08,.47,cap,[x+Math.cos(a)*1.75,8.54,GZ+Math.sin(a)*1.75],[0,-a,0]))}
  for(const y of[3.6,5.8]){s.add(mesh(new T.PlaneGeometry(.22,.6),new T.MeshBasicMaterial({color:'#1a1008'}),[x-Math.sign(x)*.4,y,GZ+1.8],[0,0,0],1,{c:0}))}}
 const sh_=new T.Shape();sh_.moveTo(-1.7,0);sh_.lineTo(-1.7,6.4);sh_.lineTo(1.7,6.4);sh_.lineTo(1.7,0);sh_.lineTo(1.4,0);sh_.lineTo(1.4,3.1);sh_.absarc(0,3.1,1.4,0,PI,false);sh_.lineTo(-1.4,0);
 const ar=mesh(new T.ExtrudeGeometry(sh_,{depth:2,bevelEnabled:false}),sm,[0,0,GZ-1]);s.add(ar);s.add(box(3.5,.1,2.1,cap,[0,6.45,GZ]));
 const key=mesh(new T.TorusGeometry(1.46,.12,8,30,PI),M({map:stoneT('#c4b8a4',1,1,'#5a5248')}),[0,3.1,GZ+1.02]);s.add(key);
 s.add(mesh(new T.PlaneGeometry(2.8,4.6),new T.MeshBasicMaterial({map:tex(64,128,(x,w,h)=>{const q=x.createLinearGradient(0,h,0,0);q.addColorStop(0,'#ffb060');q.addColorStop(.5,'#a05a30');q.addColorStop(1,'#2a1810');x.fillStyle=q;x.fillRect(0,0,w,h)}),fog:false}),[0,2.3,GZ-1.1],[0,0,0],1,{c:0,r:0}));
 const inL=new T.PointLight('#ffa050',10,8,1.6);inL.position.set(0,1.6,GZ);s.add(inL);
 for(const sd of[-1,1]){s.add(box(18,5.6,1.6,sm,[sd*14,2.8,GZ-.3]),box(18,.1,1.7,cap,[sd*14,5.65,GZ-.3]));for(let k=0;k<18;k++)s.add(box(.55,.55,.5,sm,[sd*(5.6+k*1.0),5.95,GZ+.3]),box(.57,.07,.52,cap,[sd*(5.6+k*1.0),6.26,GZ+.3]))}
 // the town beyond: snowy roofs, a basilica
 for(let i=0;i<14;i++){const x=-24+i*3.6+rnd(i)*1.4,z=-12-rnd(i+.4)*9,h=5.5+rnd(i+.2)*3.5,w=2.6+rnd(i+.6)*1.2;s.add(box(w,h,3,M({map:wallT(['#c8b8a0','#b8a898','#d4c4ac'][i%3],1,1,0)}),[x,h/2,z]));const rf=mesh(new T.CylinderGeometry(.01,w*.75,1.4,4,1),M({color:'#e8eef6'}),[x,h+.7,z],[0,PI/4,0],[1,1,1.25]);s.add(rf);if(rnd(i+.9)>.5)s.add(mesh(new T.PlaneGeometry(.35,.5),new T.MeshBasicMaterial({color:'#ffb060',fog:false}),[x,h*.7,z+1.52],[0,0,0],1,{c:0,r:0}))}
 s.add(K.mountains(-60,14,'#5a6078',5,240));
 s.trees=[[-6,4],[-8.5,10],[6.5,6],[9,13],[-5.5,16]].map(([x,z],i)=>{const t=tree(i*7);t.position.set(x,0,z);t.scale.setScalar(1.2);s.add(t);return t});
 s.to=[-1,1].map(sd=>{const t=torch();t.position.set(sd*1.95,2.5,GZ+1.08);t.rotation.y=sd>0?PI:0;s.add(t);return t});
 s.Mr=soldier();s.ho=K.horse('#e6e2da','#f6f2ec');s.ho.g.scale.setScalar(1.18);s.rd=G(s.ho.g);s.add(s.rd,s.Mr.g);
 s.cps=[0,1].map(i=>{const p=soldier();p.cL.material=p.cR.material=M({map:capeT(i?'#3a4a7a':'#5a3a2a'),side:2});p.g.children.forEach(c=>{if(c.geometry&&c.geometry.type=='TorusGeometry'&&c.material==capeM)c.material=p.cL.material});const h=K.horse(i?'#6a4a34':'#3a3436','#2a2420');h.g.scale.setScalar(1.18);const r=G(h.g);s.add(r,p.g);return{p,h,r}});
 s.bg=beggar();s.add(s.bg.g);s.fk=[0,1,2,3,4,5].map(i=>{const p=folk(i);s.add(p.g);return p});
 s.pc=[flatHalf(),flatHalf()];s.add(...s.pc);
 s.snow=K.snowfall(1400,[14,9,16],.045);s.add(s.snow);
 s.tick=(t,wind=1)=>{s.sky.tick(t);s.to.forEach(o=>o.tick(t));s.snow.tick(t,cam.position.clone().add(cam.getWorldDirection(V()).multiplyScalar(5)),-.6*wind,.5+.3*wind)};
 s.reset=()=>{[s.Mr,s.bg,...s.fk,...s.cps.map(c=>c.p)].forEach(p=>{p.re();p.g.visible=false});s.rd.visible=false;s.cps.forEach(c=>c.r.visible=false);s.pc.forEach(o=>o.visible=false);s.rd.position.set(0,0,0)};return s};
// put a soldier on his horse; ry is the heading (person convention)
const mount=(s,p,rd,ho,x,z,ry,t,sp=0)=>{rd.visible=true;rd.position.set(x,0,z);rd.rotation.set(0,ry-PI/2,0);ho.pose(t*.6,sp);ho.g.updateMatrixWorld(true);const b=ho.b.position.y*1.18;p.g.visible=true;const q=V(-.05,.0,0).applyAxisAngle(V(0,1,0),ry-PI/2);p.g.position.set(x+q.x,.78+b,z+q.z);p.g.rotation.set(0,ry,0);p.barefoot(false);p.arms([-.14,1.12,.42],[.14,1.12,.42]);p.sho.forEach(f=>f.visible=false);p.bare.forEach(f=>f.visible=false)};
const BX=2.0,BZ=-4.1,BRY=-.7;
const sitB=(s,t,{shiver=1,beg=0,look=0}={})=>{const b=s.bg;s.at(b,BX,BZ,BRY);sit(b,.62);b.g.rotation.z=.025*shiver*Math.sin(t*31);b.hd.rotation.set(.15-look*.25,look*.3,0);if(beg)b.arms([-.2,lerp(.75,1.05,beg),lerp(.35,.6,beg)],[.08,.95,.3]);else b.arms([.12,1.12,.3],[-.12,1.12,.3]);return b};
// ======== the barracks room
S.cell=(mode='night')=>{const s=new T.Scene();const night=mode=='night';s.add(new T.HemisphereLight(night?'#3a4a7a':'#d8d0c8',night?'#0a0808':'#4a3a30',night?.42:1.0));
 const sw=M({map:stoneT('#8a8274',2,2,'#3e3830')}),Hh=3.4;s.add(mesh(new T.PlaneGeometry(9,9),M({map:TX.wood('#5a3a24',9,3,3)}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(9,.2,9,M({map:TX.wood('#3a2416',8)}),[0,Hh+.1,0],[0,0,0],{c:0}));for(let i=0;i<5;i++)s.add(box(.24,.26,9,M({map:TX.wood('#3a2416',1)}),[-2.4+i*1.2,Hh-.1,0]));
 s.add(box(9,Hh,.2,sw,[0,Hh/2,-3]),box(.2,Hh,9,sw,[3.2,Hh/2,0]),box(9,Hh,.2,sw,[0,Hh/2,4]));
 const wy=2.2,wh=1.0,ww=.8,wz=-.8;s.add(box(.3,wy-wh/2,9,sw,[-3.2,(wy-wh/2)/2,0]),box(.3,Hh-wy-wh/2,9,sw,[-3.2,(Hh+wy+wh/2)/2,0]),box(.3,wh,4.5-ww/2+wz,sw,[-3.2,wy,(-4.5+wz-ww/2)/2]),box(.3,wh,4.5-ww/2-wz,sw,[-3.2,wy,(4.5+wz+ww/2)/2]));
 s.add(mesh(new T.PlaneGeometry(5,4),new T.MeshBasicMaterial({map:tex(256,200,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,night?'#0a1430':'#a8b8d0');q.addColorStop(.6,night?'#2a3a5a':'#e0e4ea');q.addColorStop(.61,night?'#c8d4ea':'#f4f6fa');q.addColorStop(1,night?'#8a9ab8':'#ffffff');x.fillStyle=q;x.fillRect(0,0,w,h);if(night){x.fillStyle='#f4f6ff';x.beginPath();x.arc(w*.6,h*.25,10,0,7);x.fill()}}),fog:false}),[-4.6,wy+.3,wz],[0,PI/2,0],1,{c:0,r:0}));
 const sd=night?V(-1,.6,.15):V(-1,.5,.3);s.sun=dirL(s,sd.clone().multiplyScalar(30).toArray(),night?1.3:3,night?'#8aa4ff':'#fff2dc',6,[0,0,0]);s.ray=rays(4,sd,V(-1,0,wz),12,night?'160,180,255':'255,240,210',1);s.add(s.ray);
 s.fl=new T.DirectionalLight(night?'#7a8ac8':'#fff0e0',night?.25:.35);s.add(s.fl,s.fl.target);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 const wd=M({map:TX.wood('#6a4428',2)});s.bed=ink(G(box(1,.45,2.2,wd,[0,.22,0]),box(.92,.16,2.1,M({map:TX.cloth('#c8b890',2,2)}),[0,.5,0]),box(1,.85,.1,wd,[0,.42,-1.1]),sph(.24,M({map:TX.cloth('#e0d4b8',1,1)}),[0,.62,-.8],[1.4,.5,.9])));s.bed.position.set(1.8,0,-1.2);s.add(s.bed);
 s.blank=ink(G(box(1.02,.14,1.6,M({map:TX.cloth('#6a2a24',3,3,(x,w,h)=>{x.fillStyle='#c8a050';x.fillRect(0,h*.1,w,8)})}),[0,0,0])));s.blank.position.set(1.8,.93,.25);s.add(s.blank);
 s.add(ink(K.cross(.6,'#3a2010').translateX(.6).translateY(1.9).translateZ(-2.88)));
 s.st=ink(G(cyl(.22,.2,.5,wd,[0,.25,0])));s.st.position.set(.9,0,-2.2);s.add(s.st);s.cn=K.candle();s.cn.position.set(.9,.5,-2.2);s.cn.l.intensity=s.cn.l.userData.i=night?5:0;s.add(s.cn);
 // arms on the wall: shield, helmet on a peg, a spear
 const shd=G(mesh(new T.CylinderGeometry(.5,.5,.06,32),M({map:tex(256,256,(x,w,h)=>{x.fillStyle='#7a1e22';x.fillRect(0,0,w,h);x.strokeStyle='#e0b040';x.lineWidth=12;x.beginPath();x.arc(128,128,110,0,7);x.stroke();x.beginPath();x.arc(128,128,40,0,7);x.stroke();for(let k=0;k<8;k++){const a=k*PI/4;x.beginPath();x.moveTo(128+Math.cos(a)*45,128+Math.sin(a)*45);x.lineTo(128+Math.cos(a)*100,128+Math.sin(a)*100);x.stroke()}})}),[0,0,0],[PI/2,0,0],[1,1,1.3]),sph(.1,M({color:'#c8a040',metalness:.7,roughness:.3}),[0,0,.05],[1,1,.5]));shd.position.set(3.08,1.3,-1.8);shd.rotation.y=-PI/2;s.add(ink(shd));
 s.hel=G();s.hel.position.set(3.0,2.15,-.6);s.hd_=G();s.hel.add(s.hd_);helmet({hd:s.hd_});s.add(s.hel);s.add(box(.12,.05,.05,wd,[3.06,1.88,-.6]));
 s.sw=sword();s.sw.position.set(1.6,.6,.1);s.sw.rotation.set(-PI/2,0,PI/2+.2);s.add(s.sw);
 // the folded cloak on the bed, a tunic to give away
 s.fc=ink(G(box(.6,.12,.45,M({map:capeT('#b3232b')}),[0,0,0])));s.fc.position.set(1.9,.64,.4);s.add(s.fc);s.tun=ink(G(box(.5,.1,.38,M({map:TX.cloth('#d8ccb0',2,2)}),[0,0,0])));s.add(s.tun);
 // a door at the back, open to the snow
 s.add(mesh(new T.PlaneGeometry(1.1,2.2),new T.MeshBasicMaterial({color:night?'#3a4a6a':'#f4f2ee',fog:false}),[-1.4,1.1,3.89],[0,PI,0],1,{c:0,r:0}));s.dl=new T.PointLight('#dfe8ff',night?0:6,6,1.5);s.dl.position.set(-1.4,1.4,3.4);s.add(s.dl);s.add(box(1.4,.18,.3,wd,[-1.4,2.27,3.85]));
 // a writing desk (for Sulpicius)
 s.desk=ink(G(box(1.3,.07,.75,wd,[0,.85,0]),...[[-.6,-.32],[.6,-.32],[-.6,.32],[.6,.32]].map(([x,z])=>box(.06,.85,.06,wd,[x,.42,z])),box(.6,.01,.42,M({color:'#ecdcb4'}),[0,.895,0],[0,.1,0]),cyl(.04,.04,.07,M({color:'#2a2a30'}),[.45,.92,-.15])));s.desk.position.set(-1.2,0,1.6);s.add(s.desk);s.cn2=K.candle();s.cn2.position.set(-1.7,.89,1.45);s.cn2.l.intensity=s.cn2.l.userData.i=night?4:0;s.add(s.cn2);
 s.quill=ink(G(cyl(.006,.004,.3,M({color:'#f0ece4'}),[0,.15,0]),mesh(new T.PlaneGeometry(.05,.22),M({color:'#f4f0e8',side:2}),[.02,.2,0])));s.add(s.quill);
 s.Mr=soldier();s.add(s.Mr.g);s.su=elder({robe:'#3a3a48',hair:'#d8d4cc',bald:1,seed:.8,wide:1.05});s.add(s.su.g);s.pw=folk(4);s.add(s.pw.g);
 s.dust=points(120,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=night?.2:.5;s.add(s.dust);
 s.tick=t=>{s.ray.set(1,t);s.cn.tick(t);s.cn2.tick(t);const p=s.dust.p;for(let i=0;i<120;i++){p[i*3]=-2.6+rnd(i)*3+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*2.6+t*.04*(rnd(i+.7)-.4))%2.6+2.6)%2.6;p[i*3+2]=-1.8+rnd(i+.8)*2}s.dust.geo.attributes.position.needsUpdate=true};s.post=()=>{};
 s.reset=()=>{[s.Mr,s.su,s.pw].forEach(p=>{p.re();p.g.visible=false});s.tun.visible=false;s.fc.visible=true;s.sw.visible=true;s.hel.visible=true;s.quill.visible=false};return s};
// ======== the vision
S.vis=()=>{const s=new T.Scene();light(s,'vis',10);s.sun.position.set(0,30,20);
 const cm=new T.MeshStandardMaterial({color:'#fff4e0',emissive:'#e0a060',emissiveIntensity:.35,roughness:1});for(let i=0;i<70;i++){const a=rnd(i)*PI*2,r=1.4+rnd(i+.3)*9;s.add(sph(.8+rnd(i+.6)*1.3,cm,[Math.cos(a)*r,-.6+rnd(i+.8)*.5,Math.sin(a)*r-2],[1.4,.55,1.2],[0,0,0],{c:0}))}
 s.add(cyl(1.3,1.5,.5,cm,[0,-.2,0],[0,0,0],{c:0}));
 s.ray=rays(9,V(0,1,.35),V(0,0,-.5),40,'255,236,190',4);s.add(s.ray);
 s.Ch=christ();s.add(s.Ch.g);s.an=[0,1,2,3,4,5].map(i=>{const p=angel(i);s.add(p.g);return p});
 s.sp=points(260,'#fff4c8',.08,soft('rgba(255,240,200,1)'));s.sp.material.blending=T.AdditiveBlending;s.add(s.sp);
 s.Mr=soldier();s.add(s.Mr.g);
 s.tick=t=>{s.sky.tick(t);s.ray.set(1,t);const p=s.sp.p;for(let i=0;i<260;i++){const a=rnd(i)*PI*2+t*.05*(rnd(i+.2)-.5),r=.6+rnd(i+.4)*5;p[i*3]=Math.cos(a)*r;p[i*3+1]=((rnd(i+.6)*6+t*.15)%6);p[i*3+2]=Math.sin(a)*r-1}s.sp.geo.attributes.position.needsUpdate=true};
 s.reset=()=>{[s.Ch,s.Mr,...s.an].forEach(p=>{p.re();p.g.visible=false})};return s};
const AN=[[-2.2,-1.2,.3],[2.2,-1.2,.3],[-1.5,-2.4,1.3],[1.5,-2.4,1.3],[-3,-.2,-.2],[3,-.2,-.2]];
const choirA=(s,t,k=1)=>{s.an.forEach((a,i)=>{const[x,z,y]=AN[i];s.at(a,x,z,ryTo(x,z,0,1.5),y+.08*Math.sin(t*1.2+i));a.face(t+i,{open:.75,smile:.45,ly:.1});a.arms([-.12,1.25,.38],[.12,1.25,.38]);a.wg.forEach((w,j)=>w.rotation.z=(j?-1:1)*.12*Math.sin(t*1.5+i));a.g.scale.setScalar(lerp(.6,1,k))})};
// ======== the church (baptism, the shrine of the cloak)
S.ch=()=>{const s=new T.Scene();s.add(new T.HemisphereLight('#c8b8a8','#3a2a20',.7));const sw=M({map:stoneT('#b4a890',2,2,'#5a5044')}),Hh=5.5;
 s.add(mesh(new T.PlaneGeometry(14,14),M({map:paveT(8,8),color:'#c8bca8'}),[0,0,0],[-PI/2,0,0],1,{c:0}));s.add(box(.3,Hh,14,sw,[-3.5,Hh/2,0]),box(.3,Hh,14,sw,[3.5,Hh/2,0]),box(7,Hh,.3,sw,[0,Hh/2,-5]),box(7.2,.3,14,M({map:TX.wood('#4a2c1a',8)}),[0,Hh,0],[0,0,0],{c:0}));
 // apse with a painted half dome (gold and blue), altar, candles
 s.add(mesh(new T.CylinderGeometry(2.2,2.2,Hh,30,1,true,PI/2,PI),M({map:stoneT('#c0b498',3,2,'#5a5044'),side:2}),[0,Hh/2,-5]),mesh(new T.SphereGeometry(2.2,30,16,PI/2,PI,0,PI/2),M({color:'#2a3a6a',emissive:'#101830',side:2,map:tex(256,128,(x,w,h)=>{x.fillStyle='#2a3a7a';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle='#ffd060';x.beginPath();x.arc(rnd(i)*w,rnd(i+.4)*h*.9,2,0,7);x.fill()}})}),[0,Hh,-5]));
 const al=ink(G(box(1.6,1.0,.8,M({map:stoneT('#e0d8c4',1,1,'#8a8070')}),[0,.5,0]),box(1.8,.08,.95,M({color:'#f4f0e4'}),[0,1.04,0]),box(1.8,.4,.02,M({map:TX.cloth('#a8262c',2,1,(x,w,h)=>{x.fillStyle='#e0b040';x.fillRect(0,h*.8,w,10)})}),[0,.86,.48])));al.position.set(0,0,-5.6);s.add(al);
 s.add(ink(K.cross(.9,'#c8a040').translateZ(-5.6).translateY(1.1)));s.cds=[[-.7,-5.6],[.7,-5.6],[-1.6,-1.2],[1.6,-1.2],[2.6,-.2],[2.6,1.2]].map(([x,z],i)=>{const c=K.candle();c.position.set(x,i<2?1.08:i<4?1.0:1.0,z);c.l.intensity=c.l.userData.i=i<2?3:2.5;c.l.castShadow=i<2;s.add(c);return c});
 for(const[x,z]of[[-1.6,-1.2],[1.6,-1.2],[2.6,-.2],[2.6,1.2]])s.add(ink(G(cyl(.06,.1,1.0,M({color:'#c8a040',metalness:.6,roughness:.35}),[x,.5,z]))));
 // high windows and their light
 for(const z of[-3,0,3]){s.add(mesh(new T.PlaneGeometry(.6,1.2),new T.MeshBasicMaterial({color:'#fff4dc',fog:false}),[-3.34,4.2,z],[0,PI/2,0],1,{c:0,r:0}))}
 const sd=V(-1,.9,.2);s.sun=dirL(s,sd.clone().multiplyScalar(30).toArray(),2.4,'#fff0d4',7,[0,0,0]);s.ray=rays(6,sd,V(0,0,-.5),16,'255,240,210',4);s.add(s.ray);
 s.fl=new T.DirectionalLight('#fff0e0',.35);s.add(s.fl,s.fl.target);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 // the font
 s.font=ink(G(cyl(.75,.6,.7,M({map:stoneT('#d0c4ac',2,1,'#6a6050')}),[0,.35,0]),cyl(.66,.66,.04,M({color:'#5a8aa0',roughness:.08,metalness:.3,emissive:'#103040'}),[0,.66,0])));s.font.position.set(-1.2,0,-1.5);s.add(s.font);
 s.bowl=ink(G(mesh(new T.SphereGeometry(.12,20,10,0,PI*2,PI/2,PI/2),M({color:'#d8b050',metalness:.6,roughness:.3,side:2}))));s.add(s.bowl);
 s.drops=points(60,'#cfe8ff',.035,soft('rgba(220,240,255,1)'));s.drops.material.blending=T.AdditiveBlending;s.add(s.drops);
 // the shrine of the cloak: a little gold house with a window showing red cloth
 const sh=G(box(.9,.6,.55,goldM,[0,.3,0]),mesh(new T.CylinderGeometry(.01,.55,.4,4,1),goldM,[0,.8,0],[0,PI/4,0],[1.15,1,.72]),box(.62,.4,.02,M({map:capeT('#b3232b'),emissive:'#400808'}),[0,.32,.28]),box(.66,.44,.01,new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.18,roughness:.05}),[0,.32,.29]));for(const x of[-.47,.47])sh.add(sph(.05,M({color:'#d03040',emissive:'#600010',roughness:.2}),[x,.6,.28]));const pd=box(1.2,.9,.8,M({map:stoneT('#e0d8c4',1,1,'#8a8070')}),[0,.45,0]);s.shr=G(ink(pd),ink(sh));sh.position.y=.9;s.shr.position.set(2.6,0,.5);s.shr.rotation.y=-PI/2;s.add(s.shr);s.sg=glow('rgba(255,210,120,1)',2.4);s.sg.position.set(2.5,1.4,.5);s.add(s.sg);
 s.Mr=soldier();s.bi=elder({robe:'#f4f0e4',hair:'#e8e4dc',over:'#e8dcc0',trim:'#a8262c',seed:.6});s.add(s.Mr.g,s.bi.g);
 s.dust=points(140,'#fff2d8',.04,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.4;s.add(s.dust);
 s.tick=t=>{s.ray.set(1,t);s.cds.forEach(c=>c.tick(t));const p=s.dust.p;for(let i=0;i<140;i++){p[i*3]=-3+rnd(i)*6;p[i*3+1]=.3+((rnd(i+.4)*4.5+t*.05*(rnd(i+.7)-.4))%4.5+4.5)%4.5;p[i*3+2]=-4+rnd(i+.8)*6}s.dust.geo.attributes.position.needsUpdate=true};s.post=()=>{};
 s.reset=()=>{[s.Mr,s.bi].forEach(p=>{p.re();p.g.visible=false});s.bowl.visible=s.drops.visible=false};return s};
// ======== the chapel in the snow
S.chx=(mode='night')=>{const s=new T.Scene();light(s,mode,14);const gf=(x,z)=>K.hill(x,z)*1.5+.4*Math.sin(x*.15)*Math.cos(z*.12);s.gf=gf;s.add(K.ground(120,120,K.snowM(20),gf));
 const sm=M({map:stoneT('#b4a890',3,2,'#4e463e')}),cap=M({color:'#f0f4fa',roughness:.7});const c=G();
 c.add(box(4,3.2,6,sm,[0,1.6,0]),cyl(2,2,3.2,sm,[0,1.6,-3],[0,0,0],{n:24}));const gs=new T.Shape([[-2.35,0],[2.35,0],[0,1.9]].map(p=>new T.Vector2(...p)));c.add(mesh(new T.ExtrudeGeometry(gs,{depth:6.5,bevelEnabled:false}),cap,[0,3.15,-3.25]));const gw=new T.Shape([[-2,0],[2,0],[0,1.6]].map(p=>new T.Vector2(...p)));c.add(mesh(new T.ExtrudeGeometry(gw,{depth:5.9,bevelEnabled:false}),sm,[0,3.1,-2.95]));c.add(mesh(new T.SphereGeometry(2.05,24,10,0,PI*2,0,PI/2),cap,[0,3.2,-3],[0,0,0],[1,.5,1]));
 c.add(box(.9,2.9,.5,sm,[0,4.6,2.8]),box(1.0,.1,.6,cap,[0,6.08,2.8]),K.cross(.7,'#3a2a20').translateY(6.12).translateZ(2.8),mesh(new T.PlaneGeometry(.5,.8),new T.MeshBasicMaterial({color:'#1a1410'}),[0,5.2,3.06],[0,0,0],1,{c:0}));s.bl=K.bell();s.bl.position.set(0,5.45,3.1);c.add(s.bl);
 const win=new T.MeshBasicMaterial({color:'#ffc070',fog:false});for(const z of[-1.5,1.2])for(const x of[-2.01,2.01])c.add(mesh(new T.PlaneGeometry(.55,1.1),win,[x,1.9,z],[0,x<0?-PI/2:PI/2,0],1,{c:0,r:0}));
 c.add(box(1.1,1.9,.06,M({map:TX.wood('#4a2c1a',3)}),[0,.95,3.02]),mesh(new T.PlaneGeometry(.9,1.6),win,[0,.85,3.06],[0,0,0],1,{c:0,r:0}));
 for(const[x,z]of[[-2.6,0],[2.6,0],[0,4.2]]){const l=new T.PointLight('#ffa850',10,9,1.6);l.position.set(x,1.6,z);c.add(l)}
 c.position.set(0,gf(0,0)-.1,0);s.add(c);s.ch=c;
 s.trees=[[-6,3],[-8,-4],[7,2],[9,-6],[-11,8],[12,9],[-4,-9]].map(([x,z],i)=>{const t=tree(i*5+2);t.position.set(x,gf(x,z),z);t.scale.setScalar(1.3+rnd(i)*.4);s.add(t);return t});
 s.add(K.mountains(-70,18,mode=='night'?'#1a2440':'#8a8aa8',11,260));
 s.snow=K.snowfall(1000,[16,10,16],.045);s.add(s.snow);
 s.old=elder({robe:'#f2ecdc',hair:'#d8d4cc',over:'#ece0c4',trim:'#c8a040',seed:.42,skin:SKM});s.old.cz=crozier();s.old.g.add(s.old.cz);s.mk=elder({robe:'#5a4430',hair:'#2a1a10',seed:.4,skin:SKM,belt:'#c8b088'});s.mk.hood=hood(s.mk,'#5a4430');s.add(s.old.g,s.mk.g);
 s.tick=t=>{s.sky.tick(t);s.snow.tick(t,cam.position.clone().add(cam.getWorldDirection(V()).multiplyScalar(5)),-.3,.45)};
 s.reset=()=>{[s.old,s.mk].forEach(p=>{p.re();p.g.visible=false})};return s};
const goldR=M({color:'#ffc22e',metalness:.25,roughness:.28,emissive:'#a86400',emissiveIntensity:.55});
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
const DRAW=P(9,1).s+.3,CUT=P(9,2).s+.55,WRAP=P(9,3).s+.2,VIS=st(13),VOICE=P(14,1).s,LAST=P(19,3).s;
const road=(s,t,z0,v=1.1,x=0,sp=.45)=>{const z=z0-v*t;mount(s,s.Mr,s.rd,s.ho,x,z,PI,t,sp);return z};
// 0 hook: the winter gate, a soldier rides up; the sword; not to fight; the cloak
add(0,P(0,1).s-.12,'gate:win',(s,t,u)=>{s.tick(t);const z=road(s,t,6,.9);s.Mr.face(t,{open:.8,ly:.1});const e=E3(u);look([lerp(1.8,1.3,e),lerp(.5,1.4,e),lerp(12,9.5,e)],[0,lerp(3.4,2.6,e),GZ],46)});
add(P(0,1).s-.12,P(0,2).s-.12,'gate:win',(s,t,u)=>{s.tick(t);mount(s,s.Mr,s.rd,s.ho,0,-1.2,PI+.3,t,0);const k=ss(.15,.75,u);s.Mr.arms([lerp(.1,-.45,k),lerp(1.0,1.75,k),lerp(.3,.25,k)],[.14,1.12,.42]);swd(s.Mr,lerp(-.4,0,k),-.3*k);s.Mr.face(t,{open:.85,ly:.3,lx:-.3,stern:.3});const[c,h]=front(s.Mr,1.3,.9,-.2);look(c,[h[0],h[1]-.1,h[2]],40)});
add(P(0,2).s-.12,P(0,3).s-.12,'gate:win',(s,t,u)=>{s.tick(t);mount(s,s.Mr,s.rd,s.ho,0,-1.2,PI+.3,t,0);s.Mr.arms([-.45,1.75,.25],[.14,1.12,.42]);swd(s.Mr,0,-.3);s.Mr.face(t,{open:.85,ly:-.2,lx:.2,smile:.25});const[c,h]=front(s.Mr,lerp(.85,.75,u),-.2,-.05);look(c,[h[0],h[1]-.05,h[2]],36)});
add(P(0,3).s-.12,st(1),'gate:win',(s,t,u)=>{s.tick(t);mount(s,s.Mr,s.rd,s.ho,0,-1.2,PI+.3,t,0);s.Mr.arms([-.45,1.78,.25],[.5,1.4,.3]);swd(s.Mr,0,-.3);s.Mr.face(t,{open:.85,ly:-.4,lx:.4});s.Mr.hd.rotation.y=-.4;s.Mr.cR.rotation.y=.25*Math.sin(t*2);s.Mr.cL.rotation.y=-.15*Math.sin(t*2);const e=E3(u);look([lerp(-1.6,-2.2,e),lerp(1.2,.9,e),lerp(-3.8,-4.4,e)],[0,2.3,-1.2],40)});
// 1 title: Amiens, Roman Gaul, the fourth century
add(st(1),st(2),'gate:win',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(0,0,e),lerp(2,6.5,e),lerp(16,13,e)],[0,lerp(4,5,e),GZ],48)});
// 2 his name was Martin; a young cavalryman, born in what is now Hungary
add(st(2),P(2,1).s-.12,'gate:win',(s,t,u)=>{s.tick(t);mount(s,s.Mr,s.rd,s.ho,0,4.0-1.0*(t-st(2)),PI,t,.45);s.Mr.face(t,{open:.85,smile:.45,ly:.05});const[c,h]=front(s.Mr,lerp(1.3,1.1,u),.5,-.1);look(c,[h[0],h[1]-.15,h[2]],38)});
add(P(2,1).s-.12,st(3),'gate:win',(s,t,u)=>{s.tick(t);const z=9-1.0*(t-P(2,1).s);mount(s,s.Mr,s.rd,s.ho,0,z,PI,t,.45);s.Mr.face(t,{open:.85,smile:.4});s.cps.forEach((c,i)=>{mount(s,c.p,c.r,c.h,i?1.25:-1.25,z+1.6,PI,t+i*.7,.45);c.p.face(t+i,{open:.8,smile:.3,lx:i?-.3:.3})});const e=E3(u);look([lerp(-4.5,-3.6,e),lerp(1.4,2,e),z-lerp(4.5,3.5,e)],[0,1.8,z+.8],44)});
// 3 not even baptized; a catechumen, learning the faith: praying at night
add(st(3),st(4),'cell:night',(s,t,u)=>{s.tick(t);const p=s.Mr;s.at(p,.6,-1.9,-PI/2-.5);kneel(p,.55);p.hel.visible=false;p.cL.visible=p.cR.visible=false;p.arms([-.04,1.0,.36],[.04,1.0,.36]);p.hd.rotation.x=-.1;p.face(t,{open:.55,ly:.4,smile:.15});const e=E3(u);look([lerp(-.6,-.3,e),1.35,lerp(-.6,-.9,e)],[.6,1.15,-1.9],40)});
// 4 he had given away almost everything: a tunic to a poor woman at the door; left: his arms and one cloak
add(st(4),P(4,1).s-.12,'cell:day',(s,t,u)=>{s.tick(t);const p=s.Mr,w=s.pw;s.at(p,-1.4,2.3,0);p.hel.visible=false;p.cL.visible=p.cR.visible=false;s.at(w,-1.4,3.35,PI);const k=ss(.1,.6,u);p.arms([-.08,lerp(1.0,1.15,k),lerp(.3,.62,k)],[.08,lerp(1.0,1.15,k),lerp(.3,.62,k)]);w.arms([-.1,1.05,lerp(.2,.45,k)],[.1,1.05,lerp(.2,.45,k)]);s.tun.visible=true;s.tun.position.copy(hw(p).lerp(hw(p,p.hL),.5));s.tun.rotation.y=0;p.face(t,{open:.85,smile:.55,ly:-.1});w.face(t,{open:.85,smile:.6,ly:.1});look([.6,1.7,.9],[-1.4,1.4,2.8],40)});
add(P(4,1).s-.12,P(4,3).s-.12,'cell:day',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(.3,.2,e),lerp(2.0,1.7,e),lerp(.2,1.4,e)],[lerp(3.0,1.9,e),lerp(1.8,.7,e),lerp(-1.3,.2,e)],40)});
add(P(4,3).s-.12,st(5),'cell:day',(s,t,u)=>{s.tick(t);const p=s.Mr;s.at(p,1.4,.6,-PI/2-.2);p.hel.visible=false;s.fc.visible=false;const k=ss(.1,.7,u);p.arms([-.3,lerp(.9,1.55,k),.4],[.3,lerp(.9,1.55,k),.2]);p.cL.visible=p.cR.visible=true;p.cL.scale.y=p.cR.scale.y=lerp(.3,1,k);p.face(t,{open:.85,smile:.4,ly:-.2});const[c,h]=front(p,1.3,.6,-.2);look(c,[h[0],h[1]-.4,h[2]],42)});
// 5 that winter the cold was killing people
add(st(5),st(6),'gate:win',(s,t,u)=>{s.tick(t,2.2);s.fk.forEach((p,i)=>{const z=4-((t*.7+i*1.7)%9),x=(i%2?.7:-.7);s.at(p,x,z,i%2?0:PI,walk(p,t+i,4.2,.12));p.step(t+i,4.2,.12);p.hd.rotation.x=.35;p.face(t+i,{open:.5,fear:.3});p.arms([-.05,1.1,.32],[.05,1.1,.32]);p.g.rotation.x=.08});const e=E3(u);look([lerp(-5,-4,e),lerp(5,3.5,e),lerp(9,8,e)],[0,lerp(1,1.6,e),-2],46)});
// 6 at the gate sat a poor man with no clothes, begging
add(st(6),P(6,2).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1.5);sitB(s,t,{shiver:1});s.bg.face(t,{open:.55,fear:.35,ly:-.2});const e=E3(u);look([lerp(.4,.8,e),lerp(1.8,1.25,e),lerp(-1.2,-2.2,e)],[BX,.85,BZ],lerp(44,38,e))});
add(P(6,2).s-.12,st(7),'gate:win',(s,t,u)=>{s.tick(t,1.5);sitB(s,t,{beg:ss(0,.3,u)});s.bg.face(t,{open:.85,fear:.2,ly:.3,lx:-.4,mouth:talk(t,P(6,2).s,P(6,2).e,.08)});const p=s.fk[1];s.at(p,-.7,lerp(-5.4,-1.2,u),0,walk(p,t,4.2,.12));p.step(t,4.2,.12);p.hd.rotation.x=.25;look([3.3,1.15,-2.0],[.6,1.0,-4.0],40)});
// 7 everyone passed him by
add(st(7),st(8),'gate:win',(s,t,u)=>{s.tick(t,1.5);sitB(s,t,{beg:1-ss(.6,1,u)});s.bg.face(t,{open:.6,fear:.25,ly:.3,lx:-.5});[0,2,3,4].forEach((j,i)=>{const p=s.fk[j],z=lerp(-5.5,2.5,clamp(u*1.2-i*.15)),x=(i%2?.3:-.5);s.at(p,x,z,0,walk(p,t+i,4.2,.12));p.step(t+i,4.2,.12);p.hd.rotation.y=i==1?-.6:0;p.face(t+i,{open:.7})});const e=E3(u);look([lerp(3.6,3.2,e),lerp(2.6,2.2,e),lerp(1.4,.6,e)],[.6,.9,-3.6],42)});
// 8 Martin looked at him, and understood: this man had been left for him
add(st(8),P(8,1).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1.2);sitB(s,t,{look:1});s.bg.face(t,{open:.7,ly:.6});const z=lerp(1.8,-2.6,ss(0,.6,u));mount(s,s.Mr,s.rd,s.ho,.4,z,PI,t,u<.6?.4:0);s.Mr.hd.rotation.y=-.6*ss(.4,.8,u);s.Mr.face(t,{open:.85,lx:-.4,ly:-.4});look([-1.6,1.8,z-2.6],[.6,1.6,z],44)});
add(P(8,1).s-.12,P(8,2).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1.2);sitB(s,t,{look:1});mount(s,s.Mr,s.rd,s.ho,.4,-2.6,PI,t,0);s.Mr.hd.rotation.y=-.6;s.Mr.hd.rotation.x=.25;s.Mr.face(t,{open:.85,lx:-.5,ly:-.6,smile:.15});s.Mr.g.updateMatrixWorld(true);const h=s.Mr.hd.getWorldPosition(V());look([h.x+.85,h.y+.05,h.z-1.6],[h.x,h.y-.05,h.z],34)});
add(P(8,2).s-.12,st(9),'gate:win',(s,t,u)=>{s.tick(t,1.2);sitB(s,t,{look:1,shiver:.6});s.bg.face(t,{open:.85,ly:.7,lx:-.2,fear:.15});mount(s,s.Mr,s.rd,s.ho,.4,-2.6,PI,t,0);s.Mr.hd.rotation.y=-.6;s.Mr.hd.rotation.x=.25;s.Mr.face(t,{open:.85,lx:-.5,ly:-.6});const e=E3(u);look([lerp(-.7,-.5,e),lerp(3.2,3.0,e),lerp(-.9,-1.3,e)],[BX,.9,BZ],lerp(42,36,e))});
// 9 nothing else to give; the sword; the cut; one half around the stranger
const MX=1.0,MZ=-3.05,MRY=ryTo(1.0,-3.05,BX,BZ);
const stand=(s,t)=>{s.at(s.Mr,MX,MZ,MRY);s.Mr.hel.visible=true;return s.Mr};
add(st(9),P(9,1).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1);sitB(s,t,{look:1});s.bg.face(t,{open:.85,ly:.7});const p=stand(s,t);p.arms([-.18,1.35,.3],[.2,1.4,.22]);p.hd.rotation.x=.3;p.face(t,{open:.8,ly:-.6,smile:.1});const[c,h]=front(p,1.2,-.7,-.2);look(c,[h[0],h[1]-.5,h[2]],42)});
add(P(9,1).s-.12,P(9,2).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1);sitB(s,t,{look:1});s.bg.face(t,{open:1,ly:.7,awe:.4});const p=stand(s,t);const k=ss(.05,.6,u);p.arms([lerp(.25,-.4,k),lerp(.95,1.8,k),lerp(.2,.25,k)],[.2,1.2,.2]);if(k>.1)swd(p,lerp(-2.4,0,k),-.15);p.face(t,{open:.9,ly:.2,stern:.2});look([.2,1.8,-6.6],[MX+.2,1.6,MZ-.3],50)});
// the cut: Martin holds the cloak out flat; the sword comes down; the halves part
const cutPose=(s,t,k,part)=>{const p=stand(s,t);p.cL.visible=p.cR.visible=false;p.g.updateMatrixWorld(true);const d=wdir(p),r=V(d.z,0,-d.x);const c=p.g.position.clone().addScaledVector(d,.62);c.y=1.3;
 s.pc.forEach((q,i)=>{q.visible=true;q.position.copy(p.g.position).addScaledVector(d,i?1.13+part*.12:.5);q.position.y=1.3-(i?part*.12:0);q.rotation.set(0,Math.atan2(d.x,d.z)+PI/2,(i?-1:1)*part*.12)});
 p.arms([-.22,lerp(1.95,1.15,k),.42],[.55,1.75,.55]);swd(p,lerp(0,1.35,k),0);return p};
add(P(9,2).s-.12,P(9,3).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1);sitB(s,t,{look:1});s.bg.face(t,{open:1,ly:.6,awe:.6,mouth:.3});const k=ss(CUT-.35,CUT,t),part=ss(CUT,CUT+.5,t);const p=cutPose(s,t,k,part);p.face(t,{open:.9,ly:-.2,stern:.3*(1-part),smile:.3*part});const d=wdir(p),r=V(d.z,0,-d.x);look([.25,1.6,-6.6],[MX+d.x*.75,1.35,MZ+d.z*.75],48)});
add(P(9,3).s-.12,st(10),'gate:win',(s,t,u)=>{s.tick(t,1);const b=sitB(s,t,{look:1,shiver:1-ss(.5,.9,u)});const p=stand(s,t);p.cL.visible=false;p.cR.visible=false;const k=ss(.05,.75,u);b.g.updateMatrixWorld(true);const bt=b.hd.getWorldPosition(V()).add(V(0,-.45,0));
 const q=s.pc[1];q.visible=k<.98;const a=p.g.position.clone().addScaledVector(wdir(p),1.25);a.y=1.18;q.position.copy(a.lerp(bt,k));q.rotation.set(0,b.g.rotation.y+PI*k,0);q.scale.setScalar(lerp(1,.7,k));
 s.pc[0].visible=true;const l=p.g.position.clone().addScaledVector(V(wdir(p).z,0,-wdir(p).x),.3).addScaledVector(wdir(p),.4);s.pc[0].position.set(l.x,1.1,l.z);s.pc[0].rotation.set(0,p.g.rotation.y+PI/2,0);
 p.arms([-.1,1.1,lerp(.6,.3,k)],[lerp(.4,-.1,k),lerp(1.3,1.0,k),lerp(.6,.75,k)]);p.hd.rotation.x=.35;b.bC.visible=k>.7;b.bC.scale.set(1.05,lerp(.3,1,ss(.7,1,k)),.95);p.face(t,{open:.85,ly:-.6,smile:.55});b.face(t,{open:.9,ly:.6,smile:.4*ss(.6,1,u),awe:.3});
 const e=E3(u);look([lerp(.1,.3,e),lerp(1.7,1.5,e),lerp(-6.6,-6.3,e)],[1.4,1.0,-3.6],48)});
// 10 the other half he put back on himself
add(st(10),st(11),'gate:win',(s,t,u)=>{s.tick(t,1);const b=sitB(s,t,{look:1,shiver:0});b.bC.visible=true;b.face(t,{open:.9,ly:.6,smile:.6});const p=stand(s,t);const k=ss(.05,.55,u);p.cR.visible=false;p.cL.visible=true;p.cL.scale.set(1,lerp(.25,1,k),.86);p.arms([-.4,lerp(1.2,1.55,k)-.3*ss(.6,.9,u),.25],[.45,lerp(1.75,1.5,k)-.4*ss(.6,.9,u),.0]);p.face(t,{open:.85,ly:-.3,smile:.6});const[c,h]=front(p,lerp(1.5,1.7,u),-.9,-.3);look(c,[h[0],h[1]-.5,h[2]],44)});
// 11 some laughed; others were ashamed; they had more and had given nothing
const crowd=(s,t,mode)=>{const R_=[[-1.5,-1.6],[-2.2,-2.6],[-.9,-.6],[-2.6,-.9],[-1.6,.4]];R_.forEach(([x,z],i)=>{const p=s.fk[i];s.at(p,x,z,ryTo(x,z,MX,MZ));const laugh=i<2||i==4;if(mode==0){p.face(t*1.3+i,{open:.6,smile:laugh?.95:.0,mouth:laugh?.3+.2*Math.abs(Math.sin(t*10+i)):.1,ly:.1});p.g.position.y=laugh?.02*Math.abs(Math.sin(t*10+i)):0;if(i==0)p.arms([-.3,1.45,.55],[.15,1.0,.35]);else p.arms([-.1,1.0,.35],[.1,1.0,.35])}else{p.face(t+i,{open:laugh?.85:.4,ly:laugh?.1:-.6,fear:laugh?0:.35,smile:laugh?.4:0});p.hd.rotation.x=laugh?0:.4;p.arms([-.06,.95,.34],[.06,.95,.34])}})};
add(st(11),P(11,2).s-.12,'gate:win',(s,t,u)=>{s.tick(t,1);const b=sitB(s,t,{look:1,shiver:0});b.bC.visible=true;const p=stand(s,t);p.cR.visible=false;p.face(t,{open:.85,ly:-.5,smile:.45});crowd(s,t,0);const e=E3(u);look([lerp(.2,.5,e),1.65,lerp(-4.9,-5.1,e)],[-1.6,1.4,-1.4],44)});
add(P(11,2).s-.12,st(12),'gate:win',(s,t,u)=>{s.tick(t,1);const b=sitB(s,t,{look:1,shiver:0});b.bC.visible=true;const p=stand(s,t);p.cR.visible=false;p.arms([-.25,1.0,.5],[.1,.95,.3]);p.hd.rotation.x=.3;b.arms([-.12,1.2,.4],[.12,1.2,.4]);p.face(t,{open:.85,ly:-.5,smile:.5});b.face(t,{open:.9,ly:.6,smile:.6});crowd(s,t,1);const e=E3(u);look([lerp(-3.8,-4.2,e),lerp(1.9,2.6,e),lerp(1.8,2.6,e)],[0,1.2,-2.6],46)});
// 12 that night Martin dreamed
const sleep=(s,t)=>{const p=s.Mr;p.hel.visible=false;p.cL.visible=p.cR.visible=false;s.at(p,1.8,.62,0);p.g.position.y=.6;p.g.rotation.set(-PI/2+.2,0,0);p.arms([-.2,1.3,.3],[.2,1.3,.3]);s.sw.visible=false;s.fc.visible=false;return p};
add(st(12),st(13),'cell:night',(s,t,u)=>{s.tick(t);const p=sleep(s,t);p.face(t,{open:0});const e=E3(u);look([lerp(1.2,1.75,e),lerp(2.6,2.3,e),lerp(1.6,.7,e)],[1.8,.95,-1.15],lerp(46,32,e))});
// 13 he saw Christ, surrounded by angels, wearing the half cloak he had given away
add(st(13),P(13,2).s-.12,'vis',(s,t,u)=>{s.tick(t);const C=s.Ch;s.at(C,0,0,0,.05);C.arms([-.4,1.0,.3],[.4,1.0,.3]);C.face(t,{open:.8,smile:.45});choirA(s,t,ss(0,.5,u));const e=E3(u);look([0,lerp(1.2,1.6,e),lerp(9,6,e)],[0,lerp(2.6,1.8,e),0],44)});
add(P(13,2).s-.12,st(14),'vis',(s,t,u)=>{s.tick(t);const C=s.Ch;s.at(C,0,0,-.5,.05);C.arms([-.42,1.05,.25],[.12,1.25,.3]);C.face(t,{open:.8,smile:.45,lx:.2});choirA(s,t);const e=E3(u);look([lerp(-1.6,-1.2,e),lerp(1.4,1.6,e),lerp(2.2,1.8,e)],[-.1,1.3,0],40)});
// 14 and he heard him say: Martin, still only a catechumen, has clothed me with this garment
add(st(14),P(14,1).s-.12,'vis',(s,t,u)=>{s.tick(t);const C=s.Ch;s.at(C,0,0,0,.05);C.arms([-.4,1.0,.3],[.4,1.0,.3]);C.face(t,{open:.8,smile:.4});choirA(s,t);const e=E3(u);look([0,1.9,lerp(3.6,2.6,e)],[0,1.85,0],36)});
add(P(14,1).s-.12,P(14,3).s-.12,'cell:night',(s,t,u)=>{s.tick(t);const p=sleep(s,t);p.face(t,{open:0,smile:.4*ss(.2,.8,u)});s.ray.set(1+1.2*ss(0,1,u),t);look([1.75,2.5,lerp(.8,.6,u)],[1.8,.95,-1.12],34)});
add(P(14,3).s-.12,st(15),'vis',(s,t,u)=>{s.tick(t);const C=s.Ch;s.at(C,0,0,.15,.05);const k=ss(.1,.6,u);C.arms([-.4,1.0,.3],[lerp(.4,.35,k),lerp(1.0,1.42,k),lerp(.3,.05,k)]);C.face(t,{open:.85,smile:.55});choirA(s,t);const e=E3(u);look([lerp(.9,.7,e),lerp(1.8,1.9,e),lerp(2.6,2.1,e)],[0,1.6,0],38)});
// 15 Martin did not boast; he hurried to be baptized
add(st(15),P(15,1).s-.12,'cell:day',(s,t,u)=>{s.tick(t);const p=s.Mr;s.at(p,1.8,.2,PI);p.hel.visible=false;p.cL.visible=p.cR.visible=false;sit(p,.4);s.fc.visible=false;s.sw.visible=false;p.arms([-.04,1.15,.36],[.04,1.15,.36]);p.face(t,{open:.7,smile:.5,ly:.2});const[c,h]=front(p,1.2,.4,-.1);look(c,[h[0],h[1]-.15,h[2]],38)});
add(P(15,1).s-.12,st(16),'ch',(s,t,u)=>{s.tick(t);const p=s.Mr,b=s.bi;s.at(p,-1.2,-.65,PI);kneel(p,.55);p.hel.visible=false;p.cL.visible=p.cR.visible=false;p.arms([-.04,.95,.36],[.04,.95,.36]);p.hd.rotation.x=.35;p.face(t,{open:.3,smile:.4});s.at(b,-.4,-1.3,ryTo(-.4,-1.3,-1.2,-.65));b.arms([-.5,1.55,.45],[.2,1.2,.3]);b.face(t,{open:.7,ly:-.4,smile:.3});s.bowl.visible=true;s.bowl.position.copy(hw(b)).add(V(0,.06,0));s.bowl.rotation.z=.9*ss(.2,.5,u);s.drops.visible=u>.4;const dp=s.drops.p,o=hw(b);for(let i=0;i<60;i++){const f=((t*1.6+rnd(i))%1);dp.set([o.x+(rnd(i+.2)-.5)*.12+f*.0,o.y-f*.9,o.z+(rnd(i+.4)-.5)*.12],i*3)}s.drops.geo.attributes.position.needsUpdate=true;const e=E3(u);look([lerp(-2.6,-2.4,e),lerp(1.8,1.6,e),lerp(1.4,1.1,e)],[-.8,1.0,-1.0],44)});
// 16 he left the army, became a monk, then bishop of Tours; he died in 397
add(st(16),P(16,1).s-.12,'gate:win',(s,t,u)=>{s.tick(t,.6);const p=s.Mr;s.at(p,0,lerp(-4.6,-6.2,u),PI,walk(p,t,4,.12));p.step(t,4,.14);p.cR.visible=false;p.hel.visible=false;p.face(t,{open:.85});look([.8,1.6,lerp(-.6,-2,u)],[0,1.6,-6.5],44)});
add(P(16,1).s-.12,P(16,2).s-.12,'chx:dawn',(s,t,u)=>{s.tick(t);const p=s.mk,x=lerp(-3.5,-1.8,u),z=lerp(7,5,u);s.at(p,x,z,ryTo(x,z,0,3),s.gf(x,z)+walk(p,t,4,.12));p.step(t,4,.14);p.face(t,{open:.8,smile:.4});p.arms([-.05,1.05,.35],[.05,1.05,.35]);look([x+1.8,s.gf(x,z)+1.6,z-2.6],[x,s.gf(x,z)+1.5,z],42)});
add(P(16,2).s-.12,P(16,3).s-.12,'chx:dawn',(s,t,u)=>{s.tick(t);const p=s.old,y=s.gf(0,4.4);s.at(p,0,4.4,0,y);p.arms([-.45,1.15,.2],[.2,1.05,.3]);p.cz.position.set(-.45,-.55,.2);p.face(t,{open:.75,smile:.55,ly:.05});const e=E3(u);look([lerp(.8,.5,e),y+1.75,lerp(6.8,6.2,e)],[0,y+1.75,4.4],38)});
add(P(16,3).s-.12,st(17),'chx:dawn',(s,t,u)=>{s.tick(t);const e=E3(u);const y=s.gf(0,9);look([lerp(-3,-1,e),y+lerp(1.5,3,e),lerp(13,15,e)],[0,lerp(3,3.6,e),0],46)});
// 17 Sulpicius Severus wrote it down while Martin still lived
add(st(17),st(18),'cell:night',(s,t,u)=>{s.tick(t);const p=s.su;s.at(p,-1.2,.95,0);sit(p,.5);s.quill.visible=true;const w=Math.sin(t*7)*.04;p.arms([-.12+w,1.38,.75],[.2,1.35,.65]);s.quill.position.copy(hw(p)).add(V(0,-.02,0));s.quill.rotation.set(.5,0,.4);p.hd.rotation.x=.45;p.face(t,{open:.6,ly:-.7,smile:.2});const e=E3(u);look([lerp(.2,-.1,e),1.75,lerp(2.6,2.3,e)],[-1.2,1.15,1.4],38)});
// 18 the half he kept became a treasure of Frankish kings; its shrine, a capella; a chapel
add(st(18),P(18,3).s-.12,'ch',(s,t,u)=>{s.tick(t);s.sg.scale.setScalar(2.4+.2*Math.sin(t*2));const e=E3(u);look([lerp(.2,1.3,e),lerp(1.6,1.6,e),lerp(2.8,1.4,e)],[2.6,1.3,.5],lerp(44,34,e))});
add(P(18,3).s-.12,st(19),'ch',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(.3,0,e),lerp(1.7,2.6,e),lerp(5.5,6.5,e)],[0,lerp(1.8,2.4,e),-3],lerp(46,54,e))});
add(P(18,4).s-.12,st(19),'chx:night',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(4,5,e),lerp(1.6,2.2,e),lerp(10,11.5,e)],[0,2.4,0],44)});
// 19 every chapel in the world is named for half a cloak, given to a stranger at a frozen gate
add(st(19),P(19,2).s-.12,'chx:night',(s,t,u)=>{s.tick(t);s.bl.rotation.z=.3*Math.sin(t*2.4);const e=E3(u);look([lerp(5,2,e),lerp(2.2,1.6,e),lerp(11.5,9,e)],[0,lerp(2.4,2.2,e),0],44)});
add(P(19,2).s-.12,vo.total,'gate:win',(s,t,u)=>{s.tick(t,.6);const b=sitB(s,t,{look:.3,shiver:0});b.bC.visible=true;b.face(t,{open:.8,smile:.55,ly:.2,lx:-.4});const z=lerp(-3.2,1.5,u);mount(s,s.Mr,s.rd,s.ho,.3,z,0,t,.42);s.Mr.cR.visible=false;s.Mr.face(t,{open:.8});const e=E3(clamp(u*1.15));look([lerp(-1.2,-1.8,e),lerp(1.7,7,e),lerp(-1.2,9,e)],[lerp(1.2,0,e),lerp(1.1,4.5,e),lerp(-3.6,GZ,e)],lerp(44,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(SWORD|CLOAK|KILLING|TWO|HALF|LAUGHED|NOTHING|CUT)$/,GOLD=/^(MARTIN|AMIENS|GAUL|CHRIST|ANGELS|BAPTIZED|CATECHUMEN|TOURS|CHAPEL|CAPELLA|STRANGER|GARMENT|GATE|397|SULPICIUS|SEVERUS|HUNGARY|FAITH|KINGS)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(4,10,18,.2)');g.addColorStop(1,'rgba(4,10,18,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[DRAW,CUT,WRAP,VIS,VOICE,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'gate:win':1.15,'cell:night':1.5,'cell:day':1.0,'vis':.8,'ch':1.1,'chx:dawn':1.0,'chx:night':1.3};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.24;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[CUT,.35],[VIS,.5]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,235,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('HALF',-230,130,'#fff','rgba(255,255,255,.5)','10px');ln('A CLOAK',-90,130,'#f03048','rgba(255,60,70,.8)','8px');ln('SAINT MARTIN OF TOURS',30,52,'#ffc93a','rgba(255,200,80,.7)','5px');ln('AMIENS · 4TH CENTURY',110,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(19,3).e+1.0,P(19,3).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
