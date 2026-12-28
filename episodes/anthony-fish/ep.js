// Saint Anthony of Padua preaches to the fish (Rimini, c. 1223; Little Flowers of Saint Francis, ch. 40): lit 3D cartoon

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
const hood=(p,c)=>{const m=M({map:TX.cloth(c,3,3),side:2});const h=mesh(new T.SphereGeometry(.3,24,14,0,PI*2,0,PI*.62),m,[0,.02,-.04],[-.55,0,0],[1.05,1.05,1.05]);p.hd.add(h);p.g.add(mesh(new T.CylinderGeometry(.22,.4,.5,24,1,true),m,[0,1.36,-.01],[0,0,0],[1,1,.85]));return h};
function tree(seed){const w=M({map:TX.wood('#3a2c24',1)}),g=G(cyl(.12,.2,3.2,w,[0,1.6,0]));for(let i=0;i<7;i++){const a=rnd(seed+i)*PI*2,y=1.6+rnd(seed+i+.5)*1.5,l=.9+rnd(seed+i+.7)*.8;const b=cyl(.03,.06,l,w,[Math.cos(a)*l*.35,y+l*.3,Math.sin(a)*l*.35],[Math.sin(a)*.9,0,-Math.cos(a)*.9]);g.add(b)}return ink(g)}
// ======== Saint Anthony at Rimini: skies, textures, props
SKY.rim={top:'#2e5a96',mid:'#e6b47e',bot:'#ffdca6',cd:'#c88a72',cl:'#ffe2b8',sun:'#ffbf70',sd:[-.55,.2,-.8],cov:.42,brk:.95,speed:.3};
LT.rim={sun:['#ffc890',2.5],hemi:['#c0c8e0','#8a6a44',1.15],fog:['#e8c8a0',.010]};
SKY.dsk={top:'#1e2252',mid:'#c0607a',bot:'#ffa860',cd:'#6a3a5a',cl:'#ff9a7a',sun:'#ff8a40',sd:[-.5,.07,-.85],cov:.5,brk:.9,speed:.2};
LT.dsk={sun:['#ff9a60',1.9],hemi:['#8a78b8','#4a3040',1.15],fog:['#a0607a',.013]};
SKY.tday={top:'#4a82c0',mid:'#a8c8e4',bot:'#f0e8d8',cd:'#c8ccd8',cl:'#ffffff',sun:'#fff4d8',sd:[.45,.8,.55],cov:.35,brk:.6,speed:.4};
LT.tday={sun:['#fff0d8',2.5],hemi:['#bcd4f0','#8a6a48',1.15],fog:['#e0dcd0',.010]};
SKY.eve={top:'#28306a',mid:'#d88a6a',bot:'#ffcc8a',cd:'#8a5a6a',cl:'#ffc8a0',sun:'#ff9a50',sd:[.7,.18,.6],cov:.45,brk:.8,speed:.25};
LT.eve={sun:['#ffa868',2.0],hemi:['#9a90c0','#5a3a30',1.1],fog:['#c08a80',.014]};
SKY.lis={top:'#3a5a96',mid:'#f0b8a0',bot:'#ffe0c0',cd:'#b08aa0',cl:'#ffe0d0',sun:'#ffc898',sd:[.75,.22,-.6],cov:.45,brk:.8,speed:.3};
LT.lis={sun:['#ffd0a8',2.2],hemi:['#c0b8d8','#6a5040',1.1],fog:['#f0d0b8',.008]};
SKY.afr={top:'#3a78c0',mid:'#b8d4e8',bot:'#fff0d0',cd:'#d8d8dc',cl:'#ffffff',sun:'#fff0c8',sd:[.3,.6,-.7],cov:.25,brk:.7,speed:.35};
LT.afr={sun:['#fff0d0',2.7],hemi:['#c0d8f0','#a08050',1.15],fog:['#f0e4cc',.007]};
SKY.storm={top:'#080c16',mid:'#1a2230',bot:'#2a3440',cd:'#121822',cl:'#3e4a5a',sun:'#8a9ab0',sd:[.3,.5,-.8],cov:1,brk:0,speed:2.2};
LT.storm={sun:['#8aa0c8',.8],hemi:['#4a5a74','#0e1216',1.0],fog:['#1a222c',.035]};
SKY.sic={top:'#40508a',mid:'#f0a890',bot:'#ffd8a8',cd:'#a07890',cl:'#ffd0b8',sun:'#ffb880',sd:[-.3,.18,-.95],cov:.4,brk:.9,speed:.25};
LT.sic={sun:['#ffc090',2.2],hemi:['#b8b0d8','#6a4a40',1.1],fog:['#e8c0a8',.009]};
const TON=(p,skin)=>p.hd.add(sph(.115,M({color:skin}),[0,.236,-.03],[1,.22,1]));
const sandT=(rx=10,ry=10)=>tex(512,512,(x,w,h)=>{x.fillStyle='#dcbc8a';x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,210,.18)','rgba(150,110,60,.12)']);for(let i=0;i<40;i++){x.strokeStyle='rgba(140,100,60,.16)';x.lineWidth=3;x.beginPath();const y=i*13+rnd(i)*6;x.moveTo(0,y);for(let k=0;k<=16;k++)x.lineTo(k*32,y+5*Math.sin(k*.9+i));x.stroke()}for(let i=0;i<1500;i++){x.fillStyle=rnd(i)>.5?'rgba(90,60,30,.35)':'rgba(255,250,235,.5)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}},rx,ry);
const brickT=(c='#b8613a',rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle='#d8c8a8';x.fillRect(0,0,w,h);for(let r=0;r<32;r++){let a=-(r%2)*16;while(a<w){x.fillStyle=c;x.globalAlpha=.7+rnd(r*31+a)*.3;x.fillRect(a+1,r*16+1,30,14);a+=32}}x.globalAlpha=1;blotP(x,w,h,['rgba(255,230,190,.08)','rgba(60,30,10,.08)'])},rx,ry);
const plasterT=(c,rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,245,220,.15)','rgba(90,60,30,.1)']);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,h-20,w,20)},rx,ry);
const habitT=c=>TX.cloth(c,6,6,(x,w,h)=>{x.fillStyle='rgba(0,0,0,.13)';for(let i=0;i<8;i++)x.fillRect(i*32+rnd(i)*10,0,6,h)});
const archShape=(w,H,spring,r)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,H);s.lineTo(w/2,H);s.lineTo(w/2,0);s.lineTo(r,0);s.lineTo(r,spring);s.absarc(0,spring,r,0,PI,false);s.lineTo(-r,0);s.closePath();return s};
const roofP=(w,h,d,m)=>{const s=new T.Shape([[-w/2,0],[w/2,0],[0,h]].map(p=>new T.Vector2(...p)));return mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m,[0,0,-d/2])};
const pyr=(w,h,m)=>mesh(new T.ConeGeometry(w*.71,h,4,1),m,[0,h/2,0],[0,PI/4,0]);
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
// ======== people
function friar(o={}){const sk=o.skin||'#e2b08c',rc=o.robe||'#6a4a2e';const p=person({robeMap:habitT(rc),skin:sk,hair:o.hair||'#2a1a10',beard:o.beard||0,beardC:o.hair,brow:o.brow||'#2a1a10',iris:o.iris||'#3a2414',seed:o.seed||.4,wide:o.wide||1,belt:'#e8dcc0',beltW:.028,nose:o.nose});
 if(o.hood)p.hood=hood(p,rc);else{TON(p,sk);const cm=M({map:habitT(rc)});p.g.add(mesh(new T.TorusGeometry(.2,.075,10,24),cm,[0,1.47,-.04],[PI/2+.2,0,0],[1.2,1,1.25]),sph(.21,cm,[0,1.36,-.19],[1,1.15,.5]))}
 const cm=M({color:'#e8dcc0'});const cord=G(cyl(.016,.016,.62,cm,[0,-.31,0]));[.17,.32,.47].forEach(y=>cord.add(sph(.032,cm,[0,-y,0])));cord.position.set(.13,.93,.2);cord.rotation.x=.14;p.g.add(cord);
 p.halo=mesh(new T.TorusGeometry(.34,.022,10,48),goldM,[0,.04,-.16],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);
 feetOf(p,'#7a5230',sk);p.re=()=>{reset(p);p.halo.visible=false;p.barefoot(false)};return p}
