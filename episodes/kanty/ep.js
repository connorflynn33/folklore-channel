// Saint John of Kanty and the robbers (Poland and the road to Rome, 15th century): lit 3D cartoon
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
const pageT=(ini=1)=>tex(256,340,(x,w,h)=>{x.fillStyle='#f0e4c4';x.fillRect(0,0,w,h);x.fillStyle='#2a1a10';for(let r=0;r<17;r++){let a=r<4&&ini?70:20;while(a<w-24){const l=8+rnd(r*31+a)*26;x.fillRect(a,26+r*17,l,4);a+=l+6}}if(ini){x.fillStyle='#2a4a8a';x.fillRect(18,22,46,58);x.fillStyle='#e0b040';x.font='bold 46px serif';x.fillText('G',24,70)}});

// ======== key moments
const CHASE=P(0,1).s,GOLD0=P(0,2).s,PURSE=P(6,0).s,NO=P(6,3).s,FELT=P(8,0).s,COIN=P(8,1).s,TURN=P(9,2).s,RUN=P(9,3).s,WAIT=P(10,0).s,HOLD=P(10,2).s,BACK=P(12,0).s,EVERY=P(12,2).s,KNEEL=P(12,3).s,SEAL=P(13,1).s,COAT=P(14,2).s,THERE=P(14,4).s,LAST=P(16,1).s;
// ======== textures
const cobT=(c='#8a7e74',d='#3a3430',rx=6,ry=6)=>tex(512,512,(x,w,h)=>{x.fillStyle=d;x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=-1;i<12;i++){const k=r*13+i;x.fillStyle=[c,'#9a8c7e','#746a64','#a09488'][(rnd(k)*4)|0];x.beginPath();x.roundRect(i*43+(r%2)*21+3+rnd(k+.2)*3,r*42.7+3,36+rnd(k+.5)*4,36,13);x.fill();x.fillStyle='rgba(255,245,225,.13)';x.beginPath();x.ellipse(i*43+(r%2)*21+18,r*42.7+14,11,6,0,0,7);x.fill()}},rx,ry);
const brickT=(c='#a8553c',m='#d0b49a',rx=2,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle=m;x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let i=-1;i<8;i++){const k=r*17+i;x.fillStyle=c;x.fillRect(i*64+(r%2)*32+2,r*32+2,60,28);x.fillStyle=`rgba(${rnd(k)>.5?'60,10,0':'255,190,140'},${rnd(k+.4)*.28})`;x.fillRect(i*64+(r%2)*32+2,r*32+2,60,28)}},rx,ry);
const wallT=(c,rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<420;i++){x.fillStyle=rnd(i)>.5?'rgba(70,40,20,.06)':'rgba(255,255,240,.09)';x.beginPath();x.arc(rnd(i+.1)*w,rnd(i+.2)*h,3+rnd(i+.6)*15,0,7);x.fill()}},rx,ry);
const roofT=(c='#9a4634')=>tex(256,256,(x,w,h)=>{x.fillStyle='#4a1e18';x.fillRect(0,0,w,h);for(let r=0;r<10;r++)for(let i=-1;i<9;i++){x.fillStyle=c;x.globalAlpha=.75+.25*rnd(r*9+i);x.beginPath();x.roundRect(i*32+(r%2)*16+1,r*26,30,30,[0,0,14,14]);x.fill();x.globalAlpha=1}},2,2);
// ======== props
const goldM=M({color:'#ffc22e',metalness:.25,roughness:.28,emissive:'#a86400',emissiveIntensity:.55});
function coin(r=.05){const g=G(cyl(r,r,r*.24,goldM),mesh(new T.TorusGeometry(r*.8,r*.09,6,24),goldM,[0,r*.13,0],[PI/2,0,0]),box(r*.16,r*.1,r*.9,goldM,[0,r*.13,0]),box(r*.7,r*.1,r*.16,goldM,[0,r*.13,-r*.12]));return ink(g)}
const twk=(s=.3)=>{const g=glow('rgba(255,214,110,1)',s);return g};
function purse(){const lm=M({color:'#8a4a22',map:TX.cloth('#ffffff',2,2)});const g=G(sph(.12,lm,[0,-.12,0],[1,1.05,.85]),cyl(.04,.07,.07,lm,[0,-.01,0]),mesh(new T.TorusGeometry(.045,.012,6,16),M({color:'#e0b860'}),[0,-.02,0],[PI/2,0,0]),sph(.055,lm,[0,.045,0],[1.1,.5,1]));return ink(g)}
function shoes(){const lm=M({color:'#6a3a20'});return ink(G(...[-1,1].map(s=>G(sph(.075,lm,[s*.075,.05,.05],[.75,.7,1.35]),cyl(.055,.06,.1,lm,[s*.075,.1,-.02])))))}
// a cape that hangs from the neck, streams back when its wearer runs, and trails
function cape(col,lin){const g=G(),geo=new T.CylinderGeometry(.21,.47,1.3,44,14,true,PI*.24,PI*1.52);geo.translate(0,-.65,0);const p=geo.attributes.position,b=p.array.slice();
 const m=M({map:TX.cloth(col,5,1,(x,w,h)=>{x.fillStyle=lin;x.fillRect(0,h-9,w,9)}),side:2,roughness:.85});const q=mesh(geo,m,[0,1.52,-.02],[0,0,0],[1.06,1,.9]);g.add(q);
 g.add(mesh(new T.TorusGeometry(.2,.055,10,30,PI*1.62),M({color:'#e8dcc8',roughness:1}),[0,1.48,-.01],[PI/2+.12,0,PI*.69],[1.1,.95,1]),sph(.03,goldM,[.1,1.42,.2]));
 g.set=(t=0,fl=0,tr=0)=>{for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1],z=b[i*3+2],d=-y/1.3,a=Math.atan2(x,z);const fold=1+.05*d*Math.sin(a*9);const bk=clamp(-z*4),dy=tr*bk*.3*d;let zz=z*fold-fl*d*d*.95-tr*bk*d*d*d*.55;p.setXYZ(i,x*fold+.05*d*fl*Math.sin(t*9+y*4),Math.max(y-dy+fl*d*d*(.32+.06*Math.sin(t*13+a*2)),-1.545),zz+d*(.012+fl*.07)*Math.sin(t*(2+fl*9)+a*3+y*5))}p.needsUpdate=true;geo.computeVertexNormals()};g.set();return g}
// ======== people
const feetOf=(p,shoe='#4a2a1a',skin='#e0b090')=>{const mk=m=>[-1,1].map(s=>{const f=sph(.085,m,[s*.13,.05,.24],[.8,.62,1.5]);p.g.add(f);return f});p.sho=mk(M({color:shoe}));p.bare=mk(M({color:skin}));p.bare.forEach((f,i)=>{for(let k=0;k<4;k++)f.add(sph(.02,M({color:skin}),[(k-1.5)*.036,-.01,.085-(Math.abs(k-1.2)*.006)],[1,1.3,.7]))});p.barefoot=b=>{p.sho.forEach(f=>f.visible=!b);p.bare.forEach(f=>f.visible=b)};p.barefoot(false);
 p.step=(t,sp=5,a=.16)=>{[0,1].forEach(i=>{const w=Math.sin(t*sp+i*PI);[p.sho[i],p.bare[i]].forEach(f=>{f.position.z=.2+a*w;f.position.y=.05+a*.55*Math.max(0,Math.cos(t*sp+i*PI))})})}};
function kanty(o={}){const p=person({robe:'#2c2a3a',skin:'#ecba96',hair:'#d8d4cc',brow:'#c8c2b8',beard:0,seed:.27,iris:'#3a6a8a',nose:'#d88a70',wide:.94,belt:'#7a2a3a',beltW:.03});
 // soft white collar, grey doctor's cap with four ridges
 p.g.add(mesh(new T.TorusGeometry(.1,.03,8,24),M({color:'#f4efe4'}),[0,1.52,0],[PI/2,0,0]));
 const cm=M({color:'#3a1c4a',map:TX.cloth('#ffffff',2,2)}),cap=G(cyl(.24,.262,.1,cm,[0,0,0]),mesh(new T.CylinderGeometry(.29,.24,.11,4,1),cm,[0,.1,0],[0,0,0]),mesh(new T.CylinderGeometry(.02,.275,.05,4,1),cm,[0,.18,0]),sph(.032,M({color:'#c83a5a'}),[0,.215,0]));cap.position.set(0,.225,-.02);cap.rotation.x=-.12;p.hd.add(cap);p.cap=cap;
 feetOf(p,'#5a3420','#ecba96');
 // travelling pack
 const pm=M({color:'#a8783c',map:TX.cloth('#ffffff',2,2)});p.pack=G(sph(.23,pm,[0,1.12,-.42],[1,1.15,.7]),cyl(.09,.09,.55,M({color:'#c8a878',map:TX.cloth('#ffffff',2,2)}),[0,1.42,-.4],[0,0,PI/2]),box(.05,.5,.02,M({color:'#5a3418'}),[-.1,1.12,-.57]),box(.05,.5,.02,M({color:'#5a3418'}),[.1,1.12,-.57]));p.g.add(p.pack);ink(p.g);
 p.cape=cape('#6a3a92','#e0b050');p.g.add(p.cape);const l=[];p.cape.traverse(q=>q.isMesh&&l.push(q));ink(p.cape);
 p.halo=glow('rgba(255,220,140,.9)',1.25);p.halo.position.set(0,.06,-.25);p.halo.material.opacity=0;p.hd.add(p.halo);
 p.coins=G(...[0,1,2,3,4].map(i=>{const c=coin(.052);c.position.set((i%3-1)*.06,.02+.022*(i>2?1:0)+i*.004,(i>2?.02:-.02));c.rotation.set(.3*(rnd(i)-.5),rnd(i+3)*3,.4*(rnd(i+6)-.5));return c}));p.cg=twk(.5);p.coins.add(p.cg);p.g.add(p.coins);
 p.re=()=>{reset(p);p.pack.visible=false;p.pack.position.set(0,0,0);p.pack.scale.setScalar(1);p.cap.rotation.z=0;p.coins.scale.setScalar(1);p.cape.visible=true;p.cape.set(0,0,0);p.coins.visible=false;p.barefoot(false);p.step(0,0,0);p.halo.material.opacity=0;p.cap.visible=true};
 // hands together under the coins, held out in front
 p.offer=(t,k=1)=>{const y=lerp(1.02,1.33,k),z=lerp(.3,.6,k);p.arms([-.075,y,z],[.075,y,z]);p.coins.visible=true;p.coins.position.set(0,y+.055,z+.05);p.cg.material.opacity=.55+.25*Math.sin(t*5);p.cg.position.y=.05};
 p.run=(t,sp=11)=>{const w=Math.sin(t*sp);p.g.rotation.x=.2;p.arms([-.34,1.12+.12*w,.12+.36*w],[.34,1.12-.12*w,.12-.36*w]);p.step(t,sp,.3);p.cape.set(t,.95+.1*Math.sin(t*7),0);return Math.abs(Math.sin(t*sp))*.09};
 p.stroll=(t,sp=5)=>{const w=Math.sin(t*sp);p.arms([-.31,.86,.12+.14*w],[.31,.86,.12-.14*w]);p.step(t,sp,.15);p.cape.set(t,.12,0);return Math.abs(Math.sin(t*sp))*.022};
 return p}
