// Saint Isidore the Farmer and the white oxen (Madrid, 12th century): lit 3D cartoon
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
// ======== key moments
const PEEK=P(0,0).s,STAND=P(6,2).s+.15,FREEZE=P(7,0).s,WIN=P(8,0).s+.25,AWAY=P(9,0).s+.15,BACK=P(9,1).s+.2,POUR=P(13,1).s,FULL=P(14,2).s+.25,HALO=P(16,1).s+.2,REVEAL=P(17,2).s,HANDS=P(11,2).s+.4;
// ======== textures
const grainT=()=>tex(512,512,(x,w,h)=>{x.fillStyle='#d8d8d8';x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){x.fillStyle=rnd(i)>.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.25)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,1+rnd(i+.3)*3,1+rnd(i+.4)*2)}for(let i=0;i<220;i++){x.fillStyle='rgba(60,40,20,.25)';x.beginPath();x.arc(rnd(i+.5)*w,rnd(i+.6)*h,2+rnd(i+.7)*5,0,7);x.fill()}},14,14);
const burlapT=()=>tex(256,256,(x,w,h)=>{x.fillStyle='#b89868';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=5){x.fillStyle='rgba(70,45,20,.3)';x.fillRect(i,0,2,h);x.fillRect(0,i,w,2)}for(let i=0;i<400;i++){x.fillStyle='rgba(90,60,30,.25)';x.fillRect(rnd(i)*w,rnd(i+.4)*h,3,1)}},2,2);
const pageT=(ini=1)=>tex(256,340,(x,w,h)=>{x.fillStyle='#f0e4c4';x.fillRect(0,0,w,h);x.fillStyle='#2a1a10';for(let r=0;r<17;r++){let a=r<4&&ini?70:20;while(a<w-24){const l=8+rnd(r*31+a)*26;x.fillRect(a,26+r*17,l,4);a+=l+6}}if(ini){x.fillStyle='#a8201a';x.fillRect(18,22,46,58);x.fillStyle='#e0b040';x.font='bold 46px serif';x.fillText('I',30,70)}});
// ======== landscape
const hF=(x,z)=>.12*Math.sin(x*.11+z*.07)+.08*Math.sin(z*.13-x*.05+1);
const ridge=x=>.05*Math.abs(Math.sin(x*PI/.42));
const inField=(x,z)=>ss(16,13,Math.abs(x))*ss(4.6,4.0,z)*ss(-30,-26,z);
const plw=(x,z,all)=>inField(x,z)*(all?1:ss(.35,-.25,x));
const road=z=>ss(.9,.55,Math.abs(z-5.2));
const hG=(x,z,all)=>hF(x,z)+plw(x,z,all)*ridge(x)-road(z)*.03;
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
// ======== oxen, plow, team
function ox(col,o={}){const g=G(),W_=o.mat;const mat=W_||M({color:col,map:TX.cloth(col,3,3)}),dk=W_||M({color:'#2a1a12'}),hornM=W_||M({color:'#ece2c8',roughness:.5}),mz=W_||M({color:o.muz||'#c8a68a'}),ew=W_||M({color:'#fbf8ee',roughness:.3}),ep=W_||new T.MeshBasicMaterial({color:'#140c08'});
 g.add(sph(.45,mat,[0,1.0,-.05],[.86,.82,1.75]),sph(.4,mat,[0,1.1,.45],[.98,.95,1]));
 const hd=G();hd.position.set(0,1.08,.92);g.add(hd);hd.add(sph(.21,mat,[0,0,.1],[.85,.9,1.2]),sph(.15,mz,[0,-.07,.32],[1.05,.8,.8]),sph(.022,dk,[-.06,-.06,.45]),sph(.022,dk,[.06,-.06,.45]));
 [-1,1].forEach(s=>{hd.add(mesh(new T.ConeGeometry(.04,.34,10),hornM,[s*.24,.16,.02],[0,0,-s*1.05]),sph(.065,mat,[s*.2,.04,-.02],[1.7,.55,.9]),sph(.05,ew,[s*.11,.07,.22],[1,1,.6]));if(!W_)hd.add(sph(.026,ep,[s*.115,.075,.25]))});
 const legs=[[-.22,.55],[.22,.55],[-.22,-.6],[.22,-.6]].map(([x,z])=>{const p=G(cyl(.08,.065,.78,mat,[0,-.39,0]),cyl(.07,.075,.08,dk,[0,-.76,0]));p.position.set(x,.8,z);g.add(p);return p});
 const tl=G(cyl(.022,.015,.65,mat,[0,-.32,0]),sph(.055,dk,[0,-.66,0],[1,1.6,1]));tl.position.set(0,1.15,-.8);tl.rotation.x=.18;g.add(tl);
 if(!W_)ink(g);const ph=[0,PI,PI,0];
 return{g,hd,tick(t,mv=1,off=0){legs.forEach((l,i)=>l.rotation.x=mv*.42*Math.sin(t*4.2+ph[i]+off));hd.rotation.x=.06*Math.sin(t*4.2+off)*mv+(1-mv)*.05*Math.sin(t*.7+off);g.position.y=mv*.025*Math.abs(Math.sin(t*4.2+off));tl.rotation.z=.2*Math.sin(t*1.6+off)}}}
function team(o={}){const g=G(),W_=o.mat;const a=ox(o.c1||'#a87850',o),b=ox(o.c2||'#8a5a3a',o);a.g.position.x=-.56;b.g.position.x=.56;g.add(a.g,b.g);
 const wd=W_||M({map:TX.wood('#7a5432',2)}),ir=W_||M({color:'#5a5a60',metalness:.6,roughness:.45});
 g.add(box(1.75,.11,.15,wd,[0,1.33,.78]),...[-1,1].map(s=>box(.05,.32,.05,wd,[s*.56+s*.18,1.18,.78])));
 const pole=cyl(.045,.045,1,wd,[0,0,0]);K.span(pole,V(0,1.27,.78),V(0,.42,-1.95));g.add(pole);
 const hdl=cyl(.04,.035,1,wd,[0,0,0]);K.span(hdl,V(0,.15,-2.05),V(0,1.0,-2.55));g.add(hdl);g.add(box(.46,.05,.05,wd,[0,1.0,-2.55]),box(.1,.09,.6,wd,[0,.11,-1.98],[.12,0,0]),mesh(new T.ConeGeometry(.07,.3,4),ir,[0,.08,-1.62],[PI/2+.1,0,0],[1,1,.5]));
 if(!W_)ink(g);g.ox=[a,b];g.tick=(t,mv=1)=>{a.tick(t,mv,0);b.tick(t,mv,.7)};return g}
// ======== people
const reset=p=>{p.g.visible=true;p.g.position.set(0,0,0);p.g.rotation.set(0,0,0);p.hd.rotation.set(0,0,0);p.arms([-.32,.8,.1],[.32,.8,.1]);p.face(0,{})};
function isidore(winter){const p=person({robe:'#8a6844',skin:'#d8a27a',hair:'#3a2616',beard:1,beardC:'#3a2616',seed:.21,belt:'#4a3020',beltW:.03,tufts:1,iris:'#3a2a1a',nose:'#c27e5e',brow:'#2a1a0c',robeMap:TX.cloth('#8a6844',6,6,(x,w,h)=>{x.fillStyle='rgba(60,40,20,.25)';x.fillRect(0,h*.4,w,10)})});
 p.g.add(mesh(new T.TorusGeometry(.19,.07,10,28),M({map:TX.cloth('#5e4428',3,1)}),[0,1.47,-.02],[PI/2-.1,0,0],[1,.9,1]));
 if(winter){cloak(p,'#6a5a48',{a0:.62,span:1.7});p.hd.add(mesh(new T.SphereGeometry(.28,28,16,0,PI*2,0,1.7),M({map:TX.cloth('#6a5a48',3,2),side:2}),[0,.01,-.03],[-.5,0,0],[1.02,1.05,1]))}
 p.halo=glow('rgba(255,215,130,.85)',1.1);p.halo.position.set(0,.05,-.2);p.halo.material.opacity=0;p.hd.add(p.halo);ink(p.g);return p}