const anthony=()=>friar({robe:'#5e4128',skin:'#e6b48e',hair:'#3a2414',brow:'#2a1810',seed:.37,iris:'#3a2a1a',nose:'#d09070'});
const FR=[['#6a4a2e','#e4b08c','#2a1a10',0,0],['#5a4a3a','#d8a47e','#7a6a5a',3,1],['#6e5236','#f0c4a4','#5a3a20',0,0],['#4e3e30','#c89474','#1a1410',1,0],['#64503a','#e8b898','#aaa49a',3,0],['#5a3e28','#dcae8a','#3a2a1a',0,1]];
const friarN=i=>{const[r,s,h,b,hd]=FR[i];return friar({robe:r,skin:s,hair:h,beard:b,hood:hd,seed:.2+i*.23,brow:h=='#aaa49a'?'#8a847a':'#1a1210'})};
const TF=[['#a83a2a','#e8b896','#2a1a10',1],['#2e5a8a','#d8a47e','#5a3a20',0],['#d8a030','#f0c4a4','#1a1410',3],['#4a6a3a','#c89474','#3a2a1a',2],['#7a3a6a','#e4b08c','#8a6a4a',3],['#3a6a6a','#dcae8a','#1a1410',0],['#8a5a2a','#e0b090','#aaa49a',2],['#b04a5a','#e8b898','#4a3020',3]];
function towner(i){const[c,sk,h,k]=TF[i];const p=person({robe:c,skin:sk,hair:h,beard:k==2?3:k==1?1:0,beardC:h,seed:.13+i*.29,wide:k==1?1.24:1,belt:k==3?0:'#3a2416',iris:'#2a1a10',brow:h=='#aaa49a'?'#8a847a':'#1a1210'});
 if(k==1){const cm=M({color:'#c8282a'});const cap=G(cyl(.25,.26,.12,cm,[0,0,0]),sph(.25,cm,[0,.06,-.03],[1,.55,1.05]));cap.position.set(0,.2,-.02);cap.rotation.x=-.15;p.hd.add(cap)}
 if(k==3){const sc=['#f0e8d4','#e8d8a8','#f4ecdc'][i%3];p.hood=hood(p,sc);p.g.add(mesh(new T.CylinderGeometry(.3,.44,.7,24,1,true),M({map:TX.cloth(sc,3,2),side:2}),[0,.62,.03],[0,0,0],[1,1,.86]))}
 if(k==0)p.hd.add(cyl(.2,.25,.13,M({color:i%2?'#3a2a20':'#2a3a5a'}),[0,.24,-.02],[-.12,0,0]));
 feetOf(p,'#4a2a1a',sk);p.re=()=>reset(p);return p}
const cross_=p=>p.arms([.13,1.12,.3],[-.13,1.07,.32]);
const laugh=(p,t)=>{p.face(t,{open:.55,smile:1,mouth:.35+.2*Math.abs(Math.sin(t*15))});p.g.position.y+=.015*Math.abs(Math.sin(t*15));p.hd.rotation.x=-.15+.06*Math.sin(t*15)};
// ======== water
const wave=(x,z,t,ch=1)=>ch*(.05*Math.sin(x*.6+t*1.3+z*.4)+.035*Math.sin(x*1.7-z*1.1+t*2.1)+.022*Math.sin(z*2.3+t*2.7+x*.3)+.1*Math.sin(z*.33+t*1.1)*clamp(-z/30,0,1));
function sea(o={}){const sz=o.sz||90,seg=o.seg||120;const g=new T.PlaneGeometry(sz,sz,seg,seg);g.rotateX(-PI/2);g.translate(o.x||0,0,o.z==null?-sz/2:o.z);const m=new T.MeshStandardMaterial({color:o.col||'#1d6080',roughness:.13,metalness:.35,transparent:true,opacity:o.op||.84});const w=new T.Mesh(g,m);w.receiveShadow=true;w.renderOrder=2;const p=g.attributes.position,X=[],Z=[];for(let i=0;i<p.count;i++){X.push(p.getX(i));Z.push(p.getZ(i))}
 w.tick=(t,ch=1,f)=>{for(let i=0;i<p.count;i++)p.setY(i,wave(X[i],Z[i],t,ch)+(f?f(X[i],Z[i],t):0));p.needsUpdate=true;g.computeVertexNormals()};w.tick(0);return w}
// ======== the fish (instanced)
const INKI=new T.ShaderMaterial({side:T.BackSide,vertexShader:`void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*mat3(instanceMatrix)*normal);p.xyz+=n*.0065;gl_Position=projectionMatrix*p;}`,fragmentShader:`void main(){gl_FragColor=vec4(.018,.012,.014,1.);}`});
const FK=[{back:'#3a5a8a',belly:'#f4f8fc',side:'#b8d0e4',str:'#4a6aa0',s:.36},{back:'#b84a34',belly:'#fff2dc',side:'#f4a868',str:'#e05030',s:.62},{back:'#283246',belly:'#e4eaf0',side:'#70809a',str:'#f0c040',s:1.15}];
const fishTex=k=>tex(256,128,(x,w,h)=>{const q=x.createLinearGradient(0,0,w,0);q.addColorStop(0,k.side);q.addColorStop(.25,k.belly);q.addColorStop(.5,k.side);q.addColorStop(.62,k.back);q.addColorStop(.88,k.back);q.addColorStop(1,k.side);x.fillStyle=q;x.fillRect(0,0,w,h);
 x.globalAlpha=.55;x.fillStyle=k.str;for(const u of[.5,0])x.fillRect(u*w-3,h*.3,7,h*.6);x.globalAlpha=.25;x.fillStyle='#fff';for(let i=0;i<220;i++){const a=rnd(i)*w,b=h*.3+rnd(i+.4)*h*.65;x.beginPath();x.arc(a,b,2.4,0,PI);x.fill()}x.globalAlpha=.5;x.strokeStyle='#1a1416';x.lineWidth=2.5;for(const u of[.1,.4])x.beginPath(),x.arc(u*w,h*.18,14,.4,PI-.4),x.stroke();x.globalAlpha=1});
const bake=(geo,p,r=[0,0,0],s=[1,1,1])=>geo.applyMatrix4(new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),V(...s)));
function school(list){const g=G();g.list=list;const n=list.length,parts=[],ids=k=>list.map((f,i)=>i).filter(i=>k==null||list[i].k==k);
 const mk=(geo,mat,sel,ln,dyn)=>{const im=new T.InstancedMesh(geo,mat,sel.length);im.frustumCulled=false;im.castShadow=false;im.receiveShadow=true;im.sel=sel;im.dyn=dyn;g.add(im);parts.push(im);if(ln){const k=new T.InstancedMesh(geo,INKI,sel.length);k.frustumCulled=false;k.sel=sel;k.dyn=dyn;g.add(k);parts.push(k)}if(mat.userData.tint)sel.forEach((fi,j)=>{const c=list[fi].c;if(c&&im.setColorAt)im.setColorAt(j,new T.Color(c))});return im};
 const body=new T.SphereGeometry(.5,30,20);bake(body,[0,0,0],[0,0,0],[.42,1,.62]);
 FK.forEach((k,i)=>{list.forEach(f=>{if(f.k==i)f.c=k.back});mk(body,M({map:fishTex(k),roughness:.45}),ids(i),1)});
 const fin=new T.ConeGeometry(.07,.28,4);bake(fin,[0,0,-.33],[-PI/2-.5,0,0],[.25,1,1]);
 const pL=new T.ConeGeometry(.06,.2,4);bake(pL,[.22,-.02,.1],[0,0,-PI/2-.4],[1,1,.25]);const pR=pL.clone();bake(pR,[0,0,0],[0,0,0],[-1,1,1]);
 const tail=new T.ConeGeometry(.17,.3,4);bake(tail,[0,-.6,0],[0,0,0],[1,1,.18]);
 const finM=M({color:'#ffffff',roughness:.5});finM.userData.tint=1;[fin,pL,pR,tail].forEach((q,i)=>mk(q,finM,ids(),i==0||i==3));
 const ew=new T.SphereGeometry(.105,20,14),pp=new T.SphereGeometry(.052,16,12),hi=new T.SphereGeometry(.018,8,6);
 for(const sd of[-1,1]){mk(bake(ew.clone(),[sd*.1,.3,.17],[0,0,0],[1,1,.7]),M({color:'#fbf8ee',roughness:.3}),ids(),1);mk(bake(pp.clone(),[sd*.098,.305,.228],[0,0,0],[1,1,.5]),new T.MeshBasicMaterial({color:'#101418'}),ids());mk(bake(hi.clone(),[sd*.083,.33,.252]),new T.MeshBasicMaterial({color:'#ffffff'}),ids())}
 const mo=new T.SphereGeometry(.075,16,12);mk(mo,new T.MeshBasicMaterial({color:'#3a0c12'}),ids(),0,1);const lip=new T.TorusGeometry(.068,.02,8,20);mk(lip,M({color:'#e88a80',roughness:.4}),ids(),0,2);
 // foam rings and spray
 const ring=new T.RingGeometry(.3,.5,28);ring.rotateX(-PI/2);const rm=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.42,depthWrite:false,fog:true});const rim=new T.InstancedMesh(ring,rm,n);rim.frustumCulled=false;rim.renderOrder=3;g.add(rim);
 const sp=points(n*4,'#ffffff',.06,soft('rgba(255,255,255,1)'));sp.material.opacity=.9;g.add(sp);
 const F=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(0,0,0,'YXZ'),Pv=V(),Sv=V(),Lm=new T.Matrix4(),Z0=new T.Matrix4().makeScale(0,0,0),tmp=new T.Matrix4();
 g.update=(t,fn,wf)=>{const st=list.map((f,i)=>fn(f,i));const Fm=list.map((f,i)=>{const s=st[i];if(!s||s.rise<=0.001)return null;const sc=f.s*(s.sc||1);const wy=wf(f.x,f.z,t);Pv.set(f.x+(s.dx||0),wy+lerp(-1.05*sc,-.04*sc,s.rise)+(s.dy||0),f.z+(s.dz||0));E.set(s.pitch,s.yaw,s.roll||0,'YXZ');Q.setFromEuler(E);Sv.setScalar(sc);return new T.Matrix4().compose(Pv.clone(),Q.clone(),Sv.clone())});
  for(const im of parts){im.sel.forEach((fi,j)=>{const m=Fm[fi];if(!m){im.setMatrixAt(j,Z0);return}if(im.dyn==1){const o=st[fi].open||0;Lm.compose(V(0,.41,.15),new T.Quaternion(),V(lerp(.6,1.2,o),lerp(.22,1.05,o),.45));im.setMatrixAt(j,tmp.multiplyMatrices(m,Lm))}else if(im.dyn==2){const o=st[fi].open||0;Lm.compose(V(0,.41,.155),new T.Quaternion(),V(lerp(.7,1.2,o),lerp(.32,1.05,o),1));im.setMatrixAt(j,tmp.multiplyMatrices(m,Lm))}else im.setMatrixAt(j,m)});im.instanceMatrix.needsUpdate=true}
  list.forEach((f,i)=>{const s=st[i],m=Fm[i];if(!m||s.rise<.25||(s.dy||0)>.3*f.s){rim.setMatrixAt(i,Z0);return}const k=f.s*(1.1+.12*Math.sin(t*3+i))*clamp((s.rise-.25)/.4);Lm.compose(V(f.x,wf(f.x,f.z,t)+.01,f.z),new T.Quaternion(),V(k,1,k));rim.setMatrixAt(i,Lm)});rim.instanceMatrix.needsUpdate=true;
  const P_=sp.p;list.forEach((f,i)=>{const s=st[i];const a=s&&s.spl!=null?s.spl:-1;for(let k=0;k<4;k++){const q=(i*4+k)*3;if(a<0||a>1){P_[q]=0;P_[q+1]=-50;P_[q+2]=0;continue}const an=rnd(i*7+k)*PI*2,v=(.6+rnd(i+k*.3)*.8)*f.s*2.2,u=a*.7;P_[q]=f.x+Math.cos(an)*u*v*.6;P_[q+1]=wf(f.x,f.z,t)+u*v*2.2-4.9*u*u;P_[q+2]=f.z+Math.sin(an)*u*v*.6}});sp.geo.attributes.position.needsUpdate=true;sp.material.size=.07};
 return g}