function chief(){const p=person({robe:'#7a3f28',skin:'#d29a74',hair:'#2a1a14',beard:3,beardC:'#2a1a14',wide:1.42,belt:'#2a1a12',beltW:.05,seed:.63,iris:'#3a2412',nose:'#c0705a',ns:.062,bh:.04,armW:1.3,brow:'#2a1a14'});
 const fur=M({color:'#8a6a4a',roughness:1});for(let i=0;i<16;i++){const a=i/16*PI*2;p.hd.add(sph(.075,fur,[Math.sin(a)*.215,.185+.012*(i%2),Math.cos(a)*.2-.02],[1,.95,1]))}p.hd.add(sph(.2,M({color:'#a83a2a',map:TX.cloth('#ffffff',2,2)}),[0,.25,-.02],[1,.75,.95]));
 for(let i=0;i<18;i++){const a=i/18*PI*2;p.g.add(sph(.1,fur,[Math.sin(a)*.27,1.44+.015*(i%2),Math.cos(a)*.2],[1,.8,1]))}
 p.g.add(box(.12,.11,.04,goldM,[0,.95,.31]));
 // mustache ends
 [-1,1].forEach(s=>p.hd.add(mesh(new T.ConeGeometry(.034,.17,8),M({color:'#2a1a14'}),[s*.12,-.085,.2],[0,0,s*2.0])));
 const cl=G(cyl(.035,.075,.85,M({map:TX.wood('#7a5230',1)}),[0,.3,0]));p.hR.add(cl);p.club=cl;feetOf(p,'#2a1a12');ink(p.g);return p}
function thin(){const p=person({robe:'#3f6a4a',skin:'#e2b08a',hair:'#8a5a2a',beard:0,wide:.82,belt:'#5a3a20',seed:.12,iris:'#4a6a2a',nose:'#d88468',ns:.05,brow:'#6a4420'});
 p.hd.add(mesh(new T.ConeGeometry(.045,.16,12),M({color:'#d88468'}),[0,-.035,.27],[PI/2+.15,0,0]));const hm=M({map:TX.cloth('#2f5238',2,2),side:2});
 p.hd.add(mesh(new T.SphereGeometry(.285,30,18,0,PI*2,0,1.75),hm,[0,.02,-.05],[-.5,0,0]),mesh(new T.ConeGeometry(.12,.42,14),hm,[0,.2,-.34],[-2.0,0,0]));p.g.add(mesh(new T.CylinderGeometry(.14,.33,.26,30,1,true),hm,[0,1.42,0],[0,0,0],[1,1,.85]));feetOf(p,'#3a2a1a');ink(p.g);p.g.scale.set(1,1.07,1);return p}
function red(){const p=person({robe:'#c08a30',skin:'#eab490',hair:'#c0562a',beard:2,beardC:'#c0562a',wide:1.05,belt:'#4a2a1a',seed:.82,iris:'#2a5a6a',nose:'#e08a78',brow:'#a04422'});
 const c=M({color:'#2f5a8a',map:TX.cloth('#ffffff',2,2)});p.hd.add(sph(.25,c,[.03,.17,-.03],[1.05,.55,1]),mesh(new T.TorusGeometry(.225,.035,8,26),c,[0,.12,-.02],[PI/2-.15,0,0]),sph(.06,M({color:'#f4ead8'}),[-.2,.3,-.04],[.5,2.4,.3],[0,.3,.5]));
 p.g.add(mesh(new T.CylinderGeometry(.25,.36,.62,30,1,true,PI*.12,PI*1.76),M({map:TX.cloth('#2f5a8a',3,2),side:2}),[0,1.12,0],[0,0,0],[1.08,1,.88]));feetOf(p,'#4a2a1a');ink(p.g);p.g.scale.setScalar(.93);return p}
function beggar(){const patch=TX.cloth('#8a7256',4,4,(x,w,h)=>{x.fillStyle='#5a6a6a';x.fillRect(30,60,60,54);x.fillStyle='#a08a5a';x.fillRect(150,140,56,60);x.strokeStyle='#e8d8b0';x.lineWidth=3;x.setLineDash([7,6]);x.strokeRect(30,60,60,54);x.strokeRect(150,140,56,60)});
 const p=person({robeMap:patch,skin:'#dca888',hair:'#8a8078',beard:1,beardC:'#a09890',seed:.4,iris:'#5a4a2a',nose:'#d87860',brow:'#8a8078',belt:'#c8a870',beltW:.018});p.hd.add(sph(.25,M({map:TX.cloth('#7a5a4a',2,2)}),[0,.13,-.04],[1.05,.62,1.02]));feetOf(p,'#5a3420','#dc9c80');p.barefoot(true);ink(p.g);p.cape=cape('#6a3a92','#e0b050');ink(p.cape);p.g.add(p.cape);p.re=()=>{reset(p);p.barefoot(true);p.cape.visible=false;p.step(0,0,0)};return p}
function student(i){const c=['#2f6a78','#a8402e','#4a7a3c','#c8923a','#5a4a8a'][i%5];const p=person({robe:c,skin:['#ecbc98','#dca480','#f0c4a4'][i%3],hair:['#5a3418','#d8a848','#2a1a12','#a0522a','#3a2618'][i%5],beard:0,seed:.17*i+.05,iris:['#3a5a2a','#3a6a9a','#3a2412'][i%3],nose:'#e09880',brow:'#4a2e18'});if(i%2)p.hd.add(sph(.25,M({color:'#2a2838'}),[0,.17,-.03],[1.06,.42,1.04]));ink(p.g);return p}
const talk=(t,a,b,k=.14)=>t>a&&t<b?k+.16*Math.abs(Math.sin(t*9)):.08;
// ======== SETS
const S={};
// ---- the mountain road
const RX=z=>1.1*Math.sin(z*.13);
const pH=(x,z)=>{const d=x-RX(z),a=Math.abs(d);return (d<0?1.5:.5)*ss(1.5,6,a)+(d<0?9:-7)*ss(6,30,a)+ss(1.4,4,a)*(.28*Math.sin(x*.8+z*.5)+.16*Math.sin(x*1.7-z*1.1))+.02*Math.sin(x*5+z*4)};
const forest=(s,pts)=>{const o=new T.Object3D(),n=pts.length,tk=new T.InstancedMesh(new T.CylinderGeometry(.1,.16,1.2,8),M({color:'#5a3c28'}),n);const cs=[0,1,2,3].map(k=>new T.InstancedMesh(new T.ConeGeometry(1.25-.26*k,1.5-.1*k,11),M({color:'#ffffff',roughness:.95}),n));const c=new T.Color();
 pts.forEach(([x,y,z,sc],i)=>{const put=(m,dy)=>{o.position.set(x,y+dy*sc,z);o.rotation.set(0,rnd(i)*6,(rnd(i+.4)-.5)*.05);o.scale.setScalar(sc);o.updateMatrix();m.setMatrixAt(i,o.matrix)};put(tk,.5);cs.forEach((m,k)=>{put(m,1.55+k*.78);c.set(['#2f6048','#3a7050','#28543f','#4a7a48'][i%4]).multiplyScalar(.82+.12*k);m.setColorAt(i,c)})});[tk,...cs].forEach(m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;s.add(m)})};
function peak(x,z,r,h,seed,dy=-6){const g=new T.ConeGeometry(r,h,64,34),p=g.attributes.position,col=[],c=new T.Color(),sn=new T.Color('#fdf4f0'),rk=new T.Color('#7a86a8'),r2=new T.Color('#5a6890');for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),a=Math.atan2(X,Z),u=(Y+h/2)/h;const k=1+.2*Math.sin(a*5+seed)+.12*Math.sin(a*11+seed*2+u*5)+.07*Math.sin(a*23+u*13);p.setXYZ(i,X*k,Y+(1-u)*u*h*.12*Math.sin(a*7+seed),Z*k);const line=.42+.12*Math.sin(a*9+seed)+.06*Math.sin(a*21);c.copy(rnd(Math.floor(a*9)+seed)>.5?rk:r2).lerp(sn,ss(line-.04,line+.05,u));col.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return mesh(g,M({vertexColors:true,roughness:1,flatShading:true,fog:true}),[x,h/2+dy,z],[0,0,0],1,{c:0,r:0})}
S.pass=()=>{const s=new T.Scene();s.sky=stormSky({top:'#2f6fc0',mid:'#86bce8',bot:'#ffe2b8',cd:'#c8b8c8',cl:'#fff6ea',sun:'#ffe0a0',sd:[-.5,.42,-.75],cov:.45,brk:.8,speed:.6});s.add(s.sky);s.fog=new T.FogExp2('#c8d4e4',.0095);
 const geo=new T.PlaneGeometry(130,130,260,260);geo.rotateX(-PI/2);const p=geo.attributes.position,col=[],g1=new T.Color('#6a9a44'),g2=new T.Color('#9ab850'),rd=new T.Color('#d8b488'),c=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,pH(x,z));c.copy(g1).lerp(g2,.5+.5*Math.sin(x*.6+z*.4)*Math.sin(z*.9-x*.3)).lerp(rd,ss(1.75,1.2,Math.abs(x-RX(z))+.18*Math.sin(z*3+x)));col.push(c.r,c.g,c.b)}geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
 const gt=tex(256,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<1500;i++){x.fillStyle=rnd(i)>.5?'rgba(60,60,20,.16)':'rgba(255,255,255,.4)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2+rnd(i+.3)*7)}},40,40);s.add(mesh(geo,M({vertexColors:true,map:gt,roughness:1}),[0,0,0],[0,0,0],1,{c:0}));
 const pts=[];for(let i=0;i<330;i++){const z=-58+rnd(i)*112,sd=rnd(i+.3)>.42?-1:1,d=3.9+Math.pow(rnd(i+.6),1.3)*(sd<0?26:20),x=RX(z)+sd*d;pts.push([x,pH(x,z)-.1,z,.75+rnd(i+.8)*.95])}forest(s,pts);
 const rm=M({color:'#a8a4a8',roughness:1,flatShading:true});for(let i=0;i<46;i++){const z=-35+rnd(i+.15)*66,sd=rnd(i+.45)>.5?-1:1,x=RX(z)+sd*(1.9+rnd(i+.7)*2.2),r=.12+rnd(i+.9)*.38;s.add(ink(mesh(new T.DodecahedronGeometry(r,0),rm,[x,pH(x,z)+r*.25,z],[rnd(i)*3,rnd(i+1)*3,0],[1.2,.8,1])))}
 const fl=[[ '#fff2f0',1],['#f8c838',2],['#c868c8',3]];fl.forEach(([cc,k])=>{const im=new T.InstancedMesh(new T.SphereGeometry(.035,8,6),M({color:cc}),140),o=new T.Object3D();for(let i=0;i<140;i++){const z=-26+rnd(i*k+.2)*52,sd=rnd(i+k*.37)>.5?-1:1,x=RX(z)+sd*(1.7+rnd(i*k+.8)*4);o.position.set(x,pH(x,z)+.09,z);o.updateMatrix();im.setMatrixAt(i,o.matrix)}s.add(im)});K.tufts(s,260,pH,i=>{const z=-22+rnd(i)*46,sd=rnd(i+.5)>.5?-1:1;return[RX(z)+sd*(1.6+rnd(i+.7)*4.5),z]},'#7aa040');
 s.add(peak(-26,-78,30,46,1),peak(12,-92,34,54,4),peak(46,-80,28,40,7),peak(-62,-70,30,42,2.4),peak(70,-20,30,40,5,-12),peak(-30,84,34,44,3),peak(20,92,36,50,6),peak(58,70,30,40,8,-10),peak(-75,20,34,44,9));
 s.add(new T.HemisphereLight('#cfe4ff','#8a9a60',1.25));s.key=dirL(s,[-16,24,-6],3.4,'#ffdfa8',11);s.fill=new T.PointLight('#ffe8d0',1.6,12,1.1);s.add(s.fill);s.rays=rays(6,V(-.55,.8,-.5),V(0,0,-3),40,'255,236,190',13);s.add(s.rays);
 s.J=kanty();s.C=chief();s.B=thin();s.D=red();s.rob=[s.C,s.B,s.D];s.ppl=[s.J,...s.rob];s.add(...s.ppl.map(p=>p.g));s.pu=purse();s.add(s.pu);s.gl=new T.PointLight('#ffc040',0,3,1.6);s.add(s.gl);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(RX(z)+x,pH(RX(z)+x,z)+dy,z);p.g.rotation.set(p.g.rotation.x,ry,0)};
 s.light=(z)=>{s.key.position.set(RX(z)-16,24,z+7);s.key.target.position.set(RX(z),0,z);s.rays.position.set(RX(z),0,z)};
 s.reset=()=>{s.J.re();s.rob.forEach(reset);s.rob.forEach(p=>p.step(0,0,0));s.ppl.forEach(p=>p.g.visible=false);s.C.club.visible=true;s.pu.visible=false;s.gl.intensity=0;s.rays.set(.35,0);s.light(0)};
 s.tick=t=>s.sky.tick(t);return s};