function knight(){const p=person({robe:'#a02c26',skin:'#e6b692',hair:'#5a3a20',beard:2,beardC:'#5a3a20',wide:1.15,belt:'#c8a040',beltM:.8,beltW:.035,seed:.53,brow:'#3a2410',iris:'#4a5a6a',nose:'#d08e70'});
 cloak(p,'#24386a',{w:1.15,a0:.7,span:1.6,border:'#d8b040'});const st=M({color:'#a8acb4',metalness:.45,roughness:.6,map:tex(64,64,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=0;i<16;i++){x.strokeStyle='rgba(0,0,0,.45)';x.beginPath();x.arc(i*4+(j%2)*2,j*4,2,0,PI);x.stroke()}},4,4)});
 p.hd.add(mesh(new T.SphereGeometry(.275,32,18,0,PI*2,0,1.95),st,[0,.0,-.02],[-.95,0,0],[1.03,1.06,1.02]));p.g.add(mesh(new T.CylinderGeometry(.16,.27,.16,24),st,[0,1.5,0]));
 p.g.add(ink(G(cyl(.02,.02,.5,M({color:'#3a2414'}),[.34,.82,.06],[0,0,.35]),box(.2,.03,.04,M({color:'#c8a040',metalness:.8,roughness:.3}),[.31,.9,.06],[0,0,.35]),mesh(new T.BoxGeometry(.06,.6,.02),M({color:'#8a7a5a'}),[.42,.55,.08],[0,0,.35]))));ink(p.g);return p}
function worker(i){const c=['#6a7a46','#a07c48'][i];const p=person({robe:c,skin:['#d29a72','#c8906a'][i],hair:['#2a1a10','#6a4a2a'][i],beard:i?1:2,beardC:['#2a1a10','#6a4a2a'][i],seed:.3+i*.31,belt:'#3a2a1a',iris:'#2a1a10',nose:'#b87656',robeMap:TX.cloth(c,6,6)});
 if(!i)p.hd.add(cyl(.42,.44,.03,M({color:'#d8b868'}),[0,.17,0]),cyl(.16,.24,.2,M({color:'#d8b868'}),[0,.27,0]));
 p.hoe=ink(G(cyl(.022,.022,1.5,M({map:TX.wood('#9a7048',1)}),[0,0,0]),box(.2,.16,.03,M({color:'#5a5a60',metalness:.6,roughness:.4}),[0,-.78,.06])));p.g.add(p.hoe);ink(p.g);return p}
function mocker(){const p=person({robe:'#46566a',skin:'#e0aa84',hair:'#2a2420',beard:1,beardC:'#2a2420',seed:.77,wide:1.1,belt:'#2a2420',iris:'#2a2a2a',nose:'#d0886a'});cloak(p,'#5a3a3a',{a0:.62,span:1.7,w:1.1});p.hd.add(cyl(.2,.24,.22,M({map:TX.cloth('#3a2a2a',2,1)}),[0,.24,-.02],[-.15,0,0]));ink(p.g);return p}
function cleric(o={}){const p=person({robe:'#eee8da',skin:o.skin||'#e2b28e',hair:o.hair||'#5a4a3a',bald:o.bald,beard:o.beard||0,beardC:o.hair,seed:o.seed||.6,belt:'#c8c0b0',iris:'#3a3a3a',nose:'#cc8c6c'});
 if(o.chas)cloak(p,o.chas,{a0:.55,span:1.9,border:'#d8b040'});if(o.stole)p.g.add(box(.08,1.0,.02,M({color:o.stole}),[0,1.05,.24],[0,0,.55]));ink(p.g);return p}
// ======== SETS
const S={};
const lights=(s,o)=>{s.hemi=new T.HemisphereLight(o.sky,o.gnd,o.hi);s.add(s.hemi);s.key=dirL(s,o.kp,o.ki,o.kc,o.kr||14,o.kt||[0,0,-2]);s.fill=new T.PointLight(o.fc||'#ffe8d0',o.fi||1.2,10,1.4);s.add(s.fill)};
// the field outside Madrid
S.field=(mode='dawn')=>{const s=new T.Scene();const all=mode=='all',dusk=mode=='dusk',day=mode=='day';const m=all?'dawn':mode;
 const SK={dawn:{top:'#34507e',mid:'#e09a74',bot:'#ffd6a0',cd:'#8a6878',cl:'#ffcaa4',sun:'#ffe2a8',sd:[.5,.1,-.85],cov:.45,brk:.9,speed:.6},
  day:{top:'#3a76c4',mid:'#94bce0',bot:'#e6e2cc',cd:'#a8b0c0',cl:'#ffffff',sun:'#fff6e0',sd:[.35,.5,-.78],cov:.3,brk:.6,speed:.6},
  dusk:{top:'#1c2450',mid:'#c06a62',bot:'#ffae6e',cd:'#5a4060',cl:'#ff9a78',sun:'#ffc080',sd:[-.55,.07,-.83],cov:.5,brk:.9,speed:.5}}[m];
 s.sky=stormSky(SK);s.add(s.sky);s.fog=new T.FogExp2(day?'#d6dad4':dusk?'#b87868':'#e6b48e',day?.008:.012);
 const N=360,SZ=66,geo=new T.PlaneGeometry(SZ,SZ,N,N);geo.rotateX(-PI/2);const pa=geo.attributes.position,col=new Float32Array(pa.count*3);
 const cP1=new T.Color('#7a5232'),cP0=new T.Color('#3e2616'),cS=new T.Color('#c8a864'),cS2=new T.Color('#9c8248'),cR=new T.Color('#b8986e'),cG=new T.Color('#8c8a4c'),c=new T.Color(),cp=new T.Color();
 for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i);pa.setY(i,hG(x,z,all));const pl=plw(x,z,all),f=inField(x,z);c.copy(cS).lerp(cS2,rnd(Math.floor(x*2.5)+Math.floor(z*2.5)*.37)*.6);cp.copy(cP0).lerp(cP1,ridge(x)/.05);c.lerp(cp,pl);c.lerp(cG,1-f);c.lerp(cR,road(z));col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();s.add(mesh(geo,M({vertexColors:true,map:grainT(),roughness:.97}),[0,0,0],[0,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(800,800),M({color:'#8c7c4c'}),[0,-.3,0],[-PI/2,0,0],1,{c:0}));
 // dry-stone wall along the road
 const ig=new T.IcosahedronGeometry(1,0),im=new T.InstancedMesh(ig,M({color:'#fff',roughness:.95}),420),o3=new T.Object3D(),sc_=new T.Color();let k=0;
 for(let x=-18;x<18&&k<420;x+=.42)for(let r=0;r<3&&k<420;r++){o3.position.set(x+(r%2)*.2+(rnd(k)-.5)*.1,.17+r*.3+hF(x,6.5),6.5+(rnd(k+.5)-.5)*.08);o3.rotation.set(rnd(k)*3,rnd(k+.2)*3,rnd(k+.4)*3);o3.scale.set(.26+rnd(k+.6)*.08,.17,.26);o3.updateMatrix();im.setMatrixAt(k,o3.matrix);sc_.set(['#9a8c74','#b0a284','#867a66','#a89478'][k%4]);im.setColorAt(k,sc_);k++}
 im.count=k;im.castShadow=im.receiveShadow=true;s.add(im,box(36,.8,.36,M({color:'#6a6050'}),[0,.4,6.5]));
 [[-17,-6],[-19,-15],[17,-4],[19,-13],[15,-28],[-9,-31],[6,-33],[-22,2],[21,3],[9,10],[-12,11],[-4,13],[-25,-24],[26,-20]].forEach(([x,z],i)=>{const t=oak(i);t.position.set(x,hF(x,z),z);s.add(t)});
 for(let i=0;i<40;i++){const a=rnd(i+9)*PI*1.4+PI*.8,r=40+rnd(i+3)*40;const t=oak(i+20,1.3);t.position.set(Math.cos(a)*r*1.3,-.2,Math.sin(a)*r);s.add(t)}
 s.town=town(dusk);s.town.position.set(-16,-.4,-78);s.town.rotation.y=.3;s.add(s.town);
 s.add(K.mountains(-190,dusk?20:16,dusk?'#5a3a58':day?'#a2b0c4':'#c08c8a',7,500),K.mountains(-170,9,dusk?'#6a4458':day?'#b4bcc4':'#d09a8a',3,500));
 lights(s,{sky:dusk?'#ffb090':day?'#cfe0ff':'#ffd0b0',gnd:'#4a3a2a',hi:day?1.15:1.0,kp:dusk?[-28,6,-40]:day?[18,26,-14]:[26,7,-40],ki:day?2.5:2.7,kc:dusk?'#ff9860':day?'#fff0d8':'#ffc488',fc:'#ffe0c8'});
 s.isi=isidore();s.kn=knight();s.wk=[worker(0),worker(1)];s.team=team();
 s.wmat=new T.MeshStandardMaterial({color:'#fffaf0',emissive:'#fff0cc',emissiveIntensity:.3,roughness:.6,transparent:true,opacity:1});s.wt=[team({mat:s.wmat}),team({mat:s.wmat})];
 s.wg=s.wt.map(w=>{w.traverse(q=>q.castShadow=false);const l=glow('rgba(255,236,190,.55)',5.5);l.position.set(0,1.1,-.3);w.add(l);return l});
 s.ppl=[s.isi,s.kn,...s.wk];s.add(...s.ppl.map(p=>p.g),s.team,...s.wt);
 s.rays=rays(7,V(SK.sd[0],SK.sd[1]+.12,SK.sd[2]),V(0,0,-4),90,'255,232,190',14);s.add(s.rays);
 s.white=(o,t=0)=>{s.wmat.opacity=o;s.wmat.emissiveIntensity=.3+.08*Math.sin(t*2);s.wt.forEach(w=>w.visible=o>.01);s.wg.forEach(l=>l.material.opacity=o*.8)};
 s.reset=()=>{s.ppl.forEach(reset);s.ppl.forEach(p=>p.g.visible=false);s.team.visible=false;s.white(0);s.rays.set(0);s.isi.halo.material.opacity=0};
 s.tick=t=>{s.sky.tick(t)};return s};