// rows: smallest near the shore, the greatest out in the deep; rows bend round the preacher
const AX=0,AZ=1.05;
function rows(){const L_=[];const row=(k,z,dx,w,r,s0)=>{for(let x=-w/2;x<=w/2+1e-6;x+=dx){const xx=x+(r%2)*dx*.5;L_.push({k,x:xx,z:z+.018*xx*xx+(rnd(L_.length)-.5)*.12,s:FK[k].s*(s0||1)*(.92+rnd(L_.length+.5)*.16),row:r,ph:rnd(L_.length+.3)*6})}};
 row(0,-1.3,.52,8.4,0);row(0,-2.05,.52,9.4,1);row(0,-2.8,.55,10.4,2);row(1,-4.0,.95,13,3);row(1,-5.3,.98,14.5,4);row(1,-6.6,1.0,16,5);row(2,-9.0,1.9,20,6);row(2,-11.6,2.1,24,7,1.15);
 L_.forEach(f=>f.yaw=ryTo(f.x,f.z,AX,AZ));return L_}
// ======== boats
function hull(len=5,wd=1.6,col='#6a4428'){const sh=new T.Shape();sh.moveTo(-len*.52,.9);sh.quadraticCurveTo(-len*.48,-.1,-len*.24,-.35);sh.lineTo(len*.28,-.35);sh.quadraticCurveTo(len*.52,-.1,len*.6,1.1);sh.lineTo(-len*.52,.9);const g=G(mesh(new T.ExtrudeGeometry(sh,{depth:wd,bevelEnabled:true,bevelThickness:.25,bevelSize:.12,bevelSegments:3}),M({map:TX.wood(col,6,1,1)}),[0,0,-wd/2]));g.add(box(len*.98,.07,wd+.2,M({map:TX.wood('#8a6440',8,2,1)}),[.05,.8,0]));g.add(box(len*1.05,.1,.06,M({color:'#2a4a6a'}),[.05,.55,wd/2+.26]),box(len*1.05,.1,.06,M({color:'#2a4a6a'}),[.05,.55,-wd/2-.26]));return g}
function ship(){const g=G(hull(5.2,1.6));const mw=M({map:TX.wood('#4a3020',1)});g.add(cyl(.07,.09,5,mw,[.2,3.2,0]),cyl(.045,.045,3.6,mw,[.35,5.2,0],[PI/2,0,0]));
 const sg=new T.PlaneGeometry(3.4,3.4,12,12),p=sg.attributes.position;for(let i=0;i<p.count;i++){const z=p.getX(i),y=p.getY(i);p.setXYZ(i,.55*(1-(z/1.7)**2)*(1-((y+1.7)/3.4-.5)**2*1.2),y,z)}sg.computeVertexNormals();
 const sail=mesh(sg,M({map:TX.cloth('#efe4c8',2,2,(x,w,h)=>{x.fillStyle='#b0242a';x.fillRect(w*.42,h*.15,w*.16,h*.7);x.fillRect(w*.2,h*.38,w*.6,h*.16)}),side:2}),[.4,3.45,0]);g.add(sail);g.sail=sail;
 for(const sd of[-1,1])g.add(span(cyl(.008,.008,1,M({color:'#2a2018'})),V(.2,5.6,0),V(2.5,.95,sd*.9)),span(cyl(.008,.008,1,M({color:'#2a2018'})),V(.2,5.6,0),V(-2.4,.95,sd*.9)));
 g.add(box(.9,.6,1.0,M({map:TX.wood('#7a5434',3)}),[-1.8,1.1,0]));return ink(g)}