// ---- a street in Krakow, at dusk or on a snowy morning
function house(w,h,c,i,lit,snow){const g=G(),wm=M({map:wallT(c,2,2)}),tr=M({color:'#f0e4cc'}),n=4;g.add(box(w,h,2.4,wm,[0,h/2,-1.2]));for(let k=0;k<n;k++){const ww=w*(1-k/n*.86);g.add(box(ww,.42,.34,wm,[0,h+.21+k*.42,-.17]),box(ww+.06,.06,.42,snow?M({color:'#fff'}):tr,[0,h+.44+k*.42,-.17]))}
 const rf=M({map:roofT()});g.add(...[-1,1].map(s=>box(w*.72,.12,2.5,snow?M({color:'#f4f8ff'}):rf,[s*w*.25,h+.75,-1.5],[0,0,-s*.85])));
 const lm=k=>new T.MeshBasicMaterial({color:lit&&rnd(i*3+k)>.22?['#ffcf70','#ffb850','#ffe09a'][k%3]:'#3a4660'});let k=0;for(let r=0;r<Math.floor(h/1.25);r++)for(const x of[-w*.27,w*.27]){const y=1.75+r*1.2;if(y>h-.35)continue;g.add(box(.5,.78,.08,tr,[x,y,.0]),mesh(new T.PlaneGeometry(.38,.64),lm(k++),[x,y,.05],[0,0,0],1,{c:0,r:0}),box(.03,.64,.03,tr,[x,y,.05]),box(.38,.03,.03,tr,[x,y+.05,.05]),box(.56,.07,.16,snow?M({color:'#fff'}):tr,[x,y-.42,.05]))}
 const dc=M({map:TX.wood(['#5a3a24','#3a4a3a','#6a2a24'][i%3],3)});g.add(box(.78,1.26,.1,tr,[0,.62,0]),box(.62,1.16,.1,dc,[0,.58,.03]));return g}
function basilica(lit,snow){const g=G(),b=M({map:brickT('#b05a3e','#c8a084',2,5)}),b2=M({map:brickT('#b05a3e','#c8a084',3,3)}),gr=M({color:snow?'#e8f0fa':'#4a7a70'}),w=new T.MeshBasicMaterial({color:lit?'#ffc860':'#2a3048'});
 g.add(box(3.4,20,3.4,b,[-3.1,10,0]),box(3.4,15,3.4,b,[3.1,7.5,0]),box(3,11,3,b2,[0,5.5,-.2]),mesh(new T.ConeGeometry(2.3,3,4),gr,[0,12.4,-.2],[0,PI/4,0]));
 g.add(cyl(1.75,1.75,3,b,[-3.1,21.5,0],[0,0,0],{n:8}),mesh(new T.ConeGeometry(1.5,9,8),gr,[-3.1,27.5,0]),mesh(new T.TorusGeometry(1.0,.18,6,24),goldM,[-3.1,26,0],[PI/2,0,0]));for(let i=0;i<8;i++){const a=i/8*PI*2;g.add(mesh(new T.ConeGeometry(.38,3.4,6),gr,[-3.1+Math.cos(a)*1.75,24,Math.sin(a)*1.75]))}
 g.add(mesh(new T.SphereGeometry(1.7,20,12,0,PI*2,0,PI/2),gr,[3.1,15,0],[0,0,0],[1,1.35,1]),cyl(.4,.4,1.2,b,[3.1,17.6,0]),mesh(new T.ConeGeometry(.55,1.4,8),gr,[3.1,18.8,0]));
 for(const[x,n]of[[-3.1,5],[3.1,4]])for(let i=1;i<n;i++)for(const q of[-.7,.7])g.add(box(.6,2,.1,w,[x+q,i*3.6+1.2,1.72],[0,0,0],{c:0}));g.add(box(1.1,5,.1,w,[0,6.5,1.35]),mesh(new T.CircleGeometry(.55,20,0,PI),w,[0,9,1.41]),box(1.2,2.6,.1,M({color:'#3a2418'}),[0,1.3,1.36]));return g}
