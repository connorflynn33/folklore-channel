// Saint Michael on Monte Gargano (Apulia, Italy, around 490): lit 3D cartoon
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
function cape(col,lin){const g=G(),geo=new T.CylinderGeometry(.21,.47,1.3,44,14,true,PI*.24,PI*1.52);geo.translate(0,-.65,0);const p=geo.attributes.position,b=p.array.slice();
 const m=M({map:TX.cloth(col,5,1,(x,w,h)=>{x.fillStyle=lin;x.fillRect(0,h-9,w,9)}),side:2,roughness:.85});const q=mesh(geo,m,[0,1.52,-.02],[0,0,0],[1.06,1,.9]);g.add(q);
 g.add(mesh(new T.TorusGeometry(.2,.055,10,30,PI*1.62),M({color:'#e8dcc8',roughness:1}),[0,1.48,-.01],[PI/2+.12,0,PI*.69],[1.1,.95,1]),sph(.03,goldM,[.1,1.42,.2]));
 g.set=(t=0,fl=0,tr=0)=>{for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1],z=b[i*3+2],d=-y/1.3,a=Math.atan2(x,z);const fold=1+.05*d*Math.sin(a*9);const bk=clamp(-z*4),dy=tr*bk*.3*d;let zz=z*fold-fl*d*d*.95-tr*bk*d*d*d*.55;p.setXYZ(i,x*fold+.05*d*fl*Math.sin(t*9+y*4),Math.max(y-dy+fl*d*d*(.32+.06*Math.sin(t*13+a*2)),-1.545),zz+d*(.012+fl*.07)*Math.sin(t*(2+fl*9)+a*3+y*5))}p.needsUpdate=true;geo.computeVertexNormals()};g.set();return g}
// ======== people
const feetOf=(p,shoe='#4a2a1a',skin='#e0b090')=>{const mk=m=>[-1,1].map(s=>{const f=sph(.085,m,[s*.13,.05,.24],[.8,.62,1.5]);p.g.add(f);return f});p.sho=mk(M({color:shoe}));p.bare=mk(M({color:skin}));p.bare.forEach((f,i)=>{for(let k=0;k<4;k++)f.add(sph(.02,M({color:skin}),[(k-1.5)*.036,-.01,.085-(Math.abs(k-1.2)*.006)],[1,1.3,.7]))});p.barefoot=b=>{p.sho.forEach(f=>f.visible=!b);p.bare.forEach(f=>f.visible=b)};p.barefoot(false);
 p.step=(t,sp=5,a=.16)=>{[0,1].forEach(i=>{const w=Math.sin(t*sp+i*PI);[p.sho[i],p.bare[i]].forEach(f=>{f.position.z=.2+a*w;f.position.y=.05+a*.55*Math.max(0,Math.cos(t*sp+i*PI))})})}};
const talk=(t,a,b,k=.14)=>t>a&&t<b?k+.16*Math.abs(Math.sin(t*9)):.08;
const cobT=(c='#8a7e74',d='#3a3430',rx=6,ry=6)=>tex(512,512,(x,w,h)=>{x.fillStyle=d;x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=-1;i<12;i++){const k=r*13+i;x.fillStyle=[c,'#9a8c7e','#746a64','#a09488'][(rnd(k)*4)|0];x.beginPath();x.roundRect(i*43+(r%2)*21+3+rnd(k+.2)*3,r*42.7+3,36+rnd(k+.5)*4,36,13);x.fill();x.fillStyle='rgba(255,245,225,.13)';x.beginPath();x.ellipse(i*43+(r%2)*21+18,r*42.7+14,11,6,0,0,7);x.fill()}},rx,ry);
const S={};

// ======== key moments
const HOOK=P(0,1).s,DRAW=P(4,2).s,SHOT=P(4,3).s,STOP=P(5,0).s,TURN=P(5,1).s,BACK=P(5,2).s,FOOT=P(6,1).s,FOUND=P(3,1).s,KNEEL=P(3,3).s,THIRD=P(8,2).s,CAME=P(8,3).s,MICH=P(9,0).s,MINE=P(9,2).s,GUARD=P(9,3).s,ALTAR=P(11,1).s,CLOTH=P(11,2).s,FOOTP=P(11,4).s,MYSELF=P(12,2).s,LAST=P(16,0).s;
const E3=x=>x*x*(3-2*x);
// a prop that follows a hand without turning with the forearm
const hold=(p,o,h,off=[0,0,0])=>{p.g.add(o);const a=p.arms;p.arms=(r,l)=>{a(r,l);o.position.copy(h.position).add(V(...off))};p.arms([-.32,.8,.1],[.32,.8,.1])};
// ======== textures
const limeT=(rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle='#d8cdb4';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=['rgba(120,100,70,.12)','rgba(255,250,235,.25)','rgba(90,80,60,.1)'][i%3];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.3)*h,4+rnd(i+.5)*40,2+rnd(i+.7)*12,rnd(i+.9)*3,0,7);x.fill()}x.strokeStyle='rgba(70,55,40,.35)';x.lineWidth=2;for(let i=0;i<40;i++){x.beginPath();let a=rnd(i+.11)*w,b=rnd(i+.22)*h;x.moveTo(a,b);for(let k=0;k<6;k++){a+=(rnd(i*7+k)-.5)*50;b+=rnd(i*5+k)*30;x.lineTo(a,b)}x.stroke()}},rx,ry);
const grassT=tex(256,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=rnd(i)>.5?'rgba(50,50,20,.18)':'rgba(255,255,240,.35)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2+rnd(i+.3)*6)}},50,50);
// ======== the mountain
const sp_=x=>Math.log(1+Math.exp(x*2.5))/2.5;
const CL=x=>8.3+.35*Math.sin(x*.6)+.2*Math.sin(x*1.7);   // where the cliff starts (distance uphill)
const mH=(x,z)=>{const u=-z,a=Math.abs(x);let y=.34*(u-sp_(u-6.2))+.9*ss(4,22,a)+.035*a*ss(8,30,a);y+=7.5*ss(CL(x),CL(x)+1.25,u)+3*ss(12,22,u);y+=ss(1.5,5,a+Math.max(0,u-7)*2)*(.25*Math.sin(x*.9+z*.6)+.14*Math.sin(x*2.1-z*1.4))+.03*Math.sin(x*6+z*5);return y};
const CAVE=V(0,0,-8.18);
function olive(sd,sc=1){const g=G(),tm=M({color:'#6a5440',roughness:1}),lm=M({color:['#7a8a56','#6a7c4c','#8a9662'][(sd*3|0)%3],roughness:.95,flatShading:true});const a=rnd(sd)*6;
 g.add(cyl(.09,.16,.8,tm,[0,.4,0],[.15*Math.sin(a),0,.2*Math.cos(a)]),cyl(.06,.09,.6,tm,[.12*Math.sin(a),.9,.1],[-.3,0,.4]),cyl(.05,.08,.55,tm,[-.12,.88,-.05],[.3,0,-.5]));
 for(let i=0;i<6;i++){const q=rnd(sd+i*.37)*6;g.add(mesh(new T.IcosahedronGeometry(.42+rnd(sd+i)*.2,1),lm,[Math.cos(q)*.42,1.25+rnd(sd+i*.5)*.35,Math.sin(q)*.38],[0,q,0],[1.1,.7,1]))}g.scale.setScalar(sc);return g}
function caveMouth(){const g=G();const sh=new T.Shape();sh.moveTo(-1.25,-.2);sh.lineTo(-1.3,.9);sh.bezierCurveTo(-1.2,2.3,1.2,2.4,1.3,.9);sh.lineTo(1.25,-.2);sh.closePath();
 const m=new T.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const q=x.createRadialGradient(w/2,h*.75,10,w/2,h*.65,w*.6);q.addColorStop(0,'#000');q.addColorStop(.6,'#0a0605');q.addColorStop(1,'#3a2c20');x.fillStyle=q;x.fillRect(0,0,w,h)})});const geo=new T.ShapeGeometry(sh);geo.computeBoundingBox();const uv=geo.attributes.uv,p=geo.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+1.3)/2.6,(p.getY(i)+.2)/2.6);
 g.add(mesh(geo,m,[0,0,0],[0,0,0],1,{c:0,r:0}));const rm=M({map:limeT(1,1),roughness:1,flatShading:true});for(let i=0;i<22;i++){const a=i/21*PI;const r=.18+rnd(i)*.2;g.add(mesh(new T.DodecahedronGeometry(r,0),rm,[-Math.cos(a)*1.38,.1+Math.sin(a)*1.95+.1*(rnd(i+.4)-.5),.05],[rnd(i)*3,rnd(i+1)*3,0],[1.2,.9,.8]))}
 g.inner=glow('rgba(255,230,170,1)',2.6);g.inner.position.set(0,.8,.1);g.inner.material.opacity=0;g.add(g.inner);ink(g);return g}
function sanctuary(){const g=G(),st=M({map:limeT(2,2),roughness:.9}),dk=new T.MeshBasicMaterial({color:'#2a2018'}),st2=M({map:limeT(1,3)});
 // gothic portal with two pointed arches
 g.add(box(5.4,4.6,1.2,st,[0,2.3,0]),box(5.8,.35,1.4,st2,[0,4.7,0]));const arch=(x)=>{const s=new T.Shape();s.moveTo(-.75,0);s.lineTo(-.75,1.8);s.quadraticCurveTo(-.7,2.9,0,3.25);s.quadraticCurveTo(.7,2.9,.75,1.8);s.lineTo(.75,0);s.closePath();g.add(mesh(new T.ShapeGeometry(s),dk,[x,0,.61],[0,0,0],1,{c:0}));const s2=new T.Shape();s2.moveTo(-1,0);s2.lineTo(-1,1.8);s2.quadraticCurveTo(-.95,3.2,0,3.6);s2.quadraticCurveTo(.95,3.2,1,1.8);s2.lineTo(1,0);s2.lineTo(.8,0);s2.lineTo(.8,1.8);s2.quadraticCurveTo(.75,3.0,0,3.35);s2.quadraticCurveTo(-.75,3.0,-.8,1.8);s2.lineTo(-.8,0);s2.closePath();g.add(mesh(new T.ExtrudeGeometry(s2,{depth:.15,bevelEnabled:false}),st2,[x,0,.6]))};arch(-1.3);arch(1.3);
 g.add(mesh(new T.CircleGeometry(.35,20),dk,[0,3.9,.61],[0,0,0],1,{c:0}));
 // octagonal bell tower
 const tw=G(cyl(1.5,1.6,8,st,[0,4,0],[0,0,0],{n:8}),cyl(1.65,1.65,.3,st2,[0,8.1,0],[0,0,0],{n:8}),cyl(1.25,1.4,3,st,[0,9.7,0],[0,0,0],{n:8}),cyl(1.4,1.4,.25,st2,[0,11.3,0],[0,0,0],{n:8}),mesh(new T.ConeGeometry(1.0,1.4,8),M({color:'#8a7a66'}),[0,12.1,0]));for(let i=0;i<8;i++){const a=i/8*PI*2+PI/8;tw.add(box(.42,1.2,.1,dk,[Math.sin(a)*1.3,9.8,Math.cos(a)*1.3],[0,a,0],{c:0}),box(.3,.9,.1,dk,[Math.sin(a)*1.58,6.4,Math.cos(a)*1.58],[0,a,0],{c:0}))}tw.position.set(4.6,0,-.6);g.add(tw);
 // town houses on the cliff above
 for(let i=0;i<14;i++){const w=1.5+rnd(i)*1.2,h=1.5+rnd(i+.3)*2;g.add(box(w,h,1.8,st,[-7+i*1.1+rnd(i+.6)*.5,7.4+h/2+rnd(i+.8)*.6,-2.5-rnd(i+.2)*2]))}ink(g);return g}
