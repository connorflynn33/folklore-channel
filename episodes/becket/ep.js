// Saint Thomas Becket and the open door (Canterbury, 29 December 1170): lit 3D cartoon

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
const SKM='#e2b28e';
const FOLK=[['#5a6a4a','#e8c09a','#3a2a1a'],['#7a4a3a','#d8a880','#1a1410'],['#3e4a6a','#f0c8a8','#8a6a40'],['#6a5a3a','#c89070','#2a1a10'],['#4a3a4a','#e8b898','#aaa298'],['#5a4a30','#d8a888','#4a3020']];
function folk(i){const[c,sk,h]=FOLK[i];const p=person({robe:c,skin:sk,hair:h,beard:i%3==1?1:0,beardC:h,seed:.2+i*.31,wide:i==3?1.15:1,iris:'#2a1a10'});p.hood=hood(p,c);feetOf(p,'#3a2a1e',sk);p.re=()=>reset(p);return p}
function elder(o){const p=person({robe:o.robe,skin:o.skin||SKM,hair:o.hair,beard:3,beardC:o.hair,bald:o.bald,brow:o.hair,seed:o.seed||.3,iris:'#2a1a10',nose:'#c08060',wide:o.wide||1,belt:o.belt});if(o.bald)p.hd.add(sph(.2,M({color:o.hair}),[0,-.06,-.12],[1.12,1.1,.85]));if(o.over)p.g.add(mesh(new T.CylinderGeometry(.3,.47,1.05,26,1,true),M({map:TX.cloth(o.over,3,3,o.trim?(x,w,h)=>{x.fillStyle=o.trim;x.fillRect(w*.45,0,w*.1,h)}:null),side:2}),[0,.95,0],[0,0,0],[1,1,.85]));feetOf(p,'#3a2a1e',o.skin||SKM);p.re=()=>reset(p);return p}
function crozier(){const g=M({color:'#d8b050',metalness:.6,roughness:.35});return ink(G(cyl(.022,.022,2.1,M({map:TX.wood('#6a4a2a',1)}),[0,1.05,0]),mesh(new T.TorusGeometry(.12,.025,10,24,PI*1.5),g,[.1,2.17,0],[0,0,-PI*.25]),cyl(.035,.035,.12,g,[0,2.08,0])))}
// ======== Canterbury: skies, textures, props
SKY.cd={top:'#121838',mid:'#4a3a6c',bot:'#e4845a',cd:'#2a2442',cl:'#c87a72',sun:'#ff8a50',sd:[-.35,.1,.9],cov:.6,brk:.6,speed:.25};
LT.cd={sun:['#ff9a68',1.5],hemi:['#6a6aa8','#2a2030',1.15],fog:['#4a3e5a',.016]};
const mount=(s,p,rd,ho,x,z,ry,t,sp=0)=>{rd.visible=true;rd.position.set(x,0,z);rd.rotation.set(0,ry-PI/2,0);ho.pose(t*.6,sp);ho.g.updateMatrixWorld(true);const b=ho.b.position.y*1.18;p.g.visible=true;const q=V(-.05,.0,0).applyAxisAngle(V(0,1,0),ry-PI/2);p.g.position.set(x+q.x,.78+b,z+q.z);p.g.rotation.set(0,ry,0);p.barefoot(false);p.arms([-.14,1.12,.42],[.14,1.12,.42]);p.sho.forEach(f=>f.visible=false);p.bare.forEach(f=>f.visible=false)};
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
const glassT=(seed,pal)=>tex(128,256,(x,w,h)=>{x.save();x.beginPath();x.moveTo(4,h);x.lineTo(4,w/2);x.arc(w/2,w/2,w/2-4,PI,0);x.lineTo(w-4,h);x.closePath();x.clip();
 for(let r=0;r<16;r++)for(let i=0;i<8;i++){x.fillStyle=pal[(rnd(seed+r*8+i)*pal.length)|0];x.fillRect(i*16,r*16,16,16)}
 for(let k=0;k<3;k++){const cy=60+k*68;x.fillStyle=pal[k%pal.length];x.beginPath();x.arc(w/2,cy,28,0,7);x.fill();x.fillStyle='#ffd870';x.beginPath();x.arc(w/2,cy,12,0,7);x.fill();x.strokeStyle='#120c0a';x.lineWidth=4;x.beginPath();x.arc(w/2,cy,28,0,7);x.stroke()}
 x.strokeStyle='#120c0a';x.lineWidth=2.5;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*16,0);x.lineTo(i*16,h);x.stroke()}for(let r=0;r<=16;r++){x.beginPath();x.moveTo(0,r*16);x.lineTo(w,r*16);x.stroke()}x.restore()});
const PAL=[['#1f3f9a','#b0202a','#2a6aba','#e0a030','#1a2a6a'],['#a81c24','#203a8a','#d89a2a','#2a7a4a','#5a1a6a'],['#2a4ab0','#2a2a7a','#c03030','#e8c050','#3a8aa8']];
const glass=(w,h,seed,k=1)=>{const m=new T.MeshBasicMaterial({map:glassT(seed,PAL[seed%3]),transparent:true,alphaTest:.5,side:2,fog:false,color:new T.Color(k,k,k)});return mesh(new T.PlaneGeometry(w,h),m,[0,0,0],[0,0,0],1,{c:0,r:0})};
const pillarT=()=>tex(256,512,(x,w,h)=>{x.fillStyle='#a89c86';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,245,220,.1)','rgba(60,40,20,.1)']);x.strokeStyle='rgba(50,36,24,.55)';x.lineWidth=7;for(let i=-4;i<12;i++){x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64+w*.5);x.stroke()}x.strokeStyle='rgba(255,240,210,.18)';x.lineWidth=3;for(let i=-4;i<12;i++){x.beginPath();x.moveTo(0,i*64+6);x.lineTo(w,i*64+w*.5+6);x.stroke()}},2,2);
const ceilT=()=>tex(512,512,(x,w,h)=>{x.fillStyle='#3a2416';x.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let i=0;i<4;i++){x.fillStyle=(r+i)%2?'#6a2a24':'#2a3a6a';x.fillRect(i*128+10,r*128+10,108,108);x.fillStyle='#d8a840';x.beginPath();x.arc(i*128+64,r*128+64,22,0,7);x.fill();for(let k=0;k<8;k++){const a=k*PI/4;x.beginPath();x.arc(i*128+64+Math.cos(a)*36,r*128+64+Math.sin(a)*36,6,0,7);x.fill()}}},1,4);
const daubT=(rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle='#d8ccb0';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,250,230,.2)','rgba(110,80,50,.1)']);x.fillStyle='#3a2416';x.fillRect(0,0,w,14);x.fillRect(0,h-14,w,14);x.fillRect(0,0,14,h);x.fillRect(w-14,0,14,h);x.fillRect(w/2-6,0,12,h);x.save();x.translate(w/2,h/2);x.rotate(.7);x.fillRect(-120,-6,240,12);x.restore()},rx,ry);
const leadM=()=>M({color:'#4a4e5a',roughness:.6,metalness:.3});
const archShape=(w,H,spring,r)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,H);s.lineTo(w/2,H);s.lineTo(w/2,0);s.lineTo(r,0);s.lineTo(r,spring);s.absarc(0,spring,r,0,PI,false);s.lineTo(-r,0);s.closePath();return s};
const roofP=(w,h,d,m)=>{const s=new T.Shape([[-w/2,0],[w/2,0],[0,h]].map(p=>new T.Vector2(...p)));return mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m,[0,0,-d/2])};
const pyr=(w,h,m)=>mesh(new T.ConeGeometry(w*.71,h,4,1),m,[0,h/2,0],[0,PI/4,0]);
function fire(){const g=G();const gl=[glow('rgba(255,140,40,1)',2.2),glow('rgba(255,210,120,1)',1.1),glow('rgba(255,90,20,1)',1.6)];gl.forEach((q,i)=>{q.position.set((i-1)*.25,.4+i*.1,0);g.add(q)});const l=new T.PointLight('#ff8a3a',30,16,1.4);l.position.set(0,1,0);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.004;g.add(l);
 for(let i=0;i<6;i++)g.add(cyl(.07,.08,.9,M({map:TX.wood('#3a2416',1)}),[(rnd(i)-.5)*.6,.08,(rnd(i+.3)-.5)*.5],[PI/2,rnd(i+.6)*3,0]));g.tick=t=>{const k=1+.15*Math.sin(t*11)+.1*Math.sin(t*27.3);gl.forEach((q,i)=>{q.scale.setScalar([2.2,1.1,1.6][i]*k*(1+.1*Math.sin(t*7+i)));q.position.y=.4+i*.1+.06*Math.sin(t*9+i)});l.intensity=30*k};return g}