S.town=(mode='eve')=>{const s=new T.Scene(),sn=mode=='snow';
 s.sky=stormSky(sn?{top:'#5a90d0',mid:'#a8c8ec',bot:'#ffe0d8',cd:'#b0b8d0',cl:'#fff',sun:'#ffe8c8',sd:[-.4,.35,-.6],cov:.75,brk:.5,speed:.5}:{top:'#1c2a6a',mid:'#7a4a98',bot:'#ff9a6a',cd:'#5a3a78',cl:'#ff9a8a',sun:'#ffb070',sd:[.15,.05,-1],cov:.5,brk:.8,speed:.5});s.add(s.sky);s.fog=new T.FogExp2(sn?'#d0dcf0':'#7a5080',sn?.017:.012);
 s.add(mesh(new T.PlaneGeometry(90,90),sn?K.snowM(18):M({map:cobT('#9a8a8a','#4a3c48',24,24),roughness:.65}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 const cs=['#e8b860','#d88a70','#8fb89a','#e8d8b0','#b8a0c0','#e0a058','#a0b8c8'];for(const sd of[-1,1])for(let i=0;i<10;i++){const w=2.5+rnd(i+sd)*.6,h=3.4+rnd(i*2+sd*.3)*2.4,z=5.5-i*2.95;const q=house(w,h,cs[(i*2+(sd>0?3:0))%7],i+(sd>0?20:0),!sn||i%3==0,sn);q.rotation.y=-sd*PI/2;q.position.set(sd*(3.5+.2*rnd(i+4)),0,z);s.add(q)}
 const bs=basilica(!sn,sn);bs.position.set(.6,0,-36);s.add(bs);
 // step, barrel and lanterns
 s.add(ink(G(cyl(.3,.28,.8,M({map:TX.wood('#8a5a34',5,1,1)}),[2.75,.4,-.9]),mesh(new T.TorusGeometry(.305,.02,6,24),M({color:'#3a3a40'}),[2.75,.6,-.9],[PI/2,0,0]),mesh(new T.TorusGeometry(.3,.02,6,24),M({color:'#3a3a40'}),[2.75,.2,-.9],[PI/2,0,0]))));
 s.lan=[];for(const[x,z]of[[-3.1,-1.2],[3.1,-4.6],[-3.1,-8.5]]){const l=G(box(.24,.34,.24,new T.MeshBasicMaterial({color:sn?'#ffe2a8':'#ffd070'}),[0,0,0],[0,0,0],{c:0}),box(.3,.05,.3,M({color:'#2a2428'}),[0,.2,0]),box(.3,.05,.3,M({color:'#2a2428'}),[0,-.2,0]),box(.5,.04,.04,M({color:'#2a2428'}),[-Math.sign(x)*-.25,.28,0]));l.position.set(x,2.5,z);const gg=glow('rgba(255,190,90,.9)',sn?.7:1.8);l.add(gg);s.add(l);if(!sn){const pl=new T.PointLight('#ffa850',5,8,1.4);pl.position.set(x*.9,2.4,z+.2);s.add(pl)}}
 if(sn){s.sf=K.snowfall(1100,[9,7,14],.06);s.add(s.sf);const wm=M({color:'#fbfdff'});for(let i=0;i<20;i++)s.add(sph(.5,wm,[(i%2?1:-1)*(2.9+rnd(i)*.3),0,4-i*1.2],[1.1,.5+.3*rnd(i+.4),1.5]))}
 s.add(new T.HemisphereLight(sn?'#dce8ff':'#a890e0',sn?'#c8d0e8':'#6a4048',sn?1.35:1.25));s.key=dirL(s,sn?[-5,12,7]:[4,10,8],sn?2.0:1.7,sn?'#ffe8d0':'#ffb8a0',9,[0,0,-1]);s.fill=new T.PointLight('#ffe0c8',1.8,9,1.2);s.add(s.fill);
 s.J=kanty();s.G=beggar();s.sh=shoes();s.add(s.J.g,s.G.g,s.sh);
 s.at=(p,x,z,ry,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(p.g.rotation.x,ry,0)};
 s.reset=()=>{s.J.re();s.G.re();s.J.g.visible=s.G.g.visible=false;s.sh.visible=false};s.tick=t=>{s.sky.tick(t);s.sf&&s.sf.tick(t,V(0,2,0),-.25,.5)};return s};
// ---- the lecture hall
S.hall=()=>{const s=new T.Scene();s.fog=new T.FogExp2('#5a3a38',.02);const bm=M({map:brickT('#b8694a','#d8b89a',4,3)}),st_=M({color:'#e8d8b8'});
 s.add(mesh(new T.PlaneGeometry(16,18),M({map:cobT('#c08a60','#6a4030',5,5)}),[0,0,0],[-PI/2,0,0],1,{c:0}),box(12,8,.3,bm,[0,4,-4.2]),box(.3,8,16,bm,[-4.6,4,0]),box(.3,8,16,bm,[4.6,4,0]));
 const wm=new T.MeshBasicMaterial({map:tex(128,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#fff6d8');q.addColorStop(1,'#ffdc98');x.fillStyle=q;x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let c=0;c<6;c++){x.fillStyle=['rgba(80,150,220,.55)','rgba(230,80,60,.5)','rgba(255,200,60,.4)','rgba(90,180,110,.5)','rgba(255,255,255,0)'][(rnd(r*7+c)*5)|0];x.save();x.translate(c*22+10,r*22+10);x.rotate(PI/4);x.fillRect(-7,-7,14,14);x.restore()}x.strokeStyle='#4a3a30';x.lineWidth=5;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()})});
 for(const x of[-2.2,0,2.2]){s.add(box(1.25,3.2,.12,st_,[x,3.5,-4.02]),mesh(new T.PlaneGeometry(1,3),wm,[x,3.5,-3.94],[0,0,0],1,{c:0,r:0}),mesh(new T.CircleGeometry(.62,24,0,PI),st_,[x,5.1,-3.99]),mesh(new T.CircleGeometry(.5,24,0,PI),wm,[x,5.0,-3.93],[0,0,0],1,{c:0,r:0}))}
 for(const z of[-3.6,-.6,2.4])for(const sd of[-1,1])s.add(cyl(.2,.24,4.4,st_,[sd*4.1,2.2,z]),mesh(new T.TorusGeometry(4.1,.14,8,40,PI),st_,[0,4.4,z],[0,0,0],[1,.62,1]));
 const wd=M({map:TX.wood('#8a5530',4)});s.desk=ink(G(box(1.25,.95,.5,wd,[0,.475,0]),box(1.4,.08,.7,wd,[0,1.0,.02],[.16,0,0]),box(.5,.05,.36,M({color:'#a8322a'}),[0,1.07,.0],[.16,0,0]),box(.46,.04,.33,M({map:pageT(1)}),[0,1.1,0],[.16,0,0])));s.desk.position.set(0,0,-1.75);s.add(s.desk);
 s.add(ink(box(3.4,.22,2.2,wd,[0,.0,-2.4])));
 s.St=[0,1,2,3,4].map(student);s.J=kanty();s.add(s.J.g,...s.St.map(p=>p.g));const bn=x=>ink(box(1.7,.42,.36,wd,[x,.21,0]));[[-1.15,.6],[1.15,.6]].forEach(([x,z])=>{const b=bn(x);b.position.z=z;s.add(b)});
 s.br=ink(G(sph(.13,M({color:'#d8953f'}),[0,0,0],[1.3,.75,.9]),...[-1,0,1].map(i=>box(.02,.02,.16,M({color:'#f8dca0'}),[i*.07,.092,0],[0,.4,0]))));s.add(s.br);
 s.add(new T.HemisphereLight('#ffe8d0','#7a4838',1.15));s.key=dirL(s,[-4,8,6],1.8,'#ffe4c0',7,[0,1,-1]);s.rays=rays(6,V(.05,.55,-1),V(0,0,.5),13,'255,232,180',4);s.add(s.rays);s.fill=new T.PointLight('#ffe0c0',1.6,9,1.2);s.add(s.fill);
 s.reset=()=>{s.J.re();s.St.forEach(reset);s.St.forEach((p,i)=>{p.g.position.set([-1.45,-.75,.75,1.45,0][i],-.42,[.62,.75,.75,.62,2][i]);p.g.rotation.y=PI+[-.35,-.15,.15,.35,0][i];p.g.visible=i<4;p.arms([-.2,.95,.35],[.2,.95,.35])});s.J.g.position.set(0,.11,-2.35);s.br.visible=false;s.rays.set(.6,0)};s.tick=t=>s.rays.set(.6,t);return s};
// ---- his room
S.room=(mode='day')=>{const s=new T.Scene(),nt=mode=='night';const pl=M({map:wallT(nt?'#b8b0b8':'#f0dcc0',3,2)}),wd=M({map:TX.wood('#7a4c2c',5,2,2)}),wd2=M({map:TX.wood('#9a6238',3)});
 s.add(box(7,.2,7,wd,[0,-.1,0]),box(7,4.4,.2,pl,[0,2.2,-2.2]),box(.2,4.4,7,pl,[-2.6,2.2,0]),box(.2,4.4,7,pl,[2.6,2.2,0]));for(let i=0;i<4;i++)s.add(box(.22,.26,7,wd,[-1.9+i*1.27,3.75,0]));s.add(box(7,.1,7,M({color:'#5a3a28'}),[0,3.95,0]));
 // window
 const wx=.95;s.add(box(1.15,1.5,.1,wd2,[wx,2.2,-2.1]));s.wv=mesh(new T.PlaneGeometry(.95,1.3),new T.MeshBasicMaterial({map:tex(256,340,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);if(nt){q.addColorStop(0,'#0c1a4a');q.addColorStop(1,'#4a5aa0')}else{q.addColorStop(0,'#8ac0f0');q.addColorStop(1,'#fff0e0')}x.fillStyle=q;x.fillRect(0,0,w,h);if(nt)for(let i=0;i<50;i++){x.fillStyle='#fff';x.globalAlpha=.4+rnd(i)*.6;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h*.7,2.5,2.5)}x.globalAlpha=1;x.fillStyle=nt?'#1c2450':'#c8d8ee';for(let i=0;i<6;i++){const a=i*46-10,b=h-50-rnd(i)*50;x.beginPath();x.moveTo(a,h);x.lineTo(a,b);x.lineTo(a+25,b-34);x.lineTo(a+50,b);x.lineTo(a+50,h);x.fill()}x.fillStyle='#fff';for(let i=0;i<6;i++){const a=i*46-10,b=h-50-rnd(i)*50;x.beginPath();x.moveTo(a-3,b+4);x.lineTo(a+25,b-36);x.lineTo(a+53,b+4);x.lineTo(a+25,b-22);x.fill()}if(nt){x.fillStyle='#ffd070';for(let i=0;i<5;i++)x.fillRect(12+i*50,h-34,9,13)}})}),[wx,2.2,-2.04],[0,0,0],1,{c:0,r:0});s.add(s.wv,box(.05,1.3,.05,wd2,[wx,2.2,-2.02]),box(.95,.05,.05,wd2,[wx,2.3,-2.02]));s.star=glow('rgba(255,250,220,1)',.5);s.star.position.set(wx-.2,2.62,-1.98);s.add(s.star);s.star.visible=nt;
 // peg, table, bed, crucifix
 s.add(box(1.3,.1,.05,wd2,[-1.15,2.25,-2.08]),...[-1.5,-1.15,-.8].map(x=>cyl(.022,.03,.16,wd2,[x,2.25,-2.0],[PI/2,0,0])));
 s.add(ink(G(box(.06,.62,.05,wd,[-.02,2.85,-2.07]),box(.4,.06,.05,wd,[-.02,2.97,-2.07]))));
 const tb=ink(G(box(1.1,.07,.65,wd2,[0,.8,0]),...[[-.48,-.25],[.48,-.25],[-.48,.25],[.48,.25]].map(([x,z])=>box(.07,.8,.07,wd2,[x,.4,z]))));tb.position.set(1.15,0,-1.55);s.add(tb);s.add(ink(G(box(.34,.06,.24,M({color:'#a8322a'}),[1.42,.87,-1.6]),box(.31,.05,.22,M({color:'#2f5a8a'}),[1.42,.925,-1.6],[0,.25,0]))));
 s.cd=K.candle();s.cd.position.set(.92,.85,-1.5);{const q=glow('rgba(255,190,90,1)',.7);q.position.y=.26;s.cd.add(q)}s.add(s.cd);s.cd.l.userData.i=nt?7:2;
 const bed=ink(G(box(1.0,.3,2.0,wd2,[0,.25,0]),box(.92,.16,1.9,M({color:'#e8dcc8'}),[0,.46,0]),box(.94,.08,1.2,M({map:TX.cloth('#7a8a5a',3,3)}),[0,.55,.32]),sph(.24,M({color:'#f8f0e0'}),[0,.58,-.68],[1.4,.4,.8])));bed.position.set(-2.0,0,-.9);s.add(bed);
 // the cloak on its peg
 s.ck=cape('#6a3a92','#e0b050');ink(s.ck);s.ckg=G(s.ck);s.ckg.position.set(-.8,.72,-1.92);s.ckg.scale.set(.85,1,.42);s.add(s.ckg);s.cgl=glow('rgba(255,216,130,.9)',2.6);s.cgl.position.set(-.8,1.6,-1.98);s.add(s.cgl);s.cl=new T.PointLight('#ffd27a',0,6,1.3);s.cl.position.set(-.7,1.9,-1.0);s.add(s.cl);
 s.sh=shoes();s.sh.position.set(-.3,0,-1.85);s.add(s.sh);
 s.J=kanty();s.add(s.J.g);s.add(new T.HemisphereLight(nt?'#6a78c0':'#fff0e0',nt?'#3a2430':'#8a6048',nt?.75:1.1));s.key=dirL(s,nt?[4,5,3]:[-3,6,6],nt?.5:1.7,nt?'#8aa0ff':'#ffe8d0',5,[0,1,-1]);s.fill=new T.PointLight('#ffe0c0',nt?.5:1.3,8,1.2);s.add(s.fill);
 s.reset=()=>{s.J.re();s.J.g.visible=false;s.ckg.visible=false;s.cgl.material.opacity=0;s.cl.intensity=0;s.sh.visible=false};s.tick=t=>{s.cd.tick(t);s.star.scale.setScalar(.5+.08*Math.sin(t*3))};return s};
// ---- the map of the road to Rome
const MP={k:[1.35,-1.75],r:[-.55,1.62]};
const ROUTE=new T.CatmullRomCurve3([[1.35,-1.75],[.95,-1.3],[.98,-.85],[.45,-.6],[.12,-.2],[-.35,.1],[-.38,.55],[-.7,.85],[-.45,1.2],[-.55,1.62]].map(([x,z])=>V(x,.035,z)));
S.map=()=>{const s=new T.Scene();s.background=new T.Color('#2a160e');s.add(mesh(new T.PlaneGeometry(9,9),M({map:TX.wood('#6a3e24',5,2,2)}),[0,-.05,0],[-PI/2,0,0],1,{c:0}));
 const mt=tex(1024,1536,(x,w,h)=>{const X=a=>(a+2)/4*w,Z=b=>(b+3)/6*h;x.fillStyle='#ecd6a4';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=rnd(i)>.5?'rgba(140,90,40,.05)':'rgba(255,250,225,.08)';x.beginPath();x.arc(rnd(i+.1)*w,rnd(i+.2)*h,6+rnd(i+.3)*50,0,7);x.fill()}
  // sea: Ligurian and Tyrrhenian on the left, Adriatic on the right of the boot
  const sea=pts=>{x.beginPath();pts.forEach(([a,b],i)=>{if(!i)x.moveTo(X(a),Z(b));else{const[p,q]=pts[i-1];x.quadraticCurveTo(X(p),Z(q),X((a+p)/2),Z((b+q)/2))}});x.closePath();x.fillStyle='#7fb4b8';x.fill();x.strokeStyle='#4a5a50';x.lineWidth=6;x.stroke()};
  sea([[-2.1,.75],[-1.75,.62],[-1.45,.5],[-1.2,.6],[-1.05,.9],[-.95,1.25],[-.75,1.6],[-.5,1.95],[-.1,2.3],[.3,2.75],[.4,3.1],[-2.1,3.1]]);
  sea([[2.1,1.5],[1.6,1.1],[1.1,.6],[.6,.2],[.35,.16],[.05,.28],[0,.55],[.2,.95],[.6,1.35],[.95,1.8],[1.4,2.1],[1.8,2.6],[2.1,2.8]]);
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=4;for(let i=0;i<16;i++){const a=i<9?-1.85+rnd(i)*.65:.75+rnd(i)*.7,b=i<9?1.45+rnd(i+.4)*1.3:1.1+rnd(i+.4)*.45;x.beginPath();x.arc(X(a),Z(b),14,PI,0);x.arc(X(a)+28,Z(b),14,PI,0,true);x.stroke()}
  x.strokeStyle='#8a5a2a';x.lineWidth=14;x.strokeRect(26,26,w-52,h-52);x.lineWidth=4;x.strokeRect(46,46,w-92,h-92);
  x.fillStyle='#5a2a1a';x.textAlign='center';x.font='900 66px Mont';x.fillText('KRAKÓW',X(.68),Z(-2.12));x.fillText('ROMA',X(.02),Z(1.93));});
 s.add(mesh(new T.BoxGeometry(4,.03,6),[M({color:'#c8a870'}),M({color:'#c8a870'}),M({map:mt}),M({color:'#c8a870'}),M({color:'#c8a870'}),M({color:'#c8a870'})]));
 // little mountains, trees, and the two cities
 const mm=M({color:'#9a8a9a',flatShading:true}),sw=M({color:'#fff'});[[-1.3,-.35],[-.95,-.25],[-.6,-.32],[-.2,-.42],[.2,-.52],[.65,-.35],[-1.55,-.1],[1.0,-.25],[-.8,-.6],[-.1,-.8]].forEach(([x,z],i)=>{const h=.34+rnd(i)*.24;s.add(ink(mesh(new T.ConeGeometry(.17,h,6),mm,[x,h/2,z],[0,i,0])),mesh(new T.ConeGeometry(.072,h*.4,6),sw,[x,h*.815,z],[0,i,0]))});
 const tm=M({color:'#4a8050'});for(let i=0;i<34;i++){const x=-1.7+rnd(i)*3.4,z=-2.5+rnd(i+.4)*1.6;if(Math.hypot(x-1.35,z+1.75)<.62||(z<-1.9&&x>.3)||Math.abs(x-1)<.22)continue;s.add(ink(mesh(new T.ConeGeometry(.07,.2,8),tm,[x,.13,z])))}
 const kb=basilica(false,false);kb.scale.setScalar(.026);kb.position.set(1.5,.02,-1.86);s.add(kb);for(let i=0;i<5;i++)s.add(ink(G(box(.12,.12,.1,M({color:['#e8b860','#d88a70','#8fb89a'][i%3]}),[1.12+i*.15,.07,-1.66+.05*(i%2)]),mesh(new T.ConeGeometry(.1,.09,4),M({color:'#a84a34'}),[1.12+i*.15,.17,-1.66+.05*(i%2)],[0,PI/4,0]))));
 const rm=M({color:'#f0e4d0'}),rf=M({color:'#c86a44'});s.add(ink(G(cyl(.03,.05,.1,rf,[-.62,.38,1.62]),box(.42,.2,.2,rm,[-.62,.12,1.62]),mesh(new T.CylinderGeometry(.17,.17,.44,3,1),rf,[-.62,.25,1.62],[PI/2,0,PI/2],[1,1,1]),box(.09,.46,.09,rm,[-.3,.24,1.62]),mesh(new T.ConeGeometry(.08,.12,4),rf,[-.3,.53,1.62],[0,PI/4,0]),cyl(.03,.03,.24,rm,[-.88,.14,1.72]))));
 s.dots=[...Array(54)].map((_,i)=>{const q=ROUTE.getPointAt(i/53);const d=box(.055,.016,.028,M({color:'#c02a2a',emissive:'#7a0a0a',emissiveIntensity:.5}),[q.x,.026,q.z]);const n=ROUTE.getTangentAt(i/53);d.rotation.y=Math.atan2(-n.z,n.x);s.add(d);return d});
 s.J=kanty();s.J.g.scale.setScalar(.27);s.add(s.J.g);s.cd=K.candle();s.cd.position.set(-1.72,.02,-2.3);s.add(s.cd);s.cd.l.userData.i=3;
 s.add(new T.HemisphereLight('#ffe8c8','#6a4028',1.15));s.key=dirL(s,[-3,7,2],2.4,'#ffe0b0',4);s.reset=()=>{s.J.re();s.J.g.scale.setScalar(.27)};s.tick=t=>s.cd.tick(t);return s};
// ---- the hem of the cloak, close
S.hem=()=>{const s=new T.Scene();s.background=new T.Color('#1c0f2a');const geo=new T.PlaneGeometry(4,6,120,180),p=geo.attributes.position;const hole=(x,y)=>Math.exp(-((x+.02)**2/.16+(y-.0)**2/.035));for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.1*Math.sin(x*3+y*.8)+.05*Math.sin(x*7-y*2)+.2*Math.exp(-(x*x/.4+y*y/.12))*(1-hole(x,y)*1.6))}geo.computeVertexNormals();
 s.add(mesh(geo,M({map:TX.cloth('#5c3aa0',9,13),roughness:.9})));const li=mesh(new T.CircleGeometry(1,40),M({color:'#1a0a24'}),[-.02,0,.135],[0,0,0],[.44,.125,1],{c:0});s.add(li);
 const th=M({color:'#f0d8a0'});for(let i=0;i<11;i++){const x=-.62+i*.12,a=i/10*2-1;for(const q of[-1,1]){const y=q*(.03+.13*Math.sqrt(Math.max(0,1-a*a*.9)));s.add(mesh(new T.CapsuleGeometry(.011,.08,4,8),th,[x,y,.21+.05*(1-a*a)],[0,0,(i%2?.35:-.35)]))}}
 for(let i=0;i<26;i++)s.add(mesh(new T.CapsuleGeometry(.01,.09,4,8),th,[-1.6+i*.13,-.95+.04*Math.sin(i),.1*Math.sin((-1.6+i*.13)*3-.76)+.05*Math.sin((-1.6+i*.13)*7+1.9)+.02],[0,0,PI/2]));
 s.cs=[0,1,2,3].map(i=>{const c=coin(.13);s.add(c);return c});s.gw=twk(1.6);s.gw.position.set(0,0,.5);s.add(s.gw);s.gl=new T.PointLight('#ffc040',2,3,1.4);s.gl.position.set(0,.05,.8);s.add(s.gl);
 s.add(new T.HemisphereLight('#fff0e0','#6a4a8a',1.1));s.key=dirL(s,[-2,3,4],2.6,'#ffe4b8',3);s.reset=()=>{};s.tick=()=>{};return s};