S.mount=(mode='eve')=>{const s=new T.Scene(),ni=mode=='night',du=mode=='dusk',dy=mode=='today';
 const SK={eve:{top:'#2a4aa0',mid:'#e898a0',bot:'#ffd090',cd:'#d88aa0',cl:'#ffe0c0',sun:'#ffc070',sd:[.25,.12,1],cov:.5,brk:.9,speed:.5},dusk:{top:'#141a4a',mid:'#5a3a7a',bot:'#d86a5a',cd:'#4a3a6a',cl:'#c87a8a',sun:'#ff9a6a',sd:[.3,.03,1],cov:.45,brk:.7,speed:.4},night:{top:'#04081c',mid:'#0f1a3c',bot:'#2a3a6a',cd:'#141c38',cl:'#4a5a8a',sun:'#c8d8ff',sd:[-.3,.5,.8],cov:.35,brk:.5,speed:.3},today:{top:'#2a78d8',mid:'#8ac4f0',bot:'#eaf4ff',cd:'#d0dcec',cl:'#ffffff',sun:'#fff4d8',sd:[.4,.6,.7],cov:.35,brk:.6,speed:.5}}[mode];
 s.sky=stormSky(SK);s.add(s.sky);s.fog=new T.FogExp2({eve:'#e0b8a0',dusk:'#4a3a64',night:'#0c1430',today:'#c8dcef'}[mode],ni?.012:.0085);
 if(ni){const st_=points(500,'#fff',.6);for(let i=0;i<500;i++){const a=rnd(i)*PI*2,b=.1+rnd(i+.5)*1.3;st_.p.set([Math.cos(a)*Math.cos(b)*140,Math.sin(b)*140,Math.sin(a)*Math.cos(b)*140],i*3)}st_.material.fog=false;s.add(st_);s.moon=glow('rgba(230,240,255,1)',14);s.moon.position.set(-40,60,-110);s.add(s.moon)}
 const geo=new T.PlaneGeometry(170,170,300,300);geo.rotateX(-PI/2);const p=geo.attributes.position,col=[],gA=new T.Color(dy?'#7a9a4a':'#6a8a40'),gB=new T.Color('#a8a85a'),rk=new T.Color('#d8ccb0'),pa=new T.Color('#c8a878'),c=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=mH(x,z);p.setY(i,y);const sl=Math.hypot(mH(x+.2,z)-y,mH(x,z+.2)-y)/.2;c.copy(gA).lerp(gB,.5+.5*Math.sin(x*.5+z*.3)*Math.sin(z*.8-x*.4)).lerp(rk,ss(.55,1.1,sl)).lerp(pa,ss(1.1,.5,Math.abs(x-.5*Math.sin(z*.4)))*ss(-7.6,-6,z)*ss(16,10,-z)*.8);col.push(c.r,c.g,c.b)}
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();s.add(mesh(geo,M({vertexColors:true,map:grassT,roughness:1}),[0,0,0],[0,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(600,600),M({color:ni?'#0c1a3a':dy?'#3a88c0':'#4a6aa0',roughness:.25,metalness:.4}),[0,-22,0],[-PI/2,0,0],1,{c:0,r:0}));
 // olives, scrub, rocks
 const op=[];for(let i=0;i<70;i++){const z=-6+rnd(i)*40,x=(rnd(i+.4)>.5?1:-1)*(2.6+rnd(i+.7)*14);if(Math.abs(x)<3&&z>-8)continue;op.push([x,z])}op.forEach(([x,z],i)=>{if(x<0&&x>-6&&z<1&&z>-6)return;const o=olive(i+.3,.8+rnd(i+.2)*.6);o.position.set(x,mH(x,z)-.05,z);o.rotation.y=rnd(i)*6;s.add(o)});
 const bm=new T.InstancedMesh(new T.IcosahedronGeometry(.35,1),M({color:'#ffffff',flatShading:true}),420),o3=new T.Object3D(),cc=new T.Color();for(let i=0;i<420;i++){const z=-7.8+rnd(i*1.3)*40,x=(rnd(i+.21)-.5)*44;if(Math.abs(x)<1.4&&z>-8)continue;o3.position.set(x,mH(x,z),z);o3.scale.set(1+rnd(i),.6+rnd(i+.5)*.5,1+rnd(i+.7));o3.updateMatrix();bm.setMatrixAt(i,o3.matrix);bm.setColorAt(i,cc.set(['#4a6a34','#5a7a3a','#3a5a2c'][i%3]))}bm.castShadow=bm.receiveShadow=true;s.add(bm);
 const rm=M({map:limeT(1,1),roughness:1,flatShading:true});for(let i=0;i<70;i++){const z=-8+rnd(i+.15)*20,x=(rnd(i+.45)-.5)*14,r=.12+rnd(i+.9)*.45;if(Math.abs(x)<1.1&&z>-7.6)continue;s.add(ink(mesh(new T.DodecahedronGeometry(r,0),rm,[x,mH(x,z)+r*.2,z],[rnd(i)*3,rnd(i+1)*3,0],[1.3,.7,1])))}
 // the limestone cliff: big pale boulders over the steep face
 const cm=M({map:limeT(1,1),roughness:1,flatShading:true});for(let i=0;i<170;i++){const x=(rnd(i+.13)-.5)*30,h=rnd(i+.57)*9,u=CL(x)+.15+h/7.5*1.2+rnd(i+.77)*.4;if(Math.abs(x)<1.9&&h<3)continue;const r=.5+rnd(i+.91)*1.1;s.add(mesh(new T.DodecahedronGeometry(r,1),cm,[x,mH(x,-u)-r*.3,-u-r*.35],[rnd(i)*3,rnd(i+1)*3,rnd(i+2)],[1.4,.8+rnd(i+.3)*.5,1]))}
 K.tufts(s,240,mH,i=>[(rnd(i)-.5)*10,-7+rnd(i+.5)*16],'#8a9a48');
 s.cave=caveMouth();s.cave.position.copy(CAVE).setY(mH(0,-8.1)-.05);s.add(s.cave);
 if(dy){s.san=sanctuary();s.san.position.set(0,mH(0,-7.9)-.1,-7.9);s.add(s.san);s.cave.visible=false}
 // light
 const L_={eve:[['#ffe0c0','#7a6a48',1.15],[[14,16,22],3.2,'#ffc890']],dusk:[['#7a70c0','#3a2a40',.7],[[14,8,22],.9,'#ff9a7a']],night:[['#4a5a9a','#1a1a2a',.55],[[-10,14,10],.9,'#a8c0ff']],today:[['#dcecff','#8a9a60',1.3],[[10,22,14],3.4,'#fff0d8']]}[mode];
 s.add(new T.HemisphereLight(...L_[0]));s.key=dirL(s,L_[1][0],L_[1][1],L_[1][2],12,[0,0,-4]);s.fill=new T.PointLight('#ffe8d0',ni?.6:1.3,12,1.1);s.add(s.fill);
 s.cl=new T.PointLight('#ffe0a0',0,10,1.4);s.cl.position.set(0,mH(0,-8)+1.2,-7.2);s.add(s.cl);
 s.rays=rays(7,V(0,.3,1),V(0,mH(0,-8)+1,-8.1),18,'255,236,190',2.5);s.add(s.rays);
 // people and animals
 s.Gg=garganus();s.S1=servant(0);s.S2=servant(1);s.B=bull('#f6f1e6');s.herd=[0,1,2,3,4].map(i=>bull(['#e8dcc4','#8a5a3a','#b8a890','#6a4a34','#d8c8a8'][i],.85));s.add(s.Gg.g,s.S1.g,s.S2.g,s.B.g,...s.herd.map(b=>b.g));
 s.arrow=arrow();s.add(s.arrow);s.trail=glow('rgba(255,220,150,1)',.7);s.add(s.trail);
 s.L=bishop();s.add(s.L.g);s.folk=[0,1,2,3,4,5,6].map(folk);s.add(...s.folk.map(p=>p.g));s.Mi=michael();s.add(s.Mi.g);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,mH(x,z)+dy,z);p.g.rotation.set(p.g.rotation.x,ry,0)};
 s.reset=()=>{[s.Gg,s.S1,s.S2,s.L,...s.folk,s.Mi].forEach(p=>{(p.re||reset)(p);p.g.visible=false});s.B.g.visible=false;s.herd.forEach(b=>b.g.visible=false);s.arrow.visible=false;s.trail.material.opacity=0;s.cl.intensity=0;s.rays.set(0,0);s.cave.inner.material.opacity=0};
 s.tick=t=>{s.sky.tick(t);s.folk.forEach(f=>f.cd&&f.cd.tick&&f.cd.tick(t))};return s};