// ======== people
const TON=(p,skin)=>p.hd.add(sph(.115,M({color:skin}),[0,.236,-.03],[1,.22,1]));
function becket(o={}){const sk='#e8ba98';const p=person({robe:o.chan?'#7a1820':o.plain?'#3a3430':'#f0ebe0',skin:sk,hair:'#3a2618',beard:0,brow:'#2a1a10',iris:'#3a2614',seed:.37,nose:'#cc8c6c',ns:.05,belt:o.chan?'#d8b050':0,beltM:.6,wide:.94});
 if(o.chan){cloak(p,'#5a0e16',{border:'#efe8dc',w:1.05});p.g.add(mesh(new T.TorusGeometry(.2,.07,10,28),M({map:TX.cloth('#efe8dc',2,1,(x,w,h)=>{x.fillStyle='#1a1410';for(let i=0;i<14;i++)x.fillRect(rnd(i)*w,rnd(i+.4)*h,5,9)})}),[0,1.5,-.01],[PI/2+.1,0,0],[1.15,1,1.1]),mesh(new T.TorusGeometry(.2,.012,8,30,PI),goldM,[0,1.42,.08],[-.5,0,PI],[1.1,1.3,1]))}
 else{TON(p,sk);if(!o.plain){cloak(p,'#15131a',{w:1.03,a0:.62,span:1.76});const pal=M({map:tex(64,256,(x,w,h)=>{x.fillStyle='#fbf8f0';x.fillRect(0,0,w,h);x.fillStyle='#16121a';for(const y of[50,130,210]){x.fillRect(w/2-6,y-20,12,40);x.fillRect(w/2-20,y-6,40,12)}})});p.g.add(mesh(new T.TorusGeometry(.215,.032,8,30),M({color:'#fbf8f0'}),[0,1.44,.0],[PI/2+.12,0,0],[1.1,1,1.05]),mesh(new T.PlaneGeometry(.085,.62),pal,[0,1.12,.228],[-.08,0,0],1,{c:0}))}}
 feetOf(p,'#2a1a14',sk);p.re=()=>{reset(p);p.barefoot(false)};return p}
function crozierB(){const g=M({color:'#d8b050',metalness:.6,roughness:.35});return ink(G(cyl(.022,.022,2.1,M({color:'#6a4a2a'}),[0,1.05,0]),mesh(new T.TorusGeometry(.12,.025,10,24,PI*1.5),g,[.1,2.17,0],[0,0,-PI*.25]),cyl(.035,.035,.12,g,[0,2.08,0])))}
function henry(o={}){const sk='#ecb898';const p=person({robe:o.pen?'#8a8270':'#8a1a20',robeMap:o.pen?TX.cloth('#7e7666',5,5,(x,w,h)=>{x.fillStyle='rgba(40,30,20,.18)';for(let i=0;i<w;i+=8)x.fillRect(i,0,3,h)}):null,skin:sk,hair:'#c4622a',beard:1,beardC:'#b4562a',brow:'#a04a20',iris:'#2a4a6a',seed:.61,nose:'#d08a6a',ns:.052,wide:1.12,belt:o.pen?'#a89060':'#d8b050',beltM:o.pen?0:.6,beltW:.026});
 if(!o.pen){cloak(p,'#5a1018',{border:'#efe8dc',w:1.12});const cr=G(cyl(.205,.215,.08,goldM,[0,0,0],[0,0,0],{open:1}));for(let i=0;i<8;i++){const a=i/8*PI*2;cr.add(mesh(new T.ConeGeometry(.032,.09,4),goldM,[Math.sin(a)*.21,.07,Math.cos(a)*.21]),sph(.018,M({color:i%2?'#d02030':'#2040c0',roughness:.2}),[Math.sin(a)*.215,0,Math.cos(a)*.215]))}cr.position.set(0,.17,-.02);cr.rotation.x=-.12;p.hd.add(ink(cr));p.crown=cr}
 feetOf(p,'#3a2414',sk);if(o.pen)p.barefoot(true);p.re=()=>{reset(p);p.barefoot(!!o.pen)};return p}
const KN=[['#7a1c20','#e8b896','#2a1a10'],['#1e3466','#d8a47e','#6a4a2a'],['#2a4a2c','#e4b08c','#1a1410'],['#6a5420','#d09a78','#4a3020']];
function helmN(p,m){const h=G(mesh(new T.ConeGeometry(.27,.42,24,1,true),m,[0,.2,-.02]),cyl(.27,.27,.07,m,[0,.0,-.02],[0,0,0],{open:1}),box(.045,.2,.03,m,[0,-.07,.255]),mesh(new T.SphereGeometry(.27,24,12,0,PI*2,0,PI*.5),m,[0,-.02,-.02],[PI,0,0],[1.02,.9,1]));h.children[3].visible=false;h.position.y=.13;ink(h);p.hd.add(h);return h}
function knight(i){const[c,sk,hr]=KN[i];const p=person({robeMap:mailT('#80828a','#3a3a40'),skin:sk,hair:hr,beard:i%2?1:3,beardC:hr,brow:'#1a1210',iris:'#2a1a10',seed:.2+i*.27,belt:'#3a2416',beltW:.035,wide:1.12,armW:1.12});
 const sc=M({map:TX.cloth(c,3,2,(x,w,h)=>{x.fillStyle='rgba(255,230,160,.85)';x.fillRect(0,h-12,w,8);if(i%2){x.fillRect(w*.46,0,w*.08,h)}}),side:2});p.g.add(mesh(new T.CylinderGeometry(.27,.4,1.05,28,1,true),sc,[0,.88,0],[0,0,0],[1.06,1,.9]));
 const coif=M({map:mailT('#80828a','#80828a'),roughness:.5,metalness:.4});p.hd.add(mesh(new T.SphereGeometry(.262,30,16,0,PI*2,0,PI*.62),coif,[0,.0,-.02],[-1.35,0,0],[1.02,1.02,1]));
 p.hel=helmN(p,M({color:'#9a9ca6',metalness:.8,roughness:.3}));p.sw=sword();p.sw.scale.setScalar(1.25);p.g.add(p.sw);p.sw.visible=false;feetOf(p,'#2a1c12',sk);
 p.scab=ink(G(cyl(.03,.035,.8,M({color:'#2a1a12'}),[0,0,0]),box(.18,.03,.04,M({color:'#c8a040',metalness:.7}),[0,.4,0]),cyl(.02,.02,.14,M({color:'#2a1a12'}),[0,.48,0])));p.scab.position.set(.32,.7,.08);p.scab.rotation.set(.3,0,.3);p.g.add(p.scab);
 p.re=()=>{reset(p);p.barefoot(false);p.sw.visible=false;p.scab.children[1].visible=p.scab.children[2].visible=true;p.hel.visible=true};return p}
const kswd=(p,ang,roll=0)=>{p.sw.visible=true;p.scab.children[1].visible=p.scab.children[2].visible=false;p.sw.position.copy(p.hR.position);p.sw.rotation.set(ang,0,roll)};
const MKS=[['#e8b896','#4a3020'],['#d8a47e','#2a1a10'],['#f0c4a4','#8a6a4a'],['#c89474','#1a1410'],['#e4b08c','#aaa49a'],['#dcae8a','#5a3a20']];
function monk(i){const[sk,hr]=MKS[i%6];const p=person({robe:'#1a181e',skin:sk,hair:hr,beard:i==4?3:0,beardC:hr,brow:hr=='#aaa49a'?'#8a847a':'#1a1210',iris:'#2a1a10',seed:.15+i*.19,wide:i==2?1.12:1});if(i%3==1)p.hood=hood(p,'#1a181e');else{TON(p,sk);p.g.add(mesh(new T.TorusGeometry(.2,.07,10,24),M({map:TX.cloth('#1a181e',2,1)}),[0,1.48,-.04],[PI/2+.15,0,0],[1.2,1,1.2]))}
 p.g.add(mesh(new T.TorusGeometry(.245,.016,6,30),M({color:'#d8ccb0'}),[0,.95,0],[PI/2,0,0],[1,.8,1]));feetOf(p,'#2a1a14',sk);p.re=()=>reset(p);return p}
