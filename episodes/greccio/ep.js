// Saint Francis and the first Christmas crib at Greccio (Italy, 1223): lit 3D cartoon
import * as K from './kit3d.js';const{T,W,H,PI,V,clamp,lerp,ss,rnd,M,TX,tex,mesh,box,sph,cyl,G,limb,ink}=K;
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
// ======== sky with clouds, sun break and lightning flash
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
 const mo=G(mesh(new T.CircleGeometry(.04,24),new T.MeshBasicMaterial({color:'#3a0f10'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.RingGeometry(.038,.047,24),new T.MeshBasicMaterial({color:'#8c3b34'}),[0,0,.001],[0,0,0],1,{c:0}));mo.position.set(0,-.12,.205);mo.rotation.x=.28;hd.add(mo);
 const hand=()=>G(sph(.045,sk,[0,.03,0],[.85,1.2,.6]),cyl(.012,.013,.05,sk,[.035,.03,.01],[0,0,-.7]));
 const hR=hand(),hL=hand();const am=o.bareArms?sk:cl;const aR=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hR),aL=limb(g,am,.075*(o.armW||1),.065*(o.armW||1),.3,.29,hL);
 const P_={g,hd,ey,mo,aR,aL,hR,hL,sk,body,cl,face(t,{lx=0,ly=0,open=.85,fear=0,mouth=.1,smile=0,awe=0,stern=0}={}){const bl=((t*.31+seed)%1)<.035?1:0;for(const e of ey){e.p.position.x=lx*.026;e.p.position.y=ly*.024;e.p.scale.setScalar(lerp(1.1,.66,fear));e.lid.rotation.x=lerp(.75,-1.15,bl?0:open);e.e.scale.setScalar(1+(fear+awe)*.18);e.bw.rotation.z=e.s*(lerp(-.08,-.42,fear)-.25*awe)+e.s*smile*.1+e.s*stern*.3;e.bw.position.y=.14+(fear+awe)*.035-stern*.02}mo.scale.set(lerp(.9,.75,fear)*(1+smile*.7),Math.max(.12,mouth*1.2),1);mo.rotation.x=.28-smile*.3},
  arms(r,l){aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));aL.set(V(.25,1.4,0),V(...l),V(1,-.5,-.5))}};
 P_.arms([-.32,.8,.1],[.32,.8,.1]);return P_}
const cloak=(p,col,o={})=>{const m=M({map:TX.cloth(col,4,4,o.border?(x,w,h)=>{x.fillStyle=o.border;x.fillRect(0,h-14,w,14)}:null),side:2});p.g.add(mesh(new T.CylinderGeometry(.27*(o.w||1),.46*(o.w||1),1.18,30,1,true,PI*(o.a0==null?.6:o.a0),PI*(o.span||1.75)),m,[0,.88,-.02],[0,0,0],[1,1,.85]));return m};
const hw=(p,h)=>{p.g.updateMatrixWorld(true);return(h||p.hR).getWorldPosition(V())};
const front=(p,dist,side=0,dy=0)=>{p.g.updateMatrixWorld(true);const h=p.hd.getWorldPosition(V()),d=p.g.getWorldDirection(V());d.y=0;d.normalize();const rr=V(d.z,0,-d.x);dist*=2.2;const c=h.clone().addScaledVector(d,dist).addScaledVector(rr,side);c.y+=dy;return[c.toArray(),h.toArray()]};
const walk=(p,t,sp=4.4,amp=.22)=>{const w=Math.sin(t*sp);p.arms([-.3,.85+.05*w,.1+amp*w],[.3,.85-.05*w,.1-amp*w]);return Math.abs(Math.sin(t*sp))*.022};
function oak(i,s=1){const g=G(),bk=M({color:'#4a3a2c',roughness:1}),lf=M({color:['#3a5230','#44602e','#34482a'][i%3],roughness:.95});
 g.add(cyl(.1,.17,1.5,bk,[0,.75,0],[0,0,(rnd(i)-.5)*.2]));for(let k=0;k<6;k++){const a=k/6*PI*2+rnd(i+k);g.add(sph(.75,lf,[Math.cos(a)*.65,1.85+rnd(i*3+k)*.45,Math.sin(a)*.65],[1.1,.7,1.1]))}g.add(sph(.85,lf,[0,2.3,0],[1.2,.7,1.2]));g.scale.setScalar(s*(.8+rnd(i+.5)*.5));return ink(g)}
// a walled town on a hill: houses with tiled roofs, towers, a church tower and the alcazar
function town(dusk){const g=G(),wl=M({color:'#d8c4a0'}),wl2=M({color:'#c8a880'}),rf=M({color:'#a8523a'}),hillM=M({color:'#9a8a58',roughness:1}),win=new T.MeshBasicMaterial({color:'#ffc870'}),dk=M({color:'#2a2018'});
 g.add(mesh(new T.CylinderGeometry(15,26,7,48),hillM,[0,3,0],[0,0,0],1,{c:0}));const top=6.5;
 for(let k=0;k<28;k++){const a=k/28*PI*2,r=13.4;g.add(box(3.2,2.4,.9,wl2,[Math.cos(a)*r,top+1.2,Math.sin(a)*r],[0,-a+PI/2,0]));for(let c=-1;c<=1;c++)g.add(box(.6,.5,.9,wl2,[Math.cos(a)*r-Math.sin(a)*c*1.1,top+2.65,Math.sin(a)*r+Math.cos(a)*c*1.1],[0,-a+PI/2,0]));
  if(k%4==0){g.add(cyl(1.2,1.3,4.2,wl2,[Math.cos(a)*r,top+2.1,Math.sin(a)*r]));for(let c=0;c<6;c++){const b=c/6*PI*2;g.add(box(.5,.6,.5,wl2,[Math.cos(a)*r+Math.cos(b)*1.05,top+4.4,Math.sin(a)*r+Math.sin(b)*1.05]))}}}
 for(let i=0;i<70;i++){const a=rnd(i)*PI*2,r=2+rnd(i+.3)*10,w=1.4+rnd(i+.6)*1.6,h=1.4+rnd(i+.9)*1.6,x=Math.cos(a)*r,z=Math.sin(a)*r;const hs=G(box(w,h,w*.9,rnd(i+2)>.5?wl:wl2,[0,h/2,0]),mesh(new T.ConeGeometry(w*.78,.9,4),rf,[0,h+.45,0],[0,PI/4,0],[1,1,.9]));if(dusk&&rnd(i+5)>.4)hs.add(box(.3,.4,.05,win,[0,h*.55,w*.46],[0,0,0],{c:0}));hs.position.set(x,top,z);hs.rotation.y=rnd(i+7)*PI;g.add(hs)}
 const ch=G(box(2,8,2,wl,[0,4,0]),mesh(new T.ConeGeometry(1.6,2.2,4),rf,[0,9.1,0],[0,PI/4,0]),box(.5,1,2.05,dk,[0,6.8,0]),box(2.05,1,.5,dk,[0,6.8,0]),box(5,3.2,3,wl,[0,1.6,3]),mesh(new T.CylinderGeometry(.01,2.2,1.4,4,1),rf,[0,3.9,3],[0,PI/4,0],[1,1,1.6]));ch.position.set(-2,top,2);g.add(ch);
 const al=G(box(7,5,5,wl2,[0,2.5,0]),...[[-3.5,-2.5],[3.5,-2.5],[-3.5,2.5],[3.5,2.5]].map(([x,z])=>cyl(.9,.9,7,wl2,[x,3.5,z])),...[[-3.5,-2.5],[3.5,-2.5],[-3.5,2.5],[3.5,2.5]].map(([x,z])=>mesh(new T.ConeGeometry(1.1,1.8,12),M({color:'#5a5a64'}),[x,7.9,z])));if(dusk)al.add(box(.4,.6,.05,win,[1,3,2.53]),box(.4,.6,.05,win,[-1.4,3,2.53]));al.position.set(6,top,-3);g.add(al);
 if(dusk)g.add(...[0,1,2,3].map(i=>{const l=glow('rgba(255,190,110,.9)',6);l.position.set(-6+i*4,top+2,6);return l}));return g}
function ox(col,o={}){const g=G(),W_=o.mat;const mat=W_||M({color:col,map:TX.cloth(col,3,3)}),dk=W_||M({color:'#2a1a12'}),hornM=W_||M({color:'#ece2c8',roughness:.5}),mz=W_||M({color:o.muz||'#c8a68a'}),ew=W_||M({color:'#fbf8ee',roughness:.3}),ep=W_||new T.MeshBasicMaterial({color:'#140c08'});
 g.add(sph(.45,mat,[0,1.0,-.05],[.86,.82,1.75]),sph(.4,mat,[0,1.1,.45],[.98,.95,1]));
 const hd=G();hd.position.set(0,1.08,.92);g.add(hd);hd.add(sph(.21,mat,[0,0,.1],[.85,.9,1.2]),sph(.15,mz,[0,-.07,.32],[1.05,.8,.8]),sph(.022,dk,[-.06,-.06,.45]),sph(.022,dk,[.06,-.06,.45]));
 [-1,1].forEach(s=>{hd.add(mesh(new T.ConeGeometry(.04,.34,10),hornM,[s*.24,.16,.02],[0,0,-s*1.05]),sph(.065,mat,[s*.2,.04,-.02],[1.7,.55,.9]),sph(.05,ew,[s*.11,.07,.22],[1,1,.6]));if(!W_)hd.add(sph(.026,ep,[s*.115,.075,.25]))});
 const legs=[[-.22,.55],[.22,.55],[-.22,-.6],[.22,-.6]].map(([x,z])=>{const p=G(cyl(.08,.065,.78,mat,[0,-.39,0]),cyl(.07,.075,.08,dk,[0,-.76,0]));p.position.set(x,.8,z);g.add(p);return p});
 const tl=G(cyl(.022,.015,.65,mat,[0,-.32,0]),sph(.055,dk,[0,-.66,0],[1,1.6,1]));tl.position.set(0,1.15,-.8);tl.rotation.x=.18;g.add(tl);
 if(!W_)ink(g);const ph=[0,PI,PI,0];
 return{g,hd,tick(t,mv=1,off=0){legs.forEach((l,i)=>l.rotation.x=mv*.42*Math.sin(t*4.2+ph[i]+off));hd.rotation.x=.06*Math.sin(t*4.2+off)*mv+(1-mv)*.05*Math.sin(t*.7+off);g.position.y=mv*.025*Math.abs(Math.sin(t*4.2+off));tl.rotation.z=.2*Math.sin(t*1.6+off)}}}