// ======== animals and props
function bull(col,sc=1){const g=G(),b=G();g.add(b);const c=M({color:col,map:TX.cloth('#ffffff',3,3),roughness:.8}),d=M({color:'#2a2220'}),mz=M({color:'#e8b0a0'}),hm=M({color:'#efe4c8'});
 b.add(sph(.5,c,[0,1.0,0],[.86,.82,1.55]),sph(.38,c,[0,1.28,.42],[1,.78,1]),sph(.44,c,[0,1.02,-.5],[.95,.88,.9]),sph(.32,c,[0,1.12,.82],[.95,.95,1]));
 const nk=G();nk.position.set(0,1.18,.95);b.add(nk);const hd=G();hd.position.set(0,0,.25);nk.add(hd);
 hd.add(sph(.26,c,[0,0,0],[.9,.9,1.05]),sph(.2,mz,[0,-.13,.24],[1.05,.78,.85]),...[-1,1].map(s=>sph(.03,d,[s*.07,-.12,.41])),...[-1,1].map(s=>sph(.1,c,[s*.27,.07,-.06],[1.2,.45,.7],[0,0,s*.4])));
 hd.ey=[-1,1].map(s=>{const e=G(sph(.055,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1,.6]),mesh(new T.CircleGeometry(.032,20),new T.MeshBasicMaterial({color:'#1a1210'}),[0,0,.034],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.01,10),new T.MeshBasicMaterial({color:'#fff'}),[.012,.012,.035],[0,0,0],1,{c:0}));e.position.set(s*.155,.06,.15);e.rotation.y=s*.5;hd.add(e);return e});
 for(const s of[-1,1]){const h=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(s*.14,.17,-.04),V(s*.32,.2,-.02),V(s*.42,.34,.06),V(s*.4,.48,.14)]),12,.035,8),hm);hd.add(h);hd.add(mesh(new T.ConeGeometry(.035,.1,8),M({color:'#5a4a3a'}),[s*.4,.52,.15],[.3,0,-s*.2]))}
 const tl=G(cyl(.025,.03,.75,c,[0,-.37,0]),sph(.07,M({color:'#d8ccb0'}),[0,-.78,0],[.8,1.4,.8]));tl.position.set(0,1.25,-.92);tl.rotation.x=.25;b.add(tl);
 const leg=(x,z)=>{const hf=G(cyl(.065,.08,.09,d,[0,.03,0]));return{l:limb(b,c,.13,.07,.45,.45,hf),x,z}};const L=[leg(.24,.6),leg(-.24,.6),leg(.24,-.6),leg(-.24,-.6)];ink(g);g.scale.setScalar(sc);
 const o={g,b,hd,nk,tl,c,pose(t,{kneel=0,graze=0,walk=0,look=0,lift=0}={}){const dy=-.55*kneel;b.position.y=dy+walk*.02*Math.abs(Math.sin(t*6));b.rotation.x=kneel*.06;
  L.forEach((l,i)=>{const fr=i<2,ph=t*6+[0,PI,PI*.97,.1][i],fx=walk*.25*Math.cos(ph),fy=walk*Math.max(0,Math.sin(ph))*.18;let tgt=V(l.x,.08+fy-dy,l.z+fx),bend=V(0,0,fr?1:-1);if(kneel>0){const kp=V(l.x*1.05,.12-dy,l.z+(fr?.32:-.05));tgt.lerp(kp,kneel);bend=V(l.x>0?.6:-.6,0,fr?-1:1)}l.l.set(V(l.x,.95,l.z),tgt,bend)});
  nk.rotation.x=graze*.9-lift*.25+.05*Math.sin(t*1.2)+kneel*.15;nk.rotation.y=look+.04*Math.sin(t*.7);tl.rotation.z=.12*Math.sin(t*2.3);hd.ey.forEach(e=>e.scale.y=((t*.27+col.length*.1)%1)<.04?.1:1)}};o.pose(0);return o}
function arrow(){const g=G(),w=M({map:TX.wood('#8a6a40',1)}),f=M({color:'#e8e0d0',side:2});g.add(cyl(.012,.012,.85,w,[0,0,0],[PI/2,0,0]),mesh(new T.ConeGeometry(.03,.1,4),M({color:'#9aa0a8',metalness:.7,roughness:.3}),[0,0,.47],[PI/2,0,0]));for(let i=0;i<3;i++){const q=mesh(new T.PlaneGeometry(.05,.16),f,[0,0,-.36],[0,0,0],1);q.rotation.set(0,PI/2,i/3*PI*2);const h=G(q);h.rotation.z=i/3*PI*2;g.add(h)}return ink(g)}
function bow(){const g=G(),w=M({map:TX.wood('#5a3a20',2)});const pts=[];for(let i=0;i<=16;i++){const a=(i/16-.5)*1.9;pts.push(V(0,Math.sin(a)*.62,(Math.cos(a)-1)*.62))}g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.022,8),w));g.str=new T.Line(new T.BufferGeometry().setFromPoints([pts[0],V(0,0,0),pts[16]]),new T.LineBasicMaterial({color:'#f4ecd8'}));g.str.frustumCulled=false;g.add(g.str);g.ends=[pts[0],pts[16]];g.pull=k=>{const a=g.str.geometry.attributes.position;a.setXYZ(1,0,0,-.26-k*.42);a.needsUpdate=true};g.pull(0);return ink(g)}
// ======== people
function garganus(){const p=person({robe:'#a8302c',skin:'#dca07a',hair:'#2a1810',beard:2,beardC:'#2a1810',wide:1.22,belt:'#e8b850',beltM:.6,beltW:.04,seed:.7,iris:'#3a2a14',brow:'#2a1810',bh:.036,nose:'#c8805e',ns:.046});
 p.cape=cape('#1f6a66','#e0b050');p.g.add(p.cape);p.hd.add(mesh(new T.TorusGeometry(.228,.026,8,30),goldM,[0,.085,-.02],[PI/2-.12,0,0]));p.g.add(mesh(new T.TorusGeometry(.17,.022,8,28),goldM,[0,1.42,.05],[PI/2-.5,0,0]),sph(.05,M({color:'#c82a3a',emissive:'#600',roughness:.3}),[0,1.3,.2]));
 feetOf(p,'#3a2416','#dca07a');p.bow=bow();hold(p,p.bow,p.hL);p.bow.visible=false;ink(p.g);
 p.re=()=>{reset(p);p.cape.set(0,0,0);p.bow.visible=false;p.bow.pull(0);p.step(0,0,0);p.hd.rotation.set(0,0,0)};
 // aims along +z of his own group: left hand forward with the bow, right hand pulls
 p.aim=(k,up=.25)=>{p.bow.visible=true;const y=1.58+up*.4;p.arms([-.04,y-.02,lerp(.4,-.02,k)],[.04,y,.66]);p.bow.rotation.set(-up,0,0);p.bow.pull(k)};return p}
function servant(i){const p=person({robe:['#b89a6a','#7a8a5a'][i],skin:['#d8a07a','#e8b894'][i],hair:['#3a2618','#6a4020'][i],beard:i?0:1,beardC:'#3a2618',seed:.3+i*.4,iris:'#3a2a1a',nose:'#d08868',wide:.95,belt:'#5a3a20'});
 const hm=M({color:'#d8b860',map:TX.cloth('#ffffff',3,3)});p.hd.add(cyl(.42,.42,.02,hm,[0,.2,-.02],[-.12,0,0]),cyl(.2,.24,.16,hm,[0,.28,-.03],[-.12,0,0]));p.g.add(cyl(.02,.02,1.6,M({map:TX.wood('#7a5a34',1)}),[0,0,0]));p.staff=p.g.children[p.g.children.length-1];p.staff.visible=false;feetOf(p,'#5a3a20');ink(p.g);p.re=()=>{reset(p);p.step(0,0,0)};return p}
function folk(i){const c=['#7a4a8a','#c8803a','#4a7a8a','#a84a3a','#5a7a4a','#c8b080','#3a5a8a'][i%7];const p=person({robe:c,skin:['#e8b894','#d8a07a','#c88a64'][i%3],hair:['#3a2618','#1a1410','#8a5a2a','#c8c0b8'][i%4],beard:i%3==1?1:0,beardC:'#3a2618',seed:.13*i+.05,iris:'#3a2a1a',nose:'#d08868',wide:.9+.1*(i%3)});
 if(i%2==0)p.hd.add(mesh(new T.SphereGeometry(.28,24,16,0,PI*2,0,1.9),M({map:TX.cloth(['#f0e8d8','#5a3a6a','#c8d0e0'][i%3],2,2),side:2}),[0,.02,-.04],[-.35,0,0],[1,1.05,1.02]));
 const fl=mesh(new T.SphereGeometry(.026,12,8),new T.MeshBasicMaterial({color:'#fff0b8'}),[0,.17,0],[0,0,0],[1,2,1],{c:0});const cd=G(cyl(.03,.03,.24,M({color:'#f4ead0',emissive:'#6a3a10',emissiveIntensity:.4}),[0,0,0]),fl);const gg=glow('rgba(255,190,100,.95)',.8);gg.position.y=.18;cd.add(gg);hold(p,cd,p.hR,[0,.1,0]);p.cd=cd;
 feetOf(p,'#4a2a1a');ink(p.g);p.re=()=>{reset(p);p.step(0,0,0);p.cd.visible=true};return p}
function bishop(){const p=person({robe:'#f2ece0',skin:'#e8b494',hair:'#d8d2c8',beard:3,beardC:'#ece8e0',brow:'#d0cac0',iris:'#4a5a6a',seed:.5,nose:'#d8907a',wide:1.02});
 const mm=M({map:TX.cloth('#f8f4ea',2,2,(x,w,h)=>{x.fillStyle='#e0b050';x.fillRect(w/2-10,0,20,h);x.fillRect(0,h-30,w,22)})});const ms=new T.Shape();ms.moveTo(-.22,0);ms.lineTo(-.25,.26);ms.quadraticCurveTo(-.2,.44,0,.58);ms.quadraticCurveTo(.2,.44,.25,.26);ms.lineTo(.22,0);ms.closePath();const mg=new T.ExtrudeGeometry(ms,{depth:.26,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});mg.translate(0,0,-.13);const uvm=mg.attributes.uv,pm=mg.attributes.position;for(let i=0;i<pm.count;i++)uvm.setXY(i,pm.getX(i)+.5,pm.getY(i)*1.4);const mi=G(mesh(mg,mm,[0,-.02,0]),cyl(.25,.25,.1,M({color:'#e0b050',metalness:.4,roughness:.4}),[0,.02,-.03],[0,0,0],{s:[1,1,.92]}));mi.position.set(0,.16,-.02);mi.rotation.x=-.1;mi.scale.setScalar(.72);p.hd.add(mi);p.mitre=mi;
 p.cape=cape('#2a3e8a','#e8b850');p.g.add(p.cape);ink(p.cape);p.g.add(mesh(new T.PlaneGeometry(.16,.9),M({map:TX.cloth('#e8b850',1,4,(x,w,h)=>{x.fillStyle='#a82a2a';x.fillRect(w/2-14,40,28,90);x.fillRect(w/2-50,70,100,28)}),side:2}),[0,1.0,.32],[-.12,0,0],1,{c:0}));
 const gm=M({color:'#e0b050',metalness:.5,roughness:.35});const cz=G(cyl(.022,.022,2.0,gm,[0,.0,0]),mesh(new T.TorusGeometry(.12,.024,8,24,PI*1.5),gm,[.12,1.06,0],[0,0,PI/2]),sph(.04,gm,[0,.95,0]));hold(p,cz,p.hL,[0,.15,0]);p.crozier=cz;cz.visible=false;
 feetOf(p,'#7a2a2a','#e8b494');ink(p.g);p.re=()=>{reset(p);p.crozier.visible=false;p.mitre.visible=true;p.cape.set(0,0,0);p.step(0,0,0)};
 p.pray=(t)=>{p.arms([-.05,1.42,.33],[.05,1.42,.33])};return p}