// ---- the decree
S.bull=()=>{const s=new T.Scene();s.background=new T.Color('#1a0c08');s.add(mesh(new T.PlaneGeometry(10,10),M({map:TX.cloth('#7a1c26',10,10)}),[0,-.03,0],[-PI/2,0,0],1,{c:0}));
 const pt=tex(1024,1400,(x,w,h)=>{x.fillStyle='#f2e2b8';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=rnd(i)>.5?'rgba(150,100,40,.05)':'rgba(255,255,240,.1)';x.beginPath();x.arc(rnd(i+.1)*w,rnd(i+.2)*h,8+rnd(i+.3)*50,0,7);x.fill()}x.fillStyle='#5a1a14';x.textAlign='center';x.font='900 92px Mont';x.fillText('CLEMENS XIII',w/2,170);x.font='800 44px Mont';x.fillText('ROMA · MDCCLXVII',w/2,250);x.strokeStyle='#c08a30';x.lineWidth=8;x.beginPath();x.moveTo(120,290);x.lineTo(w-120,290);x.stroke();x.fillStyle='#3a2418';for(let r=0;r<18;r++){let a=100+(r==0?150:0);const y=360+r*46;while(a<w-120){const l=18+rnd(r*31+a)*70;x.fillRect(a,y,Math.min(l,w-100-a),r%1?6:8);a+=l+16}}x.fillStyle='#8a2a80';x.fillRect(100,320,130,120);x.fillStyle='#ffd050';x.font='900 110px Mont';x.fillText('I',165,420)});
 const pg=new T.PlaneGeometry(2.6,3.55,40,40);pg.rotateX(-PI/2);const p=pg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,.01+.16*ss(1.35,1.8,Math.abs(z))+.012*Math.sin(x*4+z*3))}pg.computeVertexNormals();s.add(mesh(pg,M({map:pt,side:2})));
 // lead seal on a cord
 const ld=M({color:'#b8bcc8',metalness:.35,roughness:.35});s.seal=ink(G(cyl(.27,.27,.07,ld),mesh(new T.TorusGeometry(.225,.018,8,40),ld,[0,.04,0],[PI/2,0,0]),box(.035,.03,.26,ld,[0,.045,0]),box(.17,.03,.035,ld,[0,.045,-.04]),sph(.05,ld,[-.12,.04,.03],[1,.5,1.3]),sph(.05,ld,[.12,.04,.03],[1,.5,1.3])));s.seal.position.set(.35,.08,1.32);s.add(s.seal);
 for(const q of[-1,1])s.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(q*.12+.1,.03,.95),V(.2+q*.1,.06,1.05),V(.35+q*.03,.08,1.1)]),12,.02,8),M({color:q>0?'#d82a3a':'#f0b830'})));
 s.cd=[K.candle(),K.candle()];s.cd[0].position.set(-1.6,.0,-1.2);s.cd[1].position.set(1.65,0,-1.5);s.cd.forEach(c=>{c.scale.setScalar(1.6);c.l.userData.i=4;s.add(c)});
 s.add(new T.HemisphereLight('#ffe8c8','#5a2018',.95));s.key=dirL(s,[-3,6,3],2.0,'#ffe0b0',4);s.reset=()=>{};s.tick=t=>s.cd.forEach(c=>c.tick(t));return s};