function grim(){const p=person({robe:'#5a4634',skin:'#e4b496',hair:'#7a5a34',beard:3,beardC:'#7a5a34',brow:'#5a3a20',iris:'#3a5a3a',seed:.83,wide:.96});TON(p,'#e4b496');cloak(p,'#3e3024',{w:1.02});p.cr=ink(G(cyl(.025,.025,2.4,M({color:'#5a3a22'}),[0,1.2,0]),box(.05,.5,.05,goldM,[0,2.5,0]),box(.36,.05,.05,goldM,[0,2.58,0]),sph(.05,goldM,[0,2.74,0])));p.g.add(p.cr);feetOf(p,'#2a1a14','#e4b496');p.re=()=>{reset(p)};return p}
const candleSet=(s,list,shadowN=1,inten=4)=>list.map(([x,y,z],i)=>{const c=K.candle();c.position.set(x,y,z);c.l.intensity=c.l.userData.i=inten;c.l.castShadow=i<shadowN;c.l.distance=7;s.add(c);return c});
const stand=(s,x,z,h=1.1)=>{s.add(ink(G(cyl(.035,.03,h,M({color:'#8a6a30',metalness:.6,roughness:.4}),[x,h/2,z]),cyl(.16,.2,.05,M({color:'#8a6a30',metalness:.6,roughness:.4}),[x,.025,z]))));return h};
// ======== the cathedral inside (Norman nave, round arches, painted ceiling)
const WZ=11.5;
S.cat=(mode='dusk')=>{const s=new T.Scene();const day=mode=='day';s.add(new T.HemisphereLight(day?'#d8c8b0':'#4a5888',day?'#5a4434':'#1a1418',day?.9:.5));s.fog=new T.FogExp2(day?'#c8b8a0':'#141a2c',day?.018:.028);
 const sm=M({map:stoneT('#a29884',2,3,'#4a443c')}),pt=M({map:pillarT()});
 s.add(mesh(new T.PlaneGeometry(16,30),M({map:paveT(6,12),color:'#b0a490'}),[0,0,-1.5],[-PI/2,0,0],1,{c:0}));
 const aw=new T.ExtrudeGeometry(archShape(3,12.4,4.6,1.0),{depth:.8,bevelEnabled:false});
 for(const sd of[-1,1])for(let b=0;b<7;b++){const z=-9+b*3;s.add(mesh(aw,sm,[sd>0?2.6:-3.4,0,z],[0,PI/2,0],1,{r:1}));}
 for(const sd of[-1,1])for(let b=0;b<8;b++){const z=-10.5+b*3;s.add(mesh(new T.CylinderGeometry(.58,.58,4.6,28),pt,[sd*2.75,2.3,z]),box(1.5,.35,1.5,sm,[sd*2.9,4.75,z]),box(1.4,.25,1.4,sm,[sd*2.9,.12,z]))}
 for(const sd of[-1,1])for(let b=0;b<7;b++){const z=-9+b*3,g=glass(.9,2.0,b+(sd>0?7:0),day?1.2:.42);g.position.set(sd*2.58,9.2,z);g.rotation.y=sd>0?-PI/2:PI/2;s.add(g)}
 s.add(box(6.2,.4,25,M({map:ceilT(),color:day?'#fff':'#a8a0a0'}),[0,12.5,-1.25],[0,0,0],{c:0}));
 for(const sd of[-1,1]){s.add(box(.6,7,26,sm,[sd*7.3,3.5,-1.5],[0,0,0],{c:0}),box(4.8,.3,26,M({map:TX.wood('#3a2416',8)}),[sd*5,6.4,-1.5],[0,0,0],{c:0}));for(let b=0;b<7;b++){const z=-9+b*3,g=glass(1.1,2.4,b*3+(sd>0?2:5),day?1.25:.55);g.position.set(sd*6.99,3.3,z);g.rotation.y=sd>0?-PI/2:PI/2;s.add(g)}}
 // west wall with the door and a round window
 const ws=new T.Shape([[-7.6,0],[7.6,0],[7.6,13],[-7.6,13]].map(p=>new T.Vector2(...p)));const dh=new T.Path();dh.moveTo(-1.4,0);dh.lineTo(-1.4,3.0);dh.absarc(0,3.0,1.4,PI,0,true);dh.lineTo(1.4,0);ws.holes.push(dh);const rh=new T.Path();rh.absarc(0,8.6,1.3,0,PI*2,true);ws.holes.push(rh);
 s.add(mesh(new T.ExtrudeGeometry(ws,{depth:.8,bevelEnabled:false}),sm,[0,0,WZ],[0,0,0],1,{c:0}));s.add(mesh(new T.TorusGeometry(1.45,.16,8,30,PI),M({map:stoneT('#bcae96',1,1,'#5a5248')}),[0,3.0,WZ+.02]));
 const rw=mesh(new T.CircleGeometry(1.3,40),new T.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#1a2a6a';x.fillRect(0,0,w,h);for(let k=0;k<12;k++){const a=k/12*PI*2;x.fillStyle=k%2?'#b0202a':'#e0a030';x.beginPath();x.moveTo(128,128);x.arc(128,128,124,a,a+PI/6);x.fill()}x.fillStyle='#2a4ab0';x.beginPath();x.arc(128,128,40,0,7);x.fill();x.strokeStyle='#100a08';x.lineWidth=5;for(let k=0;k<12;k++){const a=k/12*PI*2;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(a)*128,128+Math.sin(a)*128);x.stroke()}x.beginPath();x.arc(128,128,40,0,7);x.stroke()}),fog:false,color:new T.Color(.5,.5,.6)}),[0,8.6,WZ+.4],[0,PI,0],1,{c:0,r:0});s.add(rw);
 const outside=mesh(new T.PlaneGeometry(4,5),new T.MeshBasicMaterial({map:tex(64,128,(x,w,h)=>{const q=x.createLinearGradient(0,h,0,0);q.addColorStop(0,day?'#e8e0d0':'#d88a60');q.addColorStop(.45,day?'#c8d8ea':'#7a5a80');q.addColorStop(1,day?'#8ab0d8':'#1a2048');x.fillStyle=q;x.fillRect(0,0,w,h)}),fog:false}),[0,2.4,WZ+1.6],[0,PI,0],1,{c:0,r:0});s.add(outside);
 const dm=M({map:TX.wood('#4a2c1c',5)});s.dr=[-1,1].map(sd=>{const g=G();g.position.set(sd*1.38,0,WZ+.1);const lf=box(1.36,4.2,.12,dm,[-sd*.68,2.1,0]);g.add(lf);for(const y of[.8,2.2,3.6])g.add(box(1.3,.07,.04,M({color:'#1a1614',metalness:.6}),[-sd*.68,y,-.08]));ink(g);s.add(g);return g});
 s.dl=new T.PointLight(day?'#fff0d8':'#ffb080',0,14,1.4);s.dl.position.set(0,2.4,WZ-1.2);s.add(s.dl);
 s.doors=k=>{s.dr[0].rotation.y=1.45*k;s.dr[1].rotation.y=-1.45*k;s.dl.intensity=k*(day?10:14)};
 // east end: steps, altar, three tall windows
 s.add(box(5.2,.36,5,sm,[0,.18,-12.5]),box(5.2,.18,.5,sm,[0,.09,-9.8]),box(15.2,13,.6,sm,[0,6.5,-15.3],[0,0,0],{c:0}));
 for(let k=-1;k<=1;k++){const g=glass(1.2,3.4,20+k,day?1.3:.75);g.position.set(k*1.7,5.6,-14.98);s.add(g)}s.ew=glass(1.8,1.8,24,day?1.3:.75);s.ew.position.set(0,9.6,-14.98);s.add(s.ew);
 s.alt=ink(G(box(1.9,1.0,.9,M({map:stoneT('#ddd4c0',1,1,'#8a8070')}),[0,.5,0]),box(2.1,.08,1.05,M({color:'#f4f0e4'}),[0,1.04,0]),box(2.1,.5,.02,M({map:TX.cloth('#7a1820',2,1,(x,w,h)=>{x.fillStyle='#e0b040';x.fillRect(0,h*.8,w,10);x.fillRect(w*.47,0,w*.06,h)})}),[0,.8,.53])));s.alt.position.set(0,.36,-13.6);s.add(s.alt);s.add(ink(K.cross(1.1,'#c8a040').translateZ(-13.7).translateY(1.48)));
 // choir stalls
 const wd=M({map:TX.wood('#4a2c1a',6)});for(const sd of[-1,1]){s.add(ink(G(box(.7,1.1,5,wd,[sd*2.1,.55,-7]),box(.9,.1,5.2,wd,[sd*2.05,1.12,-7]),box(.12,2.4,5,wd,[sd*2.5,1.2,-7]))));}
 s.lec=ink(G(cyl(.05,.07,1.2,wd,[0,.6,0]),box(.6,.05,.45,wd,[0,1.25,0],[.5,0,0]),box(.5,.02,.36,M({color:'#ecdcb4'}),[0,1.29,.0],[.5,0,0])));s.lec.position.set(0,0,-7);s.add(s.lec);
 s.cds=candleSet(s,[[-.8,1.4,-13.6],[.8,1.4,-13.6],[-1.6,stand(s,-1.6,-5)+.02,-5],[1.6,stand(s,1.6,-5)+.02,-5],[-1.6,stand(s,-1.6,-9)+.02,-9],[1.6,stand(s,1.6,-9)+.02,-9],[-2.0,stand(s,-2.0,-1.8)+.02,-1.8]],2,day?1.5:4.5);
 // a side altar in the north aisle (night prayer)
 s.add(ink(G(box(1.3,.95,.6,M({map:stoneT('#cfc6b0',1,1,'#7a7060')}),[-5.2,.47,-11.8]),box(1.4,.06,.7,M({color:'#efe8d8'}),[-5.2,.97,-11.8]))),ink(K.cross(.7,'#6a4a2a').translateX(-5.2).translateY(1.0).translateZ(-11.9)));s.pc=candleSet(s,[[-4.8,1.0,-11.7]],1,day?1:5)[0];
 // the tomb (later), with its candles
 s.tomb=G(ink(G(box(1.1,.95,2.3,M({map:stoneT('#d8d0bc',1,2,'#7a7060')}),[0,.47,0]),box(1.25,.14,2.45,M({color:'#cdc4ae'}),[0,1.0,0]),box(.12,.03,1.4,goldM,[0,1.08,0]),box(.6,.03,.12,goldM,[0,1.08,.35]))));s.tomb.position.set(5,0,-7.5);s.add(s.tomb);s.tc=candleSet(s,[[4.2,stand(s,4.2,-6.1,.9)+.02,-6.1],[5.8,stand(s,5.8,-6.1,.9)+.02,-6.1],[4.2,stand(s,4.2,-8.9,.9)+.02,-8.9],[5.8,stand(s,5.8,-8.9,.9)+.02,-8.9]],0,day?2:3.5);
 s.bull=ink(G(box(.5,.02,.36,M({color:'#efe2c0'}),[0,0,0]),cyl(.06,.06,.02,M({color:'#a81c24',roughness:.4}),[0,.01,.2])));s.bull.position.set(5,1.09,-7.0);s.bull.rotation.y=.3;s.add(s.bull);
 // light: cold dusk through the south windows, beams, dust
 const sd=day?V(1,1.1,.35):V(1,.8,.2);s.sun=dirL(s,sd.clone().multiplyScalar(30).toArray(),day?2.6:1.3,day?'#ffe8c4':'#8a9ae8',16,[0,0,-2]);s.sun.shadow.mapSize.set(2048,2048);
 s.ray=rays(10,sd,V(-1,0,-2),24,day?'255,236,200':'150,170,255',9);s.add(s.ray);
 s.fl=new T.DirectionalLight(day?'#fff0e0':'#ffd0a8',day?.45:.85);s.add(s.fl,s.fl.target);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 s.dust=points(220,day?'#fff2d8':'#c8d0ff',.035,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=day?.5:.35;s.add(s.dust);
 s.B=becket();s.Bp=becket({plain:1});s.K=[0,1,2,3].map(knight);s.mk=[0,1,2,3,4,5].map(monk);s.gr=grim();s.Hp=henry({pen:1});s.fk=[0,1,2,3].map(i=>folk(i));s.crz=crozierB();
 [s.B,s.Bp,...s.K,...s.mk,s.gr,s.Hp,...s.fk].forEach(p=>s.add(p.g));
 s.smoke=points(60,'#e8e8f0',.14,soft('rgba(230,230,240,1)'));s.smoke.material.opacity=.8;s.add(s.smoke);
 s.tick=(t,rk=1)=>{s.ray.set(rk,t);s.cds.forEach(c=>c.tick(t));s.tc.forEach(c=>c.tick(t));s.pc.tick(t);const p=s.dust.p;for(let i=0;i<220;i++){p[i*3]=-3+rnd(i)*6+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*6+t*.04*(rnd(i+.7)-.4))%6+6)%6;p[i*3+2]=-12+rnd(i+.8)*22}s.dust.geo.attributes.position.needsUpdate=true};s.post=()=>{};
 s.reset=()=>{[s.B,s.Bp,...s.K,...s.mk,s.gr,s.Hp,...s.fk].forEach(p=>{p.re();p.g.visible=false});s.doors(0);s.tomb.visible=s.bull.visible=day;s.tc.forEach(c=>c.visible=day);s.smoke.visible=false;s.cds.forEach(c=>{c.visible=true;c.scale.setScalar(1)})};return s};