function wing(s){const g=G(),wm=M({color:'#f4efe4',emissive:'#ffe2a8',emissiveIntensity:.08,roughness:.7}),tm=M({color:'#f0d898',emissive:'#ffc860',emissiveIntensity:.15,roughness:.6});
 const rows=[[11,1.0,.13,wm],[9,.62,.15,wm],[7,.36,.16,wm]];rows.forEach(([n,len,wd,m],r)=>{for(let i=0;i<n;i++){const a=lerp(.05,1.45,i/(n-1)),L=len*(1+.25*Math.sin(i/(n-1)*PI))*(r?1:lerp(.8,1.25,i/(n-1)));const d=V(s*Math.cos(a),Math.sin(a)*1.05,-.12-r*.02).normalize();const f=sph(1,i>n-4&&r==0?tm:m,[0,0,0],[wd,.018,L*.5]);f.quaternion.setFromUnitVectors(V(0,0,1),d);f.position.copy(d.clone().multiplyScalar(L*.5+r*.05)).add(V(0,-r*.05,-r*.03));g.add(f)}});
 g.position.set(s*.12,1.45,-.24);return g}
function michael(){const p=person({robe:'#f8f4ec',skin:'#f2caa4',hair:'#e8b448',seed:.9,iris:'#3a7ab8',nose:'#e0a088',brow:'#c89a40',tufts:1,belt:'#e8b850',beltM:.6,beltW:.03});
 p.g.add(sph(.27,goldM,[0,1.24,.04],[1,1.25,.72]),mesh(new T.TorusGeometry(.19,.03,8,28),goldM,[0,1.48,0],[PI/2,0,0]));p.cape=cape('#c0282c','#e8b850');p.g.add(p.cape);
 p.wL=wing(-1);p.wR=wing(1);p.g.add(p.wL,p.wR);
 const bl=G(box(.05,1.15,.016,M({color:'#fff6e0',emissive:'#ffd080',emissiveIntensity:1.2,metalness:.5,roughness:.2}),[0,.72,0]),box(.32,.05,.06,goldM,[0,.12,0]),cyl(.025,.025,.16,goldM,[0,.04,0]),sph(.04,goldM,[0,-.05,0]));const sg=glow('rgba(255,200,110,1)',1.1);sg.scale.set(.45,1.6,1);sg.position.y=.75;bl.add(sg);hold(p,bl,p.hR);p.sword=bl;p.sg=sg;
 p.halo=glow('rgba(255,226,150,1)',1.5);p.halo.position.set(0,.05,-.25);p.hd.add(p.halo);p.aura=glow('rgba(255,220,160,1)',5);p.aura.position.set(0,1.4,-.4);p.g.add(p.aura);
 p.ml=new T.PointLight('#ffe0a8',0,9,1.3);p.ml.position.set(0,1.8,1.2);p.g.add(p.ml);ink(p.g);p.g.scale.setScalar(1.2);
 p.re=()=>{reset(p);p.g.scale.setScalar(1.2);p.sword.visible=true;p.open(1);p.ml.intensity=0;p.aura.material.opacity=.5;p.halo.material.opacity=.9;p.cape.set(0,0,0)};
 p.open=(k,t=0)=>{const f=.06*Math.sin(t*2.2);p.wL.rotation.set(0,lerp(.9,.15,k),lerp(-.9,0,k)+f);p.wR.rotation.set(0,-lerp(.9,.15,k),lerp(.9,0,k)-f);p.wL.scale.setScalar(lerp(.6,1,k));p.wR.scale.setScalar(lerp(.6,1,k))};return p}

// ---- Siponto by the sea, at night
function whiteHouse(w,h,d,i,lit){const g=G(),wm=M({map:wallT(['#f0e8d8','#e8dcc4','#f4ecdc','#e0d4bc'][i%4],1,1)});g.add(box(w,h,d,wm,[0,h/2,0]),box(w+.1,.12,d+.1,M({color:'#d8ccb4'}),[0,h+.06,0]));
 if(i%3==0)g.add(mesh(new T.SphereGeometry(Math.min(w,d)*.38,20,10,0,PI*2,0,PI/2),wm,[0,h,0]));const lm=k=>new T.MeshBasicMaterial({color:lit&&rnd(i*3+k)>.35?['#ffc860','#ffb048','#ffd88a'][k%3]:'#2a3050'});
 for(let r=0;r<Math.max(1,Math.floor(h/1.4));r++)for(const x of(w>1.8?[-w*.25,w*.25]:[0])){g.add(mesh(new T.PlaneGeometry(.32,.48),lm(r*2+(x>0)),[x,1.1+r*1.3,d/2+.01],[0,0,0],1,{c:0,r:0}))}g.add(box(.5,1,.05,M({map:TX.wood('#4a3424',3)}),[w>1.8?0:w*.3-.1,.5,d/2+.01]));return g}
const wallT=(c,rx=1,ry=1)=>tex(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<420;i++){x.fillStyle=rnd(i)>.5?'rgba(70,40,20,.06)':'rgba(255,255,240,.09)';x.beginPath();x.arc(rnd(i+.1)*w,rnd(i+.2)*h,3+rnd(i+.6)*15,0,7);x.fill()}},rx,ry);
function church(){const g=G(),st=M({map:limeT(2,2)}),rf=M({color:'#a86a4a'}),lw=new T.MeshBasicMaterial({color:'#ffc860'});g.add(box(4,4.2,4,st,[0,2.1,0]),mesh(new T.ConeGeometry(3.1,1.3,4),rf,[0,4.85,0],[0,PI/4,0]),cyl(1.2,1.2,3.6,st,[0,1.8,-2.3],[0,0,0],{n:16}),box(1.4,7.5,1.4,st,[2.8,3.75,1]),mesh(new T.ConeGeometry(1.05,1.3,4),rf,[2.8,8.15,1],[0,PI/4,0]));
 g.add(mesh(new T.CircleGeometry(.5,20),lw,[0,3.1,2.01],[0,0,0],1,{c:0}),box(1,1.8,.05,lw,[0,.9,2.01],[0,0,0],{c:0}));for(const y of[3.2,5.2])g.add(box(.35,.8,.05,new T.MeshBasicMaterial({color:'#1a1a2a'}),[2.8,y,1.71],[0,0,0],{c:0}));g.add(K.cross(1.0,'#d8ccb4').translateY(4.3).translateZ(.4));ink(g);return g}