// ======== SCENES
const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const jp=(s,p=s.J)=>p.g.position;
const robFace=(s,t,e)=>s.rob.forEach(p=>p.face(t,e));
// robbers walk away from us or toward us, with the loot
const loot=(s,t)=>{s.pu.visible=true;s.pu.position.copy(hw(s.C,s.C.hL)).add(V(0,-.05,.03));s.pu.rotation.z=.15*Math.sin(t*4)};
const E3=x=>x*x*(3-2*x);
// 0 He had been robbed of everything
add(0,CHASE-.12,'pass',(s,t,u)=>{s.tick(t);s.light(2);const J=s.J;s.at(J,0,3.2,0);J.cape.set(t,.08);J.arms([-.42,1.06,.32],[.42,1.06,.32]);J.face(t,{open:.95,awe:.5,ly:-.25,lx:.2*Math.sin(t*1.7)});
 [[-.75,-1.3],[.75,-1.7],[0,-2.6]].forEach(([x,z],i)=>{const p=s.rob[i];s.at(p,x*.8,z-t*.9,PI,walk(p,t+i,7,.18));p.step(t+i,7)});s.C.arms([-.45,1.5,.05],[.4,.95,.1]);loot(s,t);look([RX(3)+lerp(.35,.2,u),lerp(1.95,1.85,u),lerp(8.6,7.9,u)],[RX(3)-.02,1.32,3.2],35)});
// Then he chased the robbers down — running straight at us
add(CHASE-.12,GOLD0-.12,'pass',(s,t,u)=>{s.tick(t);const J=s.J,z=lerp(-6,1.2,u);s.light(z);s.at(J,0,z,0);J.g.position.y+=J.run(t);J.face(t,{open:1,awe:.6,mouth:.55,smile:.2});look([RX(z+3.4)+.75,.75,z+3.9],[RX(z),1.32,z],40)});
// to give them more
add(GOLD0-.12,st(1),'pass',(s,t,u)=>{s.tick(t);s.light(-2);const J=s.J;s.at(J,0,-2,0);J.offer(t,ss(GOLD0-.3,GOLD0+.3,t));J.face(t,{open:.85,smile:.9,mouth:.3,ly:-.1});J.cape.set(t,.1);s.gl.intensity=1.2;s.gl.position.copy(J.coins.position).add(jp(s)).add(V(0,.25,.15));look([jp(s).x+.18,lerp(1.95,1.9,u),lerp(.75,.45,u)],[jp(s).x,1.5,-2],38)});
// 1 title: a street in Krakow at dusk
add(st(1),st(2),'town:eve',(s,t,u)=>{s.tick(t);look([lerp(-.5,.3,u),lerp(1.5,3.2,E3(u)),lerp(7.5,5.2,u)],[lerp(.2,.3,u),lerp(4.6,5.6,u),-20],46)});
// 2 priest and professor
const lect=(s,t)=>{s.tick(t);const J=s.J;const w=Math.sin(t*2.1);J.arms([-.42,1.35+.08*w,.36],[.3,1.12,.42]);J.face(t,{open:.85,smile:.5,mouth:talk(t,0,999),lx:.6*Math.sin(t*.9),ly:-.2});J.cape.set(t,.02)};
add(st(2),P(2,1).s+1.0,'hall',(s,t,u)=>{lect(s,t);look([lerp(-.25,.2,u),lerp(2.0,1.95,u),lerp(4.6,3.9,u)],[0,1.62,-2.2],42)});
add(P(2,1).s+1.0,P(2,2).s-.12,'hall',(s,t,u)=>{lect(s,t);const[q,h]=front(s.J,lerp(1.35,1.2,u),.35,-.02);look(q,[h[0],h[1]-.2,h[2]],32)});
// could not hold on to anything: gives his bread to a student
add(P(2,2).s-.12,st(3),'hall',(s,t,u)=>{s.tick(t);const J=s.J,D=s.St[1],k=ss(.15,.6,u);s.St.forEach(p=>p.g.visible=false);J.g.position.set(-.55,.0,.1);J.g.rotation.y=PI/2-.55;D.g.visible=true;D.g.position.set(.55,0,.1);D.g.rotation.y=-PI/2+.55;s.St[3].g.visible=true;s.St[3].g.position.set(1.5,0,-1.3);s.St[3].g.rotation.y=-.6;s.St[3].face(t,{open:.9,smile:.5,lx:-.5});
 J.arms([-.12,1.15,lerp(.36,.55,k)],[.12,1.15,lerp(.36,.55,k)]);D.arms([-.12,1.12,lerp(.25,.5,k)],[.12,1.12,lerp(.25,.5,k)]);J.face(t,{open:.8,smile:.9,lx:.3});D.face(t,{open:.95,awe:.4,smile:.6,ly:-.2,lx:-.3});const a=hw(J),b=hw(D);s.br.visible=true;s.br.position.lerpVectors(a.add(V(0,.1,0)),b.add(V(0,.1,0)),lerp(.15,.85,k));look([lerp(.1,0,u),1.75,lerp(5.3,4.9,u)],[0,1.36,0],36)});