const reset=p=>{p.g.visible=true;p.g.position.set(0,0,0);p.g.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.arms([-.32,.8,.1],[.32,.8,.1]);p.face(0,{})};

// ======== key moments
const SEE=P(0,2).s,ASLEEP=P(0,3).s,MANG=P(4,2).s,HAY=P(4,3).s,OXIN=P(4,4).s,DONK=P(4,5).s,BRIGHT=P(6,1).s,HOST=P(7,0).s+1.0,LAMB=P(8,3).s,JSAW=P(9,1).s,CHILD=P(10,2).s,STIR=P(11,1).s,WAKE=P(11,2).s,ALTAR=P(13,2).s,WOKE=P(15,4).s;
// ======== textures
const hayT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#c09048';x.fillRect(0,0,w,h);for(let i=0;i<1400;i++){x.strokeStyle=['#e8c878','#8a6428','#f4dc98','#b08840'][i%4];x.lineWidth=1+rnd(i)*1.5;const a=rnd(i+.3)*w,b=rnd(i+.6)*h,an=rnd(i+.9)*PI;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(an)*22,b+Math.sin(an)*22);x.stroke()}},2,2);
const rockT=(c1='#6a5a4a',c2='#3a2e24',rx=3,ry=2)=>tex(512,512,(x,w,h)=>{x.fillStyle=c1;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.globalAlpha=.25*rnd(i+.7);x.fillStyle=[c2,'#8a7a64','#4a3c30','#a08c70'][i%4];const r=4+rnd(i+.2)*40;x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.5)*h,r,r*(.3+rnd(i+.9)*.5),rnd(i+.4)*3,0,7);x.fill()}x.globalAlpha=.7;x.strokeStyle=c2;for(let i=0;i<40;i++){x.lineWidth=1+rnd(i)*2;x.beginPath();let a=rnd(i+.1)*w,b=rnd(i+.2)*h;x.moveTo(a,b);for(let k=0;k<6;k++){a+=(rnd(i*7+k)-.5)*50;b+=rnd(i*5+k)*30;x.lineTo(a,b)}x.stroke()}x.globalAlpha=1},rx,ry);
const plasterT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#e8dcc4';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=rnd(i)>.5?'rgba(120,90,60,.06)':'rgba(255,255,255,.1)';x.beginPath();x.arc(rnd(i+.1)*w,rnd(i+.2)*h,3+rnd(i)*12,0,7);x.fill()}},2,2);
const pageT=(ini=1)=>tex(256,340,(x,w,h)=>{x.fillStyle='#f0e4c4';x.fillRect(0,0,w,h);x.fillStyle='#2a1a10';for(let r=0;r<17;r++){let a=r<4&&ini?70:20;while(a<w-24){const l=8+rnd(r*31+a)*26;x.fillRect(a,26+r*17,l,4);a+=l+6}}if(ini){x.fillStyle='#2a4a8a';x.fillRect(18,22,46,58);x.fillStyle='#e0b040';x.font='bold 46px serif';x.fillText('G',24,70)}});
// ======== props
let TID=0;
function torch(){const id=TID++;const g=G(cyl(.022,.028,.9,M({map:TX.wood('#5a3a22',1)}),[0,0,0]),cyl(.05,.035,.12,M({color:'#2a1a10'}),[0,.47,0]));ink(g);const f=glow('rgba(255,150,50,1)',.5);f.position.y=.62;const f2=glow('rgba(255,236,170,1)',.22);f2.position.y=.58;g.add(f,f2);g.tick=t=>{const k=1+.15*Math.sin(t*13+id)+.1*Math.sin(t*27.7+id*2);f.scale.set(.5*k,.75*k,1);f2.scale.set(.24*k,.32*k,1)};g.tick(0);return g}
const holdTorch=(p,side=-1)=>{const tc=torch();tc.position.set(side*.3,.62,.36);tc.rotation.x=.12;p.g.add(tc);p.tc=tc;p.side=side;return tc};
const torchArm=p=>{if(!p.tc)return;const r=[p.side*.3,.98,.34];if(p.side<0)p.aR.set(V(-.25,1.4,0),V(...r),V(-1,-.5,-.5));else p.aL.set(V(.25,1.4,0),V(...r),V(1,-.5,-.5))};
function manger(){const g=G(),wd=M({map:TX.wood('#7a5a38',3)});
 [-1,1].forEach(s=>{g.add(box(1.2,.34,.05,wd,[0,.73,s*.17],[s*.5,0,0]),box(.06,.62,.06,wd,[-.52,.3,s*.14],[s*.4,0,0]),box(.06,.62,.06,wd,[.52,.3,s*.14],[s*.4,0,0]),box(.05,.32,.44,wd,[s*.6,.74,0]))});
 g.add(box(1.2,.04,.2,wd,[0,.58,0]));g.hay=G(sph(.3,M({map:hayT(),roughness:1}),[0,.8,0],[1.85,.33,.62]));const hm=M({color:'#d8b060'});for(let i=0;i<26;i++){const a=rnd(i)*PI*2;g.hay.add(Object.assign(cyl(.005,.005,.2,hm,[(rnd(i+.3)-.5)*1.1,.86+rnd(i+.5)*.05,(rnd(i+.7)-.5)*.32+Math.sign(rnd(i+.9)-.5)*.06],[PI/2+(rnd(i+.2)-.5)*.3,0,a]),{userData:{noink:1}}))}g.add(g.hay);return ink(g)}
function baby(){const g=G(),inner=G();g.add(inner);inner.rotation.y=PI/2;const sw=M({color:'#f6f0e2',roughness:.8,emissive:'#ffe2a0',emissiveIntensity:0}),sk=M({color:'#e6b08a',emissive:'#ffcc90',emissiveIntensity:0});
 g.add(mesh(new T.CapsuleGeometry(.1,.24,8,16),sw,[.06,0,0],[0,0,PI/2],[1,1,.82]));for(const x of[-.02,.1,.2])g.add(mesh(new T.TorusGeometry(.098,.01,6,20),M({color:'#d8c8a0',emissive:'#ffd890',emissiveIntensity:0}),[x,0,0],[0,PI/2,0],[1,1,.85]));
 const hd=G();hd.position.set(-.2,.02,0);g.add(hd);hd.add(sph(.095,sk,[0,0,0],[1,.92,1]),mesh(new T.SphereGeometry(.099,24,12,0,PI*2,0,1.15),M({color:'#b88a52'}),[0,0,0],[0,0,PI/2]),sph(.016,sk,[.025,.086,0]));
 const up=(o)=>{o.rotation.set(-PI/2,0,0);return o};
 const eyes=[-1,1].map(s=>{const e=up(mesh(new T.CircleGeometry(.017,16),new T.MeshBasicMaterial({color:'#1a1410'}),[-.012,.09,s*.034],[0,0,0],1,{c:0}));hd.add(e);return e});
 hd.add(...[-1,1].map(s=>{const c=mesh(new T.CircleGeometry(.016,14),new T.MeshBasicMaterial({color:'#f08a80',transparent:true,opacity:.35}),[.03,.078,s*.058],[-PI/2,0,0],1,{c:0});c.rotation.x=-PI/2+s*.5;return c}));
 const mo=up(mesh(new T.CircleGeometry(.009,12),new T.MeshBasicMaterial({color:'#b85a50'}),[.058,.072,0],[0,0,0],[.6,1.4,1],{c:0}));mo.rotation.y=.6;hd.add(mo);
 const hand=sph(.02,sk,[-.02,.1,.07]);g.add(hand);
 g.halo=glow('rgba(255,226,150,.9)',1.3);g.halo.position.set(-.05,.15,0);g.add(g.halo);
 g.set=(k,open=0,t=0,stir=0)=>{g.visible=k>.01;sw.emissiveIntensity=.22*k;sk.emissiveIntensity=.1*k;g.halo.material.opacity=.45*k;g.halo.scale.setScalar(1.1+.08*Math.sin(t*2));eyes.forEach(e=>e.scale.set(lerp(.15,1,open),1,1));mo.scale.set(lerp(.6,1,open),lerp(1.4,1.8,open),1);hd.rotation.x=stir*.25*Math.sin(t*2.2);hand.position.set(lerp(-.02,-.1,open),lerp(.1,.2,open),lerp(.07,.06,open));g.traverse(o=>{if(o.material&&o.material.transparent!==undefined&&o!==g.halo){o.material.transparent=true;o.material.opacity=k>.99?1:k}})};
 return g}