S.town=()=>{const s=new T.Scene();s.sky=stormSky({top:'#040a22',mid:'#14204a',bot:'#3a4a80',cd:'#141c40',cl:'#4a5a90',sun:'#d8e4ff',sd:[-.2,.25,-1],cov:.3,brk:.7,speed:.3});s.add(s.sky);s.fog=new T.FogExp2('#101a3a',.02);
 const st_=points(400,'#fff',.6);for(let i=0;i<400;i++){const a=rnd(i)*PI*2,b=.12+rnd(i+.5)*1.3;st_.p.set([Math.cos(a)*Math.cos(b)*140,Math.sin(b)*140,Math.sin(a)*Math.cos(b)*140],i*3)}st_.material.fog=false;s.add(st_);s.moon=glow('rgba(230,240,255,1)',12);s.moon.position.set(-20,32,-110);s.add(s.moon);
 s.add(mesh(new T.PlaneGeometry(60,40),M({map:cobT('#8a8a90','#3a3a48',20,14),roughness:.7}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 // the sea, with a path of moonlight
 s.add(mesh(new T.PlaneGeometry(400,300),M({color:'#0c1838',roughness:.15,metalness:.6}),[0,-.3,-170],[-PI/2,0,0],1,{c:0,r:0}));const mp=mesh(new T.PlaneGeometry(5,120),new T.MeshBasicMaterial({map:tex(64,512,(x,w,h)=>{for(let i=0;i<260;i++){x.fillStyle=`rgba(220,230,255,${.2+rnd(i)*.6})`;x.fillRect(rnd(i+.2)*w,rnd(i+.4)*h,4+rnd(i)*20,2)}}),transparent:true,depthWrite:false,blending:T.AdditiveBlending}),[-5,-.25,-80],[-PI/2,0,.17],1,{c:0,r:0});s.add(mp);
 s.add(box(60,.5,1,M({map:limeT(10,1)}),[0,-.05,-20.5]));
 const hs=[[-7,-6,2.2,2.6,2.4],[-4.4,-7.5,2,3.4,2.2],[-9.5,-3,2.6,2.2,2.6],[5.5,-4,2.4,2.8,2.2],[8.5,-6,2.2,3.6,2.4],[7.2,-1,2,2.2,2.2],[-6.5,0,2,2.4,2.2],[-10.5,-9,2.5,3,2.4],[10.5,-10,2.6,2.6,2.6],[4,-12,2.2,3.2,2.4],[-3,-13,2.4,2.6,2.2],[-7,-15,2.6,3,2.6],[7.5,-15,2.4,2.4,2.4],[11,-2.5,2.2,3,2.2]];hs.forEach(([x,z,w,h,d],i)=>{const q=whiteHouse(w,h,d,i,1);q.position.set(x,0,z);q.rotation.y=(rnd(i)-.5)*.3+(x>0?-.35:.35);s.add(q)});
 s.ch=church();s.ch.position.set(.5,0,-9);s.add(s.ch);
 s.lan=[];for(const[x,z]of[[-2.6,-3],[3.2,-5.5]]){const pl=new T.PointLight('#ffa850',4,9,1.4);pl.position.set(x,2.6,z);s.add(pl);const gg=glow('rgba(255,180,90,.9)',1.4);gg.position.set(x,2.6,z);s.add(gg,ink(G(cyl(.05,.05,2.6,M({color:'#2a2428'}),[x,1.3,z]),box(.25,.32,.25,new T.MeshBasicMaterial({color:'#ffd080'}),[x,2.6,z]))))}
 s.add(new T.HemisphereLight('#5a6ab0','#2a2028',.75));s.key=dirL(s,[-8,12,-14],.9,'#a8bcff',14,[0,0,-6]);s.fill=new T.PointLight('#ffe0c0',.8,10,1.2);s.add(s.fill);
 s.S1=servant(0);s.S2=servant(1);s.folk=[0,1,2,3,4,5,6].map(folk);s.add(s.S1.g,s.S2.g,...s.folk.map(p=>p.g));
 s.reset=()=>{[s.S1,s.S2,...s.folk].forEach(p=>{p.re(p);p.g.visible=false})};s.tick=t=>s.sky.tick(t);return s};
// ---- the bishop's room
S.room=()=>{const s=new T.Scene();const sw=M({map:stoneT('#a89a88',3,2,'#4a4038')}),wd=M({map:TX.wood('#6a4428',5,2,2)});s.background=new T.Color('#000');
 s.add(box(8,.2,8,M({map:cobT('#7a6a5a','#3a3028',6,6)}),[0,-.1,0]),box(8,5,.3,sw,[0,2.5,-2.6]),box(.3,5,8,sw,[-3,2.5,0]),box(.3,5,8,sw,[3,2.5,0]),box(8,.2,8,M({color:'#2a2018'}),[0,4.4,0]));for(let i=0;i<5;i++)s.add(box(.25,.3,8,wd,[-2.4+i*1.2,4.2,0]));
 // arched window with the moon
 const wv=tex(256,400,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0a1440');q.addColorStop(1,'#3a4a8a');x.fillStyle=q;x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle='#fff';x.globalAlpha=.4+rnd(i)*.6;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h*.7,2.5,2.5)}x.globalAlpha=1;x.fillStyle='#f0f4ff';x.beginPath();x.arc(w*.65,h*.28,26,0,7);x.fill();x.fillStyle='#0c1838';x.fillRect(0,h*.82,w,h)});
 const ws=new T.Shape();ws.moveTo(-.5,0);ws.lineTo(-.5,1.1);ws.absarc(0,1.1,.5,PI,0,true);ws.lineTo(.5,0);ws.closePath();const wg=new T.ShapeGeometry(ws);const uv=wg.attributes.uv,pp=wg.attributes.position;for(let i=0;i<pp.count;i++)uv.setXY(i,(pp.getX(i)+.5),pp.getY(i)/1.6);s.win=mesh(wg,new T.MeshBasicMaterial({map:wv}),[1.2,1.6,-2.44],[0,0,0],1,{c:0,r:0});s.add(s.win,box(.06,1.6,.06,wd,[1.2,2.4,-2.42]),box(1,.06,.06,wd,[1.2,2.3,-2.42]));
 s.wg=glow('rgba(255,236,190,1)',3.5);s.wg.position.set(1.2,2.4,-2.3);s.add(s.wg);
 s.add(ink(G(box(.08,.8,.06,wd,[-.9,2.9,-2.42]),box(.48,.08,.06,wd,[-.9,3.08,-2.42]))));
 const pd=ink(G(box(.9,.12,.4,wd,[0,.06,0]),box(.9,.9,.08,wd,[0,.5,-.2]),box(1.0,.06,.42,wd,[0,.95,-.12],[.35,0,0])));pd.position.set(-.9,0,-1.6);s.add(pd);
 const bed=ink(G(box(1.1,.4,2.1,wd,[0,.2,0]),box(1,.16,2,M({color:'#e8dcc8'}),[0,.48,0]),box(1.02,.08,1.3,M({map:TX.cloth('#7a3a3a',3,3)}),[0,.57,.32])));bed.position.set(2.1,0,-.6);s.add(bed);
 s.cd=K.candle();s.cd.position.set(-.45,.98,-1.75);{const q=glow('rgba(255,190,90,1)',.8);q.position.y=.26;s.cd.add(q)}s.add(s.cd);s.cd.l.userData.i=5;
 s.add(new T.HemisphereLight('#7a8ac8','#4a3028',.95));s.key=dirL(s,[3,5,-6],.6,'#9ab0ff',5,[0,1,0]);s.fill=new T.PointLight('#ffd8b0',1.5,8,1.2);s.add(s.fill);
 s.L=bishop();s.Mi=michael();s.add(s.L.g,s.Mi.g);s.rays=rays(8,V(-.2,.3,1),V(.4,1.6,-1.6),16,'255,236,190',2.5);s.add(s.rays);
 s.reset=()=>{s.L.re();s.Mi.re();s.Mi.g.visible=false;s.wg.material.opacity=.25;s.rays.set(0,0);s.cd.l.userData.i=5};s.tick=t=>s.cd.tick(t);return s};
// ---- inside the cave
const caveR=(x,y,z)=>1+.12*Math.sin(x*2.1+z*1.3)+.08*Math.sin(y*3.7-x*2.2)+.05*Math.sin(z*5.1+y*4);
S.cave=(mode='find')=>{const s=new T.Scene();s.background=new T.Color('#000');s.fog=new T.FogExp2('#0a0604',.05);const td=mode=='today';
 const geo=new T.SphereGeometry(5,120,80);const p=geo.attributes.position,col=[],c=new T.Color(),A=new T.Color('#c8b494'),B=new T.Color('#6a5038'),C=new T.Color('#e8dcc0');for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize();const r=caveR(v.x*3,v.y*3,v.z*3);p.setXYZ(i,v.x*5*r*1.3,Math.max(v.y*5*r*.62,-.05),v.z*5*r*1.5);const k=.5+.5*Math.sin(v.x*9+v.y*7)*Math.sin(v.z*8-v.y*5);c.copy(B).lerp(A,k).lerp(C,ss(.6,.95,Math.sin(v.x*17+v.z*13+v.y*11)*.5+.5)*.5);col.push(c.r,c.g,c.b)}geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
 s.add(mesh(geo,M({vertexColors:true,side:T.BackSide,roughness:1,map:limeT(4,3),flatShading:false}),[0,0,0],[0,0,0],1,{c:0}));
 s.add(mesh(new T.PlaneGeometry(20,20),M({map:limeT(6,6),color:'#b8a88c',roughness:.95}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 for(let i=0;i<14;i++){const a=rnd(i)*PI*2,r=3.2+rnd(i+.3)*2.5;s.add(ink(mesh(new T.ConeGeometry(.08+rnd(i)*.12,.5+rnd(i+.5)*.9,7),M({color:'#d8c8a8'}),[Math.cos(a)*r,2.9-rnd(i+.7)*.3,Math.sin(a)*r-1],[PI,0,0])))}
 // the altar with its red cloth
 const al=G(),sm=M({map:limeT(1,1)});al.add(box(1.7,1.0,.85,sm,[0,.5,0]),box(1.85,.06,1.0,M({map:TX.cloth('#b01c22',3,2,(x,w,h)=>{x.fillStyle='#e0b050';x.fillRect(0,h-14,w,8)})}),[0,1.03,0]));
 const dg=new T.PlaneGeometry(1.85,.75,60,1);const dp=dg.attributes.position;for(let i=0;i<dp.count;i++){const x=dp.getX(i),y=dp.getY(i);dp.setZ(i,.035*Math.sin(x*22)*(.4-y/.75*.6+.3))}dg.computeVertexNormals();al.add(mesh(dg,M({map:TX.cloth('#b01c22',3,1,(x,w,h)=>{x.fillStyle='#e0b050';x.fillRect(0,h-26,w,12);x.fillRect(w/2-30,40,60,12);x.fillRect(w/2-6,10,12,110)}),side:2,roughness:.8}),[0,.66,.51],[0,0,0],1));
 al.add(ink(G(box(.06,.5,.04,goldM,[0,1.31,-.25]),box(.3,.06,.04,goldM,[0,1.42,-.25]))));ink(al);al.position.set(0,0,-4.2);s.add(al);s.al=al;
 // the footprint in the rock
 const fp=G(mesh(new T.CircleGeometry(.11,24),new T.MeshBasicMaterial({color:'#3a2a1c'}),[0,.0,.06],[-PI/2,0,0],[1,1.9,1],{c:0}),mesh(new T.CircleGeometry(.085,24),new T.MeshBasicMaterial({color:'#3a2a1c'}),[0,.0,-.16],[-PI/2,0,0],[1.1,1.1,1],{c:0}),...[0,1,2,3,4].map(i=>mesh(new T.CircleGeometry(.026-.003*i,12),new T.MeshBasicMaterial({color:'#3a2a1c'}),[-.07+i*.035,0,.32-Math.abs(i-1)*.012],[-PI/2,0,0],1,{c:0})));fp.position.set(1.05,.012,-3.3);fp.rotation.y=-.3;s.add(fp);s.fpg=glow('rgba(255,220,150,1)',.9);s.fpg.position.set(1.05,.08,-3.25);s.add(s.fpg);
 const fr=mesh(new T.RingGeometry(.14,.3,30),new T.MeshBasicMaterial({color:'#5a4634',transparent:true,opacity:.5}),[1.05,.008,-3.25],[-PI/2,0,0],[1,1.7,1],{c:0});s.add(fr);
 s.cds=[[-.6,1.06,-4.0],[.6,1.06,-4.0]].map(q=>{const c=K.candle();c.position.set(...q);c.scale.setScalar(1.4);c.l.userData.i=4;s.add(c);const gg=glow('rgba(255,190,90,1)',.6);gg.position.y=.26;c.add(gg);return c});
 if(td){for(let i=0;i<6;i++){const c=K.candle();c.l.intensity=0;c.l.visible=false;c.position.set(-1.2+i*.48,0,-3.2+(i%2)*.15);c.scale.setScalar(1.2);const gg=glow('rgba(255,190,90,1)',.5);gg.position.y=.26;c.add(gg);s.add(c)}}
 s.add(new T.HemisphereLight('#ffd8a8','#3a2418',td?.7:.45));s.key=dirL(s,[2,4,8],td?1.2:.7,'#ffd8b0',6,[0,1,-3]);s.fill=new T.PointLight('#ffd0a0',1.2,8,1.3);s.add(s.fill);
 s.glo=glow('rgba(255,236,190,1)',4);s.glo.position.set(0,1.9,-4.4);s.add(s.glo);s.gl=new T.PointLight('#ffe8b8',0,9,1.3);s.gl.position.set(0,2.2,-3.3);s.add(s.gl);s.rays=rays(7,V(0,.45,1),V(0,1.4,-4.3),16,'255,240,200',2);s.add(s.rays);
 s.L=bishop();s.folk=[0,1,2,3,4].map(folk);s.add(s.L.g,...s.folk.map(p=>p.g));
 s.reset=()=>{s.L.re();s.L.g.visible=false;s.folk.forEach(p=>{p.re();p.g.visible=false});s.glo.material.opacity=0;s.gl.intensity=0;s.rays.set(0,0);s.fpg.material.opacity=0;s.cds.forEach(c=>c.l.userData.i=mode=='find'?0:4);s.cds.forEach(c=>c.visible=mode!='find')};
 s.tick=t=>s.cds.forEach(c=>c.tick(t));return s};
// ---- the book
S.book=()=>{const s=new T.Scene();s.background=new T.Color('#120a06');s.add(mesh(new T.PlaneGeometry(10,10),M({map:TX.wood('#5a3820',6,2,2)}),[0,-.03,0],[-PI/2,0,0],1,{c:0}));
 const pg=(side)=>tex(700,980,(x,w,h)=>{x.fillStyle='#efe0bc';x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle=rnd(i+side)>.5?'rgba(150,100,40,.05)':'rgba(255,255,240,.1)';x.beginPath();x.arc(rnd(i+.1+side)*w,rnd(i+.2)*h,8+rnd(i+.3)*40,0,7);x.fill()}
  if(!side){x.fillStyle='#8a1a1a';x.textAlign='center';x.font='900 58px Mont';x.fillText('LIBER DE',w/2,120);x.fillText('APPARITIONE',w/2,190);x.font='800 46px Mont';x.fillStyle='#2a3a7a';x.fillText('SANCTI MICHAELIS',w/2,255);x.fillStyle='#3a2418';for(let r=0;r<15;r++){let a=70+(r==0?110:0);const y=330+r*40;while(a<w-70){const l=14+rnd(r*31+a)*60;x.fillRect(a,y,Math.min(l,w-70-a),7);a+=l+13}}x.fillStyle='#a82a2a';x.fillRect(70,310,96,96);x.fillStyle='#ffd050';x.font='900 84px Mont';x.fillText('I',118,388)}
  else{x.strokeStyle='#c09040';x.lineWidth=10;x.strokeRect(60,80,w-120,560);const q=x.createLinearGradient(0,80,0,640);q.addColorStop(0,'#3a5aa8');q.addColorStop(1,'#a8c0e8');x.fillStyle=q;x.fillRect(65,85,w-130,550);
   x.fillStyle='#9a9a7a';x.beginPath();x.moveTo(65,635);x.lineTo(65,420);x.quadraticCurveTo(300,250,w-65,380);x.lineTo(w-65,635);x.fill();x.fillStyle='#1a1008';x.beginPath();x.ellipse(w/2+40,560,70,80,0,PI,0);x.fill();x.fillRect(w/2-30,560,140,75);
   x.fillStyle='#f4f0e6';x.beginPath();x.ellipse(w/2+40,610,44,20,0,0,7);x.fill();x.fillStyle='#ffd050';x.beginPath();x.arc(w/2-20,250,40,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(w/2-20,300);x.lineTo(w/2-140,190);x.lineTo(w/2-90,330);x.fill();x.beginPath();x.moveTo(w/2-20,300);x.lineTo(w/2+100,190);x.lineTo(w/2+50,330);x.fill();x.fillStyle='#c02a2a';x.fillRect(w/2-45,290,50,140);
   x.fillStyle='#3a2418';for(let r=0;r<6;r++){let a=70;const y=700+r*40;while(a<w-70){const l=14+rnd(r*17+a)*60;x.fillRect(a,y,Math.min(l,w-70-a),7);a+=l+13}}}});
 for(const sd of[0,1]){const g=new T.PlaneGeometry(1.6,2.24,30,30);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);const u=sd?x+.8:.8-x;p.setY(i,.06+.18*Math.sin(Math.min(1,u/.5)*PI/2)-.07*u*u)}g.computeVertexNormals();s.add(mesh(g,M({map:pg(sd),side:2}),[sd?.82:-.82,0,0]))}
 s.add(box(3.4,.08,2.4,M({color:'#5a2418'}),[0,.02,0]));s.cd=K.candle();s.cd.position.set(-2.0,0,-.9);s.cd.scale.setScalar(1.8);s.cd.l.userData.i=5;s.add(s.cd);
 s.add(new T.HemisphereLight('#ffe8c8','#4a2418',.9));s.key=dirL(s,[-3,6,3],1.8,'#ffe0b0',4);s.reset=()=>{};s.tick=t=>s.cd.tick(t);return s};

// ======== SCENES
const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const at=(s,p,x,z,ry=0,dy=0)=>s.at(p,x,z,ry,dy);
const yH=(x,z)=>mH(x,z);
const GX=.7,GZ=-3.3,BX=-.05,BZ=-7.05;
// the bull kneeling at the cave mouth
const bullAt=(s,t,k=1)=>{s.B.g.visible=true;s.B.g.position.set(BX,yH(BX,BZ)-.02,BZ);s.B.g.rotation.set(0,.25,0);s.B.pose(t,{kneel:k,graze:0})};
// the archer, facing up the slope towards the cave
const archer=(s,t,k,up=.3)=>{const g=s.Gg;at(s,g,GX,GZ,PI+.1);g.aim(k,up);g.face(t,{open:.7,stern:1,mouth:.08,lx:.1,ly:.3})};
// arrow flight. r: release, a: stop, b: turn, c: fly back
const AA=()=>V(GX-.03,yH(GX,GZ)+1.72,GZ-.75),AB=()=>V(BX,yH(BX,BZ)+.95,BZ+.6),AM=()=>AA().lerp(AB(),.42),AF=()=>V(GX+.12,yH(GX,GZ)+.1,GZ-.25);
function arrowAt(s,t,r,a,b,c){const A=AA(),B=AB(),Mi=AM(),ar=s.arrow;ar.visible=t>r-.6;s.trail.material.opacity=0;let pos,dir;
 if(t<r){pos=A;dir=B.clone().sub(A)}else if(t<a){const x=(t-r)/(a-r);pos=A.clone().lerp(Mi,1-(1-x)**3);dir=B.clone().sub(A)}else if(c==null||t<c){pos=Mi.clone();pos.y+=.03*Math.sin((t-a)*3)*ss(a,a+.5,t);const k=b==null?0:E3(clamp((t-b)/.9));dir=B.clone().sub(A).applyAxisAngle(V(0,1,0),PI*k);if(k>0&&k<1)dir.y*=Math.cos(PI*k);s.trail.material.opacity=.55*ss(a-.2,a+.4,t)}else{const x=clamp((t-c)/1.15);pos=Mi.clone().lerp(AF(),x*x);dir=AF().sub(Mi);s.trail.material.opacity=.4}
 ar.position.copy(pos);ar.lookAt(pos.clone().add(dir));s.trail.position.copy(pos);return pos}
// 0 hook: the shot
add(0,HOOK-.15,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);const k=ss(.2,.95,t)*(t<1.15?1:0);archer(s,t,k);s.Gg.face(t,{open:.75,stern:1,ly:.3});arrowAt(s,t,1.15,2.5,null,null);s.cave.inner.material.opacity=.15;
 look([GX+lerp(1.5,1.3,u),yH(GX,GZ)+lerp(1.75,1.9,u),GZ+lerp(2.9,2.5,u)],[GX-.5,yH(GX,GZ)+1.85,GZ-2.6],46)});
// and the arrow turned around in the air
add(HOOK-.15,st(1),'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);archer(s,t,0);const q=arrowAt(s,t,-9,-8,HOOK+.25,null);s.cave.inner.material.opacity=.3;s.cl.intensity=1.5*ss(HOOK,HOOK+1,t);
 look([q.x+lerp(1.6,1.4,u),q.y+.12,q.z+.3],[q.x,q.y,q.z-.1],30)});
// 1 title: the mountain over the sea at sunset
add(st(1),st(2),'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t,0);s.B.g.visible=false;const e=E3(u);look([lerp(-2.6,-1.4,e),yH(-1.5,-6)+lerp(1.4,2.4,e),lerp(-6.4,-5.6,e)],[lerp(3,4,e),lerp(-3,-5,e),24],48)});
// 2 a rich man with great herds
const herd=(s,t,gz=1)=>{[[-2.2,7.5,.6],[1.6,9,-.8],[3.4,6.4,2.2],[-.8,11,1.2],[-3.6,10.5,-.4]].forEach(([x,z,r],i)=>{const b=s.herd[i];b.g.visible=true;b.g.position.set(x,yH(x,z),z);b.g.rotation.y=r;b.pose(t+i,{graze:gz*(.6+.4*Math.sin(t*.5+i))})})};
add(st(2),P(2,2).s-.12,'mount:eve',(s,t,u)=>{s.tick(t);herd(s,t);const g=s.Gg;at(s,g,.3,5.2,PI-.5);g.arms([-.36,.95,.3],[.3,1.5,.5]);g.face(t,{open:.8,smile:.7,lx:-.4,ly:-.1,mouth:.12});
 look([lerp(-1.2,-.6,u),yH(0,3.2)+lerp(1.9,1.8,u),lerp(1.4,2.4,u)],[.4,yH(0,6)+1.3,6.5],44)});
// one evening his finest bull did not come home
add(P(2,2).s-.12,st(3),'mount:eve',(s,t,u)=>{s.tick(t);herd(s,t,.4);const g=s.Gg;at(s,g,.3,5.2,PI+.2);const k=ss(P(2,3).s-.3,P(2,3).s+.4,t);g.hd.rotation.y=lerp(-.5,.6,k);g.arms([-.36,.95,.3],[.36,.95,.3]);g.face(t,{open:.95,fear:.25,awe:.3,lx:lerp(-.7,.8,k),ly:.1});
 const[q,h]=front(g,lerp(1.5,1.2,u),-.3,-.05);look(q,[h[0],h[1]-.15,h[2]],34)});
// 3 he searched the slopes with his servants
const climb=(s,t,z0,z1,u,k=1)=>{const z=lerp(z0,z1,u);[[s.Gg,.2,0],[s.S1,-.75,1.1],[s.S2,.95,1.6]].forEach(([p,x,dz],i)=>{at(s,p,x,z+dz,PI,walk(p,t+i,4.2,.2)*k);p.step(t+i,4.2,.16*k);p.g.rotation.x=-.06});return z};
add(st(3),FOUND-.12,'mount:eve',(s,t,u)=>{s.tick(t);const z=climb(s,t,1.2,-.6,u);s.Gg.face(t,{open:.8,stern:.5,ly:.4});s.S1.face(t,{open:.8,ly:.3,lx:-.4});s.S2.face(t,{open:.8,ly:.3,lx:.5});look([lerp(1.6,1.0,u),yH(0,z-3.5)+1.6,z-3.8],[.1,yH(0,z)+1.5,z+.6],42)});
// and at last they found it
add(FOUND-.12,P(3,2).s-.12,'mount:eve',(s,t,u)=>{s.tick(t);const k=ss(FOUND,FOUND+.6,t);const z=climb(s,t,-1.2,-1.5,u,1-k);[s.Gg,s.S1,s.S2].forEach((p,i)=>{p.hd.rotation.x=-.25*k;p.face(t,{open:1,awe:.8*k,ly:.6*k,lx:[0,.3,-.3][i],mouth:.1+.3*k})});s.S1.arms([-.36,.95,.3],[.3,lerp(1,1.9,k),lerp(.3,.6,k)]);
 look([.3,yH(0,-3.6)+1.0,-3.9],[.3,yH(0,-1.4)+1.75,-1.2],38)});
// high up, at the mouth of a cave
add(P(3,2).s-.12,KNEEL-.12,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t,ss(.1,.9,u));s.cave.inner.material.opacity=.2;look([lerp(.9,.6,u),yH(0,-2)+lerp(1.0,1.4,u),lerp(-1.6,-2.6,u)],[0,yH(0,-7.5)+1.5,-7.6],38)});
// kneeling
add(KNEEL-.12,st(4),'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t,1);s.cave.inner.material.opacity=.35+.1*Math.sin(t*2);s.cl.intensity=1.2;s.rays.set(.5,t);look([BX+lerp(1.3,1.0,u),yH(BX,BZ)+.75,BZ+lerp(4.0,3.5,u)],[BX+.2,yH(BX,BZ)+.95,BZ+.2],36)});
// 4 Garganus was furious
add(st(4),P(4,1).s-.12,'mount:eve',(s,t,u)=>{s.tick(t);const g=s.Gg;at(s,g,GX,GZ,PI+.1);const w=Math.sin(t*3);g.arms([-.42,1.3+.1*w,.38],[.45,1.42,.3]);g.face(t,{open:.8,stern:1,mouth:talk(t,st(4)+.2,P(4,0).e,.2),lx:.1,ly:.35});g.hd.rotation.x=-.12;
 const[q,h]=front(g,lerp(1.3,1.1,u),.25,-.15);look(q,[h[0],h[1]-.1,h[2]],34)});
// he would not climb into that dark place
add(P(4,1).s-.12,DRAW-.12,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);s.cave.inner.material.opacity=0;look([lerp(1.6,1.2,u),yH(0,-4.5)+2.3,lerp(-4.4,-5.0,u)],[0,yH(0,-8)+1.2,-8.3],lerp(40,32,u))});
// so he drew his bow, and shot
add(DRAW-.12,STOP-.15,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);const k=t<SHOT+.15?ss(DRAW,SHOT,t):0;archer(s,t,k);arrowAt(s,t,SHOT+.15,STOP+.35,null,null);
 look([GX+2.4,yH(GX,GZ)+1.75,GZ+.3],[GX-.15,yH(GX,GZ)+1.65,GZ-.7],40)});
