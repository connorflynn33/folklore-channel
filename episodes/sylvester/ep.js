// Pope Saint Sylvester I and the dragon under Rome (Golden Legend): lit 3D cartoon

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
// ======== Pope Saint Sylvester and the dragon of Rome: skies, textures, props
SKY.rn={top:'#050918',mid:'#121c40',bot:'#24345a',cd:'#0c1226',cl:'#2e4066',sun:'#a8bcff',sd:[-.45,.5,-.75],cov:.35,brk:.3,speed:.15};
LT.rn={sun:['#9ab0ff',1.15],hemi:['#4a5a96','#1a1622',.9],fog:['#121a32',.02]};
SKY.rd={top:'#34558f',mid:'#f0a47e',bot:'#ffd6a0',cd:'#a07488',cl:'#ffd0b0',sun:'#ffb070',sd:[.72,.2,-.6],cov:.4,brk:.9,speed:.25};
LT.rd={sun:['#ffc088',2.4],hemi:['#c0b0d0','#6a4a38',1.1],fog:['#e8c0a0',.010]};
SKY.ry={top:'#3e7cc4',mid:'#a8cce8',bot:'#f2ead8',cd:'#c8ccd8',cl:'#ffffff',sun:'#fff4d8',sd:[.4,.8,.5],cov:.3,brk:.6,speed:.35};
LT.ry={sun:['#fff0d8',2.6],hemi:['#bcd4f0','#8a6a48',1.15],fog:['#e4dcca',.009]};
SKY.rk={top:'#1c2254',mid:'#c86a6a',bot:'#ffb070',cd:'#5a3a5a',cl:'#ffa080',sun:'#ff9050',sd:[-.62,.1,-.78],cov:.45,brk:.9,speed:.2};
LT.rk={sun:['#ff9a60',1.9],hemi:['#8a78b8','#4a3040',1.15],fog:['#9a6070',.013]};
const marbleT=(c='#ece6da',rx=4,ry=4,v='rgba(120,110,100,.35)')=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,255,255,.12)','rgba(140,120,100,.06)']);for(let i=0;i<14;i++){x.strokeStyle=v;x.lineWidth=1+rnd(i)*2.5;x.beginPath();let a=rnd(i+.2)*w,b=0;x.moveTo(a,b);while(b<h){a+=(rnd(a+b)-.5)*40;b+=20;x.lineTo(a,b)}x.stroke()}x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=2;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.moveTo(0,i*128);x.lineTo(w,i*128);x.stroke()}},rx,ry);
const fluteT=(c='#e8e0d0')=>tex(256,64,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<20;i++){const g=x.createLinearGradient(i*12.8,0,i*12.8+12.8,0);g.addColorStop(0,'rgba(0,0,0,.22)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.05)');x.fillStyle=g;x.fillRect(i*12.8,0,12.8,h)}},1,3);
const rockT=(c='#4a4440',rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);blotP(x,w,h,['rgba(255,240,220,.07)','rgba(0,0,0,.18)','rgba(90,110,90,.08)']);x.strokeStyle='rgba(0,0,0,.4)';for(let i=0;i<30;i++){x.lineWidth=1+rnd(i)*3;x.beginPath();let a=rnd(i)*w,b=rnd(i+.5)*h;x.moveTo(a,b);for(let k=0;k<6;k++){a+=(rnd(i*7+k)-.5)*70;b+=(rnd(i*3+k)-.3)*50;x.lineTo(a,b)}x.stroke()}for(let i=0;i<1600;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,245,225'},.15)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}},rx,ry);
const fire=(s,pos,sz=1,li=0)=>{const g=G();g.position.set(...pos);const f1=glow('rgba(255,170,70,1)',.9*sz),f2=glow('rgba(255,230,160,1)',.45*sz);f2.position.y=.05*sz;g.add(f1,f2);let l=null;if(li){l=new T.PointLight('#ff9a50',li,12*sz,1.7);l.position.y=.3*sz;g.add(l)}g.tick=t=>{const k=1+.12*Math.sin(t*13+pos[0])+.08*Math.sin(t*27.1);f1.scale.setScalar(.9*sz*k);f2.scale.set(.45*sz*k,.6*sz*k,1);if(l)l.intensity=li*k};g.f1=f1;g.f2=f2;g.l=l;g.li=li;g.set=o=>{f1.material.opacity=o;f2.material.opacity=o;if(l)l.intensity=li*o};s.add(g);return g};
// ======== people
const halo=(p,y=.04)=>{p.halo=mesh(new T.TorusGeometry(.34,.022,10,48),goldM,[0,y,-.16],[0,0,0],1,{c:0});p.halo.visible=false;p.hd.add(p.halo);p.halo.add(mesh(new T.CircleGeometry(.33,40),new T.MeshBasicMaterial({color:'#ffd870',transparent:true,opacity:.28,depthWrite:false}),[0,0,-.01],[0,0,0],1,{c:0,r:0}))};
function roman(o={}){const sk=o.skin||'#d8a882';const p=person({robe:o.robe||'#c8a878',skin:sk,hair:o.hair||'#2a1a10',beard:o.beard||0,beardC:o.beardC||o.hair,bald:o.bald,seed:o.seed||.3,wide:o.wide||1,belt:o.belt===undefined?'#5a3a20':o.belt,iris:o.iris||'#2a1a10',brow:o.brow||'#1a120c',nose:o.nose});
 feetOf(p,o.shoe||'#6a4a2a',sk);p.re=()=>{reset(p);if(p.halo)p.halo.visible=false;p.barefoot(false);p.g.rotation.order='XYZ'};return p}
function sylvester(){const p=roman({robe:'#f2ecdc',skin:'#ecbc9a',hair:'#e6e2da',beard:3,beardC:'#f4f1ea',bald:1,brow:'#dcd8d0',seed:.41,nose:'#d89c7c',iris:'#3a4a5a',belt:0});
 const pm=cloak(p,'#9a2a24',{a0:.62,span:1.76,border:'#e0b040'});
 const pal=M({map:TX.cloth('#f8f4ea',2,1,(x,w,h)=>{x.fillStyle='#1a1418';for(let i=0;i<4;i++){x.fillRect(i*64+24,h*.3,16,h*.4);x.fillRect(i*64+16,h*.44,32,h*.12)}})});
 p.g.add(mesh(new T.TorusGeometry(.25,.035,8,36),pal,[0,1.42,0],[PI/2+.08,0,0],[1.05,.95,1]));p.g.add(box(.09,.62,.02,M({map:tex(64,256,(x,w,h)=>{x.fillStyle='#f8f4ea';x.fillRect(0,0,w,h);x.fillStyle='#1a1418';for(const y of[.2,.62]){x.fillRect(22,y*h,20,46);x.fillRect(8,y*h+14,48,16)}})}),[0,1.12,.255],[-.08,0,0]));
 halo(p);return p}
function priestY(i){const C=[['#6a5a48','#d8a47e','#2a1a10',1],['#5a4a3a','#e4b490','#4a3020',0]][i];const p=roman({robe:C[0],skin:C[1],hair:C[2],beard:C[3],seed:.2+i*.4,belt:'#2a1a10'});p.g.add(mesh(new T.TorusGeometry(.2,.03,8,30),M({color:'#ece4d0'}),[0,1.45,0],[PI/2,0,0]));return p}
function sorcerer(i){const C=[['#2a2238','#3e2a52','#d0a07a','#1a1410',2],['#22302a','#2e4a3a','#c89474','#3a2a1a',0]][i];const p=roman({robe:C[0],skin:C[2],hair:C[3],beard:C[4],seed:.6+i*.3,belt:'#b89040'});p.hood=hood(p,C[1]);
 p.g.add(mesh(new T.TorusGeometry(.23,.014,6,30),M({color:'#d8b040',metalness:.6,roughness:.35}),[0,1.38,.02],[PI/2-.3,0,0]));const am=mesh(new T.CircleGeometry(.05,6),M({color:'#d8b040',metalness:.6,roughness:.3}),[0,1.16,.24],[-.1,0,0]);p.g.add(am);return p}
function constantine(){const p=roman({robe:'#5a1a5a',skin:'#e0ac88',hair:'#3a2414',seed:.55,belt:'#e0b040',brow:'#2a1810',nose:'#c88a6a'});cloak(p,'#7a2470',{border:'#f0c040',a0:.55,span:1.9});
 const dia=G(mesh(new T.TorusGeometry(.25,.02,8,40),goldM,[0,0,0],[PI/2,0,0]));for(let i=0;i<14;i++){const a=i/14*PI*2;dia.add(mesh(new T.SphereGeometry(.035,8,6),M({color:'#e8b830',metalness:.5,roughness:.35}),[Math.sin(a)*.25,.02,Math.cos(a)*.25],[0,a,.6],[1,.5,1.6]))}dia.position.set(0,.1,-.01);dia.rotation.x=-.1;p.hd.add(dia);return p}
function idolPriest(i){const p=roman({robe:'#f0ead8',skin:['#d8a47e','#e8b898','#c89474'][i],hair:['#1a1410','#7a6a5a','#3a2a1a'][i],beard:[1,3,0][i],bald:i==2,seed:.15+i*.3,belt:0});cloak(p,'#f4eee0',{border:'#b02a2a',a0:.5,span:1.6});
 const wr=G(mesh(new T.TorusGeometry(.245,.025,8,36),M({color:'#3a6a2a'}),[0,0,0],[PI/2,0,0]));for(let k=0;k<16;k++){const a=k/16*PI*2;wr.add(mesh(new T.SphereGeometry(.04,8,6),M({color:'#4a7a34'}),[Math.sin(a)*.25,.015,Math.cos(a)*.25],[0,a,.8],[1,.4,1.8]))}wr.position.set(0,.12,-.02);p.hd.add(wr);return p}
const RF=[['#a8482a','#d8a47e','#2a1a10',1],['#3a5a7a','#e8b898','#5a3a20',0],['#c89a3a','#c89474','#1a1410',3],['#5a6a3a','#f0c4a4','#3a2a1a',0],['#7a3a5a','#dcae8a','#8a6a4a',3],['#3a6a6a','#c08a6a','#1a1410',1],['#b07a4a','#e0b090','#aaa49a',3],['#8a4a3a','#e8b898','#4a3020',0]];
function citizen(i){const[c,sk,h,b]=RF[i];const p=roman({robe:c,skin:sk,hair:h,beard:b,seed:.13+i*.29,wide:i%3==0?1.15:1,brow:h=='#aaa49a'?'#8a847a':'#1a1210'});if(i%4==1){p.hood=hood(p,['#e8dcc0','#d8c8a0'][i%2])}return p}
function peterFig(){const p=roman({robe:'#6a8ab8',skin:'#f0c8a8',hair:'#f4f2ec',beard:3,beardC:'#f6f4ee',seed:.77,belt:0,brow:'#e8e4dc',iris:'#3a4a6a'});cloak(p,'#e0b058',{a0:.6,span:1.7});
 p.hd.add(...[0,1,2,3,4,5,6].map(k=>{const a=(k/6-.5)*2.6;return sph(.06,M({color:'#f4f2ec'}),[Math.sin(a)*.2,.16+.04*Math.cos(a*2),Math.cos(a)*.1-.04],[1,.8,1])}));
 const km=M({color:'#ffd24a',metalness:.6,roughness:.25,emissive:'#a86a00',emissiveIntensity:.8});const key=r=>{const k=G(mesh(new T.TorusGeometry(.05,.014,8,20),km,[0,.12,0]),box(.022,.22,.022,km,[0,-.02,0]),box(.06,.02,.022,km,[.03,-.1,0]),box(.04,.02,.022,km,[.02,-.06,0]));k.rotation.z=r;return k};p.keys=G(key(.4),key(-.4));p.g.add(p.keys);
 p.g.traverse(o=>{if(o.isMesh&&o.material.type=='MeshStandardMaterial'&&!o.userData.noink){o.material=o.material.clone();o.material.emissive=new T.Color('#fff0d0');o.material.emissiveIntensity=.1}});halo(p);p.halo.visible=true;p.re=()=>{reset(p);p.halo.visible=true};return p}
// lantern held in a hand
function lantern(sh=0){const fm=M({color:'#3a2a1a',metalness:.5,roughness:.5});const g=G();for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.add(box(.02,.26,.02,fm,[x*.08,0,z*.08]));g.add(box(.2,.03,.2,fm,[0,-.14,0]),mesh(new T.ConeGeometry(.15,.1,4),fm,[0,.18,0],[0,PI/4,0]),mesh(new T.TorusGeometry(.04,.008,6,16),fm,[0,.27,0]));
 g.add(mesh(new T.BoxGeometry(.16,.24,.16),new T.MeshBasicMaterial({color:'#ffce7a',transparent:true,opacity:.35,depthWrite:false}),[0,0,0],[0,0,0],1,{c:0,r:0}));const f=mesh(new T.SphereGeometry(.025,12,10),new T.MeshBasicMaterial({color:'#fff2c0'}),[0,-.02,0],[0,0,0],[1,2,1],{c:0,r:0});g.add(f);const gl=glow('rgba(255,190,100,1)',.9);g.add(gl);
 const l=new T.PointLight('#ffb060',7,14,1.5);l.position.y=.02;if(sh){l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.004;l.shadow.radius=3}g.add(l);g.l=l;g.tick=t=>{const k=1+.08*Math.sin(t*11)+.05*Math.sin(t*23.3);l.intensity=g.li*k;f.scale.set(1,2*k,1);gl.scale.setScalar(.9*k)};g.li=7;return ink(g)}
function staff(){const w=M({map:TX.wood('#6a4a2a',1)});return ink(G(cyl(.022,.025,1.9,w,[0,0,0]),box(.04,.34,.04,goldM,[0,1.1,0]),box(.24,.04,.04,goldM,[0,1.16,0])))}
const holdAt=(o,p,h,dy=0)=>{const q=hw(p,h);o.position.set(q.x,q.y+dy,q.z)};
// ======== the dragon (faces +z in its own frame; lies coiled on the floor)
const scaleT=()=>tex(512,512,(x,w,h)=>{x.fillStyle='#0e1e16';x.fillRect(0,0,w,h);for(let r=-1;r<17;r++)for(let i=-1;i<17;i++){const cx=i*32+(r%2?16:0),cy=r*32;const g=x.createRadialGradient(cx,cy+6,2,cx,cy+6,22);g.addColorStop(0,['#5a8a52','#3e7050','#6a8c48','#4a7a5a'][(rnd(r*17+i+40)*4)|0]);g.addColorStop(1,'#0c1a12');x.fillStyle=g;x.beginPath();x.arc(cx,cy,19,0,PI);x.fill();x.strokeStyle='rgba(210,190,100,.4)';x.lineWidth=2;x.beginPath();x.arc(cx,cy,18,.25,PI-.25);x.stroke()}},4,3);
const bellyT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#b89a5a';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle='rgba(60,40,10,.45)';x.fillRect(0,i*32,w,4);x.fillStyle='rgba(255,240,190,.18)';x.fillRect(0,i*32+6,w,8)}},1,2);
function dragon(){const g=G(),sT=scaleT(),sm=M({map:sT,bumpMap:sT,bumpScale:3,roughness:.5,metalness:.12}),spM=M({color:'#2e2a1a',roughness:.55}),bm=M({map:bellyT(),roughness:.6}),ivory=M({color:'#efe6c8',roughness:.4});
 const sg=new T.SphereGeometry(1,22,14),cg=new T.ConeGeometry(.3,1,6);cg.translate(0,.5,0);const N=60,NK=18,B=[],K_=[];
 for(let i=0;i<N;i++){const m=mesh(sg,sm),sp=i%2?null:mesh(cg,spM);g.add(m);if(sp)g.add(sp);B.push({m,sp})}
 for(let i=0;i<NK;i++){const m=mesh(sg,sm),sp=mesh(cg,spM),bl=mesh(sg,bm);g.add(m,sp,bl);K_.push({m,sp,bl})}
 const hd=G();g.add(hd);const hm=G();hm.scale.setScalar(1.35);hd.add(hm);
 hm.add(sph(.45,sm,[0,0,0],[1,.72,1.05]),sph(.32,sm,[0,-.04,.56],[.86,.58,1.55]),...[-1,1].map(s=>sph(.15,sm,[s*.22,.2,.26],[1.15,.45,1.5])),...[-1,1].map(s=>sph(.13,sm,[s*.24,-.1,.12],[.9,.9,1.4])));
 for(const s of[-1,1]){const h=mesh(new T.ConeGeometry(.085,.85,10),M({color:'#d8ccaa',roughness:.5}),[s*.24,.28,-.38],[-2.15,0,s*.28]);hm.add(h);const h2=mesh(new T.ConeGeometry(.05,.4,8),M({color:'#c8bc98'}),[s*.38,.08,-.3],[-2.0,0,s*.9]);hm.add(h2)}
 for(let k=0;k<5;k++)hm.add(mesh(cg,spM,[0,.3-k*.03,-.18-k*.14],[-.6,0,0],[.5,.55-.06*k,.5]));
 const nos=[-1,1].map(s=>{const n=sph(.05,new T.MeshBasicMaterial({color:'#0a0606'}),[s*.1,.06,1.02],[1,.7,1],[0,0,0],{c:0});hm.add(n);return n});
 for(const s of[-1,1])for(let k=0;k<6;k++)hm.add(mesh(new T.ConeGeometry(.028,.12,6),ivory,[s*(.21-k*.012),-.22,.3+k*.12],[PI,0,0]));
 const mouth=sph(.25,new T.MeshBasicMaterial({color:'#4a0e12'}),[0,-.2,.45],[.72,.28,1.4],[0,0,0],{c:0});hm.add(mouth);
 const jaw=G();jaw.position.set(0,-.16,.0);hm.add(jaw);jaw.add(sph(.3,sm,[0,-.08,.48],[.78,.3,1.6]),sph(.24,bm,[0,-.15,.42],[.72,.2,1.4]));for(const s of[-1,1])for(let k=0;k<5;k++)jaw.add(mesh(new T.ConeGeometry(.024,.1,6),ivory,[s*(.17-k*.012),-.02,.32+k*.12]));
 const eM=new T.MeshBasicMaterial({color:'#ffc22a'});const ey=[-1,1].map(s=>{const e=G();e.position.set(s*.27,.12,.36);e.rotation.y=s*.7;const w=sph(.1,eM,[0,0,0],[1,1,.8],[0,0,0],{c:0});const pu=box(.028,.15,.02,new T.MeshBasicMaterial({color:'#100806'}),[0,0,.082],[0,0,0],{c:0});const lid=mesh(new T.SphereGeometry(.112,20,10,0,PI*2,0,PI/2),sm,[0,0,0],[0,0,0],[1,1,.85]);const gl=glow('rgba(255,190,60,1)',.6);gl.position.z=.06;e.add(w,pu,lid,gl);hm.add(e);return{e,w,pu,lid,gl}});
 // the thread and the seal
 const thM=M({color:'#f4ead0',roughness:.4,emissive:'#ffe0a0',emissiveIntensity:.15});const loops=[.5,.66,.82].map(z=>{const l=mesh(new T.TorusGeometry(.3,.014,6,48),thM,[0,-.15,z],[0,0,0],[.98,.82,1],{c:0});l.userData.noink=1;hm.add(l);return l});
 const knot=sph(.035,thM,[0,.09,.68],1,[0,0,0],{c:0});hm.add(knot);const seal=G(cyl(.1,.105,.035,M({color:'#a81a1a',roughness:.35}),[0,0,0]),box(.03,.012,.13,goldM,[0,.022,0]),box(.1,.012,.03,goldM,[0,.022,-.015]));seal.position.set(0,.115,.7);seal.rotation.x=.12;hm.add(seal);const flash=glow('rgba(255,230,150,1)',1.6);flash.position.set(0,.25,.7);hm.add(flash);
 ink(g);
 const rad=u=>.58*Math.pow(1-u,.75)+.05;
 const path=(u,t,w)=>{const a=u*PI*3.3+.45+w*.07*Math.sin(t*.9+u*7);const R=lerp(2.6,.45,u);return V(Math.sin(a)*R,0,Math.cos(a)*R)};
 const D={g,hd,hm,jaw,ey,loops,knot,seal,flash,nos,mouth,
  pose(t,o={}){const{lift=0,tgt=V(3,1.5,6),open=0,eye=0,br=1,thread=0,seal:se=0,shake=0,wig=1,pitch=0}=o;const b=1+.035*br*Math.sin(t*1.7);
   for(let i=0;i<N;i++){const u=i/(N-1),p=path(u,t,wig),r=rad(u)*(i<6?1:b);const q=B[i];q.m.position.set(p.x,r*.86,p.z);q.m.scale.set(r,r*.9,r);if(q.sp){q.sp.position.set(p.x,r*1.6,p.z);q.sp.scale.set(r*.6,r*.9,r*.6)}}
   const B0=path(0,t,wig);B0.y=rad(0)*.86;const d=V(tgt.x-B0.x,0,tgt.z-B0.z).normalize();const H0=B0.clone().addScaledVector(d,1.25);H0.y=.42;const H1=B0.clone().addScaledVector(d,1.3);H1.y=3.0;const H=H0.clone().lerp(H1,lift);H.x+=.06*Math.sin(t*1.1)*wig+shake*.06*Math.sin(t*41);H.y+=.05*Math.sin(t*.9)*wig;
   const C=B0.clone().addScaledVector(d,-.5);C.y=lerp(.6,2.6,lift);
   for(let i=0;i<NK;i++){const v=(i+1)/(NK+1),a=(1-v)*(1-v),bb=2*(1-v)*v,c=v*v;const p=V(B0.x*a+C.x*bb+H.x*c,B0.y*a+C.y*bb+H.y*c,B0.z*a+C.z*bb+H.z*c);const r=lerp(.56,.34,v)*b;const q=K_[i];q.m.position.copy(p);q.m.scale.set(r,r,r);const tn=V(2*(1-v)*(C.x-B0.x)+2*v*(H.x-C.x),2*(1-v)*(C.y-B0.y)+2*v*(H.y-C.y),2*(1-v)*(C.z-B0.z)+2*v*(H.z-C.z)).normalize();const up=V(0,1,0).addScaledVector(tn,-tn.y).normalize();q.sp.position.copy(p).addScaledVector(up,r*.8);q.sp.quaternion.setFromUnitVectors(V(0,1,0),up);q.sp.scale.set(r*.55,r*.85,r*.55);q.bl.position.copy(p).addScaledVector(up,-r*.25);q.bl.scale.set(r*.9,r*.8,r*.95)}
   hd.position.copy(H);g.updateMatrixWorld(true);hd.lookAt(g.localToWorld(tgt.clone()));hd.rotateX(pitch-.08*open);jaw.rotation.x=open*.62;mouth.visible=open>.05;
   ey.forEach(e=>{e.lid.rotation.x=lerp(1.65,-.55,eye);e.gl.material.opacity=eye*.85;e.w.material.color.setRGB(lerp(.25,1,eye),lerp(.18,.76,eye),lerp(.05,.16,eye))});
   loops.forEach((l,i)=>{const k=clamp(thread*3-i);l.visible=k>0;l.scale.set(.98*lerp(1.7,1,E3(k)),.82*lerp(1.7,1,E3(k)),1)});knot.visible=thread>.98;
   seal.visible=se>0;seal.scale.setScalar(lerp(1.6,1,E3(clamp(se*3))));flash.visible=se>0&&se<1;flash.material.opacity=Math.sin(PI*clamp(se))*.95;flash.scale.setScalar(lerp(.5,2.6,se));thM.emissiveIntensity=.15+1.4*Math.sin(PI*clamp(se))+(se>=1?.25:0)}};
 D.pose(0);D.snout=z=>{hd.updateMatrixWorld(true);return hm.localToWorld(V(0,-.05,z==null?.65:z))};D.nostril=k=>{hd.updateMatrixWorld(true);return nos[k].getWorldPosition(V())};return D}
// smoke: drifting soft particles (stateless)
function smoke(s,n,col,size,op=.35){const o=points(n,col,size,soft('rgba(255,255,255,1)'));o.material.opacity=op;o.material.blending=T.NormalBlending;o.renderOrder=4;s.add(o);o.run=(t,src,o2={})=>{const{life=4,vel=V(0,.6,0),spread=.6,grow=1,amt=1,drift=V(0,0,0)}=o2;for(let i=0;i<n;i++){const ph=rnd(i+.13),a=((t/life+ph)%1),q=i*3;if(rnd(i+.77)>amt){o.p[q+1]=-99;continue}const S0=typeof src=='function'?src(i):src;o.p[q]=S0.x+(rnd(i+.3)-.5)*spread*(1+a*grow)+vel.x*a*life+drift.x*a*a*life+.2*Math.sin(t*.7+i);o.p[q+1]=S0.y+(rnd(i+.5)-.5)*spread*.4+vel.y*a*life+drift.y*a*a*life;o.p[q+2]=S0.z+(rnd(i+.7)-.5)*spread*(1+a*grow)+vel.z*a*life+drift.z*a*a*life}o.geo.attributes.position.needsUpdate=true};return o}
// interior scenes
function inside(s,hemi,fog){s.add(new T.HemisphereLight(...hemi));s.fog=new T.FogExp2(...fog);s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};s.tick=()=>{};s.fl=new T.DirectionalLight('#ffe8d0',.35);s.add(s.fl,s.fl.target)}
// ======== the city of Rome: a square with the stair down to the pit, a temple, the Lateran basilica, houses
const PX=0,PZ=-1.5; // centre of the opening to the pit
S.city=(mode='rd')=>{const s=new T.Scene();light(s,mode,16);const night=mode=='rn';
 const gs=new T.Shape([[-45,-45],[45,-45],[45,45],[-45,45]].map(p=>new T.Vector2(...p)));const hole=new T.Path([[PX-1.1,-(PZ-1.5)],[PX+1.1,-(PZ-1.5)],[PX+1.1,-(PZ+1.5)],[PX-1.1,-(PZ+1.5)]].map(p=>new T.Vector2(...p)));gs.holes.push(hole);const gg=new T.ShapeGeometry(gs);gg.rotateX(-PI/2);
 const uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4);s.add(mesh(gg,M({map:paveT(1,1),color:night?'#b8b0a8':'#d8ccb4'}),[0,0,0],[0,0,0],1,{c:0}));
 const stn=M({map:stoneT('#cfc4ac',1,1,'#7a705c')}),dk=new T.MeshBasicMaterial({color:'#020203'});
 // the stair well: low wall around, steps going down into black
 const wl=G();[[0,-1.6,2.6,.2],[0,1.6,2.6,.2]].forEach(([x,z,w,d])=>wl.add(box(w,.7,d,stn,[x,.35,z])));wl.add(box(.2,.7,3.0,stn,[-1.2,.35,0]),box(.2,.7,3.0,stn,[1.2,.35,0]));wl.add(box(.2,.25,3.2,stn,[1.2,.82,0]),box(.2,.25,3.2,stn,[-1.2,.82,0]));for(let i=0;i<9;i++)wl.add(box(2.2,.22,.36,stn,[0,-.11-i*.22,1.3-i*.32]));wl.add(box(2.2,4,3,dk,[0,-4.2,0]),box(2.6,2.6,.1,dk,[0,-1.3,-1.4]));wl.position.set(PX,0,PZ);s.add(ink(wl));
 s.mouth=V(PX,-.5,PZ-.6);
 // houses (insulae) round the square
 const tm=M({map:tileT(3,2)}),PC=['#e0a870','#d88a64','#ecd8b0','#c87a50','#e8c48a','#d8a888','#c89870'];
 const house=(x,z,ry,w,h,i)=>{const g=G();g.add(box(w,h,4,M({map:plasterT(PC[i%7])}),[0,h/2,-2]));const r=roofP(w+.5,1.1,4.6,tm);r.position.set(0,h,-2);g.add(r);
  const na=Math.max(1,Math.floor(w/1.7));for(let k=0;k<na;k++){const ax=(k-(na-1)/2)*1.7;const as=new T.Shape();as.moveTo(-.55,0);as.lineTo(-.55,1.3);as.absarc(0,1.3,.55,PI,0,true);as.lineTo(.55,0);g.add(mesh(new T.ShapeGeometry(as),new T.MeshBasicMaterial({color:night&&rnd(i*7+k)>.55?'#ff9a48':'#1a120c'}),[ax,0,.012],[0,0,0],1,{c:0,r:0}));
   for(const fy of[2.6,3.9])if(fy<h-.6)g.add(mesh(new T.PlaneGeometry(.5,.65),new T.MeshBasicMaterial({color:night&&rnd(i*5+k+fy)>.5?'#ffb060':'#2a2018'}),[ax,fy,.011],[0,0,0],1,{c:0,r:0}),box(.62,.06,.12,stn,[ax,fy-.35,.05]))}
  if(h>4.2)g.add(box(w*.8,.08,.6,M({map:TX.wood('#5a3a22',4)}),[0,2.1,.3]),...[-1,1].map(q=>box(.06,.5,.06,M({color:'#4a2c18'}),[q*w*.38,2.35,.58])));
  g.position.set(x,0,z);g.rotation.y=ry;s.add(ink(g));return g};
 house(-8,-9,0,4.4,5.4,0);house(-3.5,-11,0,4.2,6.4,1);[-5.2,-.6,4].forEach((z,i)=>house(-7,z,PI/2,4.2,4.6+i*.6,i+2));house(-6,8.5,PI*.85,4,4.8,5);
 // the temple of the old gods, on its podium
 const tp=G(box(7,1.6,9,stn,[0,.8,-4.5]));for(let i=0;i<6;i++)tp.add(cyl(.32,.36,5,M({map:fluteT('#ece4d2')}),[-2.75+i*1.1,4.1,-.6],[0,0,0],{n:20}),box(.8,.25,.8,stn,[-2.75+i*1.1,1.72,-.6]),box(.85,.3,.85,stn,[-2.75+i*1.1,6.7,-.6]));
 tp.add(box(7.2,.7,1.4,stn,[0,7.15,-.6]),box(6.4,5.2,7,M({map:plasterT('#e4d8be')}),[0,4.2,-5.2]));const pd=roofP(7.6,2,9.5,M({map:tileT(2,2)}));pd.position.set(0,7.5,-4.6);tp.add(pd);const pf=roofP(7.2,1.8,.3,stn);pf.position.set(0,7.5,.15);tp.add(pf);
 for(let i=0;i<6;i++)tp.add(box(7-i*.0,.2,.4,stn,[0,1.5-i*.27,.4+i*.4]));tp.add(mesh(new T.PlaneGeometry(1.6,3),new T.MeshBasicMaterial({color:'#1a120c'}),[0,3.1,-1.69],[0,0,0],1,{c:0,r:0}));
 tp.add(box(.9,1.0,.9,stn,[2.2,.5,3.4]));s.altar=fire(tp,[2.2,1.3,3.4],1.8,0);s.altar.f1.material.opacity=1;tp.position.set(-1.5,0,-16);tp.rotation.y=.12;s.add(ink(tp));s.temple=tp;
 // the Lateran: brick basilica with arched windows; the octagonal baptistery font in front
 const bm=M({map:brickT('#b8653e',4,3)}),bas=G(box(9,8,16,bm,[0,4,-8]));const gb=roofP(9.6,2.8,16.6,tm);gb.position.set(0,8,-8);bas.add(gb);const gw=roofP(9,2.6,.5,bm);gw.position.set(0,8,.0);bas.add(gw);
 for(let k=0;k<3;k++){const as=new T.Shape();as.moveTo(-.6,0);as.lineTo(-.6,1.6);as.absarc(0,1.6,.6,PI,0,true);as.lineTo(.6,0);bas.add(mesh(new T.ShapeGeometry(as),new T.MeshBasicMaterial({color:night?'#ffae58':'#2a1a10'}),[(k-1)*2.4,4.4,.012],[0,0,0],1,{c:0,r:0}))}
 const ds=new T.Shape();ds.moveTo(-1,0);ds.lineTo(-1,2.2);ds.absarc(0,2.2,1,PI,0,true);ds.lineTo(1,0);bas.add(mesh(new T.ShapeGeometry(ds),new T.MeshBasicMaterial({color:night?'#ffa040':'#ffc070'}),[0,0,.013],[0,0,0],1,{c:0,r:0}),mesh(new T.TorusGeometry(1.15,.14,8,30,PI),stn,[0,2.2,.06]));
 bas.add(mesh(new T.PlaneGeometry(1.4,1.4),new T.MeshBasicMaterial({map:tex(128,128,(x,w,h)=>{x.fillStyle='#e8c050';x.fillRect(0,0,w,h);x.strokeStyle='#7a1a1a';x.lineWidth=12;x.beginPath();x.moveTo(64,10);x.lineTo(64,118);x.moveTo(30,30);x.lineTo(98,98);x.moveTo(98,30);x.lineTo(30,98);x.stroke();x.beginPath();x.arc(80,40,22,PI*.6,PI*2.2);x.stroke()}),transparent:false}),[0,6.6,.02],[0,0,0],1,{c:0,r:0}));
 bas.position.set(9.5,0,-3);bas.rotation.y=-PI/2+.15;s.add(ink(bas));s.basDoor=V(9.5-.3,0,-3);
 const font=G(cyl(1.4,1.5,.8,M({map:marbleT('#f0ece4',2,1)}),[0,.4,0],[0,0,0],{n:8}),cyl(1.2,1.2,.04,new T.MeshStandardMaterial({color:'#5aa8c8',roughness:.05,metalness:.3,transparent:true,opacity:.85}),[0,.78,0],[0,0,0],{n:8}));font.position.set(5.2,0,2.2);s.add(ink(font));s.FONT=[5.2,2.2];
 // umbrella pines and a cypress
 const pm=M({color:'#2e4a2a'}),tw=M({map:TX.wood('#5a4434',1)});[[-11,-4],[12,6],[-12,4],[3,-20],[13,-12]].forEach(([x,z],i)=>{s.add(ink(G(cyl(.18,.26,5,tw,[x,2.5,z]),sph(2.4,pm,[x,5.6,z],[1,.38,1]),sph(1.7,pm,[x+.8,5.9,z+.5],[1,.35,1]))))});
 // the Colosseum in the distance, and the hills
 const cT=tex(512,128,(x,w,h)=>{x.fillStyle='#d8c4a0';x.fillRect(0,0,w,h);for(let r=0;r<3;r++)for(let i=0;i<16;i++){x.fillStyle='#4a3a2a';x.beginPath();x.moveTo(i*32+8,r*40+38);x.lineTo(i*32+8,r*40+16);x.arc(i*32+16,r*40+16,8,PI,0);x.lineTo(i*32+24,r*40+38);x.fill()}x.fillStyle='rgba(0,0,0,.15)';x.fillRect(0,120,w,8)},6,1);
 const col=mesh(new T.CylinderGeometry(9,9,7,64,1,true),M({map:cT,side:2}),[-22,3.5,-44],[0,0,0],[1,1,.8],{c:0});s.add(col);
 s.add(K.mountains(80,10,night?'#1a2240':'#9a8aa0',3,300).rotateY(PI),K.mountains(-70,8,night?'#141c34':'#a898a8',7,300));
 // night: torches on the walls
 s.torch=[];if(night){[[-4.9,-1.2],[-4.9,3.2],[7.3,-6]].forEach(([x,z],i)=>{s.add(box(.08,.5,.08,M({color:'#3a2a1a'}),[x,2.4,z]));s.torch.push(fire(s,[x,2.75,z],.8,i==0?3:0))})}
 s.smk=smoke(s,night?300:1,'#8aa890',2.6,.2);
 // cast
 s.SY=sylvester();s.pr=[0,1].map(priestY);s.so=[0,1].map(sorcerer);s.cz=[0,1,2,3,4,5,6,7].map(citizen);[s.SY,...s.pr,...s.so,...s.cz].forEach(p=>s.add(p.g));s.st=staff();s.add(s.st);s.ln=[lantern(0),lantern(0)];s.ln.forEach(l=>s.add(l));
 const tk=s.tick;s.tick=(t,o={})=>{tk(t);s.torch.forEach(f=>{f.tick(t);f.set(o.torch==null?1:o.torch)});s.altar.tick(t);s.altar.set(o.altar==null?1:o.altar);s.ln.forEach(l=>l.tick(t));
  if(night)s.smk.run(t,i=>V(PX+(rnd(i+.4)-.5)*1.6,-.3,PZ+(rnd(i+.9)-.5)*2.2),{life:6,vel:V(0,.35,0),drift:V(.15,.05,.55),spread:1.2,grow:3,amt:o.smoke==null?1:o.smoke});else s.smk.visible=false};
 s.reset=()=>{[s.SY,...s.pr,...s.so,...s.cz].forEach(p=>{p.re();p.g.visible=false});s.st.visible=false;s.ln.forEach(l=>{l.visible=false;l.li=7})};return s};