// ======== the Rimini shore: sea, sand, the river mouth, the Roman bridge, the town
const riverX=z=>-9+.7*Math.sin(z*.12);
const sandY=(x,z)=>{let y=z<0?z*.13:Math.min(z*.09,.95+.015*z)+.04*Math.sin(x*.7+z*.4)*clamp(z/3);const d=Math.abs(x-riverX(z));if(z>-2)y=Math.min(y,lerp(-.4,y,ss(1.1,2.3,d)));return y};
S.shore=(mode='rim')=>{const s=new T.Scene();light(s,mode,15);const dusk=mode=='dsk';s.sun.target.position.set(0,0,-2);
 const sg=new T.PlaneGeometry(110,70,150,100);sg.rotateX(-PI/2);sg.translate(0,0,27);const sp=sg.attributes.position;for(let i=0;i<sp.count;i++)sp.setY(i,sandY(sp.getX(i),sp.getZ(i)));sg.computeVertexNormals();s.add(mesh(sg,M({map:sandT(40,26)}),[0,0,0],[0,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(200,140),M({color:'#2a4a4a'}),[0,-2.4,-60],[-PI/2,0,0],1,{c:0}));
 s.w=sea({sz:120,seg:140,z:-58,col:dusk?'#2a4a72':'#1d6a84'});s.add(s.w);
 // the river, the Marecchia, running down to the sea
 const rg=new T.PlaneGeometry(2.9,48,4,80);rg.rotateX(-PI/2);rg.translate(0,0,22);const rp=rg.attributes.position;for(let i=0;i<rp.count;i++)rp.setX(i,rp.getX(i)+riverX(rp.getZ(i)));const rv=mesh(rg,new T.MeshStandardMaterial({color:dusk?'#3a5a80':'#2a7088',roughness:.15,metalness:.3,transparent:true,opacity:.85}),[0,-.06,0],[0,0,0],1,{c:0});rv.renderOrder=2;s.add(rv);
 // foam along the shore line
 s.foam=mesh(new T.PlaneGeometry(60,.5,60,1),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,depthWrite:false}),[0,.04,-.05],[-PI/2,0,0],1,{c:0,r:0});s.foam.renderOrder=3;s.add(s.foam);
 // the rock he preaches from
 const rk=new T.IcosahedronGeometry(.9,2),rq=rk.attributes.position;for(let i=0;i<rq.count;i++){const v=V(rq.getX(i),rq.getY(i),rq.getZ(i));v.multiplyScalar(1+.12*Math.sin(v.x*5+v.z*3)+.06*Math.sin(v.y*9));rq.setXYZ(i,v.x,v.y,v.z)}rk.computeVertexNormals();const rock=mesh(rk,M({map:stoneT('#9a9488',1,1,'#6a6458'),roughness:.95}),[AX,sandY(AX,AZ)-.02,AZ],[0,.3,0],[1.35,.45,1.05]);s.add(ink(G(rock)));s.AY=sandY(AX,AZ)-.02+.43;
 for(let i=0;i<9;i++){const x=-6+rnd(i)*13,z=.2+rnd(i+.4)*2.5;if(Math.abs(x)<1.8)continue;s.add(ink(G(mesh(new T.IcosahedronGeometry(.3+rnd(i+.7)*.3,1),M({color:'#8a8478'}),[x,sandY(x,z),z],[rnd(i)*3,rnd(i+1)*3,0],[1,.55,1]))))}
 // Roman bridge (Ponte di Tiberio) across the river
 const stn=M({map:stoneT('#d8cdb4',3,1,'#8a8068')});const bz=17,bx=riverX(bz),by=sandY(bx+3,bz);const br=G();for(let i=-2;i<=3;i++)br.add(box(.5,1.7,2.3,stn,[(i-.5)*1.6,-.1,0]));for(let i=-2;i<=2;i++)br.add(mesh(new T.CylinderGeometry(.55,.55,2.3,20,1,false,PI/2,PI),stn,[i*1.6,.3,0],[PI/2,0,0]));br.add(box(8.4,.18,2.4,stn,[0,.75,0]),box(8.4,.35,.15,stn,[0,1.0,1.12]),box(8.4,.35,.15,stn,[0,1.0,-1.12]));br.position.set(bx,by,bz);s.add(ink(br));s.BR=[bx,by+.84,bz];
 // the town of Rimini on the rise behind: walls, houses, a church and a bell tower
 const bm=M({map:brickT('#b8613a',8,1)}),tm=M({map:tileT(3,2)}),PC=['#e0b060','#d89070','#e8d8b8','#c87a50','#e8c890','#d8a888'];
 const tz=22,ty=sandY(0,tz);s.add(box(60,3.2,.8,bm,[0,ty+1.4,tz],[0,0,0],{c:0}));for(let i=-14;i<=14;i++)s.add(box(.7,.6,.85,bm,[i*2,ty+3.3,tz]));
 const warm=new T.MeshBasicMaterial({color:'#ffb868'}),dark=new T.MeshBasicMaterial({color:'#2a2018'});
 for(let i=0;i<26;i++){const x=-24+i*1.9+(rnd(i)-.5),z=tz+1.6+rnd(i+.3)*7,w=1.8+rnd(i+.5)*1.2,h=2.6+rnd(i+.7)*2.4,yy=sandY(x,z);const hs=G(box(w,h,2.4,M({map:plasterT(PC[i%6])}),[0,h/2,0]));const r=roofP(w+.3,.9,2.7,tm);r.position.y=h;hs.add(r);hs.add(mesh(new T.PlaneGeometry(.4,.55),dusk&&rnd(i+.2)>.4?warm:dark,[0,h*.7,1.21],[0,0,0],1,{c:0,r:0}));hs.position.set(x,yy,z);hs.rotation.y=PI+(rnd(i)-.5)*.1;s.add(ink(hs))}
 const ch=G(box(4,5,7,bm,[0,2.5,0]));const cr=roofP(4.5,1.8,7.4,tm);cr.position.y=5;ch.add(cr);ch.add(box(2,10,2,bm,[2.6,5,2]));const cp=pyr(2.2,2.6,tm);cp.position.set(2.6,10,2);ch.add(cp);ch.add(mesh(new T.CircleGeometry(.6,24),dark,[0,4,3.51],[0,0,0],1,{c:0,r:0}));ch.position.set(4,sandY(4,tz+4),tz+4);ch.rotation.y=PI;s.add(ink(ch));
 for(let i=0;i<8;i++){const x=(rnd(i)-.5)*40,z=tz+9+rnd(i+.5)*6;const t=tree(i*3+2);t.position.set(x,sandY(x,z),z);t.scale.setScalar(1.3);s.add(t)}
 s.add(K.mountains(70,9,dusk?'#5a4060':'#8a8aa0',3,300).rotateY(PI));
 // fishing boats pulled up on the sand, nets drying on poles
 [[5.2,4.2,.5,'#7a3a2a'],[8,6.2,-.2,'#3a5a7a']].forEach(([x,z,r,c])=>{const b=hull(3,1.1,c);b.scale.setScalar(.7);b.position.set(x,sandY(x,z)+.2,z);b.rotation.set(0,r,.12);s.add(ink(b))});
 for(let i=0;i<3;i++){const x=10.5+i*1.4,z=3.5+i*.4;s.add(ink(G(cyl(.04,.04,1.8,M({map:TX.wood('#5a4030',1)}),[x,sandY(x,z)+.9,z]))));}s.add(mesh(new T.PlaneGeometry(2.8,1.2,8,4),M({color:'#7a6a4a',map:tex(64,64,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=2;for(let i=0;i<w;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i+8,h);x.moveTo(i+8,0);x.lineTo(i,h);x.stroke()}},6,3),alphaTest:.5,side:2}),[11.9,sandY(11.9,3.9)+1.1,3.9],[0,-.28,0],1,{c:0}));
 // gulls
 s.gulls=[0,1,2,3,4].map(i=>{const m=M({color:'#f4f4f0'}),gg=G(box(.25,.05,.08,m,[0,0,0]));const wg=[-1,1].map(sd=>{const w=G(box(.35,.015,.12,m,[sd*.18,0,0]));gg.add(w);return w});gg.wg=wg;s.add(ink(gg));return gg});
 // the cast
 s.A=anthony();s.tw=[0,1,2,3,4,5,6,7].map(towner);s.fr=[0,3].map(friarN);[s.A,...s.tw,...s.fr].forEach(p=>s.add(p.g));
 s.fish=school(rows());s.fl.intensity=1.1;s.add(s.fish);s.wf=(x,z,t)=>wave(x,z,t,s.ch||1)+(s.cf?s.cf(x,z,t):0);
 s.bub=points(260,'#ffffff',.07,soft('rgba(255,255,255,1)'));s.bub.material.opacity=.85;s.add(s.bub);
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.ch=o.ch||1;s.cf=o.churn?(x,z,tt)=>o.churn*.07*Math.sin(x*4.3+tt*8)*Math.sin(z*3.7-tt*6.5)*clamp((-z-.3)/1.5)*clamp((z+8)/2):null;s.w.tick(t,s.ch,s.cf);
  s.foam.material.opacity=.32+.2*Math.sin(t*1.6);s.foam.position.z=-.25+.18*Math.sin(t*1.6);
  s.gulls.forEach((q,i)=>{const a=t*.25+i*1.3;q.position.set(Math.sin(a)*(9+i*2)-2,6+i*.8+.4*Math.sin(t+i),-6+Math.cos(a)*5);q.rotation.y=a+PI/2;q.wg.forEach((w,j)=>w.rotation.z=(j?1:-1)*.5*Math.sin(t*7+i))});
  const P_=s.bub.p,ck=o.churn||0;for(let i=0;i<260;i++){if(ck<.05){P_[i*3+1]=-50;continue}const x=-6+rnd(i)*12,z=-1-rnd(i+.4)*6,f=((t*.8+rnd(i+.7))%1);P_.set([x+.1*Math.sin(t*3+i),wave(x,z,t)+.02+f*.05,z],i*3)}s.bub.geo.attributes.position.needsUpdate=true;s.bub.material.opacity=.8*ck;
  s.fish.update(t,o.fish||(()=>null),s.wf)};
 s.reset=()=>{[s.A,...s.tw,...s.fr].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== the town square (Rimini, and Forlì at evening)
S.town=(mode='day')=>{const s=new T.Scene();const eve=mode=='eve';light(s,eve?'eve':'tday',15);
 s.add(mesh(new T.PlaneGeometry(70,70),M({map:paveT(18,18),color:'#d0c0a8'}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const tm=M({map:tileT(3,2)}),PC=['#e0b060','#d89070','#e8d8b8','#c87a50','#e8c890','#d8a888'],stn=M({map:stoneT('#d8ccb0',1,1,'#8a7a60')});s.doors=[];
 const house=(x,z,ry,w,h,i,door=1)=>{const g=G();g.add(box(w,h,4,M({map:plasterT(PC[i%6])}),[0,h/2,-2]));const r=roofP(w+.5,1.3,4.6,tm);r.position.set(0,h,-2);g.add(r);g.add(box(w+.6,.18,.5,M({map:TX.wood('#4a2c1a',3)}),[0,h-.05,.15]));
  const nw=Math.max(1,Math.floor(w/1.6));for(let k=0;k<nw;k++){const wx=(k-(nw-1)/2)*1.5;g.add(mesh(new T.PlaneGeometry(.55,.8),new T.MeshBasicMaterial({color:eve&&rnd(i*5+k)>.3?'#ffb860':'#2a2218'}),[wx,h-1.25,.011],[0,0,0],1,{c:0,r:0}));for(const sd of[-1,1])g.add(box(.3,.85,.04,M({color:['#3a6a4a','#3a5a7a','#7a3a2a'][i%3]}),[wx+sd*.45,h-1.25,.03]))}
  if(door){const dx=w>3?-.7:0;g.add(mesh(new T.PlaneGeometry(.95,1.8),new T.MeshBasicMaterial({color:eve?'#3a2010':'#120c08'}),[dx,.9,.012],[0,0,0],1,{c:0,r:0}));const dg=G(box(.95,1.8,.07,M({map:TX.wood(['#5a3420','#3a4a5a','#6a2a1a'][i%3],4)}),[.475,.9,0]));for(const y of[.4,1.4])dg.add(box(.9,.05,.03,M({color:'#1a1614',metalness:.6}),[.475,y,.05]));dg.position.set(dx-.475,0,.05);g.add(dg);s.doors.push(dg);g.add(box(1.2,.14,.14,stn,[dx,1.87,.07]),box(.12,1.85,.12,stn,[dx-.54,.92,.07]),box(.12,1.85,.12,stn,[dx+.54,.92,.07]))}
  g.position.set(x,0,z);g.rotation.y=ry;s.add(ink(g));return g};
 house(-7.6,-7,0,4.6,5.2,0);house(7.6,-7,0,4.6,4.6,1);
 [-3.2,1.4,6].forEach((z,i)=>{house(-7,z,PI/2,4.2,4.4+i*.4,i+2);house(7,z,-PI/2,4.2,5-i*.3,i+3)});
 // the church: brick front, round portal, rose window, steps, bell tower
 const bm=M({map:brickT('#b8613a',3,4)}),ch=G(box(7,8,6,bm,[0,4,-3]));const gb=roofP(7.6,2.6,.6,bm);gb.position.set(0,8,-.1);ch.add(gb);
 const ps=new T.Shape();ps.moveTo(-.95,0);ps.lineTo(-.95,2.1);ps.absarc(0,2.1,.95,PI,0,true);ps.lineTo(.95,0);ps.closePath();ch.add(mesh(new T.ShapeGeometry(ps),new T.MeshBasicMaterial({color:eve?'#ffb060':'#140e0a'}),[0,.45,.02],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(1.1,.14,8,30,PI),stn,[0,2.55,.06]),box(.22,2.1,.2,stn,[-1.1,1.5,.06]),box(.22,2.1,.2,stn,[1.1,1.5,.06]));
 ch.add(mesh(new T.CircleGeometry(.9,36),new T.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#1a2a5a';x.fillRect(0,0,w,h);for(let k=0;k<10;k++){const a=k/10*PI*2;x.fillStyle=k%2?'#b0303a':'#e0a838';x.beginPath();x.moveTo(128,128);x.arc(128,128,124,a,a+PI/5);x.fill()}x.strokeStyle='#e8dcc0';x.lineWidth=8;for(let k=0;k<10;k++){const a=k/10*PI*2;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(a)*128,128+Math.sin(a)*128);x.stroke()}x.beginPath();x.arc(128,128,30,0,7);x.fillStyle='#e8dcc0';x.fill()}),color:new T.Color(eve?1.1:.8,eve?1.0:.8,eve?.9:.85)}),[0,5.6,.03],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(.95,.1,8,36),stn,[0,5.6,.05]));
 [[6,.15,1.6,.8],[5,.15,1.1,.55],[4,.15,.6,.3]].forEach(([w,h,d,z],i)=>ch.add(box(w,h,d,stn,[0,.075+i*.15,z])));
 ch.add(box(2.2,13,2.2,bm,[4.8,6.5,-3.5]));const cp=pyr(2.4,2.6,tm);cp.position.set(4.8,13,-3.5);ch.add(cp);ch.add(mesh(new T.PlaneGeometry(.7,1.2),new T.MeshBasicMaterial({color:'#140e0a'}),[4.8,10.8,-2.39],[0,0,0],1,{c:0,r:0}));
 ch.position.set(0,0,-7);s.add(ink(ch));
 // the well
 s.add(ink(G(cyl(.75,.8,.8,M({map:brickT('#a8583a',2,1)}),[3,.4,1.6]),cyl(.78,.78,.08,stn,[3,.82,1.6]),box(.1,1.8,.1,M({map:TX.wood('#4a3020',1)}),[2.3,1.2,1.6]),box(.1,1.8,.1,M({map:TX.wood('#4a3020',1)}),[3.7,1.2,1.6]),box(1.6,.1,.1,M({map:TX.wood('#4a3020',1)}),[3,2.1,1.6]))));
 // market awning and baskets
 s.add(ink(G(box(2.4,.05,1.4,M({map:TX.cloth('#c84a3a',3,1,(x,w,h)=>{x.fillStyle='#f0e4c8';for(let i=0;i<8;i++)x.fillRect(i*32,0,16,h)})}),[-4.4,2.1,3.2],[.25,0,0]),box(.08,2.2,.08,M({color:'#4a3020'}),[-5.5,1.05,3.8]),box(.08,2.2,.08,M({color:'#4a3020'}),[-3.3,1.05,3.8]),box(2.2,.8,.8,M({map:TX.wood('#6a4428',3)}),[-4.4,.4,3.4]),sph(.25,M({color:'#e88a30'}),[-4.9,.95,3.4]),sph(.22,M({color:'#8aa040'}),[-4.4,.92,3.3]),sph(.24,M({color:'#c83a3a'}),[-3.9,.94,3.4]))));
 s.A=anthony();s.tw=[0,1,2,3,4,5,6,7].map(towner);s.fr=[0,1,2,3,4,5].map(friarN);[s.A,...s.tw,...s.fr].forEach(p=>s.add(p.g));
 s.ray=rays(8,V(.7,.6,.5),V(0,0,-5),20,'255,220,160',6);s.add(s.ray);
 s.dust=points(160,'#fff2d8',.035,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.4;s.add(s.dust);
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.ray.set(o.ray||0,t);const p=s.dust.p;for(let i=0;i<160;i++){p[i*3]=-4+rnd(i)*8+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*4+t*.05*(rnd(i+.7)-.4))%4+4)%4;p[i*3+2]=-6+rnd(i+.8)*10}s.dust.geo.attributes.position.needsUpdate=true};
 s.shut=(i,k)=>{s.doors[i].rotation.y=lerp(-1.9,0,k)};
 s.reset=()=>{[s.A,...s.tw,...s.fr].forEach(p=>{p.re();p.g.visible=false});s.doors.forEach(d=>d.rotation.y=eve?0:-1.9)};return s};
// ======== at sea: Lisbon, the African coast, the storm, Sicily
S.sea=(mode='lis')=>{const s=new T.Scene();light(s,mode,10);const storm=mode=='storm';
 s.w=sea({sz:140,seg:150,z:0,col:storm?'#1a3040':mode=='afr'?'#1a78a0':'#2a6a90',op:.95});s.add(s.w);
 const cB=c=>new T.MeshBasicMaterial({color:c,fog:false});
 if(mode=='lis'){s.add(K.mountains(-62,9,'#8a8070',5,260),K.mountains(-58,5,'#9a8a70',9,260));const wm=M({color:'#f0e8dc'}),rm=M({color:'#c06a40'});for(let i=0;i<90;i++){const x=-30+rnd(i)*50,z=-52+rnd(i+.3)*5,y=1+(1-Math.abs(x+5)/30)*5*rnd(i+.6)+.5;const g=G(box(1.2,1.1,1,wm,[0,0,0]),box(1.3,.25,1.1,rm,[0,.65,0]));g.position.set(x,y,z);s.add(g)}const cs=G(box(5,2.2,2,M({color:'#c8b898'}),[0,0,0]),box(1.4,3.4,1.4,M({color:'#c8b898'}),[-2.2,.6,0]),box(1.4,3.4,1.4,M({color:'#c8b898'}),[2.2,.6,0]));cs.position.set(-6,7.4,-54);s.add(cs)}
 if(mode=='afr'){s.add(K.mountains(-64,5,'#d8a868',4,260),K.mountains(-60,3,'#e8bc7a',11,260))}
 if(mode=='sic'){const et=mesh(new T.ConeGeometry(18,11,48,1,true),cB('#7a6a8a'),[10,4.5,-70],[0,0,0],1,{c:0,r:0});s.add(et,mesh(new T.ConeGeometry(4.6,2.8,32,1,true),cB('#f0e8f0'),[10,8.6,-69.9],[0,0,0],1,{c:0,r:0}),K.mountains(-62,4,'#6a7a6a',8,260));s.smk=[0,1,2,3,4].map(i=>{const g=glow('rgba(220,200,210,1)',6+i*2.5);g.material.blending=T.NormalBlending;g.material.opacity=.45;g.position.set(10+i*2.2,11+i*1.8,-70);s.add(g);return g})}
 s.ship=ship();s.add(s.ship);s.A=anthony();s.sl=towner(6);[s.A,s.sl].forEach(p=>s.ship.add(p.g));
 s.blanket=mesh(new T.CylinderGeometry(.42,.5,.9,20,1,true,-.3,PI+.6),M({map:TX.cloth('#7a6a4a',2,2),side:2}),[0,.78,0],[0,0,0],[1,1,.9]);s.A.g.add(s.blanket);
 if(storm){s.rain=K.snowfall(900,[30,18,30],.05);s.rain.material.color.set('#a8b8d0');s.rain.material.opacity=.55;s.add(s.rain);s.flash=new T.DirectionalLight('#dfe8ff',0);s.flash.position.set(-10,30,-20);s.add(s.flash)}
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);const ch=storm?3.2:1;s.w.tick(t,ch);const x=o.sx||0,sp=o.sp||0;const y=wave(x,0,t,ch),dx=(wave(x+2,0,t,ch)-wave(x-2,0,t,ch))/4,dz=(wave(x,1,t,ch)-wave(x,-1,t,ch))/2;s.ship.position.set(x,y-.1,0);s.ship.rotation.set(-dz*1.3+(storm?.12*Math.sin(t*1.7):0),0,dx*1.3+(storm?.08*Math.sin(t*1.1):0));
  if(storm){s.rain.tick(t,cam.position,-6,16);const f=[.55,.6,.62,2.9,3.0,4.6].some(q=>((t%5.3)-q)>0&&((t%5.3)-q)<.07)?1:0;s.flash.intensity=f*4;s.sky.u.fl.value=f*.8}
  if(s.smk)s.smk.forEach((g,i)=>{g.position.y=11+i*1.8+.3*Math.sin(t*.3+i);g.position.x=10+i*2.2+.2*t*.1})};
 s.reset=()=>{[s.A,s.sl].forEach(p=>{p.re();p.g.visible=false});s.blanket.visible=false};
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,.82+dy,z);p.g.rotation.set(0,ry,0)};
 return s};
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const on=(s,p,x,z,ry=0,dy=0)=>s.at(p,x,z,ry,sandY(x,z)+dy);
const MOVE=P(10,1).s,FUP=P(11,0).s,BIGUP=P(11,5).s,OPENT=P(14,1).s,BOWT=P(14,2).s,KNEEL=st(16)+.2,LEAP=st(17)+.5,HALO=P(18,2).s,LAST=P(19,3).s;
// fish: when they rise, how they listen, open their mouths, bow, and leap away
const fs=(t,o={})=>(f,i)=>{const r=rnd(i*3.1);const t0=o.all?-99:f.k==2?BIGUP-.25+r*1.1:FUP+.1+f.row*.42+r*.45+Math.abs(f.x)*.025;
 let rise=ss(t0,t0+.75,t);let spl=(t-t0)/.9;if(spl<0||spl>1)spl=-1;const sw=o.under&&t<t0?1:0;
 if(o.under)rise=Math.max(rise,.42*ss(MOVE-.3+r*1.2,MOVE+.9+r*1.2,t));
 if(rise<=0)return null;
 let pitch=.22+.05*Math.sin(t*1.3+f.ph),open=.1+.06*Math.sin(t*2+f.ph),dy=.015*f.s*Math.sin(t*2.2+f.ph),roll=.05*Math.sin(t*1.1+f.ph),dx=sw*.35*Math.sin(t*1.5+f.ph),dz=sw*.3*Math.cos(t*1.2+f.ph);
 if(!o.all&&t>OPENT-.5){const q=f.row*.09+r*.08;open=Math.max(open,.95*ss(OPENT+q,OPENT+q+.35,t)*(1-ss(BOWT+2,BOWT+3.2,t)));pitch+=.95*(ss(BOWT+q,BOWT+q+.45,t)-ss(BOWT+q+1.6,BOWT+q+2.6,t))}
 if(o.leap){const go=LEAP+r*4.0;if(rnd(i+9.3)<.55){const a=(t-go)/1.15;if(a>1)return null;if(a>0)return{rise:1,pitch:lerp(-.15,-PI+.35,a),yaw:f.yaw,dy:4*a*(1-a)*1.5*f.s,dz:-a*1.5*f.s,open:.5,spl:a<.3?a/.3:-1,dx:0}}else{rise*=1-ss(go,go+1.3,t);if(rise<=.01)return null}}
 return{rise,pitch,yaw:f.yaw,open,dy,dx,dz,roll,spl}};