function donkey(){const g=G(),c=M({color:'#8a8580',map:TX.cloth('#ffffff',3,3)}),lt=M({color:'#e8e2da'}),dk=M({color:'#2a2624'});
 g.add(sph(.36,c,[0,.82,0],[.85,.8,1.5]),sph(.3,lt,[0,.72,0],[.8,.55,1.3]));const nk=cyl(.1,.15,.5,c,[0,1.08,.46],[.7,0,0]);g.add(nk);
 const hd=G();hd.position.set(0,1.28,.68);g.add(hd);hd.add(sph(.15,c,[0,0,0],[.82,.9,1.05]),sph(.12,lt,[0,-.1,.2],[.85,.8,1.2]),sph(.016,dk,[-.04,-.1,.33]),sph(.016,dk,[.04,-.1,.33]));
 const ears=[-1,1].map(s=>{const e=G(mesh(new T.ConeGeometry(.045,.34,10),c,[0,.17,0],[0,0,0],[1,1,.6]),mesh(new T.ConeGeometry(.025,.26,8),dk,[0,.15,.02],[0,0,0],[1,1,.4]));e.position.set(s*.07,.12,-.04);e.rotation.z=-s*.35;hd.add(e);return e});
 [-1,1].forEach(s=>{hd.add(sph(.035,M({color:'#fbf8ee',roughness:.3}),[s*.1,.04,.08],[1,1,.6]),sph(.018,new T.MeshBasicMaterial({color:'#140c08'}),[s*.11,.045,.105]))});
 for(let i=0;i<8;i++)g.add(box(.03,.08,.06,dk,[0,1.18+i*.02,.32+i*.05],[.7,0,0]));
 const legs=[[-.15,.4],[.15,.4],[-.15,-.38],[.15,-.38]].map(([x,z])=>{const p=G(cyl(.055,.045,.62,c,[0,-.31,0]),cyl(.05,.055,.07,dk,[0,-.6,0]));p.position.set(x,.64,z);g.add(p);return p});
 const tl=G(cyl(.015,.012,.45,c,[0,-.22,0]),sph(.04,dk,[0,-.47,0],[1,1.6,1]));tl.position.set(0,.95,-.5);tl.rotation.x=.25;g.add(tl);ink(g);const ph=[0,PI,PI,0];
 return{g,hd,tick(t,mv=0,off=0){legs.forEach((l,i)=>l.rotation.x=mv*.45*Math.sin(t*4.6+ph[i]+off));g.position.y=mv*.02*Math.abs(Math.sin(t*4.6));ears.forEach((e,i)=>e.rotation.x=.15*Math.sin(t*.9+i*2+off)+(i?.1:0));hd.rotation.x=.06*Math.sin(t*.7+off)+mv*.05*Math.sin(t*4.6);tl.rotation.z=.25*Math.sin(t*1.3+off)}}}
function sheep(){const g=G(),wl=M({color:'#efe8da',roughness:1}),fc=M({color:'#2e2a28'});for(let i=0;i<12;i++)g.add(sph(.13,wl,[(rnd(i)-.5)*.22,.42+rnd(i+.3)*.14,(rnd(i+.6)-.5)*.42]));
 const hd=G(sph(.09,fc,[0,0,0],[.85,.95,1.25]),sph(.07,wl,[0,.06,-.03]));hd.position.set(0,.52,.3);g.add(hd);[-1,1].forEach(s=>{hd.add(mesh(new T.ConeGeometry(.03,.1,8),fc,[s*.08,.02,-.02],[0,0,-s*1.7]),sph(.018,new T.MeshBasicMaterial({color:'#f8f4e8'}),[s*.05,.03,.06]),sph(.009,new T.MeshBasicMaterial({color:'#000'}),[s*.053,.033,.075]))});
 for(const[x,z]of[[-.1,.15],[.1,.15],[-.1,-.15],[.1,-.15]])g.add(cyl(.025,.022,.32,fc,[x,.16,z]));ink(g);return{g,hd,tick(t){hd.rotation.x=.08*Math.sin(t*1.1)}}}
// ======== people
function friar(o={}){const c=o.col||'#7a6a56';const p=person({robe:c,skin:o.skin||'#dcae88',hair:o.hair||'#3a2a1c',bald:1,beard:o.beard==null?1:o.beard,beardC:o.hair||'#3a2a1c',seed:o.seed||.3,iris:'#2a1a10',nose:o.nose||'#c88a68',brow:o.hair||'#2a1a10',robeMap:TX.cloth(c,6,6,(x,w,h)=>{x.fillStyle='rgba(60,40,20,.12)';for(let i=0;i<4;i++)x.fillRect(rnd(i)*w,rnd(i+.3)*h,30,22)})});
 p.g.add(mesh(new T.SphereGeometry(.23,24,14,0,PI*2,0,1.7),M({map:TX.cloth(c,3,2),side:2}),[0,1.6,-.22],[-2.0,0,0],[1.05,1,.75]));
 const cd=M({color:'#e8dcc0'});p.g.add(mesh(new T.TorusGeometry(.245,.016,6,30),cd,[0,.95,0],[PI/2,0,0],[1,.8,1]),cyl(.012,.012,.5,cd,[.12,.68,.2],[.05,0,0]),...[0,1,2].map(i=>sph(.024,cd,[.12,.84-i*.15,.21])));
 if(o.dalm)p.g.add(mesh(new T.CylinderGeometry(.29,.43,.92,30,1,true),M({map:TX.cloth('#f4eee2',4,4,(x,w,h)=>{x.fillStyle='#d8a838';x.fillRect(w*.28,0,16,h);x.fillRect(w*.72-16,0,16,h);x.fillRect(0,h*.2,w,12)}),side:2}),[0,.97,0],[0,0,0],[1,1,.84]));
 p.halo=glow('rgba(255,215,130,.85)',1.0);p.halo.position.set(0,.05,-.2);p.halo.material.opacity=0;p.hd.add(p.halo);ink(p.g);return p}
const francis=(dalm)=>friar({col:'#76664e',skin:'#d8a882',hair:'#2a1c12',beard:1,seed:.21,dalm,nose:'#c48262'});
function john(){const p=person({robe:'#2c5a52',skin:'#e4b08c',hair:'#6a4a2a',beard:3,beardC:'#6a4a2a',wide:1.12,belt:'#c8a040',beltM:.8,beltW:.035,seed:.57,brow:'#4a3018',iris:'#3a5a4a',nose:'#d0886a'});
 cloak(p,'#8a2a2a',{w:1.14,a0:.66,span:1.68,border:'#e8e0d0'});p.g.add(mesh(new T.TorusGeometry(.2,.065,10,28),M({color:'#ece4d4',roughness:1}),[0,1.47,-.02],[PI/2-.1,0,0],[1.12,.9,1]));
 p.hd.add(cyl(.205,.225,.15,M({map:TX.cloth('#5a1a24',2,1)}),[0,.23,-.02],[-.12,0,0]),mesh(new T.TorusGeometry(.218,.042,8,24),M({color:'#ece4d4',roughness:1}),[0,.17,-.02],[PI/2-.12,0,0]));ink(p.g);return p}
function priest(){const p=person({robe:'#f0ebe0',skin:'#e0b08a',hair:'#8a8278',bald:1,beard:0,seed:.44,iris:'#3a3a3a',nose:'#cc8c6c'});cloak(p,'#f2e6c8',{a0:.5,span:2.0,border:'#c89830'});p.g.add(box(.1,.95,.02,M({color:'#c89830'}),[0,1.0,.27]),box(.42,.08,.02,M({color:'#c89830'}),[0,1.25,.25]));ink(p.g);return p}
function villager(i){const cs=[['#6a4a5a','#d8a882','#2a1a12'],['#4a5a4a','#c8946c','#8a8278'],['#7a5a3a','#e0b090','#4a2a1a'],['#3a4a6a','#d0a07a','#1a1410']][i%4];const p=person({robe:cs[0],skin:cs[1],hair:cs[2],beard:i%2?3:0,beardC:cs[2],seed:.1+i*.23,iris:'#2a1a10',nose:'#c08060'});
 if(i%2==0){p.g.add(mesh(new T.SphereGeometry(.27,24,14,0,PI*2,0,1.8),M({map:TX.cloth(['#e8dcc0','#8a3a2a'][i/2%2|0],2,2),side:2}),[0,1.84,-.03],[-.4,0,0]))}else cloak(p,'#5a4a3a',{a0:.62,span:1.7});ink(p.g);return p}