// 5 but the arrow stopped
add(STOP-.15,TURN-.12,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);archer(s,t,0);const q=arrowAt(s,t,SHOT+.15,STOP+.35,null,null);s.cl.intensity=1.2*ss(STOP,STOP+1,t);s.cave.inner.material.opacity=.25*ss(STOP,STOP+1,t);
 look([q.x+lerp(1.7,1.4,u),q.y+.15,q.z+.25],[q.x,q.y,q.z-.15],30)});
// it turned around in the air
add(TURN-.12,BACK-.1,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);archer(s,t,0);const q=arrowAt(s,t,SHOT+.15,STOP+.35,TURN+.05,null);s.cl.intensity=1.6;s.cave.inner.material.opacity=.4;
 look([q.x+lerp(1.3,1.1,u),q.y+.12,q.z+.45],[q.x,q.y,q.z],30)});
// and flew back at the man who had shot it
add(BACK-.1,BACK+1.2,'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);const g=s.Gg;at(s,g,GX,GZ,PI+.1);const k=ss(BACK+.2,BACK+.8,t);g.arms([-.3,lerp(1,1.6,k),lerp(.2,.45,k)],[.3,lerp(1,1.6,k),lerp(.2,.45,k)]);g.bow.visible=true;g.face(t,{open:1,fear:.9*k,mouth:.2+.4*k,ly:.3});arrowAt(s,t,-9,-8,-7,BACK);
 look([GX-.9,yH(GX,GZ)+1.15,GZ-2.4],[GX,yH(GX,GZ)+1.35,GZ],40)});