const KP=[[-2.2,3.4],[-1.1,3.8],[0,4.2],[1.1,3.9],[2.2,3.5],[-1.6,5.0],[.5,5.3],[1.7,5.0]];
const crowd=[[-1.6,.2],[-.5,.6],[.7,.3],[1.8,.7],[-1.1,1.6],[1.2,1.7]];
// 0 hook: the town would not listen; he walked down to the sea; and preached to the fish
add(0,p_(0,1),'town:day',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,0,-3.2,0);A.arms([-.55,1.35,.45],[.55,1.35,.45]);A.face(t,{open:.85,mouth:talk(t,P(0,0).s,9)});
 crowd.forEach(([x,z],i)=>{const p=s.tw[i];const k=ss(.12+i*.06,.5+i*.06,u);s.at(p,x,z,lerp(PI+(x>0?.25:-.25),x>0?.35:-.35,k));cross_(p);p.face(t+i,{open:.75,stern:.85})});
 const e=E3(u);look([lerp(2.2,2.6,e),2.3,lerp(6.4,5.8,e)],[0,1.4,-1.4],40)});
add(p_(0,1),p_(0,2),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;const z=lerp(6.5,3.4,u),x=.3;on(s,A,x,z,PI,walk(A,t,4.2,.18));A.step(t,4.2,.16);A.face(t,{});look([2.0,sandY(2,z+4.6)+lerp(1.7,1.5,u),z+4.6],[0,.9,z-6],44)});
add(p_(0,2),st(1),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t,{all:1})});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.75,1.75,.35],[.75,1.75,.35]);A.face(t,{});const e=E3(u);look([lerp(1.6,1.0,e),lerp(s.AY+2.6,s.AY+2.1,e),lerp(AZ+3.6,AZ+2.8,e)],[0,0,-3.5],44)});
// 1 title: Rimini
add(st(1),st(2),'shore:rim',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(2,-1,e),lerp(11,9,e),lerp(-16,-13,e)],[lerp(-4,-5,e),1.5,15],46)});
// 2 born Fernando in Lisbon; Saint Anthony of Padua
add(st(2),p_(2,2),'sea:lis',(s,t,u)=>{s.tick(t,{sx:lerp(-3,0,u)});s.at(s.A,1.3,.3,PI-.5);s.A.face(t,{open:.85,ly:.1,lx:.3});s.at(s.sl,-2.1,0,PI/2);const e=E3(u);look([lerp(-6,-4,e),lerp(3.2,2.6,e),17],[0,3,-30],40)});
add(p_(2,2),st(3),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;on(s,A,.5,3.5,PI*.8);A.face(t,{open:.85,smile:.35,lx:.2});A.arms([-.12,1.05,.32],[.12,1.05,.32]);const[c,h]=front(A,lerp(1.05,.85,u),.4,-.05);look(c,[h[0],h[1]-.12,h[2]],36)});
// 3 Morocco; fever and storm; Sicily
add(st(3),p_(3,1),'sea:afr',(s,t,u)=>{s.tick(t,{sx:lerp(0,1.5,u)});const A=s.A;s.at(A,1.9,0,2.5);A.arms([-.1,1.25,.35],[.1,1.25,.35]);A.face(t,{open:.7,ly:.25});const e=E3(u);look([lerp(5.2,4.6,e),2.5,lerp(5.2,4.6,e)],[1.2,2.0,-6],42)});
add(p_(3,1),p_(3,3),'sea:storm',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,-.9,.2,PI/2+.3,-.5);s.blanket.visible=true;A.hd.rotation.x=.35;A.arms([-.12,.95,.32],[.12,.95,.32]);A.face(t,{open:.25,fear:.3,ly:-.4});s.at(s.sl,-2.3,-.2,PI/2);s.sl.arms([-.3,1.3,.5],[.3,1.3,.5]);s.sl.face(t,{open:1,fear:.8});const e=E3(u);look([lerp(-5.5,-4.8,e),lerp(2.6,2.4,e),lerp(5.5,4.8,e)],[-1,1.5,0],44)});
add(p_(3,3),st(4),'sea:sic',(s,t,u)=>{s.tick(t,{sx:lerp(-1,1,u)});s.at(s.A,1.2,0,PI*.9);s.blanket.visible=true;s.A.face(t,{open:.6,ly:.1});s.at(s.sl,-2.1,0,PI/2);const e=E3(u);look([lerp(-3,-1,e),lerp(2.4,3.2,e),16],[0,4,-40],42)});
// 4 the friars find he can preach like fire
add(st(4),st(5),'town:eve',(s,t,u)=>{const fire=ss(P(4,2).s,P(4,2).s+1.5,t);s.tick(t,{ray:.3+.9*fire});const A=s.A;s.at(A,0,-6.6,0,.45);const k=ss(P(4,2).s-.3,P(4,2).s+.4,t);A.arms([-.3-.35*k,lerp(.95,1.55,k),lerp(.25,.5,k)],[.3+.35*k,lerp(.95,1.55,k),lerp(.25,.5,k)]);A.face(t,{open:.85,mouth:talk(t,P(4,1).s,P(4,2).e)});
 s.fr.forEach((p,i)=>{const x=(i%3-1)*1.3+(i>2?.6:0),z=-4.4+(i>2?1.3:0);s.at(p,x,z,PI+(x>0?-.15:.15));sit(p,.5);p.face(t+i,{open:.9,awe:.3+.6*fire,ly:.35,mouth:.1+.15*fire})});
 const e=E3(u);look([lerp(1.6,1.0,e),lerp(3.0,3.1,e),lerp(3.2,2.0,e)],[0,1.8,-6.5],38)});