const talk=(t,a,b,k=.12)=>t>a&&t<b?k+.12*Math.abs(Math.sin(t*9)):.08;
const sing=(t,s=0)=>.22+.12*Math.abs(Math.sin(t*2.3+s));
// ======== SETS
const S={};
// ---- the hillside below the cave, by night or at dusk
const hH=(x,z)=>3.4*ss(6,-9,z)+.28*Math.sin(x*.35+z*.2)+.14*Math.sin(x*.9-z*.6)-3*ss(10,26,x)-1.5*ss(12,30,z);
const PATH=new T.CatmullRomCurve3([[7,0,16],[-2.5,0,10],[3,0,4.5],[-2.2,0,-.8],[1.6,0,-5.4],[-.3,0,-8.4],[0,0,-9.5]].map(([x,y,z])=>V(x,hH(x,z),z)));
const onPath=u=>{const p=PATH.getPointAt(clamp(u)),q=PATH.getPointAt(clamp(u+.01));p.y=hH(p.x,p.z);return[p,Math.atan2(q.x-p.x,q.z-p.z)]};
function pilgrim(i){const c=['#4a3a30','#5a4a3a','#3a3a44','#6a5040','#4a4038'][i%5];const g=G(mesh(new T.ConeGeometry(.3,1.4,12),M({color:c}),[0,.7,0]),sph(.16,M({color:'#d0a07a'}),[0,1.5,0]),mesh(new T.SphereGeometry(.18,16,10,0,PI*2,0,1.7),M({color:c,side:2}),[0,1.52,-.03],[-.3,0,0]));ink(g);const tc=torch();tc.position.set(.22,1.1,.1);tc.scale.setScalar(1.1);g.add(tc);g.tc=tc;return g}
S.hill=(mode='night')=>{const s=new T.Scene(),night=mode=='night';
 if(night){s.sky=K.sky('#03071a','#101c40','#2a3660',{moon:[-36,46,-58,3.6],stars:1100});s.fog=new T.FogExp2('#141c34',.012)}else{s.sky=stormSky({top:'#24305e',mid:'#b0707a',bot:'#f4a878',cd:'#5a4466',cl:'#f0a080',sun:'#ffc088',sd:[.7,.06,-.7],cov:.4,brk:.9,speed:.5});s.fog=new T.FogExp2('#a07080',.012)}s.add(s.sky);
 const N=260,SZ=120,geo=new T.PlaneGeometry(SZ,SZ,N,N);geo.rotateX(-PI/2);const pa=geo.attributes.position,col=new Float32Array(pa.count*3);const cG=new T.Color(night?'#4a5a48':'#6a6a40'),cF=new T.Color(night?'#9aa8b8':'#c0a88a'),cP=new T.Color(night?'#8a8070':'#b09a78'),c=new T.Color();
 const pp=[];for(let i=0;i<=200;i++){const q=PATH.getPointAt(i/200);pp.push([q.x,q.z])}
 for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i);pa.setY(i,hH(x,z));c.copy(cG).lerp(cF,.25+.5*rnd(Math.floor(x*1.3)+Math.floor(z*1.3)*.71));let dm=9;for(const[a,b]of pp){const d=(a-x)**2+(b-z)**2;if(d<dm)dm=d}c.lerp(cP,ss(.5,.12,dm));col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();s.add(mesh(geo,M({vertexColors:true,map:TX.turf(30,30),roughness:.95}),[0,0,0],[0,0,0],1,{c:0}));
 // the cliff with the cave
 const cg=new T.SphereGeometry(1,120,80),cp=cg.attributes.position;for(let i=0;i<cp.count;i++){const d=V(cp.getX(i),cp.getY(i),cp.getZ(i));const r=1+.07*Math.sin(d.x*9+d.y*4)+.05*Math.sin(d.y*13-d.z*7)+.03*Math.sin(d.x*23+d.z*17);cp.setXYZ(i,d.x*r,d.y*r,d.z*r)}cg.computeVertexNormals();
 s.add(mesh(cg,M({map:rockT('#7a6c5c','#3a3028',4,3),roughness:.95}),[0,4.5,-15.6],[0,0,0],[12,6.5,5.4]),mesh(cg,M({map:rockT('#6a5e50','#2e2620',3,2),roughness:.95}),[-9,3.5,-13],[0,.6,0],[6,5,4]),mesh(cg,M({map:rockT('#6a5e50','#2e2620',3,2),roughness:.95}),[9,3.2,-13.5],[0,-.4,0],[6,4.5,4]));
 const mz=-10.3,my=hH(0,-10)+.05;s.mouthM=new T.MeshBasicMaterial({color:'#ffa050',fog:false});const arch=new T.Shape();arch.moveTo(-.95,0);arch.lineTo(-.95,.9);arch.absarc(0,.9,.95,PI,0,true);arch.lineTo(.95,0);arch.lineTo(-.95,0);
 s.mouth=mesh(new T.ShapeGeometry(arch),s.mouthM,[0,my,mz],[0,0,0],[1.1,1.15,1],{c:0,r:0});s.add(s.mouth);s.add(mesh(new T.TorusGeometry(1.05,.22,8,24,PI),M({map:rockT('#6a5e50','#2e2620',1,1)}),[0,my+1.03,mz-.05],[0,0,0],[1.08,1.08,1]));
 s.mglow=glow('rgba(255,160,70,1)',6);s.mglow.position.set(0,my+1.1,mz+.6);s.add(s.mglow);s.ml=new T.PointLight('#ff9a48',6,26,1.4);s.ml.position.set(0,my+1.4,mz+1.4);s.add(s.ml);
 [[-6,-4],[5.5,-3],[-7,3],[6.5,6],[-5,9],[8,11],[-9,-9],[7.5,-8.5],[-11,6],[11,1],[-3.5,-7.3],[4,-7.6],[-8,13],[2,14.5]].forEach(([x,z],i)=>{const t=oak(i+3,.9);t.traverse(o=>{if(o.material&&o.material.color&&i%2==0)o.material=o.material})
  ;t.position.set(x,hH(x,z),z);s.add(t)});
 s.town=town(true);s.town.scale.setScalar(.42);s.town.position.set(31,-4.5,2);s.add(s.town);
 s.add(K.mountains(-110,night?26:22,night?'#1a2240':'#5a4060',11,400),K.mountains(-90,13,night?'#232c4c':'#7a5068',5,400));
 if(night){s.add(new T.HemisphereLight('#7080b8','#1a1a24',1.0));s.key=dirL(s,[-30,42,-40],1.5,'#a8b8ff',18,[0,2,-4])}else{s.add(new T.HemisphereLight('#ffc8b0','#4a3a3a',1.2));s.key=dirL(s,[40,10,-10],2.8,'#ffb070',18,[0,2,-4])}
 s.pil=[...Array(16)].map((_,i)=>pilgrim(i));s.pil.forEach(p=>s.add(p));s.tl=[0,1].map(()=>{const l=new T.PointLight('#ffa050',2.2,7,1.6);s.add(l);return l});
 s.fr=[friar({col:'#6e6050',seed:.62,hair:'#5a4a3a',beard:3}),friar({col:'#7e6e5a',seed:.31,hair:'#1e1612',beard:0,skin:'#e2b896'})];s.fr.forEach((f,i)=>{holdTorch(f,i?1:-1);s.add(f.g)});s.jn=john();s.add(s.jn.g);s.ppl=[...s.fr,s.jn];
 s.reset=()=>{s.ppl.forEach(reset);s.ppl.forEach(p=>p.g.visible=false);s.pil.forEach(p=>p.visible=false);s.tl.forEach(l=>l.intensity=0);s.glowK(night?1:0)};
 s.glowK=k=>{s.mouthM.color.setRGB(lerp(.03,1,k),lerp(.025,.62,k),lerp(.02,.3,k));s.mglow.material.opacity=k;s.ml.intensity=6*k};
 s.proc=(t,u0,n=16,sp=.012)=>{for(let i=0;i<n;i++){const u=u0+i*.045+t*sp;const p=s.pil[i];if(u<0||u>.985){p.visible=false;continue}const[q,a]=onPath(u);p.visible=true;p.position.set(q.x+.25*Math.sin(i*2.1),q.y+.04*Math.abs(Math.sin(t*4.4+i)),q.z);p.rotation.y=a;p.tc.tick(t+i)}};
 s.tick=t=>{s.sky.tick&&s.sky.tick(t);s.ppl.forEach(p=>p.tc&&p.tc.tick(t))};return s};