// ======== the cathedral outside, the road and the town
S.ext=(mode='cd')=>{const s=new T.Scene();light(s,mode,22);const night=mode=='night';
 const gf=(x,z)=>Math.abs(x)<2&&z>8?0:.06*Math.sin(x*.5+z*.3)+.04*Math.sin(x*1.3-z*.9);s.gf=gf;
 s.add(K.ground(200,100,M({map:TX.turf(40,40),color:night?'#6a7080':'#a8a090'}),gf));s.add(mesh(new T.PlaneGeometry(3.6,70),M({map:paveT(2,30),color:'#a09888',roughness:.95}),[0,.012,44],[-PI/2,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(40,26),M({map:paveT(14,9),color:'#9a9284'}),[0,.01,-2],[-PI/2,0,0],1,{c:0}));
 const sm=M({map:stoneT('#c4b498',7,5,'#6a5e4c')}),sm2=M({map:stoneT('#c4b498',2,8,'#6a5e4c')}),ld=leadM();const c=G();
 c.add(box(7,11,26,sm,[0,5.5,-5]),box(3.8,6.5,26,sm,[-5.4,3.25,-5]),box(3.8,6.5,26,sm,[5.4,3.25,-5]));const r1=roofP(7.6,3,26.4,ld);r1.position.set(0,11,-5);c.add(r1);for(const x of[-5.4,5.4]){const r=roofP(4.2,1.4,26.4,ld);r.position.set(x,6.5,-5);c.add(r)}
 c.add(box(24,11,6,sm,[0,5.5,-13]));const tr=roofP(6.6,3,24.4,ld);tr.rotation.y=PI/2;tr.position.set(-12.2,11,-13);c.add(tr);
 c.add(box(7,10,7,sm,[0,15,-13]),box(7.4,.5,7.4,sm,[0,20,-13]));const tp=pyr(7.2,6,ld);tp.position.set(0,20.2,-13);c.add(tp);
 for(const x of[-4.6,4.6]){c.add(box(3.6,17,3.6,sm2,[x,8.5,8.2]),box(3.9,.4,3.9,sm,[x,17,8.2]));const p=pyr(3.8,4.5,ld);p.position.set(x,17.2,8.2);c.add(p)}
 c.add(box(5.6,13,1,sm,[0,6.5,8.4]));const wg=roofP(6.4,2.6,1,sm);wg.position.set(0,13,8.9);c.add(wg);
 const warm=new T.MeshBasicMaterial({color:night?'#ffb060':'#ffcc88',fog:false}),cool=new T.MeshBasicMaterial({color:'#2a2a3a'});
 for(let b=0;b<8;b++){const z=-16+b*3.2;for(const x of[-7.32,7.32]){c.add(mesh(new T.PlaneGeometry(.9,1.8),night?warm:cool,[x,3.2,z],[0,x<0?-PI/2:PI/2,0],1,{c:0,r:0}))}for(const x of[-3.52,3.52])c.add(mesh(new T.PlaneGeometry(.9,1.8),night?warm:cool,[x,8.6,z],[0,x<0?-PI/2:PI/2,0],1,{c:0,r:0}))}
 for(const x of[-4.6,4.6])for(const y of[6,11])c.add(mesh(new T.PlaneGeometry(.5,1.4),cool,[x,y,10.02],[0,0,0],1,{c:0,r:0}));
 c.add(mesh(new T.CircleGeometry(1.2,32),night?warm:new T.MeshBasicMaterial({color:'#3a3040',fog:false}),[0,9.5,8.92],[0,0,0],1,{c:0,r:0}));
 const ds=new T.Shape();ds.moveTo(-1.4,0);ds.lineTo(-1.4,3);ds.absarc(0,3,1.4,PI,0,true);ds.lineTo(1.4,0);ds.closePath();s.dg=mesh(new T.ShapeGeometry(ds),new T.MeshBasicMaterial({color:'#1a1210',fog:false}),[0,0,8.93],[0,0,0],1,{c:0,r:0});c.add(s.dg);c.add(mesh(new T.TorusGeometry(1.5,.18,8,30,PI),sm,[0,3,8.95]),mesh(new T.TorusGeometry(1.8,.14,8,30,PI),sm,[0,3,8.95]));
 s.dL=new T.PointLight('#ffa860',0,12,1.5);s.dL.position.set(0,2,10);c.add(s.dL);s.door=k=>{s.dg.material.color.set(k>0?new T.Color('#1a1210').lerp(new T.Color('#ffb868'),k):'#1a1210');s.dL.intensity=k*14};
 s.add(c);s.cat=c;
 // the town: timber houses along the road
 const th=M({map:thatchT(3,2)});for(let i=0;i<14;i++){const sd=i%2?1:-1,z=16+(i>>1)*5.2+rnd(i)*1.2,w=3+rnd(i+.4),h=3+rnd(i+.7)*1.2,x=sd*(5.2+rnd(i+.2)*1.5);const hs=G(box(w,h,3.6,M({map:daubT(1,1)}),[0,h/2,0]));const r=roofP(w+.6,2,4,th);r.position.y=h;hs.add(r);const lit=night||rnd(i+.9)>.5;hs.add(mesh(new T.PlaneGeometry(.55,.6),lit?warm:cool,[-sd*(w/2+.01),h*.55,.4],[0,-sd*PI/2,0],1,{c:0,r:0}));hs.position.set(x,0,z);s.add(ink(hs))}
 s.trees=[[-12,4],[13,2],[-15,14],[16,18],[-10,30],[12,34],[-18,-6],[19,-8]].map(([x,z],i)=>{const t=tree(i*5+1);t.position.set(x,gf(x,z),z);t.scale.setScalar(1.5+rnd(i)*.5);s.add(t);return t});
 s.add(K.mountains(-90,10,night?'#141a30':'#3a3450',7,300));
 s.ho=[0,1,2,3].map(i=>{const h=K.horse(['#3a3034','#6a4a34','#e2ded6','#5a3a2a'][i],['#1a1416','#2a1c14','#f2eee6','#1a1210'][i]);h.g.scale.setScalar(1.18);const r=G(h.g);s.add(r);return{h,r}});
 s.K=[0,1,2,3].map(knight);s.B=becket();s.mkC=monk(1);s.Hp=henry({pen:1});s.fk=[0,1,2,3,4,5].map(i=>folk(i));[...s.K,s.B,s.mkC,s.Hp,...s.fk].forEach(p=>s.add(p.g));
 s.mist=points(300,night?'#8a94b8':'#c8a8b8',1.6,soft('rgba(255,255,255,.5)'));s.mist.material.opacity=.12;for(let i=0;i<300;i++)s.mist.p.set([(rnd(i)-.5)*50,.3+rnd(i+.3)*1.2,-20+rnd(i+.6)*70],i*3);s.add(s.mist);
 s.tick=t=>{s.sky.tick(t)};
 s.reset=()=>{[...s.K,s.B,s.mkC,s.Hp,...s.fk].forEach(p=>{p.re();p.g.visible=false});s.ho.forEach(o=>o.r.visible=false);s.door(night?1:0)};return s};
// ======== the king's hall in France
S.hall=()=>{const s=new T.Scene();s.add(new T.HemisphereLight('#8a6a5a','#1a1010',.55));s.fog=new T.FogExp2('#1a1010',.03);
 const sm=M({map:stoneT('#8a7a68',3,2,'#3a3028')}),Hh=6;s.add(mesh(new T.PlaneGeometry(16,16),M({map:TX.wood('#5a3a22',10,4,4)}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 s.add(box(16,Hh,.4,sm,[0,Hh/2,6],[0,0,0],{c:0}),box(16,.3,16,M({map:TX.wood('#2a1a10',8)}),[0,Hh+.1,0],[0,0,0],{c:0}),box(16,Hh,.4,sm,[0,Hh/2,-5],[0,0,0],{c:0}),box(.4,Hh,16,sm,[-5,Hh/2,0],[0,0,0],{c:0}),box(.4,Hh,16,sm,[5,Hh/2,0],[0,0,0],{c:0}));for(let i=0;i<5;i++)s.add(box(10,.35,.35,M({map:TX.wood('#2a1a10',1)}),[0,Hh-.3,-4+i*2],[0,0,0],{c:0}));
 // dais, throne, banners
 s.add(box(5,.35,2.2,M({map:TX.wood('#3a2416',6)}),[0,.17,-3.8]));const th=ink(G(box(1.1,.55,.9,M({map:TX.wood('#4a2a18',2)}),[0,.6,0]),box(1.1,1.7,.15,M({map:TX.wood('#4a2a18',2)}),[0,1.6,-.4]),box(1.0,1.4,.03,M({map:TX.cloth('#6a1018',2,2,(x,w,h)=>{x.fillStyle='#d8b050';x.fillRect(0,0,w,10);x.fillRect(0,h-10,w,10)})}),[0,1.6,-.32]),sph(.09,goldM,[-.5,2.5,-.4]),sph(.09,goldM,[.5,2.5,-.4])));th.position.set(0,.35,-3.9);s.add(th);
 for(const x of[-3,3]){const b=G(box(1.2,2.8,.04,M({map:TX.cloth('#8a1a20',2,3,(x,w,h)=>{x.fillStyle='#e0b040';x.fillRect(0,0,12,h);x.fillRect(w-12,0,12,h);x.beginPath();x.moveTo(w/2,h*.3);x.lineTo(w*.7,h*.5);x.lineTo(w/2,h*.7);x.lineTo(w*.3,h*.5);x.fill()})}),[0,0,0]),cyl(.03,.03,1.4,goldM,[0,1.42,0],[0,0,PI/2]));b.position.set(x,3.6,-4.75);s.add(ink(b))}
 // long table with goblets and bread
 const tb=ink(G(box(4.2,.12,1.2,M({map:TX.wood('#6a4428',6)}),[0,.95,0]),...[[-1.9,-.45],[1.9,-.45],[-1.9,.45],[1.9,.45]].map(([x,z])=>box(.12,.95,.12,M({map:TX.wood('#4a2c1a',1)}),[x,.47,z])),box(4.3,.02,1.3,M({map:TX.cloth('#efe6d2',3,1,(x,w,h)=>{x.fillStyle='#8a1a20';x.fillRect(0,h-16,w,8)})}),[0,1.02,0])));tb.position.set(1.2,0,-.6);s.add(tb);
 s.gob=[[-.4,.1],[.6,-.2],[1.7,.2],[2.6,-.1]].map(([x,z])=>{const g=ink(G(cyl(.07,.05,.16,goldM,[0,.08,0]),cyl(.015,.015,.1,goldM,[0,-.04,0]),cyl(.06,.06,.015,goldM,[0,-.09,0])));g.position.set(1.2+x,1.13,-.6+z);s.add(g);return g});for(let i=0;i<3;i++)s.add(sph(.14,M({color:'#c88a40'}),[.6+i*.9,1.1,-.5+(i%2)*.3],[1.4,.6,1]));
 s.fire=fire();s.fire.position.set(-3.2,0,-.5);s.add(s.fire);s.add(ink(G(box(1.6,.2,1.2,M({map:stoneT('#6a5a4a',1,1,'#2a2018')}),[-3.2,.1,-.5]))));
 s.to=[[-4.75,2.6,-2.6],[4.75,2.6,-2.6],[4.75,2.6,1.6]].map(([x,y,z])=>{const t=torch();t.position.set(x,y,z);t.rotation.y=x<0?0:PI;s.add(t);return t});
 s.fl=new T.DirectionalLight('#ffd8b0',.5);s.add(s.fl,s.fl.target);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 s.H=henry();s.Tc=becket({chan:1});s.Ta=becket();s.K=[0,1,2,3].map(knight);s.crz=crozierB();s.add(s.crz);[s.H,s.Tc,s.Ta,...s.K].forEach(p=>s.add(p.g));
 s.tick=t=>{s.fire.tick(t);s.to.forEach(o=>o.tick(t))};s.post=()=>{};
 s.reset=()=>{[s.H,s.Tc,s.Ta,...s.K].forEach(p=>{p.re();p.g.visible=false});s.crz.visible=false;s.gob.forEach((g,i)=>{g.position.set(1.2+[-.4,.6,1.7,2.6][i],1.13,-.6+[.1,-.2,.2,-.1][i]);g.rotation.set(0,0,0)})};return s};
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const OPEN=P(0,4).s+.1,BURST=P(10,0).s+.15,FALL=P(15,2).s+.2,LAST=P(18,3).s;
// Becket's martyrdom spot and the knights around him
const BX=-1.3,BZ=-2.6;const KP=[[-2.0,-.9],[-.2,-1.0],[.4,-2.2],[-1.1,-.4]];
const kStand=(s,t,k=1)=>s.K.forEach((p,i)=>{const[x,z]=KP[i];s.at(p,x,z,ryTo(x,z,BX,BZ));p.face(t+i,{open:.8,stern:.8,lx:0})});
const walkTo=(s,p,x0,z0,x1,z1,u,t,sp=4.4)=>{const x=lerp(x0,x1,u),z=lerp(z0,z1,u);s.at(p,x,z,ryTo(x0,z0,x1,z1),walk(p,t,sp,.16));p.step(t,sp,.16);return[x,z]};
const choir=(s,t,sing=1)=>s.mk.forEach((p,i)=>{const sd=i%2?1:-1,z=-5.6-Math.floor(i/2)*1.4;s.at(p,sd*1.45,z,sd>0?-PI/2:PI/2,.0);p.arms([-.1,1.25,.35],[.1,1.25,.35]);p.face(t+i*.7,{open:.6,ly:-.2,mouth:sing?.25+.18*Math.abs(Math.sin(t*2.2+i)):.1})});
// 0 hook
add(0,p_(0,1),'ext:cd',(s,t,u)=>{s.tick(t);s.K.forEach((p,i)=>{const x=(i-1.5)*.95,z=lerp(24,20.5,u)-(i%2)*.6;s.at(p,x,z,PI,walk(p,t+i*.3,4.6,.14));p.step(t+i*.3,4.6,.14);p.face(t,{open:.8,stern:.8})});const e=E3(u);look([lerp(.4,.2,e),lerp(.5,.7,e),lerp(29,27,e)],[0,lerp(7,5.5,e),8],48)});
add(p_(0,1),p_(0,2),'ext:cd',(s,t,u)=>{s.tick(t);s.K.forEach((p,i)=>{const x=(i-1.5)*.95,z=lerp(19.5,17,u)-(i%2)*.6;s.at(p,x,z,PI,walk(p,t+i*.3,4.6,.14));p.step(t+i*.3,4.6,.14);p.face(t+i,{open:.8,stern:.9,ly:.1})});const z=lerp(19.5,17,u);look([lerp(1.2,.9,u),.9,z-3.2],[0,1.7,z],40)});
add(p_(0,2),p_(0,3),'cat:dusk',(s,t,u)=>{s.tick(t);const k=1-ss(.1,.95,u);s.doors(.15+k*.55);[0,1,2].forEach(i=>{const p=s.mk[i],x=[-.9,.9,-.2][i];s.at(p,x,lerp(WZ-3.5,WZ-1.0,ss(0,.6,u)),0,walk(p,t+i,6,.2));p.step(t+i,6,.2);p.arms([-.25,1.45,.55],[.25,1.45,.55]);p.face(t+i,{open:1,fear:.6})});const e=E3(u);look([lerp(2.2,1.6,e),1.6,WZ-6.5],[0,1.8,WZ],46)});
add(p_(0,3),p_(0,4),'cat:dusk',(s,t,u)=>{s.tick(t);s.doors(.15);const p=s.B;s.at(p,0,WZ-5.2,0);const k=ss(.1,.5,u);p.arms([-.3,lerp(.85,1.75,k),lerp(.1,.4,k)],[.3,.85,.1]);p.face(t,{open:.85,stern:.4,mouth:talk(t,P(0,3).s,P(0,3).e)});const[c,h]=front(p,1.0,.5,-.05);look(c,[h[0],h[1]-.15,h[2]],38)});
add(p_(0,4),st(1),'cat:dusk',(s,t,u)=>{s.tick(t);s.doors(ss(OPEN-.2,OPEN+1.2,t));const p=s.B;s.at(p,0,WZ-5.2,0);p.arms([-.3,1.75,.4],[.3,.85,.1]);p.face(t,{open:.85,stern:.2,mouth:talk(t,P(0,4).s,P(0,4).e)});[0,1].forEach(i=>{const m=s.mk[i];s.at(m,i?1.3:-1.3,WZ-1.4,i?-2.6:2.6);m.face(t,{open:1,fear:.5,lx:i?.4:-.4})});const e=E3(u);look([lerp(.8,.5,e),1.5,lerp(WZ-8.2,WZ-8.8,e)],[0,2.2,WZ],44)});
// 1 title
add(st(1),st(2),'ext:cd',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(-3,3,e),lerp(2,4,e),lerp(40,36,e)],[0,lerp(8,9,e),0],44)});
// 2 Thomas Becket; the king's chancellor and best friend
add(st(2),p_(2,2),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,0,WZ-5.2,0);p.face(t,{open:.85,smile:.2,ly:.1});const[c,h]=front(p,lerp(1.1,.85,u),-.4,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(2,2),st(3),'hall',(s,t,u)=>{s.tick(t);const H=s.H,T_=s.Tc;s.at(H,.45,.4,PI);s.at(T_,1.3,.4,PI+.15);const lf=talk(t,0,99,.1);H.face(t,{open:.8,smile:.9,mouth:.3+.15*Math.abs(Math.sin(t*8))});T_.face(t+1,{open:.8,smile:.8,mouth:.25+.12*Math.abs(Math.sin(t*7+1)),lx:-.4});H.arms([-.3,1.3,.4],[.45,1.45,.1]);T_.arms([-.4,1.4,.2],[.3,1.25,.4]);s.gob[0].position.copy(hw(H));s.gob[1].position.copy(hw(T_,T_.hL));H.g.position.y=.02*Math.abs(Math.sin(t*9));const e=E3(u);look([lerp(.6,1.0,e),1.85,lerp(-3.9,-3.5,e)],[.88,1.75,.4],42)});
// 3 Henry makes him archbishop
add(st(3),p_(3,1),'hall',(s,t,u)=>{s.tick(t);const H=s.H,T_=s.Tc;s.at(H,-.2,-3.0,0,.35);s.at(T_,-.2,-1.7,PI);kneel(T_,.5);const k=ss(.1,.6,u);H.arms([-.3,lerp(1.2,1.5,k),lerp(.3,.6,k)],[.3,.9,.2]);s.crz.visible=true;s.crz.position.copy(hw(H)).add(V(0,-1.3,0));s.crz.position.z=lerp(-2.7,-2.1,k);s.crz.rotation.x=.12;T_.arms([-.1,lerp(1.0,1.45,k),.45],[.1,1.0,.35]);H.face(t,{open:.8,smile:.6,ly:-.3});T_.face(t,{open:.7,ly:.4});const e=E3(u);look([lerp(2.6,2.2,e),lerp(1.7,1.9,e),lerp(.4,-.2,e)],[-.2,1.5,-2.4],42)});
add(p_(3,1),st(4),'hall',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,-.2,-3.0,0,.35);H.arms([-.4,1.0,.3],[.35,1.05,.35]);H.face(t,{open:.7,smile:.75,lx:.3,ly:-.2});const[c,h]=front(H,lerp(.9,.75,u),.5,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
// 4 he didn't; hair shirt; stood up for the Church; exile
add(st(4),p_(4,1),'hall',(s,t,u)=>{s.tick(t);const p=s.Ta;s.at(p,-.2,-1.7,PI);p.face(t,{open:.85,stern:.5});p.hd.rotation.y=.25*Math.sin(t*5)*ss(.1,.4,u);const[c,h]=front(p,.85,.3,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(4,1),p_(4,3),'cat:night',(s,t,u)=>{s.tick(t,.4);const p=s.Bp;s.at(p,-5.2,-10.6,PI);kneel(p,.55);p.arms([-.05,1.15,.38],[.05,1.15,.38]);p.hd.rotation.x=.3;p.face(t,{open:.3,smile:.1});const e=E3(u);look([lerp(-6.5,-6.3,e),lerp(1.3,1.2,e),lerp(-11.6,-11.4,e)],[-5.2,1.1,-10.6],40)});
add(p_(4,3),p_(4,5),'hall',(s,t,u)=>{s.tick(t);const H=s.H,p=s.Ta;s.at(H,-.4,-.4,PI/2+.3);s.at(p,.6,-.6,-PI/2+.2);H.arms([-.3,1.0,.3],[.35,1.55,.6]);H.face(t,{open:.9,stern:1,mouth:talk(t,P(4,3).s,P(4,4).e,.2)});p.arms([-.3,.9,.2],[.3,.9,.2]);p.face(t,{open:.85,stern:.4,lx:-.2});const e=E3(u);look([lerp(.25,.1,e),1.75,lerp(3.4,2.9,e)],[.1,1.6,-.5],42)});
add(p_(4,5),st(5),'ext:dawn',(s,t,u)=>{s.tick(t);const[x,z]=walkTo(s,s.B,.3,30,.3,36,u,t,4);walkTo(s,s.mkC,-.6,29.4,-.6,35.4,u,t+.4,4);s.B.face(t,{open:.6,ly:-.3});look([3.5,2.4,z-9],[0,1.5,z],40)});
// 5 came home, the people cheered; the king flew into a rage
add(st(5),p_(5,2),'ext:dawn',(s,t,u)=>{s.tick(t);const[x,z]=walkTo(s,s.B,0,26,0,23,u,t,4);s.B.face(t,{open:.8,smile:.5});s.B.arms([-.3,1.5,.4],[.3,.95,.2]);s.fk.forEach((p,i)=>{const sd=i%2?1:-1,fz=z-1.5+i*.55;s.at(p,sd*(1.25+.25*(i%3)),fz,sd>0?-PI/2-.4:PI/2+.4,.04*Math.abs(Math.sin(t*8+i)));p.face(t+i,{open:.9,smile:.9,mouth:.3+.15*Math.abs(Math.sin(t*9+i))});p.arms([-.3,1.9+.1*Math.sin(t*8+i),.2],[.3,lerp(1.0,1.9,i%2),.2])});look([lerp(1.2,.8,u),1.9,z-7.2],[0,1.4,z],44)});
add(p_(5,2),st(6),'hall',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,1.2,.4,PI);const k=ss(.35,.55,u);H.arms([-.3,lerp(1.7,.98,k),.45],[.3,1.0,.3]);H.face(t,{open:1,stern:1,mouth:.25+.2*k});const g=s.gob[1];const f=clamp((u-.55)/.45);g.position.set(1.8+f*.6,1.13+f*1.2-f*f*2.2,-.8+f*.3);g.rotation.z=-f*5;if(g.position.y<.08)g.position.y=.08;const e=E3(u);look([lerp(1.6,1.4,e),lerp(1.6,1.5,e),lerp(-1.2,-.9,e)],[1.2,1.55,.4],42)});
// 6 will no one rid me of this turbulent priest? no one knows if he said it
add(st(6),p_(6,3),'hall',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,1.2,.4,PI);H.arms([-.4,1.5,.5],[.4,1.5,.5]);H.face(t,{open:1,stern:1,mouth:talk(t,P(6,1).s,P(6,2).e,.25)});const[c,h]=front(H,lerp(.95,.72,u),.3,-.1);look(c,[h[0],h[1]-.05,h[2]],36)});
add(p_(6,3),st(7),'hall',(s,t,u)=>{s.tick(t);s.K.forEach((p,i)=>{const x=-2.8+i*.9,z=1.6+(i%2)*.4;s.at(p,x,z,PI+(i-1.5)*.25);p.face(t+i,{open:.8,stern:.5,lx:[.6,-.6,.6,-.6][i]})});const e=E3(u);look([lerp(-1.0,-1.3,e),1.85,lerp(-1.2,-.9,e)],[-1.4,1.7,1.8],44)});
// 7 four knights crossed the sea
add(st(7),st(8),'ext:cd',(s,t,u)=>{s.tick(t);s.K.forEach((p,i)=>{const o=s.ho[i];const z=46-6*(t-st(7))-(i>>1)*2.2,x=(i%2?.75:-.75);mount(s,p,o.r,o.h,x,z,PI,t+i*.3,1);p.face(t,{open:.8,stern:.9})});const z=46-6*(t-st(7));look([3.4,1.5,z-6],[0,1.6,z+1],46)});
// 8 vespers; armour in the cloister
add(st(8),p_(8,2),'cat:dusk',(s,t,u)=>{s.tick(t);choir(s,t);const e=E3(u);look([lerp(.6,-.4,e),lerp(1.9,1.7,e),lerp(-1.0,-2.6,e)],[0,1.6,-7.5],44)});
add(p_(8,2),st(9),'cat:dusk',(s,t,u)=>{s.tick(t);s.K.forEach((p,i)=>{const z=lerp(6,1.5,u)+i*.9,x=5.1+(i%2)*.6;s.at(p,x,z,PI,walk(p,t+i*.4,4.6,.16));p.step(t+i*.4,4.6,.16);p.face(t+i,{open:.8,stern:1})});look([lerp(4.0,4.2,u),.35,lerp(-1.5,-2.2,u)],[5.4,.6,lerp(4,1.5,u)],46)});
// 9 they begged him to hide; tried to bolt the doors; a house of prayer must not become a fortress
add(st(9),p_(9,1),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,BX,BZ,PI*.85);p.face(t,{open:.85,smile:.15,ly:.05});[0,2,3].forEach((j,i)=>{const m=s.mk[j],x=BX+[-.9,.0,.9][i],z=BZ-1.0-(i==1?.35:0);s.at(m,x,z,ryTo(x,z,BX,BZ));m.arms([-.25,1.4,.55],[.25,1.4,.55]);m.face(t+i,{open:1,fear:.6,mouth:talk(t,st(9),P(9,0).e,.15)})});const e=E3(u);look([lerp(BX+2.4,BX+2.0,e),1.7,BZ+2.2],[BX,1.5,BZ-.6],42)});
add(p_(9,1),p_(9,2),'cat:dusk',(s,t,u)=>{s.tick(t);s.doors(lerp(.9,.25,ss(.1,.9,u)));[1,4].forEach((j,i)=>{const m=s.mk[j];s.at(m,i?.55:-.55,WZ-.9,0);m.arms([-.2,1.5,.6],[.2,1.5,.6]);m.g.rotation.x=-.12;m.face(t+i,{open:1,fear:.7})});look([2.0,1.4,WZ-4.5],[0,1.7,WZ],44)});
add(p_(9,2),st(10),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,BX,BZ,PI*.92);const k=ss(.05,.35,u);p.arms([-.3,lerp(.85,1.6,k),lerp(.1,.45,k)],[.3,.85,.1]);p.face(t,{open:.85,stern:.3,mouth:talk(t,P(9,2).s,P(9,4).e)});const[c,h]=front(p,lerp(1.05,.9,u),-.5,-.05);look(c,[h[0],h[1]-.15,h[2]],38)});
// 10 the knights burst in
add(st(10),p_(10,1),'cat:dusk',(s,t,u)=>{s.tick(t);s.doors(ss(BURST-.1,BURST+.35,t));s.K.forEach((p,i)=>{const x=(i-1.5)*.8,z=lerp(WZ+.8,WZ-2.4,ss(.2,1,u))-(i%2)*.5;s.at(p,x,z,PI,walk(p,t+i,5.2,.2));p.step(t+i,5.2,.2);p.face(t,{open:.85,stern:1});if(i==0){p.arms([-.3,lerp(.9,1.9,ss(.3,.7,u)),.4],[.3,.9,.2]);if(u>.3)kswd(p,lerp(.6,-.3,ss(.3,.7,u)),.1)}});look([.3,1.0,WZ-7.5],[0,2.1,WZ],44)});
add(p_(10,1),st(11),'cat:dusk',(s,t,u)=>{s.tick(t);s.doors(1);s.K.forEach((p,i)=>{const x=(i-1.5)*.8,z=lerp(WZ-2.6,WZ-4.0,u)-(i%2)*.5;s.at(p,x,z,PI);p.face(t+i,{open:.9,stern:1,mouth:i==0?talk(t,P(10,1).s,P(10,2).e,.22):.1})});const p=s.K[0];p.arms([-.32,1.85,.45],[.3,.9,.2]);kswd(p,-.25,.1);const[c,h]=front(p,lerp(1.05,.85,u),.45,-.35);look([c[0],c[1]-.25,c[2]],[h[0],h[1]+.05,h[2]],40)});
// 11 he stepped out of the shadows: here I am, no traitor, a priest
add(st(11),p_(11,1),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;const k=E3(clamp(u*1.3));const x=lerp(-2.9,BX,k),z=lerp(-4.4,BZ,k);s.at(p,x,z,ryTo(x,z,0,6),k<1?walk(p,t,4,.1):0);if(k<1)p.step(t,4,.12);p.face(t,{open:.85,stern:.2});look([1.0,1.6,1.2],[x,1.6,z],40)});
add(p_(11,1),st(12),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,BX,BZ,ryTo(BX,BZ,0,6));p.arms([-.3,.85,.15],[.3+.1*ss(.4,.7,u),lerp(.85,1.3,ss(.4,.7,u)),lerp(.1,.38,ss(.4,.7,u))]);p.face(t,{open:.88,stern:.15,mouth:talk(t,P(11,1).s,P(11,3).e)});const[c,h]=front(p,lerp(.8,.68,u),.3,-.02);look(c,[h[0],h[1]-.05,h[2]],34)});
// 12 they ordered him to give in to the king; he would not
add(st(12),st(13),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,BX,BZ,ryTo(BX,BZ,0,6));kStand(s,t);const K0=s.K[1];K0.arms([-.3,1.5,.6],[.3,.9,.2]);K0.face(t,{open:.9,stern:1,mouth:talk(t,st(12),P(12,1).e,.22)});p.face(t,{open:.85,stern:.4});p.hd.rotation.y=.28*Math.sin((t-P(12,2).s)*6)*ss(P(12,2).s,P(12,2).s+.2,t);const[c,h]=front(p,lerp(.75,.65,u),.35,0);look(c,[h[0],h[1]-.08,h[2]],36)});
// 13 Edward Grim at his side, wounded shielding him
add(st(13),st(14),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,BX,BZ,ryTo(BX,BZ,0,6));p.face(t,{open:.85,stern:.1});const g=s.gr;s.at(g,BX-.7,BZ-.2,ryTo(BX-.7,BZ-.2,0,6)+.3);g.arms([-.15,1.35,.3],[.45,1.3,.3]);g.cr.position.set(-.16,-.25,.32);g.face(t,{open:.95,fear:.4});kStand(s,t);const e=E3(u);look([lerp(BX+1.0,BX+.6,e),1.7,lerp(BZ+3.0,BZ+2.6,e)],[BX-.35,1.55,BZ],40)});
// 14 bowed his head: for the name of Jesus and the protection of the Church, I am ready to embrace death
add(st(14),p_(14,2),'cat:dusk',(s,t,u)=>{s.tick(t);const p=s.B;s.at(p,BX,BZ,ryTo(BX,BZ,0,6));const k=ss(.05,.5,u);p.hd.rotation.x=.35*k;p.arms([-.06,lerp(.85,1.3,k),lerp(.1,.38,k)],[.06,lerp(.85,1.3,k),lerp(.1,.38,k)]);p.face(t,{open:lerp(.85,.4,k),ly:-.3});const[c,h]=front(p,1.05,-.35,-.1);look(c,[h[0],h[1]-.2,h[2]],38)});
add(p_(14,2),st(15),'cat:dusk',(s,t,u)=>{s.tick(t,1+ss(0,1,u));const p=s.B;s.at(p,BX,BZ,ryTo(BX,BZ,0,6));p.hd.rotation.x=.3;p.arms([-.06,1.3,.38],[.06,1.3,.38]);p.face(t,{open:.12,smile:.2,mouth:talk(t,P(14,2).s,P(14,4).e,.12)});const[c,h]=front(p,lerp(.85,.72,u),.15,-.03);look(c,[h[0],h[1]-.08,h[2]],32)});
// 15 on the cathedral floor the knights struck him down (never shown: swords raised, then the candle goes out)
add(st(15),p_(15,2),'cat:dusk',(s,t,u)=>{s.tick(t,1.6);const p=s.B;s.at(p,BX,BZ,ryTo(BX,BZ,0,6));p.hd.rotation.x=.3;p.arms([-.06,1.3,.38],[.06,1.3,.38]);kStand(s,t);s.K.forEach((q,i)=>{const k=ss(.1+i*.08,.6+i*.08,u);q.arms([-.2,lerp(1.0,2.05,k),lerp(.3,.1,k)],[.2,lerp(1.0,1.95,k),lerp(.3,.1,k)]);kswd(q,lerp(.5,-.15,k),.1)});const e=E3(u);look([lerp(1.2,1.6,e),lerp(1.0,1.2,e),lerp(8,9,e)],[BX,2.2,BZ],lerp(40,36,e))});
add(p_(15,2),st(16),'cat:dusk',(s,t,u)=>{s.tick(t,1);const c=s.cds[6];const k=ss(FALL-.1,FALL+.25,t);c.children[2].scale.set(1-k+.001,2.1*(1-k)+.001,1-k+.001);c.l.intensity=c.l.userData.i*(1-k);s.smoke.visible=k>.5;const sp=s.smoke.p,f0=t-FALL;for(let i=0;i<60;i++){const f=((f0*.35+rnd(i)*.6)%1+1)%1;sp.set([-2.0+.08*Math.sin(f*9+i)+f*.2,1.38+f*1.4,-1.8+.05*Math.cos(f*7+i)],i*3)}s.smoke.geo.attributes.position.needsUpdate=true;s.smoke.material.opacity=.8*clamp(1-f0/3);const e=E3(u);look([-2.0+lerp(1.1,.9,e),1.75,-1.8+lerp(1.6,1.3,e)],[-2.0,1.25,-1.8],38)});
// 16 within three years the Pope declared him a saint
add(st(16),st(17),'cat:day',(s,t,u)=>{s.tick(t);s.fk.slice(0,3).forEach((p,i)=>{const x=3.6+i*.15,z=-6.6-i*.9;s.at(p,x,z,PI/2);kneel(p,.5);p.arms([-.05,1.2,.38],[.05,1.2,.38]);p.face(t+i,{open:.5,smile:.3})});const e=E3(u);look([lerp(4.0,4.3,e),lerp(2.2,1.8,e),lerp(-3.0,-3.8,e)],[5,1.0,-7.4],42)});
// 17 Henry barefoot, penance at the tomb
add(st(17),p_(17,2),'ext:dawn',(s,t,u)=>{s.tick(t);const[x,z]=walkTo(s,s.Hp,0,23,0,20.5,u,t,3.2);s.Hp.hd.rotation.x=.3;s.Hp.arms([-.05,1.0,.32],[.05,1.0,.32]);s.Hp.face(t,{open:.45,ly:-.5});s.fk.forEach((p,i)=>{const sd=i%2?1:-1;s.at(p,sd*(1.9+.3*(i%3)),19+i*.7,sd>0?-PI/2-.3:PI/2+.3);p.face(t+i,{open:.9,awe:.4})});look([lerp(-.9,-.6,u),1.1,z-4.2],[0,1.1,z],44)});
add(p_(17,2),st(18),'cat:day',(s,t,u)=>{s.tick(t);const p=s.Hp;s.at(p,3.85,-7.5,PI/2);kneel(p,.52);p.hd.rotation.x=.45;p.arms([-.05,1.1,.35],[.05,1.1,.35]);p.face(t,{open:.25});const e=E3(u);look([lerp(6.3,6.2,e),1.7,lerp(-5.0,-5.4,e)],[4.0,1.0,-7.5],42)});
// 18 the king had four swords; the priest had only a door he would not lock; it is the priest the world remembers
add(st(18),p_(18,1),'ext:cd',(s,t,u)=>{s.tick(t);s.K.forEach((p,i)=>{const x=(i-1.5)*1.0;s.at(p,x,20,PI);p.arms([-.2,1.95,.15],[.3,.9,.2]);kswd(p,0,0);p.face(t,{open:.8,stern:.9})});const e=E3(u);look([0,lerp(.4,.6,e),lerp(25,24,e)],[0,2.0,19],44)});
add(p_(18,1),p_(18,3),'cat:dusk',(s,t,u)=>{s.tick(t);s.doors(1);const p=s.B;s.at(p,0,WZ-1.0,0);p.arms([-.4,1.4,.3],[.4,1.4,.3]);p.face(t,{open:.85,smile:.3});const e=E3(u);look([lerp(.3,.1,e),1.5,lerp(WZ-7.5,WZ-6,e)],[0,2.2,WZ],44)});
add(p_(18,3),vo.total,'ext:night',(s,t,u)=>{s.tick(t);s.door(1);const e=E3(clamp(u*1.1));look([lerp(.5,5,e),lerp(1.6,9,e),lerp(16,44,e)],[0,lerp(3,9,e),lerp(8,0,e)],lerp(44,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(KNIGHTS|SWORDS|DEATH|TRAITOR|RAGE|EXILE|ARMOUR|FORTRESS|DOWN|TURBULENT|NOT)$/,GOLD=/^(THOMAS|BECKET|CANTERBURY|ENGLAND|PRIEST|CHURCH|JESUS|SAINT|DOOR|DOORS|PRAYER|ARCHBISHOP|HENRY|VESPERS|GRIM|EDWARD|POPE|BAREFOOT|PENANCE|REMEMBERS|1170)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(10,6,18,.22)');g.addColorStop(1,'rgba(10,6,18,.72)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[OPEN,BURST,FALL,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'ext:cd':1.1,'ext:dawn':1.0,'ext:night':1.3,'cat:dusk':1.45,'cat:night':1.6,'cat:day':1.05,'hall':1.35};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.24;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[BURST,.3],[FALL,.7]]){const fz=t-z;if(fz>0&&fz<1.2){x.fillStyle=`rgba(255,248,240,${a*Math.exp(-fz*3)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE OPEN',-230,124,'#fff','rgba(255,255,255,.5)','8px');ln('DOOR',-90,150,'#ffc93a','rgba(255,200,80,.8)','14px');ln('SAINT THOMAS BECKET',30,54,'#f03048','rgba(255,60,70,.8)','5px');ln('CANTERBURY · 1170',110,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,4).e+.8,P(18,4).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