// 5 sent to Rimini, over the Roman bridge; wary faces
add(st(5),p_(5,1),'shore:rim',(s,t,u)=>{s.tick(t);[s.A,s.fr[0]].forEach((p,i)=>{const x=-1.2+i*1.0,z=lerp(9,13.5,u)-i*.5;on(s,p,x,z,0,walk(p,t+i*.4,4,.18));p.step(t+i*.4,4,.16);p.face(t,{open:.8})});const e=E3(u);look([lerp(1.2,.4,e),lerp(3.2,3.6,e),lerp(4,6.5,e)],[-.9,2.4,20],44)});
add(p_(5,1),st(6),'town:day',(s,t,u)=>{s.tick(t);[[-1.8,.5],[-.6,.9],[.6,.4],[1.9,.8],[-1.2,2],[1,2.1],[2.6,-.6],[-2.6,-.4]].forEach(([x,z],i)=>{const p=s.tw[i];s.at(p,x,z,ryTo(x,z,0,-3.2));if(i%2)cross_(p);p.face(t+i,{open:.75,stern:.6+.3*(i%2),lx:.2*Math.sin(t+i)})});const e=E3(u);look([lerp(-1.0,1.0,e),1.85,-3.6],[0,1.6,1.5],44)});
// 6 preached in the square; walked away; streets; doors; laughter
const four=[[-1.8,.5],[-.6,.9],[.6,.4],[1.9,.8]];
add(st(6),p_(6,1),'town:day',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,0,-3.2,0);A.arms([-.55,1.4,.45],[.55,1.35,.45]);A.face(t,{open:.85,mouth:talk(t,0,99)});four.forEach(([x,z],i)=>{const p=s.tw[i];s.at(p,x,z,ryTo(x,z,0,-3.2));cross_(p);p.face(t+i,{open:.7,stern:.7})});const e=E3(u);look([lerp(2.2,1.8,e),1.7,lerp(2.6,2.0,e)],[0,1.7,-3.2],40)});
add(p_(6,1),p_(6,2),'town:day',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,0,-3.2,0);A.arms([-.45,1.2,.4],[.35,1.0,.3]);A.face(t,{open:.8,ly:-.1});four.forEach(([x,z],i)=>{const p=s.tw[i];const d=lerp(0,2.8,ss(i*.08,1,u)),ang=x<0?-.6:.6;s.at(p,x+Math.sin(ang)*d,z+Math.cos(ang)*d,ang,walk(p,t+i,4.2,.16));p.step(t+i,4.2,.15);p.face(t+i,{open:.7,stern:.6})});const e=E3(u);look([0,lerp(1.9,2.1,e),lerp(5.5,6.2,e)],[0,1.5,-2.5],40)});
add(p_(6,2),p_(6,3),'town:day',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,5.3,1.4,PI/2-.25);A.arms([-.5,1.3,.45],[.45,1.35,.45]);A.face(t,{open:.85,mouth:talk(t,0,99)});s.at(s.tw[4],6.55,.7,-PI/2-.2);s.tw[4].face(t,{open:.7,stern:.5});const e=E3(u);look([lerp(4.9,4.7,e),1.65,lerp(-2.0,-1.6,e)],[6.2,1.35,1.0],42)});
add(p_(6,3),p_(6,4),'town:day',(s,t,u)=>{s.tick(t);s.at(s.tw[4],lerp(6.55,7.5,ss(0,.3,u)),.7,-PI/2-.1);s.tw[4].face(t,{open:.7,stern:.8});s.shut(5,ss(.15,.5,u));s.shut(3,ss(.4,.75,u));const A=s.A;s.at(A,5.3,1.4,PI/2-.25);A.arms([-.3,.85,.15],[.3,.85,.15]);A.face(t,{open:.8});look([4.6,1.6,-1.7],[6.9,1.1,.7],44)});
add(p_(6,4),st(7),'town:day',(s,t,u)=>{s.tick(t);const a=s.tw[0],b=s.tw[3];s.at(a,-1.2,1.2,-.35);s.at(b,-.3,1.4,.25);laugh(a,t);laugh(b,t+.3);a.arms([-.3,1.05,.3],[.25,1.15,.35]);b.arms([-.35,1.55,.45],[.3,.9,.2]);const[c,h]=front(a,1.25,.8,-.1);look(c,[h[0]+.4,h[1]-.15,h[2]],40)});
// 7 down to where the river meets the sea
add(st(7),st(8),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;const z=lerp(9,3.5,u),x=riverX(z)+2.4;on(s,A,x,z,PI+.15,walk(A,t,4,.18));A.step(t,4,.16);A.face(t,{open:.8,ly:-.1});look([x+1.1,sandY(x+1.1,z-3.6)+1.45,z-3.6],[x-.5,sandY(x,z)+1.25,z+.5],44)});
// 8 he called out to the fish
add(st(8),p_(8,1),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,AX,AZ,PI,s.AY);const k=ss(.1,.7,u);A.arms([-.3-.45*k,lerp(.85,1.85,k),lerp(.1,.35,k)],[.3+.45*k,lerp(.85,1.85,k),lerp(.1,.35,k)]);A.face(t,{open:.9,mouth:talk(t,P(8,0).s,P(8,0).e,.2)});const e=E3(u);look([lerp(.8,.6,e),lerp(.5,.6,e),lerp(-3.5,-3.0,e)],[0,s.AY+1.5,AZ],44)});
add(p_(8,1),p_(8,3),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.75,1.85,.35],[.75,1.85,.35]);A.face(t,{open:.9,mouth:talk(t,0,99,.2)});const e=E3(u);look([lerp(1.3,.9,e),s.AY+2.0,AZ+lerp(2.8,2.2,e)],[0,.4,-9],46)});
add(p_(8,3),st(9),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.7,1.8,.4],[.7,1.8,.4]);A.face(t,{open:.9,mouth:talk(t,P(8,3).s,P(8,4).e,.2),ly:.1});const[c,h]=front(A,lerp(.95,.8,u),-.45,-.08);look(c,[h[0],h[1]-.1,h[2]],38)});
// 9 nothing; only the waves
add(st(9),st(10),'shore:rim',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.12,1.05,.32],[.12,1.05,.32]);A.face(t,{open:.3});const e=E3(u);look([lerp(-5,-4.4,e),lerp(2.6,2.4,e),lerp(-8,-7.5,e)],[0,.8,AZ],40)});
// 10 the water began to move
add(st(10),st(11),'shore:rim',(s,t,u)=>{const ck=ss(MOVE-.4,MOVE+1.4,t);s.tick(t,{churn:ck,fish:fs(t,{under:1})});const e=E3(u);look([lerp(.4,.2,e),lerp(.8,.7,e),lerp(.3,-.1,e)],[0,-.25,-5],44)});
// 11 the fish come, in rows
add(st(11),p_(11,2),'shore:rim',(s,t,u)=>{s.tick(t,{churn:.6*(1-u),fish:fs(t,{under:1})});const e=E3(u);look([lerp(-.6,-.4,e),lerp(.6,.95,e),lerp(.3,.6,e)],[0,.1,-5],46)});
add(p_(11,2),p_(11,4),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.4,1.4,.5],[.4,1.4,.5]);A.face(t,{open:1,awe:.6,ly:-.3});const e=E3(u);look([lerp(-5.5,5.0,e),1.5,-1.6],[lerp(-3.5,3.0,e),.15,-4.5],42)});
add(p_(11,4),p_(11,5),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});look([lerp(.5,.3,u),.6,lerp(.6,.3,u)],[0,.05,-2.2],38)});
add(p_(11,5),st(12),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.4,1.4,.5],[.4,1.4,.5]);A.face(t,{open:1,awe:.8});const e=E3(u);look([lerp(1.2,1.5,e),lerp(s.AY+2.6,s.AY+4.2,e),lerp(AZ+2.6,AZ+4,e)],[0,0,lerp(-6,-10,e)],46)});
// 12 thank your Maker
add(st(12),p_(12,1),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.55,1.45,.5],[.5,1.6,.45]);A.face(t,{open:.88,smile:.4,mouth:talk(t,0,99)});const e=E3(u);look([lerp(.9,.6,e),.4,lerp(-3.4,-2.8,e)],[0,s.AY+1.2,AZ],42)});
add(p_(12,1),st(13),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.5,1.5,.5],[.5,1.4,.5]);A.face(t,{open:.88,mouth:talk(t,0,99)});const e=E3(u);look([lerp(-1.8,-.8,e),lerp(1.0,.9,e),lerp(-1.0,-1.4,e)],[lerp(-1.6,-.6,e),.15,-5.3],40)});
// 13 Jonah
add(st(13),st(14),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.3,1.6,.85],[.3,.95,.2]);A.face(t,{open:.9,smile:.3,mouth:talk(t,0,99)});const e=E3(u);const bf=s.fish.list.find(f=>f.k==2&&f.row==6&&Math.abs(f.x)<1);look([bf.x+lerp(.8,.5,e),lerp(1.3,1.2,e),bf.z+lerp(3.4,2.9,e)],[bf.x,.55,bf.z],40)});
// 14 the fish open their mouths and bow
add(st(14),p_(14,1),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);const k=ss(.1,.6,u);A.arms([-.3,lerp(1.2,1.85,k),.5],[.3,.95,.2]);A.face(t,{open:.85,smile:.5,mouth:talk(t,0,99)});const[c,h]=front(A,.9,.4,-.05);look(c,[h[0],h[1]-.1,h[2]],38)});
add(p_(14,1),st(15),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.3,1.85,.45],[.3,.95,.2]);A.face(t,{open:.85,smile:.6});const e=E3(u);look([lerp(2.2,2.8,e),lerp(s.AY+2.2,s.AY+3.0,e),lerp(AZ+2.2,AZ+3.2,e)],[-.5,0,-4.5],46)});
// 15 the town comes running; the scoffers fall silent
add(st(15),p_(15,1),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});s.tw.forEach((p,i)=>{const x0=-4+i*1.15+(rnd(i)-.5),z0=13+rnd(i+.3)*3,z=lerp(z0,z0-7.5,u*(.8+.2*rnd(i+.5))),w=Math.sin(t*9+i);on(s,p,x0,z,PI,walk(p,t*1.4+i,7,.3)*1.5);p.step(t*1.4+i,7,.25);p.face(t+i,{open:1,awe:.7,mouth:.25});p.arms([-.4,1.1+.2*w,.4+.2*w],[.4,1.1-.2*w,.4-.2*w])});const e=E3(u);look([lerp(1.5,1.0,e),sandY(1,2)+1.2,lerp(1.5,2.2,e)],[0,2.0,10],44)});
add(p_(15,1),st(16),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const a=s.tw[0],b=s.tw[3];on(s,a,1.8,4.4,PI-.2);on(s,b,2.7,4.9,PI-.3);[a,b].forEach((p,i)=>{p.face(t+i,{open:1,awe:1,mouth:lerp(.15,.45,ss(.2,.6,u))});p.arms([-.3,.85,.15],[.3,.85,.15])});const[c,h]=front(a,lerp(1.2,1.0,u),.55,-.05);look(c,[h[0]+.3,h[1]-.1,h[2]],40)});
// 16 they knelt and listened
add(st(16),st(17),'shore:rim',(s,t,u)=>{s.tick(t,{fish:fs(t)});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.5,1.5,.45],[.5,1.45,.45]);A.face(t,{open:.88,smile:.4,mouth:talk(t,0,99)});s.tw.forEach((p,i)=>{const[x,z]=KP[i];const k=ss(KNEEL+i*.12,KNEEL+i*.12+.5,t);on(s,p,x,z,ryTo(x,z,AX,AZ-3),-.5*k);p.hd.rotation.x=.15*k;p.arms([-.08,lerp(.85,1.2,k),lerp(.1,.38,k)],[.08,lerp(.85,1.2,k),lerp(.1,.38,k)]);p.face(t+i,{open:.85,awe:.5,ly:-.1})});const e=E3(u);look([lerp(-.8,-.5,e),lerp(2.0,2.3,e),lerp(-2.6,-3.2,e)],[0,1.4,3.2],44)});
// 17 a legend: the fish are blessed and leap away at dusk
add(st(17),st(18),'shore:dsk',(s,t,u)=>{s.tick(t,{fish:fs(t,{all:1,leap:1})});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.3,1.85,.5],[.3,.95,.2]);A.face(t,{open:.8,smile:.6});s.tw.forEach((p,i)=>{const[x,z]=KP[i];on(s,p,x,z,ryTo(x,z,AX,AZ-3),-.5);p.arms([-.08,1.2,.38],[.08,1.2,.38]);p.face(t+i,{open:.85,smile:.5})});const e=E3(u);look([lerp(-4.2,-3.2,e),lerp(3.6,4.2,e),lerp(7.8,8.6,e)],[0,.2,-6],46)});
// 18 he died at thirty-five; within a year, a saint
add(st(18),p_(18,2),'shore:dsk',(s,t,u)=>{s.tick(t);[s.A,...s.fr].forEach((p,i)=>{const x=lerp(3,-3.5,u)+i*1.3,z=2.4+i*.3;on(s,p,x,z,-PI/2,walk(p,t+i,3.6,.14));p.step(t+i,3.6,.13);p.face(t+i,{open:.6,ly:-.1})});const e=E3(u);look([lerp(3,-3.5,e)+1.2,1.1,-4.2],[lerp(3,-3.5,e)+1.0,1.3,2.6],42)});
add(p_(18,2),st(19),'shore:dsk',(s,t,u)=>{s.tick(t);const A=s.A;on(s,A,-1,2.4,PI-.4);A.face(t,{open:.55,smile:.45,ly:.2});A.arms([-.1,1.25,.36],[.1,1.25,.36]);A.halo.visible=true;A.halo.scale.setScalar(Math.max(.001,E3(ss(HALO-.2,HALO+.8,t))));const[c,h]=front(A,lerp(1.0,.85,u),-.35,-.05);look(c,[h[0],h[1]-.03,h[2]],36)});
// 19 the town closed its doors; the sea did not; the fish came; so did the people
add(st(19),p_(19,1),'town:eve',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(2.2,1.6,e),lerp(1.8,1.9,e),lerp(6.5,6,e)],[-6.5,1.3,lerp(.5,-.5,e)],44)});
add(p_(19,1),p_(19,2),'shore:dsk',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.6,1.6,.4],[.6,1.6,.4]);const e=E3(u);look([lerp(1.4,1.0,e),s.AY+3.2,AZ+lerp(5,4.4,e)],[0,.2,-10],46)});
add(p_(19,2),p_(19,3),'shore:dsk',(s,t,u)=>{s.tick(t,{fish:fs(t,{all:1})});look([lerp(-.8,-.4,u),.6,lerp(.2,0,u)],[0,.1,-3],40)});
add(p_(19,3),vo.total,'shore:dsk',(s,t,u)=>{s.tick(t,{fish:fs(t,{all:1})});const A=s.A;s.at(A,AX,AZ,PI,s.AY);A.arms([-.3,1.75,.45],[.3,.95,.2]);A.face(t,{open:.8,smile:.5});s.tw.forEach((p,i)=>{const[x,z]=KP[i];on(s,p,x,z,ryTo(x,z,AX,AZ-3),-.5);p.arms([-.08,1.2,.38],[.08,1.2,.38]);p.face(t+i,{open:.6,smile:.4})});s.fr.forEach((p,i)=>{const x=i?3.4:-3.4;on(s,p,x,2.6,ryTo(x,2.6,0,-3),-.5);p.arms([-.08,1.2,.38],[.08,1.2,.38])});const e=E3(clamp(u*1.15));look([lerp(.5,3,e),lerp(2.4,9,e),lerp(8,16,e)],[0,lerp(1.2,1,e),lerp(1,-10,e)],lerp(44,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(LAUGHED|STORM|FEVER|NOTHING|DOORS|FIRE|SILENT|NOT|AWAY|WAVES)$/,GOLD=/^(ANTHONY|FISH|SEA|GOD|SAINT|PADUA|RIMINI|LISBON|FERNANDO|CHURCH|FRANCIS|JONAH|MAKER|LISTENED|PEOPLE|LEGEND|FLOWERS|CHRIST|ROWS|BOWED|LISTEN|LITTLE)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(14,8,18,.18)');g.addColorStop(1,'rgba(14,8,18,.62)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[MOVE,FUP,BIGUP,OPENT,BOWT,LEAP,HALO,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'shore:rim':1.0,'shore:dsk':1.15,'town:day':1.0,'town:eve':1.2,'sea:lis':1.0,'sea:afr':.95,'sea:storm':1.9,'sea:sic':1.05};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.22;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 if(s.set=='sea:storm'&&S0.flash&&S0.flash.intensity>0){x.fillStyle='rgba(220,230,255,.35)';x.fillRect(0,0,W,H)}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE SERMON',-230,118,'#fff','rgba(255,255,255,.5)','8px');ln('TO THE FISH',-90,132,'#ffc93a','rgba(255,200,80,.8)','10px');ln('SAINT ANTHONY OF PADUA',30,52,'#5ad0ff','rgba(60,180,255,.8)','4px');ln('RIMINI · c. 1223',110,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(19,5).e+.8,P(19,5).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