// put a team at (x,z) heading ry; place Isidore behind it holding the plow
function plough(s,tm,x,z,ry,t,mv=1,isi){tm.visible=true;tm.position.set(x,hF(x,z),z);tm.rotation.set(0,ry,0);tm.tick(t,mv);if(!isi)return;tm.updateMatrixWorld(true);const q=tm.localToWorld(V(0,0,-3.0));isi.g.visible=true;isi.g.position.set(q.x,hF(q.x,q.z)+mv*.02*Math.abs(Math.sin(t*4.2)),q.z);isi.g.rotation.set(.1,ry,0);isi.arms([-.21,1.02,.47],[.21,1.02,.47])}
// team walking on the road (not plowing): Isidore walks beside the lead ox with a goad
function roadWalk(s,x,t){const tm=s.team;tm.visible=true;tm.position.set(x,hF(x,5.2),5.2);tm.rotation.set(0,PI/2,0);tm.tick(t,1);const I=s.isi;I.g.visible=true;I.g.position.set(x+.2,hF(x,5.2)+walk(I,t,4.2,.18),4.0);I.g.rotation.set(0,PI/2,0)}
// the knight crouched behind the wall (k=0) or standing up (k=1)
function knightAt(s,x,t,k=0,o={}){const n=s.kn;n.g.visible=true;n.g.position.set(x,hF(x,7.2)-.72*(1-k),7.25);n.g.rotation.set(0,PI+(o.ry||0),0);const up=o.arm||0;
 n.arms([-.25,lerp(1.62,.85,k),lerp(.42,.12,k)],[lerp(.25,.36,up),lerp(lerp(1.62,.85,k),1.75,up),lerp(lerp(.42,.12,k),.42,up)])}
const XK=2.6;
// a Romanesque village church at dawn
S.church=()=>{/*church*/const s=new T.Scene();s.fog=new T.FogExp2('#1a120c',.025);const sm=M({map:stoneT('#a8987e',3,2,'#4a4034')}),fl=M({map:stoneT('#7a6a56',6,8,'#3a3026')});
 s.add(box(8,.2,16,fl,[0,-.1,2]),box(.4,7,12,sm,[-3.6,3.5,2]),box(.4,7,12,sm,[3.6,3.5,2]),box(8,7,.4,sm,[0,3.5,8]),box(8,.4,16,M({color:'#2a2018'}),[0,7,2]));
 const ap=mesh(new T.CylinderGeometry(3.6,3.6,7,40,1,true,PI/2,PI),Object.assign(M({map:stoneT('#a8987e',4,2,'#4a4034')}),{side:2}),[0,3.5,-4]);s.add(ap);
 const wm=new T.MeshBasicMaterial({color:'#ffe2a0'});[-.42,0,.42].forEach(a=>{const th=PI+a,r=3.5;const w=G(mesh(new T.PlaneGeometry(.36,1.2),wm,[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.18,16,0,PI),wm,[0,.6,0],[0,0,0],1,{c:0,r:0}));w.position.set(r*Math.sin(th),3.8,-4+r*Math.cos(th));w.rotation.y=th+PI;s.add(w);const gl=glow('rgba(255,220,150,.7)',1.6);gl.position.copy(w.position);s.add(gl)});
 const al=G(box(1.9,1.0,.85,M({map:stoneT('#c8b898',2,1,'#6a5a48')}),[0,.5,0]),box(2.0,.05,.95,M({color:'#f4efe4'}),[0,1.02,0]),box(2.0,.4,.02,M({color:'#f4efe4'}),[0,.84,.48]));al.position.set(0,0,-3.1);s.add(ink(al));
 const gd=M({color:'#e0b040',metalness:.85,roughness:.3});s.add(ink(G(box(.05,.5,.05,gd,[0,1.3,-3.2]),box(.28,.05,.05,gd,[0,1.42,-3.2]),cyl(.1,.12,.05,gd,[0,1.06,-3.2]))));
 s.cd=[K.candle(),K.candle()];s.cd[0].position.set(-.65,1.05,-3.1);s.cd[1].position.set(.65,1.05,-3.1);s.cd.forEach(c=>s.add(c));
 s.add(new T.HemisphereLight('#7a6a5a','#120c08',.55));dirL(s,[0,5,-12],1.4,'#ffc888',7,[0,0,0]);s.fill=new T.PointLight('#ffb878',1.6,8,1.5);s.add(s.fill);
 s.rays=rays(5,V(0,.32,-1),V(0,0,-.5),16,'255,220,160',2.4);s.add(s.rays);
 s.isi=isidore();s.pr=cleric({chas:'#3a6a3a',hair:'#9a9088',bald:1,seed:.44});s.vl=[person({robe:'#6a4a5a',skin:'#d8a882',hair:'#2a1a12',seed:.9,iris:'#2a1a10'}),person({robe:'#4a5a4a',skin:'#c8946c',hair:'#8a8278',beard:3,beardC:'#9a9288',seed:.12})];s.vl.forEach(v=>{v.g.add(mesh(new T.SphereGeometry(.27,24,14,0,PI*2,0,1.8),M({map:TX.cloth('#5a3a2a',2,2),side:2}),[0,1.84,-.03],[-.4,0,0]));ink(v.g)});
 s.ppl=[s.isi,s.pr,...s.vl];s.add(...s.ppl.map(p=>p.g));s.reset=()=>{s.ppl.forEach(reset);s.rays.set(0)};s.tick=t=>s.cd.forEach(c=>c.tick(t));return s};