add(BACK+1.2,st(6),'mount:eve',(s,t,u)=>{s.tick(t);bullAt(s,t);const g=s.Gg;at(s,g,GX,GZ,PI+.1,-.62);g.g.rotation.x=-.18;g.arms([-.25,.75,.45],[.25,.75,.45]);g.face(t,{open:1,fear:.8,mouth:.35,ly:-.3});s.arrow.visible=true;s.arrow.position.set(GX+.5,yH(GX,GZ)+.05,GZ-.6);s.arrow.rotation.set(0,.6,0);
 look([GX+.2,yH(GX,GZ)+1.4,GZ-2.6],[GX,yH(GX,GZ)+.75,GZ],38)});
// 6 in one telling, it struck him in the foot
add(st(6),st(7),'mount:eve',(s,t,u)=>{s.tick(t);const g=s.Gg;at(s,g,GX,GZ,PI*.5,-.62);g.g.rotation.x=-.15;g.arms([-.15,.6,.6],[.15,.6,.62]);g.face(t,{open:.6,fear:.5,mouth:.2,ly:-.6,lx:.3});g.sho[0].position.set(-.13,.6,.55);s.arrow.visible=true;s.arrow.position.set(GX-.4,yH(GX,GZ)+.04,GZ+.5);s.arrow.rotation.set(0,1.8,0);
 at(s,s.S1,GX-1.1,GZ-.3,.9);s.S1.arms([-.3,1.1,.5],[.3,1.1,.5]);s.S1.face(t,{open:1,fear:.6,awe:.3,ly:-.4,lx:.3});at(s,s.S2,GX+1.0,GZ-.6,-.9);s.S2.face(t,{open:1,fear:.6,ly:-.4,lx:-.4});s.S2.arms([-.3,1.6,.3],[.3,1.6,.3]);
 look([GX+lerp(2.6,2.3,u),yH(GX,GZ)+1.3,GZ+lerp(1.4,1.1,u)],[GX,yH(GX,GZ)+.75,GZ],38)});
// 7 his servants ran down the mountain
add(st(7),P(7,1).s-.12,'mount:dusk',(s,t,u)=>{s.tick(t);const z=lerp(-1.5,2.4,u);[[s.S1,-.35,0],[s.S2,.45,-.9]].forEach(([p,x,dz],i)=>{at(s,p,x,z+dz,0,Math.abs(Math.sin(t*10+i))*.08);p.g.rotation.x=.18;p.step(t+i,10,.3);const w=Math.sin(t*10+i);p.arms([-.34,1.1+.12*w,.12+.34*w],[.34,1.1-.12*w,.12-.34*w]);p.face(t,{open:1,fear:.6,mouth:.4})});
 look([1.3,yH(0,z+4)+1.3,z+4.2],[0,yH(0,z)+1.4,z],40)});
// to Siponto
add(P(7,1).s-.12,P(7,2).s-.12,'town',(s,t,u)=>{s.tick(t);look([lerp(-1.5,-.6,u),lerp(6.5,5.2,u),lerp(9,7.5,u)],[.2,2.6,-9],46)});
// and to their bishop, Lawrence
const roomL=(s,t)=>{const L=s.L;L.g.position.set(-.2,0,-.6);L.g.rotation.y=.25;L.cape.set(t,0)};
add(P(7,2).s-.12,P(7,3).s-.12,'room',(s,t,u)=>{s.tick(t);roomL(s,t);s.L.arms([-.3,1.1,.35],[.3,1.1,.35]);s.L.face(t,{open:.85,smile:.3,lx:.3});look([lerp(.6,.4,u),1.85,lerp(3.4,2.9,u)],[-.2,1.55,-.6],36)});
// what did it mean?
add(P(7,3).s-.12,st(8),'room',(s,t,u)=>{s.tick(t);roomL(s,t);s.L.arms([-.15,1.5,.42],[.3,1.0,.3]);s.L.face(t,{open:.95,awe:.4,ly:.3,lx:-.3});s.L.hd.rotation.z=.1;const[q,h]=front(s.L,lerp(1.25,1.05,u),.25,0);look(q,[h[0],h[1]-.1,h[2]],32)});
// 8 the town fasts and prays
add(st(8),P(8,2).s-.12,'town',(s,t,u)=>{s.tick(t);s.folk.forEach((p,i)=>{p.g.visible=true;const a=(i-3)*.42;p.g.position.set(.5+Math.sin(a)*3.0,-.38,-5.6+Math.cos(a)*2.4);p.g.rotation.y=PI+a*.8;p.arms([-.06,1.25,.32],[.04,1.28,.32]);p.cd.position.set(0,1.38,.36);p.face(t,{open:.4,ly:-.4})});
 look([lerp(.9,.7,u),lerp(3.8,3.5,u),lerp(3.4,2.8,u)],[.5,.9,-5.6],44)});
// on the third night, someone came to him
add(P(8,2).s-.12,MICH-.12,'room',(s,t,u)=>{s.tick(t);const L=s.L;L.g.position.set(-.9,-.48,-1.1);L.g.rotation.y=0;L.pray(t);L.mitre.visible=false;const k=ss(CAME,CAME+1.3,t);L.hd.rotation.x=lerp(.35,-.1,k);L.face(t,{open:lerp(.15,1,k),awe:k,ly:lerp(-.5,.4,k),lx:.4*k});s.wg.material.opacity=.25+.75*k;s.rays.set(1.2*k,t);s.cd.l.userData.i=lerp(5,2,k);
 look([lerp(-2.3,-2.0,u),lerp(1.8,1.6,u),lerp(1.8,1.3,u)],[-.4,1.2,-1.8],40)});
// 9 I am Michael the Archangel
const mich=(s,t,k=1)=>{const m=s.Mi;m.g.visible=true;m.g.position.set(.7,.05,-1.25);m.g.rotation.y=-.55;m.open(k,t);m.ml.intensity=2.2;m.aura.material.opacity=.28;m.halo.material.opacity=.6;m.cape.set(t,.15);s.wg.material.opacity=.8;s.rays.set(.6,t);s.cd.l.userData.i=1.5};
add(MICH-.12,P(9,1).s-.12,'room',(s,t,u)=>{s.tick(t);const k=E3(ss(MICH-.1,MICH+1.2,t));mich(s,t,k);const m=s.Mi;m.arms([-.32,.95,.15],[.32,1.0,.2]);m.sword.rotation.z=.15;m.face(t,{open:.9,mouth:talk(t,MICH,P(9,0).e,.15),ly:-.15,lx:-.3});
 const L=s.L;L.g.position.set(-.9,-.48,-.4);L.g.rotation.y=PI*.72;L.pray(t);L.mitre.visible=false;L.face(t,{open:1,awe:1,ly:.4});look([lerp(-1.6,-1.3,u),lerp(1.3,1.4,u),lerp(2.9,2.6,u)],[.5,1.9,-1.3],42)});
// I stand before God
add(P(9,1).s-.12,MINE-.12,'room',(s,t,u)=>{s.tick(t);mich(s,t,1);const m=s.Mi;m.arms([-.32,.95,.15],[.5,1.88,.3]);m.face(t,{open:.9,mouth:talk(t,P(9,1).s,P(9,1).e,.15),ly:.5,lx:-.1});s.rays.set(.8,t);
 look([1.4,lerp(.8,.9,u),lerp(1.0,.8,u)],[.65,2.3,-1.25],lerp(44,40,u))});