// ---- the cave
S.cave=(mode='mass')=>{const s=new T.Scene(),day=mode!='mass';s.fog=new T.FogExp2(day?'#2a2018':'#100804',.03);
 const geo=new T.SphereGeometry(1,120,80),p=geo.attributes.position;for(let i=0;i<p.count;i++){const d=V(p.getX(i),p.getY(i),p.getZ(i));const r=1+.07*Math.sin(d.x*7+d.y*3)+.06*Math.sin(d.z*9-d.x*5)+.04*Math.sin(d.y*15+d.z*11)+.02*Math.sin(d.x*31+d.z*27);p.setXYZ(i,d.x*r*5.2,Math.max(-.4,d.y*r*3.6),d.z*r*5.4)}geo.computeVertexNormals();
 s.add(mesh(geo,M({map:rockT('#8a7660','#3a2c20',5,3),side:T.BackSide,roughness:.95}),[0,0,0],[0,0,0],1,{c:0}));
 s.add(mesh(new T.CircleGeometry(5.6,40),M({map:TX.dirt(6,6),color:'#a08a70'}),[0,.001,0],[-PI/2,0,0],1,{c:0}));
 const strawM=M({color:'#a88848'});const sg=new T.CylinderGeometry(.006,.006,.25,4);const sim=new T.InstancedMesh(sg,strawM,260),o3=new T.Object3D();for(let i=0;i<260;i++){const a=rnd(i)*PI*2,r=Math.sqrt(rnd(i+.4))*2.4;o3.position.set(Math.cos(a)*r,.01,Math.sin(a)*r);o3.rotation.set(PI/2,0,rnd(i+.7)*PI);o3.updateMatrix();sim.setMatrixAt(i,o3.matrix)}s.add(sim);
 s.mg=manger();s.add(s.mg);
 // the table altar behind the manger
 s.alt=ink(G(box(1.6,.92,.66,M({map:stoneT('#a89880',2,1,'#4a4034')}),[0,.46,0]),box(1.66,.04,.72,M({color:'#c8bca8'}),[0,.94,0]),box(1.66,.36,.02,M({color:'#c8bca8'}),[0,.78,.37]),box(.05,.42,.05,M({color:'#d8a838',metalness:.8,roughness:.3}),[0,1.17,-.15]),box(.26,.05,.05,M({color:'#d8a838',metalness:.8,roughness:.3}),[0,1.28,-.15])));s.alt.position.set(0,0,-1.45);s.add(s.alt);
 s.cd=[K.candle(),K.candle()];s.cd[0].position.set(-.6,.96,-1.45);s.cd[1].position.set(.6,.96,-1.45);s.cd.forEach(c=>s.add(c));
 // the later stone altar built over the manger
 s.salt=ink(G(box(1.5,.95,.8,M({map:stoneT('#c8b898',2,1,'#6a5a48')}),[0,.475,0]),box(1.62,.08,.9,M({color:'#d8ccb4'}),[0,.99,0]),box(.05,.5,.05,M({color:'#d8a838',metalness:.8,roughness:.3}),[0,1.28,-.2]),box(.3,.05,.05,M({color:'#d8a838',metalness:.8,roughness:.3}),[0,1.4,-.2])));s.add(s.salt);
 s.ox=ox('#8e8a80',{muz:'#5a5048'});s.ox.g.scale.setScalar(.92);s.dk=donkey();s.sh=sheep();s.add(s.ox.g,s.dk.g,s.sh.g);
 s.bb=baby();s.bb.position.set(0,.86,0);s.add(s.bb);s.bl=new T.PointLight('#ffd890',0,6,1.3);s.bl.position.set(0,1.5,.1);s.add(s.bl);
 s.fr=francis(mode=='mass');s.pr=priest();s.jn=john();s.fs=[friar({col:'#6e6050',seed:.62,hair:'#5a4a3a',beard:3}),friar({col:'#7e6e5a',seed:.31,hair:'#1e1612',beard:0,skin:'#e2b896'})];s.vl=[0,1,2,3].map(villager);
 s.fr.book=ink(G(box(.26,.04,.34,M({color:'#7a1a18'}),[0,0,0]),box(.24,.03,.32,M({map:pageT(1)}),[0,.03,0])));s.fr.g.add(s.fr.book);
 s.vl.forEach((v,i)=>{if(i!=1)holdTorch(v,i%2?1:-1)});s.fs[1].tc=null;
 s.ppl=[s.fr,s.pr,s.jn,...s.fs,...s.vl];s.add(...s.ppl.map(p=>p.g));
 s.add(new T.HemisphereLight(day?'#c8b8a0':'#6a4a30','#1a100a',day?.7:.45));s.tl=[0,1].map(()=>{const l=new T.PointLight('#ffa050',3,8,1.5);s.add(l);return l});
 if(day){s.key=dirL(s,[2,4,12],1.8,'#ffe8c8',7,[0,0,-1]);s.rays=rays(5,V(.1,.35,1),V(0,.5,-1),16,'255,232,190',2.4);s.add(s.rays)}
 s.fill=new T.PointLight('#ffc890',.9,9,1.4);s.add(s.fill);
 s.place=()=>{const pl=(q,x,z,ry)=>{q.g.visible=true;q.g.position.set(x,0,z);q.g.rotation.set(0,ry,0)};
  s.ox.g.position.set(-1.6,0,-.5);s.ox.g.rotation.y=PI/2-.35;s.dk.g.position.set(1.8,0,-.8);s.dk.g.rotation.y=-PI/2+.4;s.sh.g.position.set(1.35,0,.75);s.sh.g.rotation.y=-2.3;
  pl(s.fr,.85,1.0,Math.atan2(-.85,-1));pl(s.jn,-1.1,1.15,Math.atan2(1.1,-1.15));pl(s.pr,0,-2.15,0);pl(s.fs[0],-2.3,1.0,1.6);pl(s.fs[1],2.4,1.4,-1.8);
  pl(s.vl[0],-1.7,2.5,PI-.5);pl(s.vl[1],-.4,2.9,PI-.1);pl(s.vl[2],.9,2.75,PI+.3);pl(s.vl[3],2.0,2.4,PI+.7);
  s.ppl.forEach(torchArm);s.fr.book.visible=false};
 s.reset=()=>{s.ppl.forEach(reset);s.ppl.forEach(p=>p.g.visible=false);s.bb.set(0);s.bl.intensity=0;s.mg.visible=true;s.mg.hay.visible=true;s.mg.hay.scale.setScalar(1);s.salt.visible=false;s.alt.visible=!day;s.cd.forEach(c=>c.visible=!day);s.ox.g.visible=s.dk.g.visible=s.sh.g.visible=!day;s.rays&&s.rays.set(0);
  s.tl.forEach(l=>l.intensity=0);if(!day){s.place();s.tl[0].position.set(-1.9,1.9,2.7);s.tl[1].position.set(1.2,1.9,2.9);s.tl.forEach(l=>l.intensity=3)}};
 s.tick=t=>{s.cd.forEach(c=>c.tick(t));s.ppl.forEach(p=>p.tc&&p.tc.tick(t));s.ox.tick(t,0);s.dk.tick(t,0,1);s.sh.tick(t);const k=1+.12*Math.sin(t*9)+.08*Math.sin(t*17);s.tl.forEach((l,i)=>{if(l.intensity>0)l.intensity=3*k})};return s};