// winter road to the mill
const hS=(x,z)=>K.hill(x,z)*.7;
function doveM(i){const g=G(),c=['#a8adb8','#c4c6cc','#8e94a2'][i%3],m=M({color:c,roughness:.7}),w=M({color:'#7a808c'});const b=G();g.add(b);
 b.add(sph(.07,m,[0,.08,0],[.85,.85,1.4]),sph(.045,m,[0,.15,.08]),mesh(new T.ConeGeometry(.012,.04,6),M({color:'#d8a070'}),[0,.15,.13],[PI/2,0,0]),sph(.011,new T.MeshBasicMaterial({color:'#100808'}),[-.03,.16,.11]),sph(.011,new T.MeshBasicMaterial({color:'#100808'}),[.03,.16,.11]),mesh(new T.BoxGeometry(.08,.012,.09),w,[0,.1,-.11],[.3,0,0]));
 const wg=[-1,1].map(s=>{const q=G(sph(.05,w,[s*.04,0,-.02],[.6,.35,1.3]));q.position.set(s*.04,.1,-.01);b.add(q);return q});ink(g);
 return{g,b,peck(t,k=1){b.rotation.x=k*Math.max(0,Math.sin(t*5+i*1.7))*.7},flap(t,k){wg.forEach((q,j)=>q.rotation.z=(j?1:-1)*k*(.4+.9*Math.sin(t*22)))}}}
function bareTree(){const g=G(),bk=M({color:'#3a3028',roughness:1}),sn=M({color:'#f0f4fa'});const br=(p,d,l,r,n)=>{const q=p.clone().addScaledVector(d,l);const c=cyl(r*.7,r,1,bk,[0,0,0]);K.span(c,p,q);g.add(c);if(n>0)for(let k=0;k<2;k++){const nd=d.clone().applyAxisAngle(V(0,1,0),(k?1:-1)*.9+rnd(n+k)).applyAxisAngle(V(1,0,0),(rnd(n*3+k)-.5)*.8);nd.y=Math.abs(nd.y)+.4;nd.normalize();br(q,nd,l*.7,r*.65,n-1)}};
 br(V(0,0,0),V(0,1,0),1.6,.16,3);const lb=cyl(.05,.08,1,bk,[0,0,0]);K.span(lb,V(0,1.3,0),V(1.9,1.55,.1));g.add(lb,box(1.7,.03,.09,sn,[1.0,1.5,.05],[0,0,.13]));return ink(g)}