// that cave is mine
add(MINE-.12,GUARD-.12,'mount:night',(s,t,u)=>{s.tick(t);const m=s.Mi;at(s,m,0,-7.7,0,0);m.g.scale.setScalar(1.2);m.open(1,t);m.ml.intensity=2.5;m.ml.distance=14;m.aura.material.opacity=.4;m.halo.material.opacity=.6;m.arms([-.32,.95,.15],[.32,.95,.15]);m.face(t,{open:.9,ly:-.2});s.cave.inner.material.opacity=.6;s.cl.intensity=3;s.rays.set(.9,t);
 look([lerp(1.8,1.3,u),yH(1.5,-1)+lerp(1.2,1.6,u),lerp(-.6,-1.6,u)],[0,yH(0,-7.8)+1.7,-7.8],40)});
// I have chosen it, and I will guard it
add(GUARD-.12,st(10),'room',(s,t,u)=>{s.tick(t);mich(s,t,1);const m=s.Mi,k=ss(P(9,3).s+.8,P(9,3).s+1.5,t);m.arms([-lerp(.3,.48,k),lerp(1.3,1.92,k),lerp(.45,.3,k)],[.32,.95,.2]);m.sword.rotation.z=0;m.sg.material.opacity=.6+.4*k;m.face(t,{open:.95,stern:.4,mouth:talk(t,P(9,3).s,P(9,3).e,.15),lx:-.4});
 look([.4,1.7,lerp(2.4,2.1,u)],[.6,2.1,-1.25],40)});
// 10 the bishop climbs with his people, carrying candles
const proc=(s,t,z0,u)=>{const z=lerp(z0,z0-1.6,u);const L=s.L;at(s,L,.1,z,PI,walk(L,t,3.6,.12));L.step(t,3.6,.14);L.crozier.visible=true;L.arms([-.3,.85,.15],[.3,1.15,.35]);L.cape.set(t,.08);L.face(t,{open:.8,ly:.3});
 s.folk.forEach((p,i)=>{const zz=z+1.3+i*.95,x=(i%2?.55:-.55)+.15*Math.sin(i);at(s,p,x,zz,PI,walk(p,t+i,3.6,.12));p.step(t+i,3.6,.12);p.arms([-.3,.85,.12],[.12,1.15,.35]);p.face(t,{open:.7,ly:.3})});return z};
add(st(10),P(10,1).s-.12,'mount:dusk',(s,t,u)=>{s.tick(t);const z=proc(s,t,1.0,u);s.cave.inner.material.opacity=.15;look([lerp(2.4,2.0,u),yH(0,z-4)+lerp(2.4,2.2,u),z-4.5],[0,yH(0,z)+1.0,z+1.8],44)});
add(P(10,1).s-.12,st(11),'mount:dusk',(s,t,u)=>{s.tick(t);const z=proc(s,t,-.8,u);const[q,h]=front(s.L,lerp(1.5,1.35,u),-.45,.05);look(q,[h[0],h[1]-.2,h[2]],38)});
// 11 deep inside, in the dark
const caveIn=(s,t,z,lit)=>{const L=s.L;L.g.visible=true;L.g.position.set(-.35,0,z);L.g.rotation.y=PI;L.crozier.visible=true;L.arms([-.3,.85,.15],[.3,1.15,.35]);L.cape.set(t,.05);s.folk.forEach((p,i)=>{p.g.visible=true;p.g.position.set([.6,-1.2,1.1,-.4,.3][i],0,z+1.0+[0,.4,1.2,1.5,2.1][i]);p.g.rotation.y=PI+[.2,-.2,.4,-.1,0][i];p.arms([-.3,.85,.12],[.1,1.2,.38]);p.face(t,{open:.95,awe:lit,ly:.25})})};
add(st(11),ALTAR-.12,'cave:find',(s,t,u)=>{s.tick(t);caveIn(s,t,lerp(1.2,-.4,u),0);s.L.face(t,{open:.85,ly:.2});s.L.g.position.y=Math.abs(Math.sin(t*3.6))*.02;look([lerp(.9,.6,u),1.9,lerp(4.8,3.6,u)],[-.1,1.5,-2.5],46)});
// an altar was already standing
add(ALTAR-.12,CLOTH-.12,'cave:find',(s,t,u)=>{s.tick(t);const k=ss(ALTAR,ALTAR+1.2,t);caveIn(s,t,-.4,k);s.L.face(t,{open:1,awe:k,ly:.1});s.glo.material.opacity=.4*k;s.gl.intensity=2.6*k;s.rays.set(.45*k,t);
 look([lerp(1.8,1.5,u),1.6,lerp(.8,.3,u)],[-.1,1.0,-4.2],40)});
// covered with a red cloth
add(CLOTH-.12,P(11,3).s-.12,'cave:find',(s,t,u)=>{s.tick(t);s.glo.material.opacity=.4;s.gl.intensity=2.6;s.rays.set(.4,t);look([lerp(.5,.2,u),lerp(1.45,1.35,u),lerp(-2.0,-2.4,u)],[0,.85,-4.2],38)});
// and in the rock, the print of a foot
add(P(11,3).s-.12,st(12),'cave:find',(s,t,u)=>{s.tick(t);s.glo.material.opacity=.35;s.gl.intensity=2.4;s.fpg.material.opacity=.8*ss(FOOTP-.3,FOOTP+.6,t);look([lerp(1.25,1.15,u),lerp(1.3,.95,u),lerp(-1.9,-2.25,u)],[1.05,0,-3.3],36)});
// 12 Michael had told him: I have blessed it myself
add(st(12),st(13),'cave:find',(s,t,u)=>{s.tick(t);const L=s.L;L.g.visible=true;L.g.position.set(-.1,-.48,-2.7);L.g.rotation.y=PI;L.pray(t);L.cape.set(t,0);L.face(t,{open:.3,ly:-.2});s.folk.forEach((p,i)=>{p.g.visible=i<3;p.g.position.set([-1.2,.9,-.4][i],-.48,-1.6+[0,.2,.8][i]);p.g.rotation.y=PI;p.arms([-.05,1.3,.3],[.05,1.3,.3]);p.cd.position.set(0,1.4,.33)});
 const k=ss(MYSELF-.4,MYSELF+.6,t);s.glo.material.opacity=.35+.25*k;s.gl.intensity=2.4+1.6*k;s.rays.set(.4+.35*k,t);look([lerp(.4,.2,u),lerp(1.4,1.6,u),lerp(1.0,.4,u)],[0,1.3,-4],lerp(42,38,u))});
// 13 the book
add(st(13),st(14),'book',(s,t,u)=>{s.tick(t);look([lerp(-.4,.15,u),lerp(3.6,3.0,u),lerp(1.6,2.0,u)],[lerp(-.5,.3,u),0,lerp(-.4,.25,u)],40)});
// 14 pilgrims, and the church today
add(st(14),P(14,2).s-.12,'mount:today',(s,t,u)=>{s.tick(t);s.folk.forEach((p,i)=>{const z=-1.2+i*1.1-u*1.4,x=[.4,-.5,.7,-.3,.2,-.7,.5][i];at(s,p,x,z,PI,walk(p,t+i,4,.15));p.step(t+i,4,.14);p.cd.visible=false;p.face(t,{open:.85,ly:.3})});
 look([lerp(2.0,1.6,u),yH(0,4)+lerp(1.6,2.0,u),lerp(4.6,4.0,u)],[0,yH(0,-6)+2.6,-7],42)});
add(P(14,2).s-.12,st(15),'mount:today',(s,t,u)=>{s.tick(t);look([lerp(-.6,-.3,u),yH(-.5,-2.5)+lerp(1.3,1.1,u),lerp(-2.2,-2.8,u)],[2.2,yH(0,-8)+lerp(4.6,5.4,u),-8.4],50)});
// 15 the only church that no bishop ever blessed
add(st(15),LAST-.12,'cave:today',(s,t,u)=>{s.tick(t);s.glo.material.opacity=.35;s.gl.intensity=2;s.rays.set(.5,t);look([lerp(.3,.1,u),1.6,lerp(1.2,-.4,u)],[0,1.2,-4.2],40)});
// 16 because an angel got there first
add(LAST-.12,vo.total,'mount:eve',(s,t,u)=>{s.tick(t);const m=s.Mi;at(s,m,0,-7.75,0,0);m.g.scale.setScalar(1.2);m.open(1,t);m.ml.intensity=1.8;m.aura.material.opacity=.3;m.halo.material.opacity=.6;m.arms([-.34,1.0,.2],[.34,1.0,.2]);m.sword.visible=false;m.face(t,{open:.8,smile:.5,ly:-.3});s.cave.inner.material.opacity=.35;s.cl.intensity=1.5;s.rays.set(.4,t);
 const e=E3(u);look([lerp(.8,.4,e),yH(0,-3)+lerp(1.4,4.0,e),lerp(-3.0,.8,e)],[0,yH(0,-7.8)+lerp(1.8,1.5,e),-7.8],lerp(40,48,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(ARROW|SHOT|FURIOUS|DARK|BOW|BACK|FOOT|STRUCK|RED|AROUND)$/,GOLD=/^(MICHAEL|ARCHANGEL|GOD|MINE|CHOSEN|GUARD|ANGEL|FIRST|CAVE|ALTAR|ALREADY|BLESSED|BLESS|CHURCH|KNEELING|BULL|LAWRENCE|BISHOP|CANDLES|PILGRIMS|LEGEND|MYSELF|GARGANO|GARGANUS|SIPONTO|490)$/;

const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,8,14,.2)');g.addColorStop(1,'rgba(6,8,14,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[HOOK,DRAW,SHOT,STOP,TURN,BACK,FOOT,FOUND,KNEEL,THIRD,CAME,MICH,MINE,GUARD,ALTAR,CLOTH,FOOTP,MYSELF,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'mount:eve':1.0,'mount:dusk':1.25,'mount:night':1.3,'mount:today':.95,town:1.3,room:1.12,'cave:find':1.05,'cave:today':1.15,book:1.1};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.26;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[TURN+.3,.12],[BACK+1.12,.5],[MICH+.3,.3],[ALTAR+.2,.18],[MYSELF,.15]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,225,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE ANGEL',-230,92,'#fff','rgba(255,255,255,.5)','10px');ln('OF THE CAVE',-105,128,'#ffc93a','rgba(255,200,80,.8)','6px');ln('SAINT MICHAEL · MONTE GARGANO',15,44,'#fff','rgba(255,255,255,.5)','2px');ln('APULIA, ITALY · AROUND 490',100,40,'#f0e8e0','rgba(0,0,0,.6)','6px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,0).e+1.0,P(16,0).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