// ---- John's hall, by day (Francis visits) or night (a friar writes)
S.hall=(mode='day')=>{const s=new T.Scene(),day=mode=='day';s.fog=new T.FogExp2('#140c08',.03);const sm=M({map:stoneT('#a8987e',3,2,'#4a4034')});
 s.add(box(10,.2,10,M({map:TX.wood('#6a4a2e',8,3,3)}),[0,-.1,0]),box(10,6,.4,sm,[0,3,-3.2]),box(.4,6,10,sm,[-3.8,3,0]),box(.4,6,10,sm,[3.8,3,0]));for(let i=0;i<6;i++)s.add(box(.25,.3,10,M({map:TX.wood('#3a2616',2)}),[-3+i*1.2,4.2,0]));s.add(box(10,.1,10,M({color:'#2a1a10'}),[0,4.4,0]));
 // tapestry
 s.add(mesh(new T.PlaneGeometry(1.8,2.4),M({map:tex(256,340,(x,w,h)=>{x.fillStyle='#6a1e22';x.fillRect(0,0,w,h);x.strokeStyle='#d8a838';x.lineWidth=8;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#d8a838';for(let r=0;r<5;r++)for(let c=0;c<3;c++){x.save();x.translate(55+c*73,60+r*58);x.rotate(PI/4);x.fillRect(-10,-10,20,20);x.restore()}})}),[-1.4,2.5,-2.98]));
 // window and fireplace
 const wm=new T.MeshBasicMaterial({color:day?'#fff4dc':'#3a4a78'});const w=G(mesh(new T.PlaneGeometry(.8,1.5),wm,[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.4,20,0,PI),wm,[0,.75,0],[0,0,0],1,{c:0,r:0}));w.position.set(-3.58,2.4,.2);w.rotation.y=PI/2;s.add(w);
 const fp=ink(G(box(2,.2,.9,M({map:stoneT('#8a7a64',2,1)}),[0,.1,0]),box(.3,1.4,.8,sm,[-.85,.7,0]),box(.3,1.4,.8,sm,[.85,.7,0]),box(2.2,.4,.9,sm,[0,1.6,0]),mesh(new T.CylinderGeometry(.5,1.0,1.4,4,1),sm,[0,2.5,-.1],[0,PI/4,0],[1.4,1,.6]),box(.8,.12,.12,M({color:'#3a2414'}),[0,.25,.1],[0,.3,0]),box(.8,.12,.12,M({color:'#3a2414'}),[0,.25,.05],[0,-.3,0])));fp.position.set(1.6,0,-2.7);s.add(fp);
 s.fire=[glow('rgba(255,140,40,1)',1.1),glow('rgba(255,220,120,1)',.6)];s.fire.forEach((f,i)=>{f.position.set(1.6,.5-.05*i,-2.55);s.add(f)});s.fl=new T.PointLight('#ff9040',4,9,1.4);s.fl.position.set(1.6,.9,-2.0);s.fl.castShadow=true;s.fl.shadow.mapSize.set(1024,1024);s.add(s.fl);
 const tb=ink(G(box(2,.08,.9,M({map:TX.wood('#7a5432',3)}),[0,.82,0]),box(.08,.8,.08,M({color:'#4a3020'}),[-.9,.4,-.35]),box(.08,.8,.08,M({color:'#4a3020'}),[.9,.4,-.35]),box(.08,.8,.08,M({color:'#4a3020'}),[-.9,.4,.35]),box(.08,.8,.08,M({color:'#4a3020'}),[.9,.4,.35]),cyl(.08,.06,.18,M({color:'#a87a48'}),[.5,.95,0]),cyl(.18,.18,.03,M({color:'#c8a060',metalness:.5,roughness:.4}),[-.3,.88,.1])));tb.position.set(-1.6,0,-1.6);s.add(tb);
 s.add(new T.HemisphereLight(day?'#d8d0c0':'#5a5a6a','#241a10',day?1.0:.45));if(day){s.key=dirL(s,[-9,5,.4],3.0,'#ffecd0',6,[0,1,0]);s.rays=rays(4,V(-1,.45,.05),V(-.5,1,.2),14,'255,240,210',1.0);s.add(s.rays)}else{s.key=dirL(s,[-9,6,.4],.7,'#9ab0e8',6,[0,1,0])}
 s.fill=new T.PointLight('#ffd8b0',1.0,8,1.4);s.add(s.fill);
 s.fr=francis(0);s.jn=john();s.ce=friar({col:'#5e5a52',seed:.48,hair:'#2a2420',beard:0,skin:'#e4b896'});s.ppl=[s.fr,s.jn,s.ce];s.add(...s.ppl.map(p=>p.g));
 const dw=M({map:TX.wood('#5a3a22',4)});s.desk=ink(G(box(1.1,.06,.8,dw,[0,1.15,0],[.35,0,0]),box(.1,1.1,.1,dw,[-.45,.55,.2]),box(.1,1.1,.1,dw,[.45,.55,.2]),box(.1,1.0,.1,dw,[-.45,.5,-.2]),box(.1,1.0,.1,dw,[.45,.5,-.2])));
 const bk=G(mesh(new T.PlaneGeometry(.38,.5),M({map:pageT(1)}),[-.2,0,0],[0,0,0],1,{c:0}),mesh(new T.PlaneGeometry(.38,.5),M({map:pageT(0)}),[.2,0,0],[0,0,0],1,{c:0}),box(.82,.54,.03,M({color:'#3a2a5a'}),[0,0,-.02]));bk.position.set(0,1.21,.02);bk.rotation.x=-PI/2+.35;s.desk.add(bk);s.desk.position.set(.4,0,-.6);s.add(s.desk);s.desk.visible=!day;
 s.cdl=K.candle();s.cdl.position.set(-.05,1.2,-.85);s.add(s.cdl);s.cdl.visible=!day;s.quill=ink(G(cyl(.006,.004,.3,M({color:'#f4f0e8'}),[0,.15,0]),mesh(new T.ConeGeometry(.03,.22,6),M({color:'#f4f0e8'}),[0,.24,0],[0,0,0],[1,1,.2])));s.add(s.quill);s.quill.visible=!day;
 s.reset=()=>{s.ppl.forEach(reset);s.ppl.forEach(p=>p.g.visible=false);s.rays&&s.rays.set(0)};
 s.tick=t=>{const k=1+.15*Math.sin(t*8)+.1*Math.sin(t*19);s.fire[0].scale.set(1.1*k,1.4*k,1);s.fire[1].scale.set(.6*k,.8*k,1);s.fl.intensity=(day?3:2)*k;s.cdl.visible&&s.cdl.tick(t)};return s};
// ---- a windowsill crèche today
function peg(robe,skin='#e8b894',o={}){const g=G(),pm=M({color:robe,roughness:.6}),sk=M({color:skin,roughness:.6});g.add(mesh(new T.CylinderGeometry(.022,.034,.1,18),pm,[0,.05,0]),sph(.022,sk,[0,.122,0]));if(o.veil)g.add(mesh(new T.SphereGeometry(.026,16,10,0,PI*2,0,1.9),M({color:o.veil,side:2}),[0,.126,-.003],[-.25,0,0]));if(o.hair)g.add(mesh(new T.SphereGeometry(.024,16,10,0,PI*2,0,1.4),M({color:o.hair}),[0,.126,-.004],[-.5,0,0]));if(o.staff)g.add(cyl(.003,.003,.17,M({color:'#5a3a22'}),[.035,.085,.01]));[-1,1].forEach(s=>g.add(mesh(new T.CircleGeometry(.0035,8),new T.MeshBasicMaterial({color:'#1a1410'}),[s*.008,.125,.0215],[0,0,0],1,{c:0})));return g}
S.sill=()=>{const s=new T.Scene();s.background=new T.Color('#050812');const pl=M({map:plasterT()});
 s.add(box(.9,2,.2,pl,[-1.05,1,-.2]),box(.9,2,.2,pl,[1.05,1,-.2]),box(3,.6,.2,pl,[0,2.1,-.2]),box(3,1,.2,pl,[0,.45,-.2]));
 s.add(box(2.8,.06,.6,M({map:TX.wood('#8a6440',4,2,1)}),[0,.98,0]));const wf=M({color:'#6a5a4a'});s.add(box(1.24,.06,.08,wf,[0,1.03,-.24]),box(1.24,.06,.08,wf,[0,1.78,-.24]),box(.06,.8,.08,wf,[-.6,1.4,-.24]),box(.06,.8,.08,wf,[.6,1.4,-.24]),box(.03,.8,.05,wf,[0,1.4,-.24]),box(1.2,.03,.05,wf,[0,1.4,-.24]));
 // outside: snowy roofs with lit windows
 s.add(mesh(new T.PlaneGeometry(80,40),M({color:'#c8d0dc'}),[0,-1,-10],[-PI/2,0,0],1,{c:0}));const hm=M({color:'#2a2c3a'}),rm=M({color:'#dfe6f0'}),lw=new T.MeshBasicMaterial({color:'#ffc070'});for(let i=0;i<9;i++){const x=-8+i*2.1+rnd(i)*.6,z=-6-rnd(i+.3)*6,h=1+rnd(i+.6)*1.5;const hs=G(box(1.6,h,1.4,hm,[0,h/2,0]),mesh(new T.ConeGeometry(1.25,.8,4),rm,[0,h+.4,0],[0,PI/4,0],[1,1,.8]));if(rnd(i+.9)>.25){hs.add(box(.3,.35,.02,lw,[-.35,h*.55,.71],[0,0,0],{c:0}));const gw=glow('rgba(255,180,90,.7)',1);gw.position.set(-.35,h*.55,.8);hs.add(gw)}if(rnd(i+1.2)>.5)hs.add(box(.3,.35,.02,lw,[.35,h*.55,.71],[0,0,0],{c:0}));hs.position.set(x,-1,z);s.add(hs)}
 s.snowf=K.snowfall(900,[8,5,4],.035);s.add(s.snowf);
 // the crèche
 const cr=G(),wd=M({map:TX.wood('#7a5432',2)}),th=M({map:thatchT(2,1)});cr.add(box(.62,.03,.32,wd,[0,.015,0]),box(.025,.3,.025,wd,[-.27,.15,-.12]),box(.025,.3,.025,wd,[.27,.15,-.12]),box(.025,.22,.025,wd,[-.27,.11,.1]),box(.025,.22,.025,wd,[.27,.11,.1]),box(.6,.25,.015,wd,[0,.14,-.14]),box(.7,.02,.34,th,[0,.27,-.01],[-.38,0,0]));
 const mgr=G(box(.1,.03,.05,wd,[0,.04,0]),box(.025,.04,.025,wd,[-.04,.02,0]),box(.025,.04,.025,wd,[.04,.02,0]),sph(.03,M({map:hayT()}),[0,.06,0],[1.7,.35,.8]));cr.add(mgr);
 const ch=G(mesh(new T.CapsuleGeometry(.012,.03,4,10),M({color:'#f4f0e4'}),[0,0,0],[0,0,PI/2]),sph(.012,M({color:'#f0c8a0'}),[-.028,.004,0]));ch.position.set(0,.075,0);cr.add(ch);
 const ma=peg('#3a5a9a','#e8b894',{veil:'#f0ece0'});ma.position.set(-.1,.03,.02);ma.rotation.y=.5;const jo=peg('#7a5434','#d8a47a',{hair:'#4a3020',staff:1});jo.position.set(.11,.03,.0);jo.rotation.y=-.5;cr.add(ma,jo);
 const tox=ox('#8a7a6a');tox.g.scale.setScalar(.085);tox.g.position.set(-.2,.03,-.07);tox.g.rotation.y=.6;const tdk=donkey();tdk.g.scale.setScalar(.09);tdk.g.position.set(.2,.03,-.07);tdk.g.rotation.y=-.6;cr.add(tox.g,tdk.g);
 const star=mesh(new T.OctahedronGeometry(.03,0),new T.MeshBasicMaterial({color:'#ffd870'}),[0,.36,-.06],[0,0,0],[1,1.3,.4],{c:0});cr.add(star);const sg=glow('rgba(255,220,120,.9)',.25);sg.position.copy(star.position);cr.add(sg);
 ink(cr);cr.position.set(-.05,1.01,.02);s.add(cr);s.cr=cr;s.chP=ch;
 s.cdl=K.candle();s.cdl.position.set(.5,1.01,.08);s.add(s.cdl);s.cdl.l.intensity=s.cdl.l.userData.i=3.5;
 s.add(new T.HemisphereLight('#6a5a5a','#100a08',.35));s.fill=new T.PointLight('#ffd0a0',.5,4,1.5);s.add(s.fill);
 s.reset=()=>{};s.tick=t=>{s.cdl.tick(t);s.snowf.tick(t,V(0,1,-2.5),-.2,.35)};return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const vision=(s,t,k,open=0,stir=0)=>{s.bb.set(k,open,t,stir);s.bl.intensity=1.6*k;s.mg.hay.scale.setScalar(1)};
const crowd=(s,t,singK=0)=>{s.tick(t);s.vl.forEach((v,i)=>v.face(t,{open:.85,mouth:singK?sing(t,i)*singK:.08,ly:-.2,lx:.1*(i-1.5)}));s.fs.forEach((f,i)=>f.face(t,{open:.7,mouth:singK?sing(t,i+5)*singK:.08,ly:-.3}));s.jn.face(t,{open:.85,ly:-.4,mouth:singK?sing(t,2)*singK*.8:.08});s.pr.face(t,{open:.7,ly:-.3});s.fr.face(t,{open:.8,ly:-.4})};
// 0 Christmas Eve, 1223 — torches climbing to the glowing cave
add(0,P(0,1).s-.1,'hill:night',(s,t,u)=>{s.tick(t);s.proc(t,.25,16,.012);look([lerp(-8,-6.5,u),lerp(3.2,3.6,u),lerp(15,13.5,u)],[0,3.4,-6],36)});
// A man looked into an empty manger — John, lit by torches
add(P(0,1).s-.1,P(0,2).s-.1,'cave:mass',(s,t,u)=>{crowd(s,t);s.jn.hd.rotation.set(.35,0,0);s.jn.face(t,{open:.7,ly:-.8});const[q,h]=front(s.jn,lerp(1.15,.95,u),.4,-.12);look(q,[h[0],h[1]-.08,h[2]],32)});
// and saw a child
add(P(0,2).s-.1,P(0,3).s-.1,'cave:mass',(s,t,u)=>{crowd(s,t);vision(s,t,ss(SEE-.1,SEE+.6,t));look([-.7,lerp(2.4,2.2,u),lerp(1.3,1.1,u)],[0,.8,0],34)});
// Asleep.
add(P(0,3).s-.1,st(1),'cave:mass',(s,t,u)=>{crowd(s,t);vision(s,t,1);look([lerp(.42,.36,u),lerp(1.42,1.36,u),lerp(.08,.05,u)],[-.2,.9,0],30)});
// 1 Greccio — title over the hillside at dusk, the town below
add(st(1),st(2),'hill:dusk',(s,t,u)=>{s.tick(t);s.glowK(0);look([lerp(-12,-14,u),lerp(8,9,u),lerp(22,20,u)],[8,1,-8],lerp(40,37,u))});
// 2 Two weeks before, Francis came to his friend John
const visit=(s,t,k)=>{s.tick(t);const F=s.fr,J=s.jn;F.g.visible=J.g.visible=true;const x=lerp(1.9,.42,k);F.g.position.set(x,(k<1?walk(F,t,4,.15):0),.9);F.g.rotation.set(0,-PI/2+.7*k,0);if(k>=1)F.arms([-.32,.8,.12],[.32,.8,.12]);J.g.position.set(-.42,0,.6);J.g.rotation.set(0,PI/2-.7,0);J.arms([-.3,.85,.15],[.33,.84,.14]);J.face(t,{open:.9,smile:.6,lx:.4});F.face(t,{open:.85,smile:.45,lx:-.3})};
add(st(2),P(2,2).s-.15,'hall:day',(s,t,u)=>{visit(s,t,ss(st(2),P(2,2).s-.4,t));s.rays.set(.6,t);look([lerp(.1,0,u),1.7,lerp(5.0,4.6,u)],[0,1.4,.6],40)});
add(P(2,2).s-.15,st(3),'hall:day',(s,t,u)=>{visit(s,t,1);s.rays.set(.6,t);s.jn.arms([-.3,.85,.15],[.2,lerp(.84,1.1,ss(P(2,2).s,P(2,2).s+.6,t)),.55]);const[q,h]=front(s.jn,lerp(1.4,1.2,u),-.75,0);look(q,h,32)});
// 3 I want to see Bethlehem, with my own eyes
add(st(3),P(3,2).s-.15,'hall:day',(s,t,u)=>{visit(s,t,1);s.rays.set(.6,t);const k=ss(P(3,1).s-.3,P(3,1).s+.3,t);s.fr.arms([-.08,lerp(.9,1.25,k),.34],[.08,lerp(.9,1.25,k),.34]);s.fr.face(t,{open:.95,awe:.35,ly:.25,mouth:talk(t,P(3,0).s,P(3,1).e)});const[q,h]=front(s.fr,lerp(1.25,1.05,u),.45,0);look(q,h,32)});
add(P(3,2).s-.15,st(4),'hall:day',(s,t,u)=>{visit(s,t,1);s.rays.set(.6,t);const r=.5+.5*Math.sin(t*1.2);s.fr.arms([-.18,1.0,.4],[.18,1.0+.03*r,.42]);s.fr.face(t,{open:.7,smile:.4,ly:-.3,mouth:talk(t,P(3,2).s,P(3,4).e)});s.jn.face(t,{open:.85,awe:.25,smile:.3,lx:.4});look([lerp(.25,.0,u),lerp(1.8,1.75,u),lerp(3.9,3.5,u)],[0,1.5,.7],40)});
// 4 So John found a cave in the rock above the town
add(st(4),P(4,2).s-.15,'hill:dusk',(s,t,u)=>{s.tick(t);s.glowK(0);const J=s.jn;J.g.visible=true;const q=V(2.3,hH(2.3,-6.2),-6.2);J.g.position.copy(q);J.g.rotation.set(0,PI+.1,0);J.arms([-.3,.85,.15],[.2,lerp(.84,1.75,ss(st(4)+.4,st(4)+1.2,t)),.6]);J.face(t,{open:.9,ly:.6,smile:.3});J.hd.rotation.set(-.3,0,0);look([lerp(4.5,4,u),lerp(6.8,6.6,u),lerp(5,3.8,u)],[1,4,-10],40)});
// He brought a manger. He carried in the hay.
const prep=(s,t)=>{s.tick(t);const J=s.jn;J.g.visible=true;s.mg.visible=t>MANG-.1;const k=ss(MANG-.3,MANG+.6,t);s.mg.position.y=lerp(.25,0,k)*(t<MANG+.6?1:0);s.mg.hay.visible=t>HAY;s.mg.hay.scale.set(1,ss(HAY,HAY+.8,t)+.001,1);J.g.position.set(-.9,0,.6);J.g.rotation.set(0,2.2,0);J.arms([-.15,lerp(1.1,.9,k),.5],[.15,lerp(1.1,.9,k),.5]);J.face(t,{open:.8,smile:.4,ly:-.4});s.rays.set(.7,t)};
add(P(4,2).s-.15,P(4,4).s-.15,'cave:prep',(s,t,u)=>{prep(s,t);look([lerp(1.8,1.5,u),lerp(1.8,1.6,u),lerp(3.4,3.0,u)],[-.2,.8,0],38)});
// He led in an ox, and a donkey
add(P(4,4).s-.15,st(5),'cave:prep',(s,t,u)=>{prep(s,t);const a=ss(OXIN-.4,OXIN+1.6,t),b=ss(DONK-.2,DONK+1.6,t);s.ox.g.visible=s.dk.g.visible=true;s.ox.g.position.set(lerp(-.6,-1.6,a),0,lerp(3.6,-.5,a));s.ox.g.rotation.y=lerp(PI,PI/2-.35,ss(.6,1,a));s.ox.tick(t,a>0&&a<1?1:0);s.dk.g.position.set(lerp(1.4,1.55,b),0,lerp(4.2,-.45,b));s.dk.g.rotation.y=lerp(PI,-PI/2+.4,ss(.6,1,b));s.dk.tick(t,b>0&&b<1?1:0,1);s.jn.g.visible=false;look([lerp(.3,.2,u),.75,lerp(4.0,3.6,u)],[0,.8,0],44)});
// 5 On the holy night, the friars came — two friars with torches on the path
add(st(5),P(5,2).s-.15,'hill:night',(s,t,u)=>{s.tick(t);s.proc(t,.1,8,.01);const pos=[.6,.62];s.fr.forEach((f,i)=>{const[q,a]=onPath(pos[i]-i*.012+t*.0035);f.g.visible=true;f.g.position.set(q.x+(i?.5:-.4),q.y+walk(f,t+i,4,.1),q.z+(i?.5:0));f.g.rotation.set(0,a,0);torchArm(f);f.face(t,{open:.8,ly:.3,smile:.25,mouth:sing(t,i)*.6});s.tl[i].position.copy(f.g.position).add(V(0,2,0));s.tl[i].intensity=2.4});const[q]=onPath(.6+t*.0035);look([q.x+lerp(-1.4,-1.0,u),q.y+1.6,q.z-lerp(3.6,3.2,u)],[q.x,q.y+1.5,q.z],38)});
// and the people of the valley, climbing with torches
add(P(5,2).s-.15,st(6),'hill:night',(s,t,u)=>{s.tick(t);s.proc(t,-.05,16,.012);look([lerp(10,9,u),lerp(9,9.5,u),lerp(20,18,u)],[-1,1.8,0],38)});
// 6 The woods rang with their songs — inside, the crowd sings
add(st(6),P(6,1).s-.15,'cave:mass',(s,t,u)=>{crowd(s,t,1);look([lerp(-1.3,.6,u),1.85,1.15],[lerp(-.9,.9,u),1.8,2.9],46)});
// The night was as bright as day
add(P(6,1).s-.15,st(7),'hill:night',(s,t,u)=>{s.tick(t);s.proc(t,.55,10,.008);s.glowK(1+.6*ss(BRIGHT,BRIGHT+1,t));s.ml.intensity=6+10*ss(BRIGHT,BRIGHT+1,t);look([lerp(3,2.4,u),lerp(5.5,5.2,u),lerp(-1,-2.5,u)],[0,4.6,-10],42)});
// 7 A priest said Mass over the manger
add(st(7),P(7,1).s-.15,'cave:mass',(s,t,u)=>{crowd(s,t);const k=ss(HOST-.4,HOST+.5,t)*(1-ss(HOST+1.6,HOST+2.2,t));s.pr.arms([-.08,lerp(1.15,1.95,k),lerp(.4,.3,k)],[.08,lerp(1.15,1.95,k),lerp(.4,.3,k)]);s.pr.face(t,{open:lerp(.6,.9,k),ly:lerp(-.3,.6,k)});s.pr.hd.rotation.set(-.2*k,0,0);look([lerp(.9,.7,u),lerp(1.5,1.6,u),lerp(2.6,2.2,u)],[0,1.4,-1.6],36)});
// Francis, a deacon, sang the Gospel
add(P(7,1).s-.15,st(8),'cave:mass',(s,t,u)=>{crowd(s,t);const F=s.fr;F.book.visible=true;F.book.position.set(0,1.12,.42);F.book.rotation.set(-.6,0,0);F.arms([-.15,1.08,.42],[.15,1.08,.42]);F.hd.rotation.set(.22,0,0);F.face(t,{open:.55,ly:-.6,mouth:sing(t)});const[q,h]=front(F,lerp(1.25,1.05,u),-.5,-.05);look(q,h,32)});
// 8 Then he preached — wide from the back of the crowd
add(st(8),P(8,2).s-.15,'cave:mass',(s,t,u)=>{crowd(s,t);const F=s.fr;F.g.rotation.y=.3;F.arms([-.3,lerp(.95,1.1,.5+.5*Math.sin(t*1.3)),.35],[.35,.95,.25]);F.face(t,{open:.85,smile:.3,mouth:talk(t,P(8,0).s,P(8,1).e)});look([lerp(1.5,1.4,u),lerp(1.75,1.7,u),lerp(3.4,3.1,u)],[.6,1.5,.6],40)});
// the Babe of Bethlehem — his voice soft as a lamb's
add(P(8,2).s-.15,st(9),'cave:mass',(s,t,u)=>{crowd(s,t);const F=s.fr;F.g.rotation.y=.3;F.arms([-.12,1.05,.42],[.12,1.05,.42]);F.hd.rotation.set(.12,0,.06*Math.sin(t*.8));F.face(t,{open:.55,smile:.55,awe:.2,mouth:talk(t,P(8,2).s,P(8,4).e,.1)*.8});s.sh.hd.rotation.set(-.35*ss(LAMB-.3,LAMB+.3,t),.4,0);const[q,h]=front(F,lerp(1.2,1.0,u),.4,-.05);look(q,h,30)});
// 9 And then, John saw it.
add(st(9),st(10),'cave:mass',(s,t,u)=>{crowd(s,t);const k=ss(JSAW-.2,JSAW+.5,t);s.jn.hd.rotation.set(.3,0,0);s.jn.face(t,{open:lerp(.75,1,k),fear:.15*k,awe:.9*k,ly:-.8,mouth:.1+.22*k});s.bl.intensity=2*k;s.bl.position.set(-.4,1.2,.5);const[q,h]=front(s.jn,lerp(1.0,.82,u),.25,-.08);look(q,[h[0],h[1]-.04,h[2]],30)});
// 10 In the manger, where there had only been hay
add(st(10),P(10,2).s-.15,'cave:mass',(s,t,u)=>{crowd(s,t);vision(s,t,0);s.bl.intensity=lerp(0,2.5,u);look([lerp(-.2,-.15,u),lerp(2.6,2.2,u),lerp(.6,.5,u)],[0,.8,0],34)});
// lay a child. Still. As if asleep.
add(P(10,2).s-.15,st(11),'cave:mass',(s,t,u)=>{crowd(s,t);vision(s,t,ss(CHILD-.3,CHILD+.9,t));look([lerp(.6,.42,u),lerp(1.55,1.42,u),lerp(.15,.08,u)],[-.15,.9,0],30)});
// 11 Francis bent over the manger
add(st(11),P(11,1).s-.15,'cave:mass',(s,t,u)=>{crowd(s,t);vision(s,t,1);const F=s.fr,k=ss(st(11),P(11,0).e,t);F.g.position.set(lerp(.85,.55,k),0,lerp(1.0,.62,k));F.g.rotation.set(lerp(0,.3,k),PI+.35,0);F.hd.rotation.set(.3*k,0,0);F.arms([-.15,lerp(.85,.95,k),lerp(.15,.5,k)],[.15,lerp(.85,.95,k),lerp(.15,.5,k)]);F.face(t,{open:.7,smile:.5*k,awe:.4,ly:-.7});look([lerp(-.7,-.6,u),lerp(1.35,1.4,u),lerp(-1.35,-1.25,u)],[.4,1.4,.5],40)});
// and the child stirred, and woke
add(P(11,1).s-.15,st(12),'cave:mass',(s,t,u)=>{crowd(s,t);const op=ss(WAKE-.1,WAKE+.5,t);vision(s,t,1,op,ss(STIR-.2,STIR+.3,t)*(1-op*.6));const F=s.fr;F.g.position.set(.55,0,.62);F.g.rotation.set(.3,PI+.35,0);look([lerp(.36,.3,u),lerp(1.36,1.3,u),lerp(.06,.04,u)],[-.2,.9,0],28)});
// 12 This comes from his biographers — a friar writes by candlelight
add(st(12),P(12,3).s-.15,'hall:night',(s,t,u)=>{s.tick(t);const d=s.ce;d.g.visible=true;d.g.position.set(.4,0,-1.15);d.hd.rotation.set(.4,0,0);const w=Math.sin(t*6);d.arms([-.16+.04*w,1.27,.55+.02*Math.cos(t*6)],[.18,1.24,.5]);d.face(t,{open:.45,ly:-.7});s.quill.position.copy(hw(d));s.quill.rotation.set(-.6,0,.3);if(t<P(12,2).s-.1)look([lerp(2.4,2.1,u*1.6),2.0,lerp(2.2,1.9,u*1.6)],[.2,1.3,-.8],38);else{const[q,h]=front(d,1.2,-.55,0);look(q,h,32)}});
add(P(12,3).s-.15,st(13),'hall:night',(s,t,u)=>{s.tick(t);const d=s.ce;d.g.visible=true;d.g.position.set(.4,0,-1.15);d.hd.rotation.set(.4,0,0);const w=Math.sin(t*6);d.arms([-.16+.04*w,1.27,.55+.02*Math.cos(t*6)],[.18,1.24,.5]);d.face(t,{open:.45,ly:-.7});s.quill.position.copy(hw(d));s.quill.rotation.set(-.6,0,.3);look([lerp(.65,.55,u),lerp(1.95,1.85,u),lerp(.15,.05,u)],[.35,1.25,-.45],36)});
// 13 People kept the hay, and told of healings
add(st(13),P(13,2).s-.15,'cave:after',(s,t,u)=>{s.tick(t);s.rays.set(.25,t);const a=s.vl[0],b=s.vl[3];[a,b].forEach(p=>{p.g.visible=true;if(p.tc)p.tc.visible=false});a.g.position.set(-.5,0,.72);a.g.rotation.set(.15,2.53,0);const k=ss(st(13)+.3,st(13)+1.4,t);a.arms([-.12,lerp(.85,1.15,k),lerp(.4,.55,k)],[.12,lerp(.85,1.15,k),lerp(.4,.55,k)]);a.face(t,{open:.85,smile:.55,ly:-.3});b.g.position.set(.6,0,.8);b.g.rotation.set(0,-2.5,0);b.arms([-.12,1.05,.45],[.12,1.05,.45]);b.face(t,{open:.8,smile:.4,ly:-.4});s.mg.hay.scale.set(1,lerp(1,.7,u),1);look([lerp(.1,-.1,u),lerp(1.5,1.45,u),lerp(-1.5,-1.35,u)],[0,1.05,.8],48)});
// an altar was raised over the manger
add(P(13,2).s-.15,st(14),'cave:after',(s,t,u)=>{s.tick(t);s.rays.set(.9,t);s.mg.visible=t<ALTAR+.2;s.salt.visible=t>=ALTAR+.2;const k=ss(ALTAR+.2,ALTAR+1.0,t);s.salt.position.y=0;s.salt.scale.set(1,1,1);s.cd.forEach((c,i)=>{c.visible=t>ALTAR+.2;c.position.set(i?.55:-.55,1.03,-.15)});look([lerp(1.6,1.2,u),lerp(1.5,1.6,u),lerp(3.4,3.0,u)],[0,1.0,0],36)});
// 14 every Christmas since, someone sets out a little manger
add(st(14),st(15),'sill',(s,t,u)=>{s.tick(t);look([lerp(.55,.3,u),lerp(1.32,1.26,u),lerp(1.5,1.2,u)],[.05,1.13,0],30)});
// 15 the Child had been forgotten, asleep in many hearts — out through the window to the town
add(st(15),P(15,3).s-.15,'sill',(s,t,u)=>{s.tick(t);const e=u*u*(3-2*u);look([lerp(.0,.0,e),lerp(1.2,1.5,e),lerp(.7,1.7,e)],[lerp(-.05,.0,e),lerp(1.09,.85,e),lerp(.02,-6,e)],lerp(24,38,e))});
// And at Greccio, Francis woke Him.
add(P(15,3).s-.15,P(15,4).e+.7,'cave:mass',(s,t,u)=>{crowd(s,t);vision(s,t,1,1,0);const F=s.fr;F.g.position.set(.55,0,.62);F.g.rotation.set(.3,PI+.35,0);F.hd.rotation.set(.3,0,0);F.arms([-.12,.98,.5],[.12,.98,.5]);F.face(t,{open:.7,smile:.8,awe:.2,ly:-.7});F.halo.material.opacity=ss(WOKE,WOKE+1,t)*.8;look([lerp(-.85,-.75,u),lerp(1.5,1.5,u),lerp(-1.7,-1.55,u)],[.3,1.2,.4],40)});
add(P(15,4).e+.7,vo.total,'hill:night',(s,t,u)=>{s.tick(t);s.proc(t,.82,5,.002);const e=1-(1-u)**2;look([lerp(0,-3,e),lerp(4.8,7,e),lerp(-6.5,12,e)],[0,lerp(4.4,6,e),-10.5],lerp(36,44,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(EMPTY|STIRRED|WOKE|FORGOTTEN|STILL)$/,GOLD=/^(FRANCIS|JOHN|CHILD|BETHLEHEM|MANGER|GRECCIO|HAY|OX|DONKEY|TORCHES|CANDLES|BRIGHT|MASS|GOSPEL|BABE|LAMB|ASLEEP|CAVE|ALTAR|CHRISTMAS|HEARTS|HIM|1223|ITALY|DEACON|HEALINGS|EYES|CELANO|BONAVENTURE|VISION|SONGS|DAY)$/;

const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,8,14,.2)');g.addColorStop(1,'rgba(6,8,14,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[SEE,ASLEEP,MANG,HAY,OXIN,DONK,BRIGHT,HOST,LAMB,JSAW,CHILD,STIR,WAKE,ALTAR,WOKE];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'hill:night':1.45,'hill:dusk':1.25,'cave:mass':1.3,'cave:prep':1.15,'cave:after':1.15,'hall:day':1.35,'hall:night':1.4,sill:1.3};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.26;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[SEE,.12],[CHILD,.2],[WAKE,.25],[BRIGHT,.15]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,225,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT FRANCIS',-230,82,'#fff','rgba(255,255,255,.5)','10px');ln('GRECCIO',-100,150,'#ffc93a','rgba(255,200,80,.8)','10px');ln('THE FIRST',30,72,'#fff','rgba(255,255,255,.5)','10px');ln('CHRISTMAS CRIB',120,80,'#fff4dc','rgba(255,240,200,.8)','6px');ln('ITALY · CHRISTMAS 1223',225,42,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(15,4).e+1.0,P(15,4).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