S.snow=()=>{const s=new T.Scene();s.sky=stormSky({top:'#56667c',mid:'#98a2b2',bot:'#c8ccd4',cd:'#7a8494',cl:'#c4cad4',sun:'#e8eef8',sd:[.3,.3,-.9],cov:1,brk:.15,speed:.5});s.add(s.sky);s.fog=new T.FogExp2('#b4bcc8',.035);
 s.add(K.ground(120,200,K.snowM(24),hS));
 const pg=new T.PlaneGeometry(2.2,60,10,200);pg.rotateX(-PI/2);const pp=pg.attributes.position;for(let i=0;i<pp.count;i++){const x=pp.getX(i)+.9,z=pp.getZ(i)-22;pp.setY(i,hS(x,z)+.012)}pg.computeVertexNormals();s.add(mesh(pg,M({map:tex(128,512,(x,w,h)=>{x.fillStyle='#c8ccd6';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=rnd(i)>.5?'rgba(120,110,100,.25)':'rgba(255,255,255,.6)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,3,2)}x.fillStyle='rgba(110,100,90,.3)';x.fillRect(w*.25,0,10,h);x.fillRect(w*.7,0,10,h)},1,12),roughness:.9}),[.9,0,-22],[0,0,0],1,{c:0}));
 s.tree=bareTree();s.tree.position.set(-2.4,hS(-2.4,-2),-2);s.add(s.tree);
 for(let i=0;i<10;i++){const t=bareTree();const a=i*2.1;t.position.set(-8-rnd(i)*14+(i%2)*22,0,-8-rnd(i+.4)*30);t.scale.setScalar(1.2+rnd(i+.2));s.add(t)}
 // the mill: a stone house with a snowy roof and a turning wheel
 const ml=G(box(3.4,2.4,2.8,M({map:stoneT('#a09482',3,2,'#4a4238')}),[0,1.2,0]),box(1.9,.2,3.2,M({color:'#f2f6fa'}),[-.85,2.85,0],[0,0,.55]),box(1.9,.2,3.2,M({color:'#f2f6fa'}),[.85,2.85,0],[0,0,-.55]),box(.8,1.4,.06,M({map:TX.wood('#4a3020',3)}),[-.6,.7,1.42]),box(.42,.42,.06,new T.MeshBasicMaterial({color:'#ffc070'}),[.8,1.5,1.42],[0,0,0],{c:0}));
 const tri=new T.Shape([[-1.7,0],[1.7,0],[0,1.1]].map(q=>new T.Vector2(...q)));[1.4,-1.4].forEach(z=>ml.add(mesh(new T.ShapeGeometry(tri),M({map:stoneT('#a09482',2,1,'#4a4238'),side:2}),[0,2.4,z])));
 s.wheel=G(mesh(new T.TorusGeometry(1.1,.06,8,32),M({map:TX.wood('#5a3a22',2)})),...[0,1,2,3,4,5,6,7].map(i=>box(.12,.5,.3,M({map:TX.wood('#6a4a2a',1)}),[Math.cos(i*PI/4)*1.05,Math.sin(i*PI/4)*1.05,0],[0,0,i*PI/4])),cyl(.06,.06,2.1,M({color:'#3a2a1a'}),[0,0,0],[0,0,0]));s.wheel.rotation.y=PI/2;s.wheel.position.set(1.85,1.0,0);ml.add(s.wheel);ml.add(box(.5,.2,6,M({color:'#3a4a58',roughness:.2,metalness:.3}),[2.0,.05,0]));
 ink(ml);ml.position.set(4.2,hS(4.2,-14),-14);ml.rotation.y=-.3;s.add(ml);s.mill=ml;
 lights(s,{sky:'#d0daea',gnd:'#5a606c',hi:1.35,kp:[-10,22,12],ki:1.25,kc:'#e4ecff',fc:'#fff0e0',fi:1.4,kr:12,kt:[0,0,-3]});
 const ml2=new T.PointLight('#ffb060',2.5,6,1.5);ml2.position.set(4.6,1.8,-12.2);s.add(ml2);
 s.snowf=K.snowfall(1800,[16,10,16],.05);s.add(s.snowf);
 s.isi=isidore(1);s.mk=mocker();s.ppl=[s.isi,s.mk];s.add(s.isi.g,s.mk.g);
 const sackG=()=>{const g=G(mesh(new T.LatheGeometry([[0,0],[.22,0],[.27,.12],[.26,.4],[.18,.56],[.15,.6]].map(q=>new T.Vector2(...q)),24),M({map:burlapT()})));const top=mesh(new T.CircleGeometry(.16,20),M({color:'#d8b050'}),[0,.585,0],[-PI/2,0,0],1,{c:0});const heap=sph(.2,M({color:'#d8b878',emissive:'#ffc860',emissiveIntensity:.08}),[0,.6,0],[1,.6,1]);g.add(top,heap);g.top=top;g.heap=heap;ink(g);return g};
 s.sack=sackG();s.add(s.sack);s.sack2=sackG();s.add(s.sack2);s.sglow=glow('rgba(255,220,140,.9)',1.4);s.add(s.sglow);
 s.patch=mesh(new T.CircleGeometry(.5,24),M({color:'#5a4a3a',roughness:1}),[0,0,0],[-PI/2,0,0],1,{c:0});s.add(s.patch);s.pile=sph(.22,M({color:'#d8b050',map:tex(64,64,(x,w,h)=>{x.fillStyle='#d8b050';x.fillRect(0,0,w,h);for(let i=0;i<300;i++){x.fillStyle=rnd(i)>.5?'#a87a28':'#f0d070';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2)}})}),[0,0,0],[1,.25,1]);s.add(s.pile);
 s.gr=points(160,'#e8c060',.035);s.add(s.gr);
 s.dv=[...Array(9)].map((_,i)=>doveM(i));s.dv.forEach(d=>s.add(d.g));
 s.reset=()=>{s.ppl.forEach(reset);s.ppl.forEach(p=>p.g.visible=false);s.sack.visible=s.sack2.visible=false;s.sack.heap.visible=s.sack2.heap.visible=false;s.sglow.material.opacity=0;s.patch.visible=s.pile.visible=false;s.gr.visible=false;
  s.dv.forEach((d,i)=>{d.g.visible=true;d.b.rotation.set(0,0,0);d.flap(0,0);if(i<5){d.g.position.set(-2.4+.25+i*.32,hS(-2.4,-2)+1.47+i*.04,-2+.03);d.g.rotation.set(0,(rnd(i)-.5)*1.2+.3,0)}else{const a=i*1.3;d.g.position.set(-1.6+Math.cos(a)*.7,hS(-1.6,-.4),-.4+Math.sin(a)*.5);d.g.rotation.set(0,rnd(i)*6,0)}})};
 s.tick=t=>{s.sky.tick(t);s.wheel.rotation.x=-t*.6;s.snowf.tick(t,cam.position,-.25,.45)};return s};
// a scriptorium: a deacon writes the Life
S.scribe=()=>{const s=new T.Scene();s.fog=new T.FogExp2('#0c0a08',.03);const sm=M({map:stoneT('#9a8a72',3,2,'#3a3228')});
 s.add(box(12,.2,12,M({map:stoneT('#6a5a48',6,6)}),[0,-.1,0]),box(12,8,.4,sm,[0,4,-2.6]),box(.4,8,12,sm,[-3,4,0]),box(.4,8,12,sm,[3.4,4,0]));
 const wm=new T.MeshBasicMaterial({color:'#cfe0f0'});const w=G(mesh(new T.PlaneGeometry(.7,1.4),wm,[0,0,0],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.35,20,0,PI),wm,[0,.7,0],[0,0,0],1,{c:0,r:0}));w.position.set(-2.79,3.0,-.6);w.rotation.y=PI/2;s.add(w);
 dirL(s,[-9,6,-1],1.3,'#c8dcf0',6,[0,1,0]);s.rays=rays(4,V(-1,.55,-.1),V(0,1,.2),14,'210,228,255',1.2);s.add(s.rays);
 const dw=M({map:TX.wood('#5a3a22',4)});const desk=G(box(1.3,.06,.9,dw,[0,1.15,0],[.35,0,0]),box(.1,1.1,.1,dw,[-.55,.55,.2]),box(.1,1.1,.1,dw,[.55,.55,.2]),box(.1,1.0,.1,dw,[-.55,.5,-.25]),box(.1,1.0,.1,dw,[.55,.5,-.25]));
 const bk=G(mesh(new T.PlaneGeometry(.42,.56),M({map:pageT(1)}),[-.22,0,0],[0,0,0],1,{c:0}),mesh(new T.PlaneGeometry(.42,.56),M({map:pageT(0)}),[.22,0,0],[0,0,0],1,{c:0}),box(.9,.6,.03,M({color:'#5a1a14'}),[0,0,-.02]));bk.position.set(0,1.21,.02);bk.rotation.x=-PI/2+.35;desk.add(bk);s.page=bk;
 desk.add(cyl(.05,.06,.1,M({color:'#2a2a30'}),[.5,1.3,-.2]));desk.position.set(0,0,.2);s.add(ink(desk));
 s.cd=K.candle();s.cd.position.set(-.55,1.28,-.15);s.add(s.cd);
 s.add(new T.HemisphereLight('#6a6a7a','#0a0806',.5));s.fill=new T.PointLight('#ffb070',1.6,6,1.5);s.add(s.fill);
 s.dc=cleric({stole:'#a82a22',bald:1,hair:'#4a3a2a',skin:'#e6b896',seed:.36});s.add(s.dc.g);
 s.quill=ink(G(cyl(.006,.004,.3,M({color:'#f4f0e8'}),[0,.15,0]),mesh(new T.ConeGeometry(.03,.22,6),M({color:'#f4f0e8'}),[0,.24,0],[0,0,0],[1,1,.2])));s.add(s.quill);
 s.reset=()=>{reset(s.dc);s.rays.set(0)};s.tick=t=>s.cd.tick(t);return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const TZ=t=>lerp(-9,1.5,clamp((t-st(8)+1)/16));// where the team is on the furrow during the miracle
// 0 His master hid by the road — the knight peeking over the wall
add(0,P(0,1).s-.1,'field:dawn',(s,t,u)=>{s.tick(t);knightAt(s,XK,t,0);const lx=Math.sin(t*1.6)*.6;s.kn.face(t,{open:.7,stern:.6,lx,ly:-.1});s.kn.hd.rotation.y=lx*.15;const[q,h]=front(s.kn,lerp(1.4,1.15,u),.35,.05);look(q,h,34)});
// to catch him slacking — over the knight's shoulder, Isidore far off on the road
add(P(0,1).s-.1,P(0,2).s-.1,'field:dawn',(s,t,u)=>{s.tick(t);knightAt(s,XK,t,0,{ry:.5});s.kn.face(t,{open:.6,stern:.7});roadWalk(s,lerp(-14,-11.5,u),t);look([XK+.9,1.45,8.6],[lerp(-6,-7,u),.6,4],32)});
// What he saw instead changed everything — glowing oxen in the mist
add(P(0,2).s-.1,st(1),'field:dawn',(s,t,u)=>{s.tick(t);plough(s,s.team,0,-4+t*.35,0,t,1,s.isi);plough(s,s.wt[0],-2.3,-3.6+t*.35,0,t+.3);plough(s,s.wt[1],2.3,-3.8+t*.35,0,t+.6);s.white(ss(P(0,2).s,P(0,2).s+.8,t),t);s.rays.set(.8,t);s.isi.face(t,{open:.4,smile:.25});look([lerp(1.5,.8,u),lerp(1.8,1.5,u),lerp(13,10.5,u)-4+t*.35],[0,1.0,-4+t*.35],40)});
// 1 Madrid. Nine hundred years ago — the walled town on its hill above the fields (title)
add(st(1),P(1,2).s-.15,'field:dawn',(s,t,u)=>{s.tick(t);s.rays.set(.5,t);look([lerp(-2,-4,u),lerp(9,8,u),lerp(10,6,u)],[-14,4,-70],lerp(30,27,u))});
add(P(1,2).s-.15,st(2),'field:dawn',(s,t,u)=>{s.tick(t);s.rays.set(.5,t);plough(s,s.team,-.2,-14+t*.3,0,t,1,s.isi);look([lerp(9,7,u),lerp(5,4,u),lerp(6,3,u)],[-3,1,-24],36)});
// 2 Isidore was a farm laborer, plowing another man's land
add(st(2),P(2,1).s-.1,'field:day',(s,t,u)=>{s.tick(t);plough(s,s.team,0,-6+t*.35,0,t,1,s.isi);s.isi.face(t,{open:.85,smile:.3,lx:.2});const[q,h]=front(s.isi,1.35,-.5,.05);look(q,[h[0],h[1]-.05,h[2]],32)});
add(P(2,1).s-.1,st(3),'field:day',(s,t,u)=>{s.tick(t);plough(s,s.team,0,-6+t*.35,0,t,1,s.isi);s.isi.face(t,{open:.8,smile:.2});const z=-6+t*.35;look([lerp(8.8,8.0,u),2.0,z-lerp(2.2,.8,u)],[0,.9,z-1.2],40)});
// 3 But every morning, before he touched the plow, he went to church to pray
add(st(3),P(3,2).s-.15,'church',(s,t,u)=>{s.tick(t);s.rays.set(.45,t);const I=s.isi;I.g.position.set(.7,-.48,1.3);I.g.rotation.set(0,PI,0);I.arms([-.05,1.3,.3],[.05,1.3,.3]);I.hd.rotation.set(.1,0,0);I.face(t,{open:.3});s.pr.g.position.set(0,0,-2.15);s.pr.g.rotation.set(0,PI,0);s.pr.arms([-.36,1.5,.25],[.36,1.5,.25]);s.vl[0].g.position.set(-1.0,-.48,2.4);s.vl[0].g.rotation.set(0,PI,0);s.vl[0].arms([-.05,1.3,.3],[.05,1.3,.3]);s.vl[1].g.position.set(-.3,-.48,3.3);s.vl[1].g.rotation.set(0,PI,0);s.vl[1].arms([-.05,1.3,.3],[.05,1.3,.3]);look([lerp(2.9,2.5,u),lerp(2.5,2.2,u),lerp(6.6,5.6,u)],[0,1.4,-2.5],40)});
add(P(3,2).s-.15,st(4),'church',(s,t,u)=>{s.tick(t);s.rays.set(.45,t);const I=s.isi;I.g.position.set(.7,-.48,1.3);I.g.rotation.set(0,PI,0);I.arms([-.05,1.3,.3],[.05,1.3,.3]);I.hd.rotation.set(-.08,0,0);I.face(t,{open:lerp(.2,.7,u),ly:.4,smile:.2});s.pr.g.position.set(0,0,-2.15);s.pr.g.rotation.set(0,PI,0);s.pr.arms([-.36,1.5,.25],[.36,1.5,.25]);s.vl.forEach(v=>v.g.visible=false);const[q,h]=front(I,lerp(1.3,1.1,u),.45,-.05);look(q,h,32)});
// 4 The other workers grumbled. He comes late. He prays while we work.
const grumble=(s,t)=>{s.tick(t);const[a,b]=s.wk;a.g.visible=b.g.visible=true;a.g.position.set(-3.2,hF(-3.2,-2),-2);a.g.rotation.set(0,.5,0);b.g.position.set(-2.1,hF(-2.1,-2.6),-2.6);b.g.rotation.set(0,-.4,0);
 const hoe=(p,k)=>{const sw=Math.max(0,Math.sin(t*2.2+k));p.arms([-.12,lerp(1.15,.95,sw),.42],[.1,lerp(1.0,.85,sw),.4]);p.hoe.position.set(0,lerp(.95,.75,sw),.48);p.hoe.rotation.set(lerp(.4,1.0,sw),0,0)};hoe(a,0);
 const pt=ss(P(4,1).s-.2,P(4,1).s+.3,t);b.arms([-.25,lerp(.85,1.5,pt),lerp(.15,.55,pt)],[.12,.95,.4]);b.hoe.position.set(.12,.9,.42);b.hoe.rotation.set(.2,0,0);b.hd.rotation.set(0,-.3*pt,0);
 a.face(t,{open:.8,stern:.8,mouth:t>P(4,1).s&&t<P(4,1).e?.15+.12*Math.abs(Math.sin(t*9)):.08});b.face(t,{open:.75,stern:.9,mouth:t>P(4,2).s&&t<P(4,3).e?.15+.12*Math.abs(Math.sin(t*9)):.08,lx:-.3})};
add(st(4),P(4,2).s-.15,'field:day',(s,t,u)=>{grumble(s,t);look([lerp(-1.0,-1.4,u),1.7,lerp(1.4,.9,u)],[-2.7,1.5,-2.3],36)});
add(P(4,2).s-.15,st(5),'field:day',(s,t,u)=>{grumble(s,t);const[q,h]=front(s.wk[1],lerp(1.4,1.2,u),-.4,0);look(q,h,32)});
// 5 So the landowner, a knight of Madrid, hid beside the road at dawn
add(st(5),P(5,2).s-.15,'field:dawn',(s,t,u)=>{s.tick(t);const n=s.kn;n.g.visible=true;n.g.position.set(XK,hF(XK,8),8.4);n.g.rotation.set(0,PI-.3,0);n.arms([-.3,.85,.15],[.33,.84,.14]);n.face(t,{open:.8,stern:.5,lx:.2});const[q,h]=front(n,lerp(1.7,1.4,u),-.6,-.25);look(q,[h[0],h[1]-.1,h[2]],34)});
add(P(5,2).s-.15,st(6),'field:dawn',(s,t,u)=>{s.tick(t);knightAt(s,XK,t,0);s.kn.face(t,{open:.7,stern:.5});s.rays.set(.6,t);look([lerp(XK+3.4,XK+2.6,u),lerp(1.6,1.4,u),lerp(10.6,9.8,u)],[XK-1.5,.7,5],40)});
// 6 Sure enough, Isidore came late again — Isidore and his oxen on the road; the knight stands up
add(st(6),P(6,2).s-.15,'field:dawn',(s,t,u)=>{s.tick(t);const x=lerp(-7,-2.5,u);roadWalk(s,x,t);s.isi.face(t,{open:.8,smile:.3,lx:.3});s.rays.set(.6,t);look([x+3.6,1.5,2.0],[x-.5,1.0,4.6],38)});
add(P(6,2).s-.15,st(7),'field:dawn',(s,t,u)=>{s.tick(t);const k=ss(STAND,STAND+.6,t);knightAt(s,XK,t,k,{arm:ss(STAND+.5,STAND+1.0,t)});s.kn.face(t,{open:.95,stern:1,mouth:ss(STAND+.6,STAND+.9,t)*.35});look([XK-.7,lerp(1.15,1.05,u),lerp(3.4,3.1,u)],[XK,1.55,7.25],34)});
// 7 Then he froze.
add(st(7),st(8),'field:dawn',(s,t,u)=>{s.tick(t);knightAt(s,XK,t,1,{arm:1-ss(FREEZE+.2,FREEZE+1.2,t)});const f=ss(FREEZE,FREEZE+.3,t);s.kn.face(t,{open:1,fear:.5*f,awe:.6*f,mouth:.12+.25*f,stern:1-f,ly:-.2});s.rays.set(.5*f,t);const[q,h]=front(s.kn,lerp(1.0,.8,u),.1,0);look(q,h,30)});
// 8 Beside Isidore, two teams of oxen were plowing. White oxen. Not his own. Furrow after furrow.
const miracle=(s,t,w)=>{s.tick(t);const z=TZ(t);plough(s,s.team,0,z,0,t,1,s.isi);plough(s,s.wt[0],-2.3,z+.4,0,t+.3);plough(s,s.wt[1],2.3,z+.2,0,t+.6);s.white(w,t);s.rays.set(.4+.5*w,t);s.isi.face(t,{open:.35,smile:.3});return z};
add(st(8),P(8,2).s-.15,'field:dawn',(s,t,u)=>{const z=miracle(s,t,ss(WIN,WIN+1.2,t));look([lerp(XK-.4,XK-.8,u),1.75,lerp(7.6,7.0,u)],[0,1,z-1.2],lerp(30,26,u))});
add(P(8,2).s-.15,P(8,4).s-.15,'field:dawn',(s,t,u)=>{const z=miracle(s,t,1);look([lerp(-.4,-.8,u),1.45,z+lerp(5.4,4.8,u)],[-2.3,1.1,z+1.4],34)});
add(P(8,4).s-.15,st(9),'field:dawn',(s,t,u)=>{const z=miracle(s,t,1);look([lerp(-4.5,-4,u),.45,z-lerp(1,2,u)],[0,.5,z-2.4],42)});
// 9 The knight looked away, then looked again. Now there was only Isidore, and his one plow.
add(st(9),P(9,2).s-.15,'field:dawn',(s,t,u)=>{miracle(s,t,1-ss(AWAY+.3,BACK-.1,t));knightAt(s,XK,t,1);const aw=ss(AWAY,AWAY+.4,t)*(1-ss(BACK,BACK+.4,t));s.kn.hd.rotation.set(.15*aw,1.0*aw,0);s.kn.arms([-.2,lerp(.85,1.6,aw),lerp(.12,.4,aw)],[.32,.85,.12]);s.kn.face(t,{open:lerp(1,.15,aw),fear:.3,awe:.5*(1-aw),mouth:.15});const[q,h]=front(s.kn,1.3,.15,0);look(q,h,32)});
add(P(9,2).s-.15,st(10),'field:dawn',(s,t,u)=>{miracle(s,t,0);look([lerp(XK-.6,XK-1,u),1.75,lerp(7.2,6.6,u)],[0,1,TZ(t)-1.2],26)});
// 10 Who were your helpers? — I saw no one helping me, but God alone.
const meet=(s,t)=>{s.tick(t);plough(s,s.team,0,1.6,0,t,0,s.isi);const I=s.isi;I.g.rotation.set(0,PI*.85,0);I.g.position.x+=.3;I.arms([-.3,.85,.15],[.3,.85,.15]);const n=s.kn;n.g.visible=true;n.g.position.set(.9,hF(.9,-2.6),-2.9);n.g.rotation.set(0,-.25,0);n.arms([-.3,.85,.15],[.33,.84,.14])};
add(st(10),P(10,1).s-.15,'field:dawn',(s,t,u)=>{meet(s,t);s.kn.face(t,{open:1,awe:.4,mouth:t<P(10,0).e?.15+.12*Math.abs(Math.sin(t*9)):.1});s.isi.face(t,{open:.8,lx:.2});const[q,h]=front(s.kn,lerp(1.5,1.3,u),.6,0);look(q,h,34)});
add(P(10,1).s-.15,st(11),'field:dawn',(s,t,u)=>{meet(s,t);s.kn.g.visible=false;s.rays.set(.5,t);const up=ss(P(10,3).s-.2,P(10,3).s+.3,t);s.isi.hd.rotation.set(-.25*up,0,0);s.isi.face(t,{open:.85,smile:.35+.2*up,ly:.6*up,mouth:t>P(10,2).s&&t<P(10,3).e?.12+.1*Math.abs(Math.sin(t*8)):.1});const[q,h]=front(s.isi,lerp(1.5,1.3,u),.5,-.05);look(q,h,32)});
// 11 The knight was silent... Everything I own on this farm, I put in your hands.
add(st(11),P(11,2).s-.15,'field:dawn',(s,t,u)=>{meet(s,t);s.kn.hd.rotation.set(.12,0,0);s.kn.face(t,{open:.6,awe:.3,ly:-.2,mouth:t>P(11,1).s&&t<P(11,1).e?.12+.1*Math.abs(Math.sin(t*8)):.08});const[q,h]=front(s.kn,lerp(1.15,.95,u),.3,0);look(q,h,30)});
add(P(11,2).s-.15,st(12),'field:dawn',(s,t,u)=>{meet(s,t);s.rays.set(.7,t);const k=ss(HANDS-.6,HANDS+.4,t);s.kn.arms([-.1,lerp(.85,1.08,k),lerp(.15,.5,k)],[.12,lerp(.84,1.08,k),lerp(.14,.5,k)]);s.isi.arms([-.3,lerp(.85,1.0,k),lerp(.15,.3,k)],[.3,.85,.15]);s.kn.face(t,{open:.8,smile:.3*k,mouth:t>P(11,2).s&&t<P(11,3).e?.12+.12*Math.abs(Math.sin(t*8)):.08});s.isi.face(t,{open:.9,awe:.3*k,lx:.2});look([lerp(4.2,4.8,u),lerp(1.5,1.7,u),lerp(-1.6,-.9,u)],[.55,1.25,-2.2],38)});
// 12 One winter day, on the road to the mill, Isidore saw doves in the snow, starving.
add(st(12),P(12,2).s-.15,'snow',(s,t,u)=>{s.tick(t);const I=s.isi;I.g.visible=true;const z=lerp(6,2.8,u);I.g.position.set(.9,hS(.9,z)+walk(I,t,3.8,.1),z);I.g.rotation.set(0,PI,0);I.arms([-.15,1.62,.0],[.3,.85,.12]);s.sack.visible=true;s.sack.position.set(-.1,1.35,-.1);s.sack.rotation.set(0,0,1.25);I.g.add(s.sack);I.face(t,{open:.8,ly:.1,lx:-.4});s.dv.forEach((d,i)=>d.peck(t,i<5?.15:.6));look([lerp(2.6,2.2,u),1.6,z+lerp(3.6,3.0,u)],[-1,1.3,z-2.5],40)});
add(P(12,2).s-.15,st(13),'snow',(s,t,u)=>{s.tick(t);s.isi.g.remove(s.sack);s.dv.forEach((d,i)=>{d.peck(t,i<5?.15:1);if(i>=5)d.b.rotation.z=.05*Math.sin(t*3+i)});look([lerp(-.9,-1.0,u),lerp(.95,.85,u),lerp(2.6,2.2,u)],[-1.8,.3,-.6],38)});
// 13 He scraped the snow away, and poured out grain meant for his own family.
const feed=(s,t)=>{s.tick(t);s.isi.g.remove(s.sack);const I=s.isi;I.g.visible=true;I.g.position.set(-.8,hS(-.8,.4)-.4,.5);I.g.rotation.set(.25,-PI*.8,0);I.hd.rotation.set(.35,0,0);
 const sw=t<POUR?Math.sin(t*6):0;const pr=ss(POUR-.3,POUR+.3,t);I.arms([lerp(-.2+.12*sw,-.12,pr),lerp(.55,1.0,pr),lerp(.55,.6,pr)],[lerp(.2+.12*sw,.15,pr),lerp(.55,1.05,pr),lerp(.55,.5,pr)]);I.face(t,{open:.75,smile:.35,ly:-.6});
 s.patch.visible=true;const pc=V(-1.45,0,-.15);s.patch.position.set(pc.x,hS(pc.x,pc.z)+.006,pc.z);s.patch.scale.setScalar(lerp(.3,1,ss(st(13),POUR-.2,t)));
 s.sack.visible=true;I.g.updateMatrixWorld(true);const hp=hw(I,I.hR).lerp(hw(I,I.hL),.5);s.sack.position.set(hp.x,hp.y-.35*(1-pr),hp.z);s.sack.rotation.set(0,0,lerp(0,2.1,pr));if(pr<.05)s.sack.position.y=hS(hp.x,hp.z);
 s.pile.visible=t>POUR;s.pile.position.set(pc.x,hS(pc.x,pc.z),pc.z);s.pile.scale.set(1,.25,1).multiplyScalar(ss(POUR,POUR+2.5,t));
 s.gr.visible=t>POUR&&t<POUR+3;const gp=s.gr.p,m0=s.sack.localToWorld(V(0,.6,0));for(let i=0;i<160;i++){const q=(t*1.6+rnd(i))%1;gp.set([lerp(m0.x,pc.x,q)+(rnd(i+.3)-.5)*.08,lerp(m0.y,hS(pc.x,pc.z),q*q),lerp(m0.z,pc.z,q)+(rnd(i+.6)-.5)*.08],i*3)}s.gr.geo.attributes.position.needsUpdate=true;
 s.dv.forEach((d,i)=>{if(i<5){const fl=ss(POUR+.5+i*.35,POUR+1.4+i*.35,t);if(fl>0){const a=i*1.25+.4;const p0=V(-2.15+i*.32,hS(-2.4,-2)+1.47+i*.04,-1.97),p1=V(pc.x+Math.cos(a)*.42,hS(pc.x,pc.z),pc.z+Math.sin(a)*.42);d.g.position.copy(p0.lerp(p1,fl));d.g.position.y+=Math.sin(fl*PI)*.5;d.flap(t,fl<1?1:0);d.g.rotation.y=-a-PI/2;if(fl>=1)d.peck(t,1)}}else{const a=i*1.3,g=ss(POUR+.2,POUR+1.5,t);d.g.position.set(lerp(-1.6+Math.cos(a)*.7,pc.x+Math.cos(a)*.38,g),hS(-1.6,-.4),lerp(-.4+Math.sin(a)*.5,pc.z+Math.sin(a)*.38,g));d.g.rotation.y=g>0?-a-PI/2:rnd(i)*6;d.peck(t,g>.9?1:.4)}})};
add(st(13),P(13,1).s-.15,'snow',(s,t,u)=>{feed(s,t);look([lerp(-3.0,-2.8,u),1.5,lerp(-2.4,-2.1,u)],[-1.0,.8,.2],38)});
add(P(13,1).s-.15,st(14),'snow',(s,t,u)=>{feed(s,t);look([lerp(-2.9,-2.6,u),lerp(.8,.7,u),lerp(1.4,1.0,u)],[-1.2,.45,-.1],38)});
// 14 A man laughed at the waste. But at the mill, his sack was still full.
add(st(14),P(14,1).s-.15,'snow',(s,t,u)=>{feed(s,t+3);const m=s.mk;m.g.visible=true;m.g.position.set(.9,hS(.9,1.2),1.3);m.g.rotation.set(0,-2.3,0);const lg=Math.abs(Math.sin(t*7));m.arms([-.25,lerp(.85,1.4,.9),.5],[.3,.9+.05*lg,.25]);m.hd.rotation.set(-.15-.06*lg,0,0);m.g.rotation.x=-.05*lg;m.face(t,{open:.35,smile:1,mouth:.35+.2*lg});const[q,h]=front(m,lerp(1.5,1.3,u),.4,-.05);look(q,h,34)});
add(P(14,1).s-.15,st(15),'snow',(s,t,u)=>{s.tick(t);s.isi.g.remove(s.sack);const I=s.isi;I.g.visible=true;const mp=V(3.3,0,-11.9);I.g.position.set(mp.x,hS(mp.x,mp.z),mp.z);I.g.rotation.set(0,.5,0);const sk=s.sack2;sk.visible=true;sk.position.set(mp.x+.45,hS(mp.x,mp.z),mp.z+.55);sk.rotation.set(0,0,0);const f=ss(FULL-.4,FULL+.6,t);sk.heap.visible=true;sk.heap.scale.set(1,.6,1).multiplyScalar(lerp(.6,1.25,f));sk.heap.position.y=.6+.04*f;s.sglow.position.copy(sk.position).add(V(0,.72,0));s.sglow.material.opacity=f*.9;s.sglow.scale.setScalar(1.2+.3*Math.sin(t*2));
 I.arms([.08,lerp(.9,.75,f),.48],[.28,lerp(.9,.75,f),.5]);I.hd.rotation.set(.35-.2*f,.2,0);I.face(t,{open:lerp(.7,1,f),awe:.5*f,smile:.4*f,ly:-.6+.3*f});
 if(t<P(14,2).s-.1)look([lerp(1.0,1.5,u*2),1.9,lerp(-7.6,-8.4,u*2)],[4.2,1.4,-13.5],38);else look([lerp(5.9,5.6,u),lerp(2.0,1.85,u),lerp(-8.9,-9.3,u)],[mp.x+.35,.95,mp.z+.3],36)});
// 15 These stories come from a Life written by a deacon named John... not proven history.
const scribe=(s,t)=>{s.tick(t);s.rays.set(.8,t);const d=s.dc;d.g.position.set(0,0,-.55);d.hd.rotation.set(.4,0,0);const w=Math.sin(t*6);d.arms([-.16+.04*w,1.27,.55+.02*Math.cos(t*6)],[.18,1.24,.5]);d.face(t,{open:.45,ly:-.7});s.quill.position.copy(hw(d));s.quill.rotation.set(-.6,0,.3)};
add(st(15),P(15,3).s-.15,'scribe',(s,t,u)=>{scribe(s,t);if(t<P(15,2).s-.1)look([lerp(1.9,1.6,u*1.7),2.1,lerp(2.9,2.5,u*1.7)],[0,1.4,-.3],40);else{const[q,h]=front(s.dc,1.25,-.55,0);look(q,h,32)}});
add(P(15,3).s-.15,st(16),'scribe',(s,t,u)=>{scribe(s,t);look([lerp(.25,.15,u),lerp(1.95,1.85,u),lerp(.75,.65,u)],[-.05,1.25,.18],36)});
// 16 In 1622 he was declared a saint. Today he is the patron of farmers, and of Madrid.
add(st(16),P(16,2).s-.15,'field:dusk',(s,t,u)=>{s.tick(t);plough(s,s.team,-1.2,-3,.4,t,0,null);const I=s.isi;I.g.visible=true;I.g.position.set(.2,hF(.2,-2),-2);I.g.rotation.set(0,.3,0);I.arms([-.3,.85,.15],[.3,.85,.15]);I.face(t,{open:.7,smile:.4,ly:.3});I.halo.material.opacity=ss(HALO,HALO+1.2,t)*.9;s.rays.set(.6,t);const[q,h]=front(I,lerp(1.9,1.5,u),.4,-.1);look(q,h,34)});
add(P(16,2).s-.15,st(17),'field:dusk',(s,t,u)=>{s.tick(t);s.rays.set(.5,t);look([lerp(-4,-6,u),lerp(6,7,u),lerp(-14,-20,u)],[-16,6,-78],lerp(32,29,u))});
// 17 He went to God first. And somehow, the field was never behind.
add(st(17),P(17,2).s-.15,'field:all',(s,t,u)=>{s.tick(t);plough(s,s.team,4.2,.6,-.6,t,0,null);const I=s.isi;I.g.visible=true;I.g.position.set(.5,hF(.5,3.4)-.48,3.4);I.g.rotation.set(0,PI*.92,0);I.arms([-.05,1.3,.3],[.05,1.3,.3]);I.hd.rotation.set(.15,0,0);I.face(t,{open:.2,smile:.25});s.rays.set(.7,t);const[q,h]=front(I,lerp(1.6,1.3,u),.5,.1);look(q,h,34)});
add(P(17,2).s-.15,vo.total,'field:all',(s,t,u)=>{s.tick(t);plough(s,s.team,2.2,2.0,-.6,t,0,null);const I=s.isi;I.g.visible=true;I.g.position.set(.5,hF(.5,3.4)-.48,3.4);I.g.rotation.set(0,PI*.92,0);I.arms([-.05,1.3,.3],[.05,1.3,.3]);I.hd.rotation.set(.15,0,0);I.face(t,{open:.2,smile:.25});
 const z=-16-(t-REVEAL)*.8;plough(s,s.wt[0],-1.6,z,PI,t);plough(s,s.wt[1],1.6,z,PI,t+.4);s.white(.75*ss(REVEAL,REVEAL+1.5,t),t);s.rays.set(.9,t);const e=1-(1-u)**2;look([lerp(1.2,3,e),lerp(1.4,12,e),lerp(6.2,13,e)],[lerp(.4,0,e),lerp(.9,0,e),lerp(3.2,-18,e)],lerp(38,42,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(SLACKING|LATE|SHOUT|FROZE|GRUMBLED|LAUGHED|STARVING|WASTE)$/,GOLD=/^(ISIDORE|GOD|ALONE|MADRID|WHITE|OXEN|KNIGHT|CHURCH|PRAY|PRAYS|DOVES|MILL|FULL|SAINT|FARMERS|JOHN|1622|PLOW|HANDS|FIRST|FIELD|LIFE|MEMORY|EVERYTHING|HELPERS|GRAIN|SNOW)$/;

const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,8,14,.2)');g.addColorStop(1,'rgba(6,8,14,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[PEEK,STAND,FREEZE,WIN,AWAY,BACK,POUR,FULL,HALO,REVEAL,HANDS];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'field:dawn':.95,'field:day':.9,'field:dusk':1.0,'field:all':.95,church:1.3,snow:.95,scribe:1.35};
const T0=P(1,0).s-.1,T1=P(1,2).s-.15;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.26;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[WIN,.22],[FULL,.18],[HALO,.12]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,225,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT',-230,70,'#fff','rgba(255,255,255,.5)','14px');ln('ISIDORE',-105,140,'#ffc93a','rgba(255,200,80,.8)','8px');ln('THE FARMER',30,76,'#fff','rgba(255,255,255,.5)','10px');ln('AND THE WHITE OXEN',130,58,'#fff4dc','rgba(255,240,200,.8)','4px');ln('MADRID · 12TH CENTURY',225,42,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(17,2).e+1.0,P(17,2).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
