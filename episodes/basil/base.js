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