// ======== the emperor's hall
S.hall=()=>{const s=new T.Scene();inside(s,['#d8c8e8','#4a3020',.75],['#2a1a14',.03]);
 s.add(mesh(new T.PlaneGeometry(30,40),M({map:marbleT('#e8e0d0',6,8),roughness:.35}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const fl=M({map:fluteT('#efe6d6')}),cap=M({color:'#e6dcc8'});for(const x of[-3.6,3.6])for(let i=0;i<6;i++){const z=2-i*3;s.add(ink(G(cyl(.34,.38,7,fl,[x,3.5,z],[0,0,0],{n:20}),box(.9,.3,.9,cap,[x,.15,z]),box(1,.4,1,cap,[x,7.2,z]))))}
 s.add(box(30,.6,40,M({color:'#3a2a24'}),[0,7.8,-5]),box(.4,9,40,M({map:plasterT('#8a4a3a',4,1)}),[-6.5,4,-5]),box(.4,9,40,M({map:plasterT('#8a4a3a',4,1)}),[6.5,4,-5]));
 const ap=mesh(new T.CylinderGeometry(4.2,4.2,8,40,1,true,PI/2,PI),M({map:tex(512,256,(x,w,h)=>{x.fillStyle='#6a2a3a';x.fillRect(0,0,w,h);x.fillStyle='#d8a838';x.fillRect(0,h*.7,w,8);x.fillRect(0,h*.2,w,6);for(let i=0;i<12;i++){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(i*43,0,14,h)}},2,1),side:2}),[0,4,-12.5],[0,0,0],1,{c:0});s.add(ap);
 [[3,.25,2.6],[2.4,.25,2.0],[1.8,.25,1.4]].forEach(([w,h,d],i)=>s.add(box(w*1.5,h,d,M({map:marbleT('#d8ccb8',1,1)}),[0,.125+i*.25,-11.2+i*.25])));
 const th=G(box(1.3,.6,.9,goldM,[0,.3,0]),box(1.3,1.5,.18,M({color:'#5a1a4a'}),[0,1.2,-.38]),box(1.4,.18,.24,goldM,[0,1.95,-.38]),box(.14,.75,.9,goldM,[-.62,.75,0]),box(.14,.75,.9,goldM,[.62,.75,0]),box(1.1,.15,.8,M({color:'#8a2a6a'}),[0,.65,.02]));th.position.set(0,.75,-11.4);s.add(ink(th));s.THR=[0,.75,-11.0];
 // purple hangings
 for(const x of[-5.2,5.2])s.add(mesh(new T.PlaneGeometry(2,6,8,1),M({map:TX.cloth('#5a1a5a',2,2,(x,w,h)=>{x.fillStyle='#e0b040';x.fillRect(0,h-20,w,14)}),side:2}),[x,4.2,-9],[0,x<0?.5:-.5,0],1,{c:0}));
 s.br=[[-2.2,-9.6],[2.2,-9.6]].map(([x,z],i)=>{s.add(ink(G(cyl(.35,.12,.4,M({color:'#8a6a35',metalness:.7,roughness:.4}),[x,1.2,z]),cyl(.05,.08,1.0,M({color:'#5a4425',metalness:.6}),[x,.5,z]))));return fire(s,[x,1.55,z],1.4,5)});
 s.ray=rays(6,V(.5,.8,.6),V(0,0,-6),24,'255,220,170',5);s.add(s.ray);const sun=dirL(s,[12,20,10],1.6,'#ffd8a8',12,[0,0,-6]);
 s.dust=points(140,'#fff2d8',.03,soft('rgba(255,245,220,1)'));s.dust.material.blending=T.AdditiveBlending;s.dust.material.opacity=.4;s.add(s.dust);
 s.C=constantine();s.ip=[0,1,2].map(idolPriest);s.SY=sylvester();[s.C,...s.ip,s.SY].forEach(p=>s.add(p.g));
 s.tick=(t,o={})=>{s.br.forEach(f=>f.tick(t));s.ray.set(.8,t);const p=s.dust.p;for(let i=0;i<140;i++){p[i*3]=-4+rnd(i)*8+.1*Math.sin(t*.3+i);p[i*3+1]=.3+((rnd(i+.4)*6+t*.05*(rnd(i+.7)-.4))%6+6)%6;p[i*3+2]=-11+rnd(i+.8)*12}s.dust.geo.attributes.position.needsUpdate=true};
 s.reset=()=>{[s.C,...s.ip,s.SY].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== Sylvester's room at night
S.room=()=>{const s=new T.Scene();inside(s,['#3a4a7a','#1a1210',.45],['#0a0c14',.03]);
 const sw=M({map:stoneT('#9a8a74',3,2,'#5a4a3a')});s.add(mesh(new T.PlaneGeometry(14,14),M({map:tileT(5,5),color:'#9a8070'}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(10,6,.3,sw,[0,3,-3.2]),box(.3,6,10,sw,[-3.6,3,0]),box(.3,6,10,sw,[3.6,3,0]),box(10,.3,10,M({map:TX.wood('#3a2a1a',6,2,2)}),[0,5.4,0]));
 for(let i=-3;i<=3;i++)s.add(ink(G(box(.24,.24,9,M({map:TX.wood('#4a3020',1)}),[i*1.1,5.15,0]))));
 // window with moonlight
 s.add(mesh(new T.PlaneGeometry(1,1.5),new T.MeshBasicMaterial({color:'#2a3a6a'}),[-3.44,3.2,-1.0],[0,PI/2,0],1,{c:0,r:0}),box(.35,.12,1.2,sw,[-3.42,2.4,-1.0]));const moon=dirL(s,[-14,9,-4],.9,'#8aa8ff',8,[0,0,0]);
 // wall painting: the chi-rho in a wreath
 s.add(mesh(new T.PlaneGeometry(1.2,1.2),new T.MeshStandardMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#d8c8a8';x.fillRect(0,0,w,h);x.strokeStyle='#3a6a2a';x.lineWidth=16;x.beginPath();x.arc(128,128,100,0,7);x.stroke();x.strokeStyle='#8a1a1a';x.lineWidth=18;x.beginPath();x.moveTo(128,40);x.lineTo(128,216);x.moveTo(66,66);x.lineTo(190,190);x.moveTo(190,66);x.lineTo(66,190);x.stroke();x.lineWidth=14;x.beginPath();x.arc(150,72,30,PI*.55,PI*2.35);x.stroke()}),roughness:.9}),[.6,3.0,-3.04],[0,0,0],1,{c:0}));
 // table, lamp, scroll, mat
 const wd=M({map:TX.wood('#5a3a22',3)});s.add(ink(G(box(1.4,.08,.8,wd,[2.2,.9,-1.8]),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>box(.08,.9,.08,wd,[2.2+a*.6,.45,-1.8+b*.32])),cyl(.06,.06,.6,M({color:'#e8dcb8'}),[2.0,1.0,-1.7],[0,0,PI/2]))));
 const lamp=G(sph(.12,M({color:'#b86a3a'}),[0,0,0],[1,.5,1.4]),cyl(.03,.03,.1,M({color:'#b86a3a'}),[0,0,.18],[PI/2,0,0]));lamp.position.set(2.5,1.0,-1.7);s.add(ink(lamp));s.lamp=fire(s,[2.5,1.08,-1.52],.55,0);const ll=new T.PointLight('#ffa860',5,9,1.5);ll.position.set(2.5,1.3,-1.4);ll.castShadow=true;ll.shadow.mapSize.set(1024,1024);ll.shadow.bias=-.004;s.add(ll);
 s.add(box(1,.12,2.2,M({map:TX.cloth('#8a7a5a',2,3)}),[-1.9,.06,-.4]));
 s.SY=sylvester();s.PE=peterFig();[s.SY,s.PE].forEach(p=>s.add(p.g));s.pg=glow('rgba(255,236,190,1)',3);s.add(s.pg);s.pl=new T.PointLight('#ffe8c0',0,10,1.4);s.add(s.pl);s.ray=rays(7,V(-.2,1,.15),V(-.6,0,-.4),18,'255,240,200',2.2);s.add(s.ray);
 s.sp=points(120,'#fff6d8',.04,soft('rgba(255,250,230,1)'));s.sp.material.blending=T.AdditiveBlending;s.add(s.sp);
 s.tick=(t,o={})=>{s.lamp.tick(t);ll.intensity=5*(1+.08*Math.sin(t*11));const k=o.peter||0;s.pg.material.opacity=.35*k;s.pl.intensity=3*k;s.ray.set(k,t);s.sp.material.opacity=.8*k;const P_=s.sp.p,c=s.PE.g.position;for(let i=0;i<120;i++){const a=((t*.15+rnd(i))%1);P_[i*3]=c.x+(rnd(i+.2)-.5)*1.6+.2*Math.sin(t+i);P_[i*3+1]=.2+a*3;P_[i*3+2]=c.z+(rnd(i+.5)-.5)*1.4}s.sp.geo.attributes.position.needsUpdate=true;s.pg.position.set(c.x,1.6,c.z-.25);s.pl.position.set(c.x+.6,2.2,c.z+.8)};
 s.reset=()=>{[s.SY,s.PE].forEach(p=>{p.re();p.g.visible=false})};return s};
// ======== the pit: a stair winding down the wall of a cavern to the dragon's floor
const SR=7.4,A0=3.75,DA=.068,NS=48,STY=i=>13.6-i*.283;
const stepP=i=>{const a=A0-i*DA;return[Math.sin(a)*SR,STY(i),Math.cos(a)*SR,a]};
const DC=[-.6,0,-1.2]; // dragon's centre
S.pit=()=>{const s=new T.Scene();inside(s,['#4a6478','#141a1e',1.1],['#070b0e',.022]);s.fl.intensity=.35;s.fl.color.set('#a8c0d8');
 const rT=rockT('#4a4440',6,3);const wg=new T.CylinderGeometry(9,8.4,20,72,24,true),wp=wg.attributes.position;for(let i=0;i<wp.count;i++){const x=wp.getX(i),y=wp.getY(i),z=wp.getZ(i),a=Math.atan2(x,z),k=1+.06*Math.sin(a*7+y*.8)+.04*Math.sin(a*17-y*1.7)+.03*Math.sin(y*3.1+a*3);wp.setXYZ(i,x*k,y,z*k)}wg.computeVertexNormals();s.add(mesh(wg,M({map:rT,bumpMap:rT,bumpScale:4,side:2,roughness:.95}),[0,9.5,0],[0,0,0],1,{c:0}));
 const fT=rockT('#3a3632',8,8);s.add(mesh(new T.CircleGeometry(10,64),M({map:fT,bumpMap:fT,bumpScale:3}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const stn=M({map:stoneT('#7a7064',1,1,'#3a342c')});for(let i=0;i<NS;i++){const[x,y,z,a]=stepP(i);s.add(mesh(new T.BoxGeometry(1.5,.283,.62),stn,[x,y-.14,z],[0,a+PI/2,0]))}
 // under the stair: rough rock ledge
 for(let i=0;i<NS;i+=2){const[x,y,z,a]=stepP(i);s.add(mesh(new T.BoxGeometry(1.4,1.2,.7),M({map:rT}),[x*1.03,y-.9,z*1.03],[0,a+PI/2,0],1,{c:0}))}
 // the opening far above: a hole of grey light
 s.add(mesh(new T.CircleGeometry(2.2,40),new T.MeshBasicMaterial({color:'#8a9aa8',fog:false}),[-3.6,19.4,-4.6],[PI/2,0,0],1,{c:0,r:0}));const top=new T.SpotLight('#a8b8d0',90,40,.45,.6,1.2);top.position.set(-3.6,19,-4.6);top.target.position.set(-3.2,10,-4.4);s.add(top,top.target);
 // stalagmites and fallen rocks
 for(let i=0;i<22;i++){const a=rnd(i)*PI*2,r=4.6+rnd(i+.4)*3.4,h=.4+rnd(i+.7)*1.6;s.add(ink(G(mesh(new T.ConeGeometry(.25+rnd(i+.2)*.3,h,7),M({map:rT}),[Math.sin(a)*r,h/2,Math.cos(a)*r],[0,0,(rnd(i+.9)-.5)*.2]))))}
 for(let i=0;i<14;i++){const a=rnd(i+3)*PI*2,r=3.8+rnd(i+.4)*4.5;s.add(ink(G(mesh(new T.IcosahedronGeometry(.25+rnd(i+.6)*.35,1),M({map:rT}),[Math.sin(a)*r,.15,Math.cos(a)*r],[rnd(i),rnd(i+1),0],[1,.6,1]))))}
 s.D=dragon();s.D.g.position.set(...DC);s.add(s.D.g);
 s.gl=new T.PointLight('#5aba7a',5,14,1.3);s.gl.position.set(DC[0],2.4,DC[2]+.5);s.add(s.gl);
 s.aux=new T.PointLight('#9ab8e0',0,10,1.4);s.add(s.aux);s.mist=smoke(s,160,'#6a9a78',3.4,.13);s.breath=smoke(s,160,'#9ab8a0',1.3,.3);
 s.SY=sylvester();s.pr=[0,1].map(priestY);s.so=[0,1].map(sorcerer);[s.SY,...s.pr,...s.so].forEach(p=>s.add(p.g));s.st=staff();s.add(s.st);s.ln=[lantern(1),lantern(0)];s.ln.forEach(l=>s.add(l));
 s.tick=(t,o={})=>{const D=s.D;const dd={...(o.d||{})};dd.tgt=V(...(dd.tgt||[3.4,1.6,4.6])).sub(V(...DC));D.pose(t,dd);s.gl.intensity=o.gl==null?3:o.gl;
  s.mist.run(t,i=>V(DC[0]+(rnd(i+.3)-.5)*9,.2,DC[2]+(rnd(i+.6)-.5)*9),{life:9,vel:V(.08,.06,.05),spread:1,grow:1,amt:o.mist==null?1:o.mist});
  const bk=o.breath||0;s.breath.visible=bk>0;if(bk>0){D.g.updateMatrixWorld(true);const n0=D.nostril(0),n1=D.nostril(1),dir=V(0,0,1).applyQuaternion(D.hd.getWorldQuaternion(new T.Quaternion()));s.breath.run(t,i=>i%2?n0:n1,{life:2.2,vel:dir.multiplyScalar(1.2).add(V(0,.25,0)),spread:.15,grow:5,amt:bk});s.breath.material.opacity=.3*Math.min(1,bk*1.5)}
  s.ln.forEach(l=>l.tick(t))};
 s.reset=()=>{[s.SY,...s.pr,...s.so].forEach(p=>{p.re();p.g.visible=false});s.st.visible=false;s.ln.forEach(l=>{l.visible=false});s.aux.intensity=0};
 s.onStep=(p,i,ry,dy=0)=>{const k=Math.floor(i),f=i-k,a=stepP(Math.min(k,NS-1)),b=stepP(Math.min(k+1,NS-1));const x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f),z=lerp(a[2],b[2],f);const r=.94;s.at(p,x*r,z*r,ry==null?lerp(a[3],b[3],f)-PI/2:ry,y+dy);return[x*r,y,z*r]};return s};
// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const MOVE=P(9,1).s,EYES=P(10,0).s+.35,STENCH=P(10,1).s,NAME=P(11,1).s,STAY=P(11,4).s,TIE0=P(12,0).s,TIE1=P(12,1).e,SEAL=P(12,3).s+.1,STILL=P(13,0).s+.4,PETER=P(5,2).s-.3,HALO=P(16,5).s,LAST=P(17,3).s,ALT=P(15,2).s;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const bless=(p,t,k=1)=>p.arms([-.3,lerp(.85,1.55,k)+.03*Math.sin(t*2),lerp(.1,.45,k)],[.3,.85,.12]);
const lanternHand=(s,p,l,hand)=>{l.visible=true;holdAt(l,p,hand||p.hR,-.18)};
const staffHand=(s,p)=>{s.st.visible=true;holdAt(s.st,p,p.hL,-.35)};
const carryL=p=>p.arms([-.36,1.0,.34],[.3,.85,.12]);
const sitThrone=(s,p)=>{s.at(p,s.THR[0],s.THR[2],0,s.THR[1]-.55+.1);p.arms([-.42,.95,.34],[.42,.95,.34])};
const DT=(t,o)=>o; // dragon pose passthrough
// 0 hook: under the city of Rome there was a pit / something down there was breathing
add(0,p_(0,2),'city:rn',(s,t,u)=>{s.tick(t,{});const e=E3(u);look([lerp(-6,-2.6,e),lerp(14,4.2,e),lerp(16,6.4,e)],[PX,lerp(1.5,-.2,e),PZ],lerp(46,42,e))});
add(p_(0,2),st(1),'pit:',(s,t,u)=>{s.tick(t,{gl:2.2,d:{eye:0,br:1.6,lift:0},mist:1});const e=E3(u);look([lerp(4.2,3.1,e),lerp(3.4,2.0,e),lerp(6.2,4.4,e)],[.6,.5,.6],40)});
// 1 title: Rome, in the days of Constantine
add(st(1),st(2),'city:rd',(s,t,u)=>{s.tick(t);s.cz.slice(0,5).forEach((p,i)=>{const x=-4+i*2.1,z=lerp(5,1,u)+i*.4;s.at(p,x,z,PI+.2*(i%2?1:-1),walk(p,t+i,4,.15));p.step(t+i,4,.14);p.face(t+i,{})});const e=E3(u);look([lerp(3,0,e),lerp(5,3.4,e),lerp(15,13,e)],[-1.4,4,-14],46)});
// 2 its bishop was an old man; Pope Saint Sylvester the First
add(st(2),p_(2,1),'city:rd',(s,t,u)=>{s.tick(t);const Y=s.SY,bd=s.basDoor;s.at(Y,lerp(8.2,7.0,u),-2.6,-PI/2+.15,walk(Y,t,3,.08));Y.step(t,3,.1);staffHand(s,Y);Y.face(t,{open:.8,smile:.3});[[6.3,-.4],[5.4,-4.0],[6.6,-4.6]].forEach(([x,z],i)=>{const p=s.cz[i+2];s.at(p,x,z,ryTo(x,z,7.2,-2.6));p.face(t+i,{open:.85,smile:.4});pray(p)});const e=E3(u);look([lerp(2.6,3.0,e),1.9,lerp(.6,0,e)],[7.4,1.5,-2.6],40)});
add(p_(2,1),st(3),'city:rd',(s,t,u)=>{s.tick(t);const Y=s.SY;s.at(Y,7.0,-2.6,-PI/2+.3);staffHand(s,Y);const k=ss(.15,.6,u);Y.arms([-.3,lerp(.85,1.5,k),lerp(.1,.42,k)],[.3,.82,.14]);staffHand(s,Y);Y.face(t,{open:.85,smile:.55,ly:.05});const[c,h]=front(Y,lerp(1.15,.95,u),-.35,-.05);look(c,[h[0],h[1]-.12,h[2]],36)});
// 3 a dragon lived in a pit under the city; its breath rose like smoke; three hundred a day
add(st(3),p_(3,2),'pit:',(s,t,u)=>{s.tick(t,{gl:3.2,d:{eye:.0,br:1.4},mist:1});const a=lerp(.2,1.4,E3(u));look([DC[0]+Math.sin(a)*6.2,lerp(4.4,3.4,u),DC[2]+Math.cos(a)*6.2],[DC[0],.6,DC[2]],42)});
add(p_(3,2),st(4),'city:rn',(s,t,u)=>{s.tick(t,{torch:1-.75*ss(.4,.9,u)});[[-3,2.5],[-1.6,3.4],[1.8,2.8],[3.2,3.8],[-.2,4.4]].forEach(([x,z],i)=>{const p=s.cz[i];const k=ss(i*.1,.4+i*.1,u);s.at(p,x+(x>0?1:-1)*k*2.2,z+k*1.5,lerp(PI,x>0?.9:-.9,k),walk(p,t*1.3+i,6,.1)*k);p.step(t*1.3+i,6,.18*k);p.arms([-.12,1.68,.3],[.25,1.0,.25]);p.face(t+i,{open:.5,fear:.7,ly:-.2})});const e=E3(u);look([lerp(.4,-.4,e),lerp(1.3,1.7,e),lerp(8.5,7.6,e)],[PX,1.2,PZ],46)});
// 4 the priests of the old gods go to the emperor
add(st(4),p_(4,2),'hall:',(s,t,u)=>{s.tick(t);sitThrone(s,s.C);s.C.face(t,{open:.85,stern:.5});s.ip.forEach((p,i)=>{const x=(i-1)*1.3,z=lerp(-4.2,-6.8,ss(0,.7,u))+Math.abs(i-1)*.4;s.at(p,x,z,PI+(i-1)*.12,walk(p,t+i,3.6,.1)*(1-ss(.6,.75,u)));if(ss(0,.7,u)<1)p.step(t+i,3.6,.12);p.face(t+i,{open:.8,stern:.7})});const e=E3(u);look([lerp(-.6,.4,e),lerp(1.9,2.2,e),lerp(.4,-1.6,e)],[0,1.6,-10],40)});
add(p_(4,2),st(5),'hall:',(s,t,u)=>{s.tick(t);sitThrone(s,s.C);s.C.face(t,{open:.85,fear:.25,lx:.25});const a=s.ip[0];s.at(a,-.7,-7.1,PI-.25);a.arms([-.4,1.5,.65],[.3,.85,.12]);a.face(t,{open:.85,stern:1,mouth:talk(t,P(4,2).s,P(4,3).e,.16)});s.at(s.ip[1],.7,-6.8,PI+.2);s.ip[1].face(t,{open:.8,stern:.8});const e=E3(u);look([lerp(.9,.7,e),lerp(2.0,1.95,e),lerp(-10.3,-10.0,e)],[-.5,1.65,-7.1],40)});
// 5 Sylvester prayed; that night Saint Peter came in a dream
const KNE=(s,p,x,z,ry)=>{s.at(p,x,z,ry,-.48);p.hd.rotation.x=.18};
add(st(5),p_(5,1),'room:',(s,t,u)=>{s.tick(t);const Y=s.SY;KNE(s,Y,-.2,-.6,-.2+PI*0+PI);Y.g.rotation.y=PI-.15;pray(Y);Y.face(t,{open:.25});const e=E3(u);look([lerp(.4,.1,e),lerp(1.6,1.45,e),lerp(-3.0,-2.5,e)],[-.2,1.2,-.6],40)});
add(p_(5,1),st(6),'room:',(s,t,u)=>{const k=ss(PETER,PETER+1.2,t);s.tick(t,{peter:k});const Y=s.SY;KNE(s,Y,.4,.9,-PI*.8);Y.hd.rotation.x=lerp(.18,-.2,k);pray(Y);Y.face(t,{open:lerp(.3,1,k),awe:k});const E=s.PE;s.at(E,-.8,-1.3,.5);E.g.position.y=.1+.05*Math.sin(t*1.2);E.g.scale.setScalar(lerp(.98,1,k));E.g.visible=k>.02;E.g.traverse(o=>{if(o.material&&o.material.transparent===false&&o.material.opacity!=null){}});E.arms([-.3,1.2,.3],[.35,1.0,.28]);holdAt(E.keys,E,E.hL,-.12);E.face(t,{open:.85,smile:.3});const e=E3(u);look([lerp(2.8,2.6,e),lerp(1.5,1.6,e),lerp(1.9,2.3,e)],[-.5,1.4,-.9],42)});
// 6 Peter's words: go down; take two priests; bind its mouth with a thread; seal it with the cross
add(st(6),p_(6,2),'room:',(s,t,u)=>{s.tick(t,{peter:1});const E=s.PE;s.at(E,-.8,-1.3,.5,.12);E.arms([-.45,1.35,.5],[.35,1.0,.28]);holdAt(E.keys,E,E.hL,-.12);E.face(t,{open:.85,mouth:talk(t,P(6,0).s,P(6,1).e)});const[c,h]=front(E,lerp(1.05,.9,u),.35,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(6,2),p_(6,3),'room:',(s,t,u)=>{s.tick(t,{peter:1});const Y=s.SY;KNE(s,Y,.4,.9,-PI*.8);Y.hd.rotation.x=-.2;pray(Y);Y.face(t,{open:1,awe:.8,lx:.3,ly:.25});const[c,h]=front(Y,lerp(.95,.82,u),-.3,.0);look(c,[h[0],h[1]-.12,h[2]],36)});
add(p_(6,3),st(7),'room:',(s,t,u)=>{s.tick(t,{peter:1});const E=s.PE,Y=s.SY;s.at(E,-.8,-1.3,.5,.12);const k=ss(.2,.8,u);E.arms([-.3+.25*Math.sin(clamp(u*2-.4)*PI*2)*k,lerp(1.2,1.55,k)-.3*clamp(u*2-1.1)*k,.5],[.35,1.0,.28]);holdAt(E.keys,E,E.hL,-.12);E.face(t,{open:.85,mouth:talk(t,P(6,3).s,P(6,4).e)});KNE(s,Y,.4,.9,-PI*.8);Y.hd.rotation.x=-.2;pray(Y);Y.face(t,{open:1,awe:.6});const e=E3(u);look([lerp(2.4,2.1,e),lerp(1.5,1.6,e),lerp(2.8,3.3,e)],[-.2,1.3,-.2],42)});
// 7 two lanterns, and down; one hundred and fifty steps into the dark
const party=(s,t,i0,sp=1)=>{const Y=s.SY;const a=s.onStep(Y,i0,null,walk(Y,t,3.4,.06));Y.step(t,3.4,.1);Y.arms([-.44,.92,.2],[.3,.85,.12]);lanternHand(s,Y,s.ln[0]);Y.face(t,{open:.8,ly:-.3});s.pr.forEach((p,j)=>{s.onStep(p,i0-1.6*(j+1),null,walk(p,t+j,3.4,.06));p.step(t+j,3.4,.1);p.face(t+j,{open:.85,fear:.3,ly:-.3});if(j==1){p.arms([-.32,1.05,.32],[.3,.85,.12]);lanternHand(s,p,s.ln[1])}});return a};
add(st(7),p_(7,2),'pit:',(s,t,u)=>{s.tick(t,{gl:1.2,mist:.8,d:{br:1.2}});const i0=lerp(1,6.5,u),a=party(s,t,i0);const q=stepP(i0+6);look([q[0]*.72,q[1]+1.2,q[2]*.72],[a[0],a[1]+1.3,a[2]],44)});
add(p_(7,2),st(8),'pit:',(s,t,u)=>{s.tick(t,{gl:.9,mist:.8,d:{br:1.2}});party(s,t,lerp(12,22,u));look([lerp(.6,.9,u),.7,lerp(4.6,4.2,u)],[-1.8,lerp(9.5,7.5,u),-4.4],lerp(52,48,u))});
// 8 two sorcerers crept after them, to watch
add(st(8),st(9),'pit:',(s,t,u)=>{s.tick(t,{gl:.9,mist:.8});s.so.forEach((p,j)=>{const a=s.onStep(p,lerp(6,10.5,u)-j*1.5,null,walk(p,t*.6+j,2.6,.05));p.step(t*.6+j,2.6,.08);p.hd.rotation.x=.25;p.arms([-.3,1.15,.4],[.3,1.3,.42]);p.face(t+j,{open:.6,lx:.5*Math.sin(t*.8+j),ly:-.4,stern:.4})});const q=s.so[0].g.position;s.aux.position.set(q.x*.7,q.y+2,q.z*.7);s.aux.intensity=6;const c=stepP(lerp(6,10.5,u)+4);look([c[0]*.7,c[1]+1.4,c[2]*.7],[q.x,q.y+1.4,q.z],42)});
// 9 at the bottom, something moved
const BOT=(s,t,lan=1)=>{const Y=s.SY;s.at(Y,2.6,3.9,ryTo(2.6,3.9,.8,1.4));Y.arms([-.4,1.15,.42],[.3,.85,.12]);if(lan)lanternHand(s,Y,s.ln[0]);const pp=[[3.5,4.8],[1.9,4.9]];s.pr.forEach((p,j)=>{s.at(p,...pp[j],ryTo(...pp[j],.8,1.4));if(j==1){p.arms([-.4,1.15,.4],[.3,.85,.12]);lanternHand(s,p,s.ln[1])}});return Y};
add(st(9),st(10),'pit:',(s,t,u)=>{const m=ss(MOVE-.2,MOVE+1.4,t);s.tick(t,{gl:.8,mist:.9,d:{br:1+m,wig:1+12*m*(1-ss(MOVE+1.4,MOVE+2.6,t))}});const Y=BOT(s,t);Y.face(t,{open:.9,fear:.35*m,ly:-.2});s.pr.forEach((p,j)=>p.face(t+j,{open:1,fear:.4+.5*m}));const e=E3(u);look([lerp(-3.4,-3.0,e),lerp(2.2,1.9,e),lerp(4.8,4.4,e)],[lerp(2.0,1.4,e),.9,lerp(3.0,2.4,e)],46)});
// 10 two eyes opened in the dark; the stench; the sorcerers fall
add(st(10),p_(10,1),'pit:',(s,t,u)=>{const ey=ss(EYES,EYES+.5,t);s.tick(t,{gl:1.2,mist:1,d:{eye:ey,br:1.3,lift:.06*ey}});BOT(s,t);const D=s.D;D.g.updateMatrixWorld(true);const h=D.hd.getWorldPosition(V());const f=V(0,0,1).applyQuaternion(D.hd.getWorldQuaternion(new T.Quaternion()));f.y=0;f.normalize();const r=V(-f.z,0,f.x);const dd=lerp(2.5,2.2,u);look([h.x+f.x*dd-r.x*.9,h.y+.5,h.z+f.z*dd-r.z*.9],[h.x+f.x*.35,h.y+.1,h.z+f.z*.35],38)});
add(p_(10,1),st(11),'pit:',(s,t,u)=>{const lf=ss(0,.45,u);s.tick(t,{gl:1.4,mist:1,breath:ss(0,.3,u),d:{eye:1,br:2,lift:lf,open:.6*ss(.05,.35,u)*(1-ss(.8,1,u)),tgt:[2.6,1.7,3.9]}});const Y=BOT(s,t);Y.face(t,{open:.9,stern:.4});s.pr.forEach((p,j)=>p.face(t+j,{open:1,fear:1}));
 s.so.forEach((p,j)=>{const[x,y,z]=s.onStep(p,36-j*1.6,null);const k=ss(.35+j*.12,.65+j*.12,u);p.g.rotation.order='YXZ';p.g.rotation.x=-k*1.25;p.g.position.y=y+.02-k*.15;p.arms([-.3,lerp(1.3,1.6,k),.4],[.3,lerp(1.4,1.6,k),.35]);p.face(t+j,{open:lerp(1,.2,k),fear:1})});
 s.aux.position.set(5.2,5,2);s.aux.intensity=5;const e=E3(u);look([lerp(-2.2,-2.6,e),lerp(2.4,2.9,e),lerp(5.6,5.9,e)],[lerp(2.6,3.2,e),lerp(1.8,2.2,e),lerp(2.6,2.2,e)],52)});
// 11 Sylvester did not run; in the name of Christ; stay here, and wait for him
add(st(11),p_(11,1),'pit:',(s,t,u)=>{s.tick(t,{gl:1.4,mist:1,breath:.5,d:{eye:1,br:1.6,lift:.95,open:.25,tgt:[2.6,1.7,3.9]}});const Y=BOT(s,t);Y.face(t,{open:.85,stern:.6,ly:.6});const e=E3(u);look([lerp(5.2,5.0,e),.6,lerp(4.8,4.6,e)],[1.8,1.9,2.9],52)});
add(p_(11,1),p_(11,3),'pit:',(s,t,u)=>{s.tick(t,{gl:1.4,mist:1,breath:.3,d:{eye:1,br:1.4,lift:.95-.15*u,open:.15,tgt:[2.6,1.7,3.9],pitch:-.1*u}});const Y=BOT(s,t);s.ln[0].visible=false;s.st.visible=true;const k=ss(.05,.4,u);Y.arms([-.32,lerp(1.1,1.75,k),lerp(.3,.48,k)],[.3,.85,.12]);holdAt(s.st,Y,Y.hR,-.5);Y.face(t,{open:.9,stern:.5,ly:.5,mouth:talk(t,P(11,1).s,P(11,2).e)});const[c,h]=front(Y,lerp(1.05,.9,u),.45,-.15);look(c,[h[0],h[1]+.05,h[2]],38)});
add(p_(11,3),st(12),'pit:',(s,t,u)=>{const k=ss(STAY-.3,STAY+1.4,t);s.tick(t,{gl:1.3,mist:1,breath:.2*(1-k),d:{eye:1,br:1.2,lift:lerp(.8,.05,k),open:.1*(1-k),tgt:[2.6,1.7,3.9],pitch:.2*k}});const Y=BOT(s,t);s.ln[0].visible=false;s.st.visible=true;Y.arms([-.32,1.7,.48],[.3,.85,.12]);holdAt(s.st,Y,Y.hR,-.5);Y.face(t,{open:.9,stern:.4,ly:lerp(.4,-.1,k),mouth:talk(t,P(11,3).s,P(11,5).e)});const e=E3(u);look([lerp(-1.8,-1.4,e),lerp(2.2,1.9,e),lerp(5.4,5.6,e)],[1.6,lerp(1.8,1.1,e),2.6],46)});
// 12 a single thread round the jaws; the seal with its cross pressed into the knot
const HEADCAM=(s,dx,dy,dz,f=36)=>{const D=s.D;D.g.updateMatrixWorld(true);const h=D.snout(.5);look([h.x+dx,h.y+dy,h.z+dz],[h.x,h.y,h.z],f);return h};
const near=(s,t)=>{const Y=s.SY;s.at(Y,2.15,3.2,ryTo(2.15,3.2,1.4,2.3),-.46);Y.face(t,{open:.7,ly:-.5});s.pr.forEach((p,j)=>{const pp=[[3.3,4.4],[1.7,4.5]][j];s.at(p,...pp,ryTo(...pp,1.2,2.1));p.face(t+j,{open:1,fear:.5});if(j==1){p.arms([-.4,1.2,.4],[.3,.85,.12]);lanternHand(s,p,s.ln[1])}});return Y};
add(st(12),p_(12,2),'pit:',(s,t,u)=>{const th=ss(TIE0+.2,TIE1,t);s.tick(t,{gl:1,mist:.8,d:{eye:.85,br:.6,lift:0,thread:th,tgt:[2.6,1.7,3.9]}});const Y=near(s,t);Y.hd.rotation.x=.3;const w=Math.sin(t*5);Y.arms([-.18+.08*w,1.05,.5],[.18-.08*w,1.0,.5]);HEADCAM(s,lerp(-2.1,-1.8,u),lerp(1.2,1.0,u),lerp(1.9,1.7,u),38)});
add(p_(12,2),st(13),'pit:',(s,t,u)=>{const se=clamp((t-SEAL)/1.1);s.tick(t,{gl:1,mist:.8,d:{eye:.85-.2*se,br:.5,lift:0,thread:1,seal:t>SEAL?se:0,tgt:[2.6,1.7,3.9]}});const Y=near(s,t);Y.hd.rotation.x=.3;const k=ss(SEAL-.7,SEAL,t)*(1-ss(SEAL+.4,SEAL+1,t));Y.arms([-.12,lerp(1.15,.98,k),lerp(.4,.55,k)],[.3,.85,.12]);HEADCAM(s,lerp(-1.4,-1.2,u),lerp(1.2,1.1,u),lerp(1.3,1.15,u),34)});
// 13 the dragon never moved again
add(st(13),st(14),'pit:',(s,t,u)=>{const k=ss(STILL,STILL+1.2,t);s.tick(t,{gl:lerp(1,.5,k),mist:lerp(.8,.3,k),d:{eye:lerp(.65,0,k),br:lerp(.5,0,k),wig:lerp(1,0,k),lift:0,thread:1,seal:1,tgt:[2.6,1.7,3.9]}});const Y=near(s,t);Y.face(t,{open:.85,smile:.25*k});Y.arms([-.4,1.15,.42],[.3,.85,.12]);lanternHand(s,Y,s.ln[0]);const e=E3(u);look([lerp(-2.4,-3.0,e),lerp(3.0,4.2,e),lerp(5.2,5.8,e)],[.8,.6,1.4],46)});
// 14 back into the light, carrying the sorcerers; that day, baptism, and a great crowd
add(st(14),p_(14,3),'city:ry',(s,t,u)=>{s.tick(t);const Y=s.SY;const z=lerp(PZ-.2,PZ+3.6,u),yy=lerp(-1.4,0,ss(0,.55,u));s.at(Y,PX-.1,z,0,yy+walk(Y,t,3.4,.08));Y.step(t,3.4,.1);staffHand(s,Y);Y.face(t,{open:.7,smile:.3,ly:.2});
 [[.45,-1.5],[-.6,-2.6]].forEach(([dx,dz],j)=>{const zz=z+dz,y2=lerp(-1.7,0,ss(.12+j*.12,.75+j*.12,u));const P1=s.pr[j],So=s.so[j];s.at(P1,PX+dx-.3,zz,0,y2+walk(P1,t+j,3.4,.06));P1.step(t+j,3.4,.1);P1.arms([.05,1.3,.2],[.32,.85,.12]);P1.face(t+j,{open:.8,smile:.2});s.at(So,PX+dx+.3,zz+.05,0,y2-.08);So.g.rotation.z=.2;So.hd.rotation.x=.45;So.arms([-.36,1.38,-.05],[.3,.9,.1]);So.face(t+j,{open:.3})});
 const e=E3(u);look([lerp(1.6,2.4,e),lerp(1.8,2.2,e),lerp(5.6,6.6,e)],[PX,lerp(.6,1.3,e),PZ],44)});
add(p_(14,3),st(15),'city:ry',(s,t,u)=>{s.tick(t);const[fx,fz]=s.FONT;const Y=s.SY;s.at(Y,fx-1.8,fz+.2,.15);staffHand(s,Y);const k=ss(.1,.4,u);Y.arms([-.22,lerp(.9,1.3,k),lerp(.2,.62,k)],[.3,.85,.12]);staffHand(s,Y);Y.face(t,{open:.85,smile:.5,ly:-.4});
 [[fx-1.65,fz+1.0,PI+.1],[fx-.7,fz+1.25,ryTo(fx-.7,fz+1.25,fx-1.8,fz+.2)]].forEach(([x,z,r],j)=>{const p=s.so[j];s.at(p,x,z,r);kneel(p,.5);if(j==0)p.hd.rotation.x=.45;pray(p);p.face(t+j,{open:.4,smile:.3})});
 s.cz.forEach((p,i)=>{const x=fx-4.4+i*.95,z=fz-1.7-(i%2)*.9;s.at(p,x,z,ryTo(x,z,fx-1.6,fz+.6));const kk=ss(.35+i*.05,.6+i*.05,u);p.g.position.y-=.45*kk;pray(p);p.face(t+i,{open:.85,smile:.4})});
 const e=E3(u);look([lerp(fx-.6,fx-.8,e),lerp(2.5,2.8,e),lerp(fz+4.6,fz+5.4,e)],[fx-1.7,1.0,fz+.5],42)});
// 15 Rome was saved from two deaths: the dragon's poison, and the worship of false gods
add(st(15),p_(15,1),'city:ry',(s,t,u)=>{s.tick(t);s.cz.forEach((p,i)=>{const x=-5+i*1.4,z=lerp(5,2,u)+rnd(i)*2;s.at(p,x,z,PI+.3*(rnd(i+.4)-.5),walk(p,t+i,3.6,.12));p.step(t+i,3.6,.12);p.face(t+i,{smile:.4})});const e=E3(u);look([lerp(-4,2,e),lerp(9,11,e),lerp(14,15,e)],[0,1,-4],46)});
add(p_(15,1),st(16),'city:ry',(s,t,u)=>{const a=1-ss(ALT,ALT+1.4,t);s.tick(t,{altar:a});s.cz.slice(0,4).forEach((p,i)=>{const x=-2+i*.9,z=-9+lerp(0,3.5,u)+i*.3;s.at(p,x,z,lerp(PI*.0,PI*.65,ss(.4,.8,u))+.2,walk(p,t+i,3.4,.1));p.step(t+i,3.4,.12);p.face(t+i,{open:.8})});const e=E3(u);look([lerp(1.5,2.2,e),lerp(2.2,2.6,e),lerp(-6.4,-6.0,e)],[.6,1.6,-12.7],42)});
// 16 a legend, retold in the Golden Legend; but Sylvester was real; died on New Year's Eve, 335
add(st(16),p_(16,2),'city:rk',(s,t,u)=>{s.tick(t);const Y=s.SY;s.at(Y,lerp(4.6,1.4,u),lerp(1.4,3.4,u),-1.02,walk(Y,t,2.8,.07));Y.step(t,2.8,.09);staffHand(s,Y);Y.face(t,{open:.7,ly:-.1});const e=E3(u);look([lerp(-.6,-1.2,e),1.6,lerp(4.6,6.2,e)],[lerp(4.6,1.4,e),1.45,lerp(1.4,3.4,e)],40)});
add(p_(16,2),p_(16,4),'city:rk',(s,t,u)=>{s.tick(t);const Y=s.SY;s.at(Y,7.2,-2.7,-PI/2+.2);staffHand(s,Y);bless(Y,t,ss(.1,.4,u));staffHand(s,Y);Y.face(t,{open:.8,smile:.5});s.cz.forEach((p,i)=>{const x=6.4-(i%3)*1.0,z=-4.5-Math.floor(i/3)*1.1;s.at(p,x,z,ryTo(x,z,7.2,-2.7));if(i<5){kneel(p,.45);pray(p)}p.face(t+i,{open:.85,smile:.35})});const e=E3(u);look([lerp(4.4,4.8,e),lerp(2.0,1.9,e),lerp(1.6,1.0,e)],[6.4,1.3,-3.2],44)});
add(p_(16,4),st(17),'room:',(s,t,u)=>{s.tick(t,{peter:0});const Y=s.SY;s.at(Y,-1.6,-1.0,PI/2-.5);Y.face(t,{open:.55,smile:.45,ly:.25});pray(Y);Y.halo.visible=true;Y.halo.scale.setScalar(Math.max(.001,E3(ss(HALO-.3,HALO+.8,t))));const[c,h]=front(Y,lerp(1.05,.9,u),.35,-.05);look(c,[h[0],h[1]-.06,h[2]],36)});
// 17 some monsters are not slain; bound with a single thread; by an old man who is not afraid
add(st(17),p_(17,1),'pit:',(s,t,u)=>{s.tick(t,{gl:.9,mist:.5,d:{eye:0,br:.25,wig:0,thread:1,seal:1}});const a=lerp(1.6,1.0,E3(u));look([DC[0]+Math.sin(a)*5.4,lerp(3.8,3.0,u),DC[2]+Math.cos(a)*5.4],[DC[0]+.6,.6,DC[2]+1],42)});
add(p_(17,1),p_(17,3),'pit:',(s,t,u)=>{s.tick(t,{gl:1.0,mist:.4,d:{eye:0,br:.2,wig:0,thread:1,seal:1}});HEADCAM(s,lerp(-1.8,-1.5,u),lerp(1.2,1.0,u),lerp(1.7,1.5,u),36)});
add(p_(17,3),vo.total,'city:rd',(s,t,u)=>{s.tick(t);const Y=s.SY;s.at(Y,PX+1.6,PZ+2.4,-.35);staffHand(s,Y);Y.arms([-.36,1.02,.34],[.3,.85,.12]);lanternHand(s,Y,s.ln[0]);staffHand(s,Y);Y.face(t,{open:.8,smile:.45,ly:.15});const e=E3(clamp(u*1.15));look([lerp(PX+2.4,PX+4,e),lerp(1.7,12,e),lerp(PZ+5,PZ+20,e)],[lerp(PX+1.5,PX,e),lerp(1.55,1,e),lerp(PZ+2.3,PZ-6,e)],lerp(38,48,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(DRAGON|DRAGON'S|BREATHING|PIT|DARK|STENCH|DEAD|POISON|SMOKE|MOVED|EYES|SORCERERS|KILLED)$/,GOLD=/^(SYLVESTER|ROME|CHRIST|PETER|SAINT|POPE|THREAD|CROSS|SEAL|LIGHT|BAPTIZED|LEGEND|GOLDEN|CHURCH|LANTERNS|BOUND|AFRAID|CONSTANTINE|FIRST|KNOT|REAL|GOD|GODS|NOT)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(10,8,16,.2)');g.addColorStop(1,'rgba(10,8,16,.66)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[MOVE,EYES,STENCH,NAME,STAY,TIE0,TIE1,SEAL,STILL,PETER,HALO,LAST,ALT];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'city:rn':1.25,'city:rd':1.0,'city:ry':.95,'city:rk':1.1,'pit:':1.6,'hall:':1.15,'room:':1.25};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.22;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE DRAGON',-230,128,'#fff','rgba(255,255,255,.5)','8px');ln('UNDER ROME',-90,124,'#ff4a5a','rgba(255,60,80,.8)','10px');ln('POPE SAINT SYLVESTER I',30,52,'#ffc93a','rgba(255,200,80,.8)','4px');ln('ROME · 4TH CENTURY',110,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(17,4).e+.8,P(17,4).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