// 3 a beggar with no shoes
add(st(3),P(3,1).s-.12,'town:eve',(s,t,u)=>{s.tick(t);const g=s.G,e=E3(clamp(u*1.5-.1));s.at(g,-1.0,.6,.35);g.arms([-.08,1.18,.33],[.08,1.12,.36]);g.face(t,{open:.7,fear:.35,ly:.1});g.g.position.x+=.006*Math.sin(t*26);look([lerp(-.75,-.55,e),lerp(.5,1.6,e),lerp(3.0,4.3,e)],[-.95,lerp(.18,1.45,e),.8],34)});
// John gave him his own
const two=(s,t)=>{s.at(s.G,-.46,.4,PI/2-.62);s.at(s.J,.46,.4,-PI/2+.62)};
add(P(3,1).s-.12,P(3,2).s-.12,'town:eve',(s,t,u)=>{s.tick(t);two(s,t);const k=ss(.25,.75,u);s.J.barefoot(true);s.J.arms([-.12,1.1,lerp(.3,.52,k)],[.12,1.1,lerp(.3,.52,k)]);s.G.arms([-.13,1.05,lerp(.2,.42,k)],[.13,1.05,lerp(.2,.42,k)]);s.sh.visible=true;s.sh.position.lerpVectors(hw(s.J),hw(s.G),lerp(.06,.8,ss(.35,.7,u))).add(V(0,.03,.02));s.sh.rotation.y=-.4;s.J.face(t,{open:.8,smile:.9,lx:-.3});s.G.face(t,{open:1,awe:.7,mouth:.35,ly:-.2,lx:.3});look([lerp(.12,-.02,u),1.6,lerp(5.6,5.2,u)],[0,1.3,.4],36)});
// the cloak trails on the ground
add(P(3,2).s-.12,P(3,3).s+.3,'town:eve',(s,t,u)=>{s.tick(t);const z=lerp(1.4,-.6,u);s.at(s.J,.1,z,PI-.12);s.J.barefoot(true);s.J.g.position.y=.03+s.J.stroll(t,5);s.J.cape.set(t,0,1);look([lerp(-1.5,-1.2,u),1.15,z+lerp(4.6,5.0,u)],[.0,.85,z+.2],38)});
// walking home barefoot
add(P(3,3).s+.3,st(4),'town:eve',(s,t,u)=>{s.tick(t);const z=lerp(-4.4,-2.2,u);s.at(s.J,0,z,0);s.J.barefoot(true);s.J.g.position.y=.06+s.J.stroll(t,5);s.J.step(t,5,.24);s.J.cape.set(t,.02);s.J.arms([-.13,1.12,.32],[.13,1.12,.32]);s.J.face(t,{open:.8,smile:.7,lx:.7*Math.sin(t*2.2)});look([.35,lerp(.7,.8,u),z+4.7],[0,1.12,z],38)});
// 4 four times to Rome: the map
add(st(4),st(5),'map',(s,t,u)=>{s.tick(t);const e=clamp((t-P(4,0).s)/(P(4,2).e-P(4,0).s));const q=ROUTE.getPointAt(e*.985),n=ROUTE.getTangentAt(e*.985);s.dots.forEach((d,i)=>d.visible=i/53<e);const J=s.J;J.pack.visible=true;J.g.position.copy(q);J.g.position.y=.02+Math.abs(Math.sin(t*9))*.05;J.g.rotation.set(0,Math.atan2(n.x,n.z)*.5,.07*Math.sin(t*9));J.stroll(t,9);J.g.position.y=.02+Math.abs(Math.sin(t*9))*.05;J.face(t,{open:.9,smile:.6});look([q.x*.74,lerp(4.0,4.5,u),lerp(.75,4.0,e)],[q.x*.74,.0,lerp(-1.35,1.75,e)],40)});
// 5 and on one of those journeys
add(st(5),P(5,1).s-.12,'pass',(s,t,u)=>{s.tick(t);const J=s.J,z=lerp(-1.5,.6,u);s.light(z);s.at(J,0,z,0);J.pack.visible=true;J.g.position.y+=J.stroll(t);J.face(t,{open:.85,smile:.6,ly:.2,lx:.3});look([RX(z)+lerp(1.6,1.3,u),lerp(2.5,2.1,u),lerp(9.0,8.0,u)],[RX(z)-.1,2.2,z],42)});
// robbers stepped out of the trees
add(P(5,1).s-.12,st(6),'pass',(s,t,u)=>{s.tick(t);s.light(2.4);const J=s.J,k=E3(clamp(u*1.35));s.at(J,-.34,-1.15,0);J.pack.visible=true;J.cape.set(t,.05);[[.42,3.0,3.6],[-.28,3.8,-4.0],[1.12,3.7,4.6]].forEach(([x,z,fx],i)=>{const p=s.rob[i];const X=lerp(fx,x,k);s.at(p,X,z,k<1?(fx<0?PI/2+.6:-PI/2-.6):PI,k<1?walk(p,t+i,8,.2):0);if(k<1)p.step(t,8);p.g.rotation.y=lerp(fx<0?PI*.62:-PI*.62+2*PI,PI,k);p.face(t,{open:.7,stern:1,lx:0,mouth:.1})});s.C.arms([-.42,1.42,.28],[.42,.95,.2]);look([RX(-2)+lerp(.12,.2,u),2.05,-5.4],[RX(3)+.12,1.4,3.2],38)});
// 6 they took his purse
add(st(6),P(6,1).s-.15,'pass',(s,t,u)=>{s.tick(t);s.light(2);const k=ss(PURSE+.1,PURSE+.8,t);s.at(s.C,-.6,2.0,PI/2-.6);s.at(s.J,.52,2.0,-PI/2+.6);s.J.arms([-.3,1.0,.3],[.3,1.0,.3]);s.J.face(t,{open:1,fear:.4,ly:-.3,lx:-.4,mouth:.2});s.C.club.visible=false;s.C.arms([-.4,1.0,.2],[.1,lerp(1.02,1.42,k),lerp(.62,.42,k)]);s.C.face(t,{open:.6,stern:.8,smile:.7*k,lx:.3});loot(s,t);s.at(s.B,-1.0,.6,.5);s.at(s.D,1.05,.5,-.45);s.B.face(t,{open:.7,smile:.5,lx:.3});s.D.face(t,{open:.7,smile:.5,lx:-.3});look([RX(2)+.02,1.72,lerp(7.9,7.5,u)],[RX(2)-.03,1.35,2],36)});
// have you anything more?
add(P(6,1).s-.15,NO-.15,'pass',(s,t,u)=>{s.tick(t);s.light(2);s.at(s.C,0,2,0);s.at(s.B,-.75,1.1,.2);s.at(s.D,.8,1.1,-.2);s.B.face(t,{open:.7,stern:.7});s.D.face(t,{open:.7,stern:.7});s.C.arms([-.62,1.28,.12],[.35,1.0,.3]);s.C.hd.rotation.set(.12,0,.1*ss(.3,.6,u));s.C.face(t,{open:.65,stern:1,mouth:talk(t,P(6,2).s,P(6,2).e,.2)});const[q,h]=front(s.C,lerp(1.5,1.2,u),.25,-.22);look(q,[h[0],h[1]-.12,h[2]],33)});
// No. Nothing.
add(NO-.15,st(7),'pass',(s,t,u)=>{s.tick(t);s.light(2);const J=s.J;s.at(J,0,2,0);const sh=Math.sin((t-NO)*9)*(t>NO&&t<NO+.7?1:0);J.hd.rotation.y=.16*sh;const k=ss(P(6,4).s-.25,P(6,4).s+.15,t);J.arms([lerp(-.32,-.36,k),lerp(.9,1.22,k),lerp(.15,.4,k)],[lerp(.32,.36,k),lerp(.9,1.22,k),lerp(.15,.4,k)]);J.cape.set(t,.05);J.face(t,{open:.9,awe:.25,mouth:t<P(6,3).s+.4||k>.5?.35:.1});const[q,h]=front(J,lerp(1.45,1.3,u),-.25,0);look(q,[h[0],h[1]-.18,h[2]],34)});
// 7 so they let him go, with empty hands
add(st(7),st(8),'pass',(s,t,u)=>{s.tick(t);const J=s.J,z=lerp(3,6.4,u);s.light(z);s.at(J,0,z,0);J.g.position.y+=J.stroll(t,4.4);J.arms([-.36,.98,.3],[.36,.98,.3]);J.face(t,{open:.7,ly:-.5,smile:.1});[[-.6,-3],[.5,-3.4],[0,-4.6]].forEach(([x,zz],i)=>{const p=s.rob[i];const Z=zz-u*4;s.at(p,x,Z,PI,walk(p,t+i,7,.2));p.step(t+i,7)});s.C.arms([-.45,1.5,.05],[.4,.95,.1]);loot(s,t);look([RX(z)+lerp(.95,.7,u),lerp(2.3,2.1,u),z+lerp(5.8,5.2,u)],[RX(z)-.1,1.55,z],40)});
// 8 then he remembered
add(st(8),COIN-.15,'pass',(s,t,u)=>{s.tick(t);s.light(7);const J=s.J,k=ss(FELT+.25,FELT+.7,t);s.at(J,0,7,0);J.cape.set(t,.04);J.arms([lerp(-.32,.06,k),lerp(.9,1.2,k),lerp(.12,.34,k)],[.32,.88,.14]);J.face(t,{open:lerp(.65,1,k),awe:k*.9,ly:lerp(-.3,-.1,k),mouth:.08+.4*k,lx:.5*k});const[q,h]=front(J,lerp(1.45,1.1,E3(u)),.28,0);look(q,[h[0],h[1]-.14,h[2]],33)});
// gold coins sewn inside his cloak
add(COIN-.15,P(8,3).s-.15,'hem',(s,t,u)=>{const k=ss(COIN,COIN+1.0,t);s.cs.forEach((c,i)=>{const a=ss(COIN+i*.15,COIN+.6+i*.15,t);c.position.set((i-1.5)*.19,lerp(-.05,.02+.03*(i%2),a),lerp(.1,.27+.03*(i%2),a));c.rotation.set(PI/2-.25+.05*Math.sin(t*2+i),0,.15*(i-1.5))});s.gw.material.opacity=.35*k+.1*Math.sin(t*6)*k;s.gl.intensity=2.2*k;look([lerp(-.5,.15,u),lerp(-.6,-.15,u),lerp(2.9,2.2,u)],[0,-.12,.1],36)});
// He had forgotten them. What he had told the robbers was not true.
add(P(8,3).s-.15,st(9),'pass',(s,t,u)=>{s.tick(t);s.light(7);const J=s.J,k=ss(P(8,4).s-.2,P(8,4).s+.5,t);s.at(J,0,7,0);J.cape.set(t,.04);J.offer(t,.35);J.coins.scale.setScalar(.8);J.face(t,{open:lerp(.75,1,k),awe:.35+.25*k,fear:.3*k,ly:lerp(-.9,-.05,k),lx:lerp(0,-.6,k),mouth:.12});J.hd.rotation.set(lerp(.2,0,k),lerp(0,.3,k),0);s.gl.intensity=.9;s.gl.position.copy(jp(s)).add(V(0,1.3,.75));const[q,h]=front(J,lerp(1.5,1.15,u),-.3,.05);look(q,[h[0],h[1]-.16,h[2]],33)});
// 9 any other man would have kept walking: the sunny road ahead
add(st(9),TURN-.12,'pass',(s,t,u)=>{s.tick(t);s.light(5);const J=s.J;s.at(J,0,5,PI);J.cape.set(t,.08);look([RX(5)+lerp(.9,.6,u),lerp(2.2,2.0,u),lerp(10.6,9.9,u)],[RX(3),2.35,3],42)});
// John turned around, and ran
add(TURN-.12,st(10),'pass',(s,t,u)=>{s.tick(t);const J=s.J,r=clamp((t-RUN+.15)/(st(10)-RUN+.15)),k=ss(TURN,TURN+.8,t),z=5-r*4.2;s.light(z);s.at(J,0,z,lerp(0,PI,k));if(r>0){J.g.position.y+=J.run(t);J.g.rotation.y=PI}else J.cape.set(t,.5*Math.sin(PI*k));J.face(t,{open:1,awe:.5,mouth:.3});look([RX(1)-.7,1.05,-.0-lerp(.4,1.2,r)],[RX(z),1.4,z],42)});
// 10 Wait! There is more! — the robbers turn their heads
add(st(10),HOLD-.12,'pass',(s,t,u)=>{s.tick(t);const k=ss(WAIT+.1,WAIT+.55,t);s.light(-9);[[-.62,-10,0],[.05,-9.2,1],[.8,-10,2]].forEach(([x,z,i])=>{const p=s.rob[i],Z=z-lerp(0,.5,Math.min(1,u*2))+.0;s.at(p,x,Z,PI,k<1?walk(p,t+i,7,.14):0);if(k<1)p.step(t+i,7,.12);p.arms([-.36,.9,.12],[.36,.9,.12]);const sd=[1,-1,-1][i];p.hd.rotation.y=sd*k*.75;p.face(t,{open:lerp(.75,1,k),awe:k*.8,lx:sd*k*1.0,mouth:.1+.3*k})});s.C.arms([-.45,1.45,.05],[.34,1.02,.32]);loot(s,t);const J=s.J,z=lerp(1.5,-5.2,u);s.at(J,RX(-13)-.25+.135*(z+14.9)-RX(z),z,PI);J.g.position.y+=J.run(t);J.g.rotation.y=PI;J.arms([-.5,1.98+.1*Math.sin(t*12),.1],[.34,1.1,.2]);J.face(t,{open:1,mouth:talk(t,WAIT,P(10,1).e,.35)});look([RX(-13)-.25,2.15,-14.9],[RX(-9)+.06,1.6,-9],37)});
// And he held out the gold
add(HOLD-.12,st(11),'pass',(s,t,u)=>{s.tick(t);s.light(-6);const J=s.J;s.at(J,0,-6,PI);s.key.position.set(RX(-6)-12,20,-18);const k=ss(HOLD,HOLD+.5,t),br=Math.sin(t*7);J.offer(t,k);J.cape.set(t,.1);J.g.position.y+=.012*br;J.face(t,{open:.9,smile:.8,mouth:.25+.1*br,ly:-.1});s.gl.intensity=1.3*k;s.gl.position.copy(jp(s)).add(V(0,1.5,-.8));look([jp(s).x-.2,lerp(1.95,1.88,u),lerp(-8.9,-8.5,u)],[jp(s).x,1.46,-6],37)});
// 11 The robbers stared at the coins
const three=(s,t,ey)=>{[[-.02,-8.3],[-.74,-8.65],[.72,-8.6]].forEach(([x,z],i)=>{const p=s.rob[i];s.at(p,x,z,0);p.arms([-.34,.9,.14],[.34,.9,.14]);p.face(t,ey(i));p.hd.rotation.x=.08});s.C.club.visible=false};
add(st(11),P(11,1).s-.12,'pass',(s,t,u)=>{s.tick(t);s.light(-8);three(s,t,i=>({open:1,awe:.9,ly:-.75,lx:[0,.4,-.4][i],mouth:.3+.15*(i==0)}));s.gl.intensity=1.8;s.gl.position.set(RX(-8),1.25,-7.4);look([RX(-8)+.0,1.62,lerp(-3.6,-3.9,u)],[RX(-8.4),1.55,-8.4],36)});
// then at the priest, out of breath
add(P(11,1).s-.12,st(12),'pass',(s,t,u)=>{s.tick(t);s.light(-6);s.key.position.set(RX(-6)-12,20,-18);const J=s.J,br=Math.sin(t*8);s.at(J,0,-6,PI);J.g.rotation.x=.1;J.offer(t,.8);J.g.position.y+=.02*br;J.cap.rotation.z=.16;J.cape.set(t,.05);J.face(t,{open:.75,smile:.75,mouth:.45+.2*br,ly:.05});const[q,h]=front(J,lerp(1.25,1.08,u),.2,-.02);look(q,[h[0],h[1]-.12,h[2]],33);});
// 12 And they gave it back. Not only the gold.
const give=(s,t,k)=>{s.at(s.C,-.62,-6,PI/2-.6);s.at(s.J,.56,-6,-PI/2+.6);s.J.arms([-.14,1.12,.46],[.14,1.12,.46]);s.C.club.visible=false;s.C.arms([-.12,1.15,lerp(.34,.56,k)],[.12,1.15,lerp(.34,.56,k)]);s.at(s.B,-1.15,-7.5,.45);s.at(s.D,1.1,-7.6,-.45)};
add(st(12),EVERY-.15,'pass',(s,t,u)=>{s.tick(t);s.light(-6);const k=ss(BACK,BACK+.9,t);give(s,t,k);s.C.face(t,{open:.7,awe:.3,ly:-.6,lx:.2,smile:.15});s.J.face(t,{open:.95,awe:.5,smile:.5,lx:-.3,ly:-.2});s.B.face(t,{open:.8,lx:.4,ly:-.2});s.D.face(t,{open:.8,lx:-.4,ly:-.2});const a=hw(s.C,s.C.hR),b=hw(s.C,s.C.hL);s.pu.visible=true;s.pu.position.copy(a).add(b).multiplyScalar(.5).add(V(.04,.16,.06));s.J.coins.visible=true;s.J.coins.position.set(0,1.17,.5);s.gl.intensity=.8;s.gl.position.set(RX(-6)+.2,1.5,-5.4);look([RX(-6)+.02,1.72,lerp(-.1,-.6,u)],[RX(-6)-.02,1.35,-6],36)});
// Everything: his arms are full
add(EVERY-.15,KNEEL-.15,'pass',(s,t,u)=>{s.tick(t);s.light(-6);const J=s.J;s.at(J,0,-6,0);J.arms([-.2,1.05,.45],[.2,1.05,.45]);J.pack.visible=true;J.pack.position.set(0,-.02,.84);J.pack.scale.setScalar(.95);s.pu.visible=true;s.pu.position.copy(jp(s)).add(V(0,1.56,.6));J.face(t,{open:1,awe:.7,smile:.9,mouth:.3});const[q,h]=front(J,1.45,-.1,.05);look(q,[h[0],h[1]-.2,h[2]],35)});
// They asked him to forgive them, and to pray for them
add(KNEEL-.15,st(13),'pass',(s,t,u)=>{s.tick(t);s.light(-6);s.rays.set(1.1,t);const k=ss(KNEEL-.1,KNEEL+.9,t);[[-.05,-4.55],[-.78,-4.75],[.72,-4.8]].forEach(([x,z],i)=>{const p=s.rob[i];s.at(p,x,z,PI,-.62*k);p.hd.rotation.x=.42*k;p.arms([-.07,1.2,.34],[.07,1.2,.34]);p.face(t,{open:.3,ly:-.6})});s.C.club.visible=false;const J=s.J;s.at(J,0,-6.1,0);const b=ss(P(12,4).s-.4,P(12,4).s+.2,t);J.arms([-.3,lerp(1.15,1.72,b),lerp(.4,.42,b)],[.3,lerp(1.15,1.62,b),lerp(.4,.42,b)]);J.face(t,{open:.55,smile:.5,ly:-.6,mouth:b>.5?.2:.1});J.halo.material.opacity=.75*b;look([RX(-5)+lerp(.55,.35,u),lerp(2.5,2.35,u),lerp(.7,.1,u)],[RX(-6),1.5,-6],38)});
// 13 the decree
add(st(13),P(13,2).s-.12,'bull',(s,t,u)=>{s.tick(t);look([lerp(-.15,.1,u),lerp(4.3,3.6,u),lerp(1.7,2.3,u)],[0,0,lerp(-.45,.35,u)],38)});
add(P(13,2).s-.12,st(14),'bull',(s,t,u)=>{s.tick(t);look([lerp(.7,.5,u),lerp(1.35,1.2,u),lerp(2.6,2.45,u)],[.28,.05,1.18],36)});
// 14 one Christmas Day, in the snow
add(st(14),COAT-.12,'town:snow',(s,t,u)=>{s.tick(t);const z=lerp(-7.5,-4.2,u);s.at(s.J,.3,z,0);s.J.g.position.y=s.J.stroll(t);s.J.arms([-.12,1.12,.32],[.12,1.12,.32]);s.J.face(t,{open:.8,smile:.4});s.at(s.G,-.95,-1.6,.5);s.G.arms([-.08,1.2,.3],[.08,1.16,.34]);s.G.face(t,{open:.5,fear:.5,ly:-.2});s.G.g.position.x+=.008*Math.sin(t*30);look([lerp(.5,.2,u),lerp(1.9,1.7,u),lerp(5.4,4.4,u)],[-.32,lerp(2.7,1.9,u),-4],40)});
// he gave his coat
add(COAT-.12,P(14,3).s-.12,'town:snow',(s,t,u)=>{s.tick(t);const k=ss(COAT+.2,COAT+.9,t);s.at(s.G,-.42,.2,.32);s.at(s.J,.6,-.05,-.75);s.J.cape.visible=k<.5;s.G.cape.visible=k>=.5;s.G.cape.set(t,.06*(1-u));s.J.arms([-.18,1.36,lerp(.3,.56,k)],[.3,lerp(.9,1.3,k),lerp(.15,.4,k)]);s.G.arms([-.08,1.2,.3],[.08,1.16,.34]);s.G.face(t,{open:lerp(.5,1,k),awe:.7*k,smile:.8*k,ly:.1,lx:.5*k});s.J.face(t,{open:.8,smile:.9,lx:-.5});look([lerp(.1,.02,u),1.68,lerp(4.7,4.2,u)],[.06,1.42,0],36)});
// and when he came home, the coat was already there
add(P(14,3).s-.12,THERE-.12,'room:day',(s,t,u)=>{s.tick(t);const J=s.J;J.g.visible=true;J.cape.visible=false;J.g.position.set(lerp(.35,.1,u),J.stroll(t),lerp(.8,.2,u));J.g.rotation.y=.12;const k=ss(.55,.95,u);J.hd.rotation.y=-.35*k;J.face(t,{open:lerp(.7,1,k),awe:.8*k,lx:-.6*k,mouth:.1+.3*k});J.arms([-.14,1.12,.3],[.14,1.12,.3]);s.cgl.material.opacity=.5*k;s.cl.intensity=2*k;look([.12,1.75,lerp(4.7,3.9,u)],[.05,1.5,0],36)});
add(THERE-.12,st(15),'room:day',(s,t,u)=>{s.tick(t);s.ckg.visible=true;s.ck.set(t,.02);s.cgl.material.opacity=.75+.1*Math.sin(t*3);s.cl.intensity=3.2;const J=s.J;J.g.visible=true;J.cape.visible=false;J.g.position.set(.25,0,-.55);J.g.rotation.y=PI+.55;J.arms([-.3,.9,.1],[.12,lerp(1.0,1.45,ss(.2,.7,u)),.52]);look([lerp(.2,.05,u),lerp(1.9,1.8,u),lerp(3.5,3.0,u)],[-.3,1.62,-1.6],38)});
// 15 Christmas Eve, 1473: an empty peg, a candle, a star
add(st(15),P(15,1).s-.12,'room:night',(s,t,u)=>{s.tick(t);look([lerp(.2,.6,u),lerp(1.8,1.75,u),lerp(1.7,1.0,u)],[lerp(.7,.95,u),lerp(1.75,1.7,u),-2],36)});
add(P(15,1).s-.12,st(16),'room:night',(s,t,u)=>{s.tick(t);look([lerp(.25,.05,u),1.75,lerp(4.4,3.3,u)],[lerp(.1,-.05,u),1.55,-2],40)});
// 16 You cannot rob a man — the robbers watch him go, hats in the light
add(st(16),LAST-.1,'pass',(s,t,u)=>{s.tick(t);s.light(-8);three(s,t,i=>({open:.9,awe:.35,smile:.75,ly:.12,lx:[.1,.3,-.3][i],mouth:.12}));s.C.arms([-.12,1.15,.36],[.12,1.15,.36]);look([RX(-8)+lerp(-.2,.1,u),1.62,lerp(-4.0,-4.4,u)],[RX(-8.4),1.55,-8.4],36)});
add(LAST-.1,vo.total,'pass',(s,t,u)=>{s.tick(t);const J=s.J,z=lerp(-1,-6.5,u);s.light(z);s.rays.set(.5,t);s.at(J,0,z,PI);J.pack.visible=true;J.g.position.y+=J.stroll(t,4.4);J.cape.set(t,.18);J.halo.material.opacity=0;look([RX(3)+lerp(.3,.1,u),lerp(1.8,3.4,E3(u)),lerp(3.6,4.6,u)],[RX(z)*.6,lerp(1.7,3.0,E3(u)),-6],42)});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(ROBBED|ROBBERS|ROB|NOTHING|WAIT|CHASED|RAN|EMPTY|NOT|TRUE|SHIVERING|BAREFOOT)$/,GOLD=/^(MORE|JOHN|KANTY|PRIEST|PROFESSOR|SHOES|CLOAK|ROME|GOLD|COINS|EVERYTHING|FORGIVE|PRAY|SAINT|1767|1473|CHRISTMAS|EVE|SNOW|COAT|GIVING|AWAY|ALREADY|THERE)$/;

const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,8,14,.2)');g.addColorStop(1,'rgba(6,8,14,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[CHASE,GOLD0,PURSE,NO,FELT,COIN,TURN,RUN,WAIT,HOLD,BACK,EVERY,KNEEL,SEAL,COAT,THERE,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={pass:1.0,'town:eve':1.15,'town:snow':.92,hall:1.05,'room:day':1.05,'room:night':1.35,map:1.05,hem:1.1,bull:1.1};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.26;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[COIN,.18],[HOLD,.14],[THERE,.22]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,225,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('SAINT JOHN',-230,92,'#fff','rgba(255,255,255,.5)','10px');ln('OF KANTY',-105,142,'#ffc93a','rgba(255,200,80,.8)','8px');ln('AND THE ROBBERS',25,78,'#fff','rgba(255,255,255,.5)','6px');ln('KRAKÓW · 15TH CENTURY',125,42,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,1).e+1.0,P(16,1).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
