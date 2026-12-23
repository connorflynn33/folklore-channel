// Saint Jerome and the Lion (Bethlehem, late 4th century; the Golden Legend): lit 3D cartoon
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
const E3=x=>x*x*(3-2*x);
// a prop that follows a hand without turning with the forearm
const hold=(p,o,h,off=[0,0,0])=>{p.g.add(o);const a=p.arms;p.arms=(r,l)=>{a(r,l);o.position.copy(h.position).add(V(...off))};p.arms([-.32,.8,.1],[.32,.8,.1])};
// ======== textures
const limeT=(rx=3,ry=3)=>tex(512,512,(x,w,h)=>{x.fillStyle='#d8cdb4';x.fillRect(0,0,w,h);for(let i=0;i<700;i++){x.fillStyle=['rgba(120,100,70,.12)','rgba(255,250,235,.25)','rgba(90,80,60,.1)'][i%3];x.beginPath();x.ellipse(rnd(i)*w,rnd(i+.3)*h,4+rnd(i+.5)*40,2+rnd(i+.7)*12,rnd(i+.9)*3,0,7);x.fill()}x.strokeStyle='rgba(70,55,40,.35)';x.lineWidth=2;for(let i=0;i<40;i++){x.beginPath();let a=rnd(i+.11)*w,b=rnd(i+.22)*h;x.moveTo(a,b);for(let k=0;k<6;k++){a+=(rnd(i*7+k)-.5)*50;b+=rnd(i*5+k)*30;x.lineTo(a,b)}x.stroke()}},rx,ry);
const grassT=tex(256,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=rnd(i)>.5?'rgba(50,50,20,.18)':'rgba(255,255,240,.35)';x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2,2+rnd(i+.3)*6)}},50,50);
function olive(sd,sc=1){const g=G(),tm=M({color:'#6a5440',roughness:1}),lm=M({color:['#7a8a56','#6a7c4c','#8a9662'][(sd*3|0)%3],roughness:.95,flatShading:true});const a=rnd(sd)*6;
 g.add(cyl(.09,.16,.8,tm,[0,.4,0],[.15*Math.sin(a),0,.2*Math.cos(a)]),cyl(.06,.09,.6,tm,[.12*Math.sin(a),.9,.1],[-.3,0,.4]),cyl(.05,.08,.55,tm,[-.12,.88,-.05],[.3,0,-.5]));
 for(let i=0;i<6;i++){const q=rnd(sd+i*.37)*6;g.add(mesh(new T.IcosahedronGeometry(.42+rnd(sd+i)*.2,1),lm,[Math.cos(q)*.42,1.25+rnd(sd+i*.5)*.35,Math.sin(q)*.38],[0,q,0],[1.1,.7,1]))}g.scale.setScalar(sc);return g}
// ======== people
function jerome(){const p=person({robe:'#8a6a48',skin:'#e2ac8a',hair:'#ece6dc',bald:1,beard:3,beardC:'#f0ebe4',brow:'#e4ded4',iris:'#4a3a2a',seed:.4,nose:'#d08a70',wide:.95,belt:'#4a3020',bh:.03});
 cloak(p,'#a8302a',{border:'#e8c060',w:1.02});feetOf(p,'#6a4a2a','#e2ac8a');p.re=()=>reset(p);return p}
function monk(i){const p=person({robe:['#6a5a4a','#8a8072','#4e4034'][i],skin:['#e8b894','#c88a64','#dca07a'][i],hair:['#3a2618','#1a1410','#7a5a3a'][i],beard:[1,0,2][i],beardC:['#3a2618','#1a1410','#7a5a3a'][i],seed:.2+i*.3,iris:'#3a2a1a',nose:['#d08868','#a86a4a','#c88060'][i],wide:[1.08,.9,1.16][i],belt:'#2a1e14',bald:i==2?1:0});
 feetOf(p,'#5a3a22',['#e8b894','#c88a64','#dca07a'][i]);
 // a hood lying on the shoulders
 p.g.add(mesh(new T.TorusGeometry(.2,.07,10,28),M({map:TX.cloth(['#5a4a3c','#7a7064','#3e3228'][i],3,1)}),[0,1.5,-.04],[PI/2+.15,0,0],[1.1,1,1.2]));p.re=()=>reset(p);return p}
const stripes=(a,b,n=6,o=0)=>TX.cloth(a,6,6,(x,w,h)=>{x.fillStyle=b;for(let i=0;i<n;i++)x.fillRect(i*w/n+o,0,w/n*.28,h)});
function merchant(i){const sk=['#c8946a','#b07a52'][i];const p=person({robe:['#c87a2a','#2a5a8a'][i],robeMap:stripes(['#c87a2a','#2a5a8a'][i],['#6a2a1a','#e8d8b0'][i]),skin:sk,hair:'#1a1410',beard:[1,3][i],beardC:'#1a1410',seed:.6+i*.2,iris:'#2a1a10',nose:['#a8704a','#9a6040'][i],wide:[1.12,1][i],belt:['#e8c060','#a8302a'][i]});
 const tm=M({map:TX.cloth(['#f0e8d8','#e8c060'][i],3,3)});p.hd.add(mesh(new T.TorusGeometry(.2,.085,10,26),tm,[0,.13,-.01],[PI/2+.18,0,0],[1.12,1.12,1.4]),sph(.215,tm,[0,.18,-.02],[1,.62,1]));
 feetOf(p,'#3a2a1a',sk);p.re=()=>reset(p);return p}
// ======== animals
const eyeBall=(par,pos,r,iris,ry)=>{const e=G(sph(r,M({color:'#fbf8ee',roughness:.35}),[0,0,0],[1,1.1,.6]),mesh(new T.CircleGeometry(r*.56,22),new T.MeshBasicMaterial({color:iris}),[0,0,r*.6],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(r*.28,18),new T.MeshBasicMaterial({color:'#100806'}),[0,0,r*.61],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(r*.15,10),new T.MeshBasicMaterial({color:'#fff'}),[r*.2,r*.22,r*.62],[0,0,0],1,{c:0}));e.position.set(...pos);e.rotation.y=ry;par.add(e);return e};
function legSet(b,c,spec,r0,r1,l1,l2,foot){return spec.map(([x,z])=>{const f=foot();return{l:limb(b,c,r0,r1,l1,l2,f),x,z,f}})}
function lion(){const g=G(),b=G();g.add(b);const fur=TX.cloth('#ffffff',3,3);const c=M({color:'#dca658',map:fur,roughness:.85}),cr=M({color:'#f4e2bc',roughness:.9}),mn=M({color:'#9a4c1c',roughness:1}),mn2=M({color:'#c0682a',roughness:1}),dk=M({color:'#3a2018'});
 b.add(sph(.42,c,[0,.98,-.05],[.92,.86,1.65]),sph(.4,c,[0,1.0,.42],[1,1,1]),sph(.37,c,[0,1.0,-.55],[.98,.92,.95]),sph(.3,cr,[0,.82,.25],[.85,.55,1.2]));
 const nk=G();nk.position.set(0,1.22,.72);b.add(nk);
 nk.add(sph(.4,mn,[0,0,-.2],[1.05,1.1,.9]),sph(.3,mn2,[0,-.32,-.02],[1,1.1,.85]));
 for(let i=0;i<30;i++){const a=i/30*PI*2,ring=i%2,r=.34+ring*.09;nk.add(sph(.14-ring*.02,ring?mn:mn2,[Math.cos(a)*r,Math.sin(a)*r*1.05+.02,-.03-ring*.1],[1,1,.8]))}
 const hd=G();hd.position.set(0,0,.14);nk.add(hd);
 hd.add(sph(.28,c,[0,0,0],[1,.95,.95]),sph(.1,cr,[-.075,-.11,.22],[1,.85,.9]),sph(.1,cr,[.075,-.11,.22],[1,.85,.9]),sph(.056,M({color:'#5a2e26',roughness:.5}),[0,-.03,.29],[1.3,.8,.8]),box(.012,.06,.01,dk,[0,-.1,.3]));
 for(const s of[-1,1])hd.add(sph(.085,c,[s*.2,.22,-.04],[1,1,.45]),sph(.05,dk,[s*.2,.22,-.005],[1,1,.3]));
 const ey=[-1,1].map(s=>eyeBall(hd,[s*.1,.07,.2],.062,'#c8901a',s*.25));
 const bw=[-1,1].map(s=>{const q=box(.11,.022,.03,M({color:'#8a5420'}),[s*.1,.15,.235]);hd.add(q);return q});
 const jw=G(sph(.09,cr,[0,-.02,.08],[1.15,.5,1]));jw.position.set(0,-.17,.12);hd.add(jw);
 const mo=G(mesh(new T.CircleGeometry(.09,24),new T.MeshBasicMaterial({color:'#5a1414'}),[0,0,0],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.05,16),new T.MeshBasicMaterial({color:'#b84a4a'}),[0,-.04,.001],[0,0,0],[1.2,.6,1],{c:0}));
 for(const s of[-1,1])mo.add(mesh(new T.ConeGeometry(.014,.05,8),new T.MeshBasicMaterial({color:'#fffaf0'}),[s*.05,.06,.003],[0,0,PI]),mesh(new T.ConeGeometry(.014,.05,8),new T.MeshBasicMaterial({color:'#fffaf0'}),[s*.05,-.06,.003]));
 mo.position.set(0,-.2,.29);hd.add(mo);
 // tail: a chain that swings, with a dark tuft
 const tl=G();tl.position.set(0,1.12,-.9);b.add(tl);let q=tl;const segs=[];for(let i=0;i<4;i++){const s=G(cyl(.035-.004*i,.04-.004*i,.26,c,[0,-.13,0]));s.position.y=i?-.26:0;q.add(s);segs.push(s);q=s}q.add(sph(.075,mn,[0,-.3,0],[.8,1.3,.8]));
 const foot=()=>G(sph(.1,c,[0,.0,.04],[1.05,.62,1.25]));
 const L=legSet(b,c,[[-.2,.5],[.2,.5],[-.22,-.55],[.22,-.55]],.13,.085,.46,.46,foot);
 const thorn=mesh(new T.ConeGeometry(.024,.2,8),M({color:'#4a2a12'}),[.02,.1,.06],[.35,0,-.3]);L[0].f.add(thorn);
 const o={g,b,hd,nk,tl,L,c,thorn,paw:null,pose(t,{walk=0,sp=6,limp=0,lie=0,sleep=0,lift=0,roar=0,bow=0,sad=0,look=0,ly=0,lx=0,happy=0,alarm=0,load=0}={}){
  const dy=-.56*Math.max(lie,sleep)-.2*bow;b.position.y=dy+walk*.025*Math.abs(Math.sin(t*sp))*(1+limp);b.rotation.x=bow*.22-lie*.03;b.rotation.z=limp*walk*.03*Math.sin(t*sp);
  const lieK=Math.max(lie,sleep);
  L.forEach((l,i)=>{const fr=i<2,ph=t*sp+[0,PI,PI*.97,.1][i];let fx=walk*.24*Math.cos(ph),fy=walk*Math.max(0,Math.sin(ph))*.16;if(i==0&&limp){fy=fy*.4+.12*limp*walk;fx*=.6}
   let tgt=V(l.x,.07+fy-dy,l.z+fx),bend=V(0,0,fr?1:-1);
   if(lieK>0){const kp=fr?V(l.x*1.1,.08-dy,l.z+.55):V(l.x*1.25,.1-dy,l.z+.42);tgt.lerp(kp,lieK);bend.lerp(fr?V(0,.6,-1):V(0,.3,1),lieK).normalize()}
   if(bow>0&&fr){tgt.lerp(V(l.x*1.05,.08-dy,l.z+.5),bow);bend.lerp(V(0,.5,-1),bow).normalize()}
   if(i==0&&lift>0){tgt.lerp(V(l.x-.02,.82-dy,l.z+.68),lift);bend.lerp(V(0,-1,.2),lift).normalize()}
   l.l.set(V(l.x,.96,l.z),tgt,bend)});
  nk.rotation.x=-.28*roar-.12*alarm+.45*sleep+.5*bow+.35*sad+lie*.1-ly*.3+.04*Math.sin(t*1.1);nk.rotation.y=look+.04*Math.sin(t*.6);nk.position.z=.72+.08*roar;nk.position.y=1.22-.12*sleep;
  hd.rotation.z=.06*sleep+.04*happy*Math.sin(t*2);
  jw.rotation.x=roar*.7;mo.visible=roar>.05;mo.scale.set(1,clamp(roar*1.3,.01,1.2),1);
  const bl=((t*.29+.3)%1)<.035?.1:1;ey.forEach(e=>{e.scale.y=sleep>.5?.08:Math.min(bl,lerp(1,.78,sad),lerp(1,.5,happy))*(1+.15*alarm)+.25*roar;e.scale.x=1+.12*alarm;e.children.slice(1).forEach(k=>{k.position.x=lx*.02;k.position.y=ly*.02})});
  bw.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(.15*sad+.35*alarm-.35*roar);w.position.y=.15+.03*alarm+.02*sad});
  segs.forEach((s,i)=>{s.rotation.x=(i?-.25:-.9)+(i?.12:0)*Math.sin(t*2.2-i)+(happy*.2*Math.sin(t*5-i));s.rotation.z=(.08+.15*happy+.25*alarm)*Math.sin(t*(1.7+happy*3)-i*.7)});segs[0].rotation.x+=-.6*roar-.4*alarm+.5*sad;
  }};
 ink(g);
o.footR=L[0].f;o.pose(0);return o}
function donkey(){const g=G(),b=G();g.add(b);const c=M({color:'#8e8a86',map:TX.cloth('#ffffff',3,3),roughness:.85}),cr=M({color:'#ece4d8'}),dk=M({color:'#3a3230'});
 b.add(sph(.36,c,[0,.82,0],[.85,.8,1.55]),sph(.3,c,[0,.86,.4],[.95,.95,1]),sph(.32,c,[0,.84,-.42],[.95,.9,.95]),sph(.25,cr,[0,.68,.05],[.85,.5,1.3]),box(.06,.03,1.05,dk,[0,1.11,0]),box(.56,.03,.07,dk,[0,1.1,.32],[0,0,0]));
 const nk=G();nk.position.set(0,1.0,.58);b.add(nk);nk.add(cyl(.11,.15,.55,c,[0,.18,.1],[.6,0,0]),box(.05,.5,.1,dk,[0,.24,-.0],[.6,0,0]));
 const hd=G();hd.position.set(0,.42,.3);nk.add(hd);
 hd.add(sph(.17,c,[0,0,0],[.88,.86,1.1]),sph(.14,cr,[0,-.09,.19],[.95,.8,1.05]),...[-1,1].map(s=>sph(.022,dk,[s*.05,-.08,.33])),mesh(new T.TorusGeometry(.13,.012,6,20),dk,[0,-.08,.17],[PI/2,0,0],[1.02,.98,1]));
 for(const s of[-1,1]){hd.add(mesh(new T.ConeGeometry(.055,.36,10),c,[s*.08,.27,-.06],[-.25,0,-s*.28]),mesh(new T.ConeGeometry(.025,.1,8),dk,[s*.125,.43,-.1],[-.25,0,-s*.28]))}
 const ey=[-1,1].map(s=>eyeBall(hd,[s*.12,.05,.08],.045,'#2a1a10',s*.6));
 const tl=G(cyl(.02,.025,.5,c,[0,-.25,0]),sph(.05,dk,[0,-.52,0],[.8,1.4,.8]));tl.position.set(0,1.0,-.78);tl.rotation.x=.3;b.add(tl);
 const L=legSet(b,c,[[.15,.42],[-.15,.42],[.15,-.45],[-.15,-.45]],.09,.05,.38,.38,()=>G(cyl(.05,.06,.08,dk,[0,.02,0])));
 const wood=bundle(7,.9);wood.position.set(0,1.12,-.05);b.add(wood);
 const o={g,b,hd,nk,wood,pose(t,{walk=0,sp=7,graze=0,look=0,lift=0,trot=0,load=0}={}){b.position.y=walk*.02*Math.abs(Math.sin(t*sp));wood.visible=load>.5;
  L.forEach((l,i)=>{const fr=i<2,ph=t*sp+[0,PI,PI*.97,.1][i],fx=walk*.2*Math.cos(ph),fy=walk*Math.max(0,Math.sin(ph))*.13;l.l.set(V(l.x,.8,l.z),V(l.x,.06+fy,l.z+fx),V(0,0,fr?1:-1))});
  nk.rotation.x=graze*1.1-lift*.3+.04*Math.sin(t*1.3);nk.rotation.y=look;tl.rotation.z=.15*Math.sin(t*2.6);const bl=((t*.33+.6)%1)<.04?.1:1;ey.forEach(e=>e.scale.y=bl)}};ink(g);o.pose(0);return o}
function camel(i){const g=G(),b=G();g.add(b);const c=M({color:['#c89a62','#b08050'][i],map:TX.cloth('#ffffff',3,3),roughness:.9}),cr=M({color:'#e4c896'}),dk=M({color:'#4a3220'});
 b.add(sph(.45,c,[0,1.55,0],[.85,.72,1.6]),sph(.35,c,[0,1.95,-.08],[1,.95,1.25]),sph(.33,c,[0,1.55,.58],[.9,.92,1]));
 const rug=M({map:stripes(['#a8302a','#2a4a7a'][i],'#e8c060',5)});b.add(box(.25,.42,.55,rug,[-.45,1.55,-.05]),box(.25,.42,.55,rug,[.45,1.55,-.05]),cyl(.12,.12,.9,M({map:stripes('#e8dcc0','#7a3a2a',4)}),[0,2.28,-.08],[0,0,PI/2]));
 const crv=new T.CatmullRomCurve3([V(0,1.62,.75),V(0,1.48,1.12),V(0,1.72,1.42),V(0,2.12,1.55)]);b.add(mesh(new T.TubeGeometry(crv,20,.12,10),c));
 const hd=G();hd.position.set(0,2.2,1.62);b.add(hd);hd.add(sph(.15,c,[0,0,.04],[.85,.8,1.35]),sph(.11,cr,[0,-.05,.22],[1,.8,1]),...[-1,1].map(s=>sph(.04,c,[s*.09,.12,-.05],[1,1.3,.6])));
 const ey=[-1,1].map(s=>{const e=eyeBall(hd,[s*.1,.04,.08],.04,'#2a1a10',s*.7);e.add(mesh(new T.SphereGeometry(.045,16,8,0,PI*2,0,PI/2),c,[0,0,0],[-.35,0,0]));return e});
 const tl=G(cyl(.025,.03,.5,c,[0,-.25,0]),sph(.05,dk,[0,-.52,0]));tl.position.set(0,1.62,-.8);tl.rotation.x=.3;b.add(tl);
 const L=legSet(b,c,[[.2,.5],[-.2,.5],[.2,-.5],[-.2,-.5]],.12,.06,.72,.72,()=>G(sph(.09,cr,[0,.02,.03],[1,.4,1.3])));
 const o={g,b,hd,pose(t,{walk=0,sp=4.2}={}){b.position.y=walk*.03*Math.abs(Math.sin(t*sp));b.rotation.z=walk*.03*Math.sin(t*sp);hd.position.y=2.2+walk*.04*Math.sin(t*sp*2);hd.rotation.x=.05*Math.sin(t*.9+i);
  L.forEach((l,k)=>{const fr=k<2,ph=t*sp+[0,PI,.1,PI+.1][k],fx=walk*.32*Math.cos(ph),fy=walk*Math.max(0,Math.sin(ph))*.2;l.l.set(V(l.x,1.46,l.z),V(l.x,.04+fy,l.z+fx),V(0,0,fr?1:-1))});tl.rotation.z=.1*Math.sin(t*2)}};ink(g);o.pose(0);return o}
function bundle(n=7,len=1.0){const g=G(),m=M({map:TX.wood('#7a5a38',2)}),bk=M({color:'#5a3a22'});for(let i=0;i<n;i++)g.add(cyl(.045+rnd(i)*.02,.05,len*(.85+rnd(i+.3)*.3),i%2?m:bk,[((i%3)-1)*.1,Math.floor(i/3)*.08,(rnd(i+.6)-.5)*.12],[PI/2,0,(rnd(i)-.5)*.2]));for(const z of[-.3,.3])g.add(mesh(new T.TorusGeometry(.17,.02,6,16),M({color:'#b89a6a'}),[0,.08,z],[0,0,0],[1,.8,1]));ink(g);return g}
function rope(col='#b89a6a'){const n=12,geo=new T.BufferGeometry(),p=new Float32Array(n*3);geo.setAttribute('position',new T.BufferAttribute(p,3));const l=new T.Line(geo,new T.LineBasicMaterial({color:col}));l.frustumCulled=false;l.set=(a,b,sag=.25)=>{for(let i=0;i<n;i++){const u=i/(n-1);p[i*3]=lerp(a.x,b.x,u);p[i*3+1]=lerp(a.y,b.y,u)-sag*4*u*(1-u);p[i*3+2]=lerp(a.z,b.z,u)}geo.attributes.position.needsUpdate=true};return l}
function codex(open=1){const g=G(),cv=M({color:'#6a2a1a'}),pg=M({map:tex(256,160,(x,w,h)=>{x.fillStyle='#efe2c0';x.fillRect(0,0,w,h);x.fillStyle='#a8302a';x.font='bold 22px serif';x.fillText('IN PRINCIPIO',14,30);x.fillStyle='#3a2a1a';for(let r=0;r<8;r++)for(let k=0;k<2;k++){let a=k*w/2+12;while(a<k*w/2+w/2-14){const l=6+rnd(r*31+a)*18;x.fillRect(a,44+r*14,l,3);a+=l+5}}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(w/2-2,0,4,h)})});
 g.add(box(.62,.03,.4,cv,[0,0,0]),mesh(new T.PlaneGeometry(.6,.38),pg,[0,.02,0],[-PI/2,0,0],1,{c:0}));return g}
const lampM=M({color:'#b07a3a',roughness:.5,metalness:.3});
function oilLamp(i=4,shadow=false){const g=G(mesh(new T.SphereGeometry(.07,16,10),lampM,[0,0,0],[0,0,0],[1.4,.55,1]),cyl(.015,.02,.06,lampM,[.09,.01,0],[0,0,-1.1]));const f=mesh(new T.SphereGeometry(.022,12,8),new T.MeshBasicMaterial({color:'#fff0b0'}),[.12,.07,0],[0,0,0],[1,2,1],{c:0});const gl=glow('rgba(255,180,80,1)',.7);gl.position.set(.12,.08,0);const l=new T.PointLight('#ffa858',i,9,1.5);l.position.set(.12,.18,0);l.castShadow=shadow;if(shadow){l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.004;l.shadow.radius=4}g.add(f,gl,l);g.l=l;g.gl=gl;l.userData.i=i;g.tick=t=>{const k=1+.1*Math.sin(t*11+i)+.06*Math.sin(t*23.7);f.scale.set(1,2*k,1);l.intensity=l.userData.i*k};return g}
// ======== sets
const SKY={eve:{top:'#141e4a',mid:'#5a4a7c',bot:'#f08a52',cd:'#3a3a64',cl:'#b07a8a',sun:'#ffa060',sd:[-.2,.05,-1],cov:.4,brk:.7,speed:.3},
 dusk:{top:'#10184a',mid:'#4a3a78',bot:'#e07a5a',cd:'#2e2e5a',cl:'#9a6a8a',sun:'#ff9060',sd:[.15,.03,-1],cov:.35,brk:.6,speed:.3},
 day:{top:'#3a7ad0',mid:'#9ac8ee',bot:'#f6ecd2',cd:'#e6ddd2',cl:'#ffffff',sun:'#fff2c8',sd:[.3,.8,-.5],cov:.22,brk:.6,speed:.4},
 gold:{top:'#3a64b0',mid:'#e0b090',bot:'#ffd890',cd:'#e8b090',cl:'#fff0d0',sun:'#ffc060',sd:[.6,.15,-.8],cov:.35,brk:.9,speed:.4},
 night:{top:'#020616',mid:'#0a1434',bot:'#1c2a5a',cd:'#0c1430',cl:'#2a3a6a',sun:'#c8d8ff',sd:[.2,.5,-1],cov:.15,brk:.3,speed:.2}};
function stars(s,n=600){const st_=points(n,'#fff',.55);for(let i=0;i<n;i++){const a=rnd(i)*PI*2,b=.12+rnd(i+.5)*1.3;st_.p.set([Math.cos(a)*Math.cos(b)*140,Math.sin(b)*140,Math.sin(a)*Math.cos(b)*140],i*3)}st_.material.fog=false;s.add(st_);return st_}
// the Star over Bethlehem: a bright point with long soft rays
function bigStar(){const g=G(),c=glow('rgba(255,250,235,1)',9),c2=glow('rgba(200,220,255,1)',26);const rt=tex(256,256,(x,w,h)=>{x.translate(w/2,h/2);for(const[a,l,wd]of[[0,128,5],[PI/2,128,5],[PI/4,70,3],[-PI/4,70,3]]){x.save();x.rotate(a);const q=x.createLinearGradient(-l,0,l,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(-l,-wd/2,l*2,wd);x.restore()}});const r=new T.Sprite(new T.SpriteMaterial({map:rt,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));r.scale.setScalar(30);g.add(c2,c,r);g.set=(o,t)=>{c.material.opacity=o;c2.material.opacity=o*.35;r.material.opacity=o*(.85+.15*Math.sin(t*1.7));r.material.rotation=.03*Math.sin(t*.3)};return g}
function house(w,h,d,i,lit){const g=G(),wm=M({map:limeT(1,1),color:['#fff6e8','#f0e4cc','#f8ecd8','#e8d8bc'][i%4]});g.add(box(w,h,d,wm,[0,h/2,0]),box(w+.1,.1,d+.1,M({color:'#d8c8a8'}),[0,h+.05,0]));
 const wl=new T.MeshBasicMaterial({color:lit?'#ffb850':'#2a2018'});for(let k=0;k<1+(i%2);k++)g.add(mesh(new T.PlaneGeometry(.22,.32),wl,[(k-(i%2)*.5)*.5,h*.6,d/2+.01],[0,0,0],1,{c:0}));if(i%3==0)g.add(mesh(new T.PlaneGeometry(.35,.6),new T.MeshBasicMaterial({color:'#2a1a10'}),[w*.25,.3,d/2+.01],[0,0,0],1,{c:0}));return g}
function basilica(lit){const g=G(),st=M({map:limeT(2,1),color:'#f4e8d0'}),rf=M({color:'#a86a4a'}),wl=new T.MeshBasicMaterial({color:lit?'#ffc860':'#3a2a1a'});
 g.add(box(4,2.6,7,st,[0,1.3,0]),box(2.4,3.6,7,st,[0,1.8,0]),mesh(new T.CylinderGeometry(.01,1.7,1.1,4,1),rf,[0,4.15,0],[0,PI/4,0],[1,1,2.9]),cyl(1.8,1.8,3,st,[0,1.5,-3.8],[0,0,0],{n:8}),mesh(new T.ConeGeometry(2.1,1.4,8),rf,[0,3.7,-3.8]));
 for(let k=0;k<5;k++)for(const s of[-1,1])g.add(mesh(new T.PlaneGeometry(.25,.6),wl,[s*1.21,2.8,-2.6+k*1.3],[0,s*PI/2,0],1,{c:0}));g.add(mesh(new T.PlaneGeometry(.8,1.4),new T.MeshBasicMaterial({color:'#2a1a10'}),[0,.7,3.51],[0,0,0],1,{c:0}));ink(g);return g}
// Bethlehem on its ridge, seen far off
function town(lit){const g=G();g.add(mesh(new T.SphereGeometry(1,40,20),M({color:'#8a8a5a',roughness:1}),[0,-6,0],[0,0,0],[26,8.4,12]));
 for(let i=0;i<46;i++){const a=(rnd(i)-.5)*30,z=(rnd(i+.3)-.5)*10,y=8.4*Math.sqrt(Math.max(0,1-(a/26)**2-(z/12)**2))-6;if(y<.3)continue;const h=house(1+rnd(i+.1)*1.4,.9+rnd(i+.4)*1.4,1+rnd(i+.6),i,lit&&rnd(i+.9)>.35);h.position.set(a,y-.1,z);h.rotation.y=(rnd(i+.2)-.5)*.5;g.add(h)}
 const b=basilica(lit);b.position.set(5,2.0,1);b.rotation.y=.3;g.add(b);g.bas=b;return g}
// ---- the monastery courtyard
S.yard=(mode='eve')=>{const s=new T.Scene(),ni=mode=='night',dy=mode=='day';
 s.sky=stormSky(SKY[mode]);s.add(s.sky);s.fog=new T.FogExp2({eve:'#3a3050',day:'#e0d8c8',night:'#0c1430'}[mode],dy?.006:.01);if(!dy)stars(s,ni?700:250);
 const wm=M({map:limeT(4,1)}),wm2=M({map:limeT(1,4)}),cp=M({color:'#d8ccb0'}),wd=M({map:TX.wood('#6a4428',4,1,1)});
 s.add(mesh(new T.PlaneGeometry(40,40),M({map:cobT('#c8b898','#6a5a48',16,16)}),[0,0,0],[-PI/2,0,0],1,{c:0}));
 // back wall with the gate
 s.add(box(8,2.8,.5,wm,[-5,1.4,-5]),box(8,2.8,.5,wm,[5,1.4,-5]),box(2.1,.55,.5,wm,[0,2.52,-5]),box(18,.16,.66,cp,[0,2.86,-5]));
 const ga=new T.Shape();ga.moveTo(-1.25,0);ga.lineTo(-1.25,2.0);ga.absarc(0,2.0,1.25,PI,0,true);ga.lineTo(1.25,0);ga.lineTo(1.05,0);ga.lineTo(1.05,2.0);ga.absarc(0,2.0,1.05,0,PI,false);ga.lineTo(-1.05,0);ga.closePath();s.add(mesh(new T.ExtrudeGeometry(ga,{depth:.6,bevelEnabled:false}),wm2,[0,0,-5.3]));
 s.doors=[-1,1].map(k=>{const d=G(box(1.0,2.0,.08,wd,[-k*.5,1.0,0]),box(.9,.06,.1,M({color:'#2a1a10'}),[-k*.5,.5,.05]),box(.9,.06,.1,M({color:'#2a1a10'}),[-k*.5,1.5,.05]));d.position.set(k*1.03,0,-4.72);d.rotation.y=k*1.25;s.add(d);return d});
 // cloister on the left
 s.add(box(.5,3.6,12,wm2,[-6.4,1.8,0]),box(1.9,.2,12,M({map:TX.wood('#7a5030',8,1,4)}),[-5.5,2.55,0]));for(let k=0;k<7;k++){const z=-4.2+k*1.5;s.add(cyl(.12,.14,2.35,cp,[-4.6,1.17,z]),box(.32,.14,.32,cp,[-4.6,2.4,z]));if(k<6)s.add(mesh(new T.TorusGeometry(.62,.1,8,18,PI),cp,[-4.6,2.0,z+.75],[0,PI/2,0],[1,.55,1]))}
 // Jerome's house on the right
 s.add(box(3,3.4,10,wm,[6.4,1.7,-.5]),box(3.3,.18,10.3,cp,[6.4,3.45,-.5]),mesh(new T.PlaneGeometry(1.0,1.9),new T.MeshBasicMaterial({color:'#1a1008'}),[4.89,.95,-1],[0,-PI/2,0],1,{c:0}),box(.12,2.1,1.3,wd,[4.86,1.05,-1]));
 s.win=mesh(new T.PlaneGeometry(.5,.7),new T.MeshBasicMaterial({color:dy?'#3a2a1a':'#ffb850'}),[4.89,1.9,1.6],[0,-PI/2,0],1,{c:0});s.add(s.win);
 // beyond the wall: hills and the town on its ridge, the basilica over the cave of the Nativity
 s.add(mesh(new T.SphereGeometry(1,40,16),M({color:dy?'#9a9a62':'#4a4a48',roughness:1}),[-10,-3,-26],[0,0,0],[30,6,10]));
 const tw=town(!dy);tw.position.set(4,-1.5,-36);tw.scale.setScalar(.9);s.add(tw);s.bas=tw.bas;
 for(let i=0;i<10;i++){const o=olive(i+5.5,1+rnd(i)*.5);o.position.set(-12+i*2.6+rnd(i)*1.2,0,-7-rnd(i+.4)*4);s.add(o)}
 // courtyard things
 const ol=olive(2.2,1.45);ol.position.set(3.4,0,-3.2);s.add(ol);
 const well=G(cyl(.55,.6,.7,M({map:stoneT('#b8a88a',3,1)}),[0,.35,0],[0,0,0],{n:20}),cyl(.42,.42,.02,new T.MeshBasicMaterial({color:'#0a0806'}),[0,.71,0]),box(.08,1.3,.08,wd,[-.55,.95,0]),box(.08,1.3,.08,wd,[.55,.95,0]),box(1.3,.08,.08,wd,[0,1.62,0]));s.add(ink(well));well.position.set(-2.8,0,-2.6);
 s.lamp=G(cyl(.03,.05,1.35,M({color:'#3a2a1a',metalness:.4,roughness:.5}),[0,.67,0]),cyl(.18,.12,.05,lampM,[0,1.35,0]));const lp=oilLamp(dy?0:6,!dy);lp.position.set(-.12,1.42,0);s.lamp.add(lp);s.lamp.l=lp;s.lamp.position.set(1.0,0,.9);s.add(s.lamp);
 s.lect=ink(G(cyl(.05,.08,1.05,wd,[0,.52,0]),box(.5,.04,.38,wd,[0,1.1,0],[-.4,0,0])));const cx=codex();cx.position.set(0,1.14,.0);cx.rotation.x=-.4;cx.scale.setScalar(.75);s.lect.add(cx);s.lect.position.set(1.95,0,.2);s.lect.rotation.y=-.9;s.add(s.lect);
 const bench=(x,z,r)=>{const q=ink(G(box(1.4,.08,.36,wd,[0,.42,0]),box(.08,.42,.3,wd,[-.6,.21,0]),box(.08,.42,.3,wd,[.6,.21,0])));q.position.set(x,0,z);q.rotation.y=r;s.add(q)};bench(-.2,1.9,.3);bench(2.6,2.1,-.6);
 s.lant=oilLamp(dy?0:3.5);s.lant.position.set(4.7,2.4,-1);s.add(s.lant);
 s.basin=G(mesh(new T.CylinderGeometry(.28,.2,.16,22,1,true),M({color:'#9a6a40',side:2}),[0,.08,0]),cyl(.26,.26,.01,M({color:'#7aa0c0',roughness:.1,metalness:.3}),[0,.12,0]));ink(s.basin);s.add(s.basin);
 s.table=G(box(2.2,.08,.8,wd,[0,.78,0]),box(.1,.78,.1,wd,[-1,.39,-.3]),box(.1,.78,.1,wd,[1,.39,-.3]),box(.1,.78,.1,wd,[-1,.39,.3]),box(.1,.78,.1,wd,[1,.39,.3]));
 for(let k=0;k<4;k++)s.table.add(sph(.12,M({color:'#c88a40'}),[-.75+k*.5,.86,(k%2-.5)*.25],[1,.55,1]));s.table.add(cyl(.09,.07,.16,M({color:'#a85a3a'}),[.1,.9,.15]),cyl(.09,.07,.16,M({color:'#a85a3a'}),[-.4,.9,-.15]));ink(s.table);s.add(s.table);
 s.thorn=mesh(new T.ConeGeometry(.018,.14,8),M({color:'#5a3a1a'}));s.add(s.thorn);
 s.star=bigStar();s.star.position.set(18,32,-80);s.add(s.star);
 const LT={eve:[['#6a70b8','#3a2a30',.75],[[-10,8,-14],1.1,'#ff9a6a']],day:[['#fff4e0','#a08a60',1.35],[[8,16,10],3.2,'#fff0d0']],night:[['#3a4a8a','#141420',.5],[[10,12,-10],.5,'#a8c0ff']]}[mode];
 s.add(new T.HemisphereLight(...LT[0]));s.key=dirL(s,LT[1][0],LT[1][1],LT[1][2],9,[0,0,-1]);s.fill=new T.PointLight('#ffe0c0',dy?.5:.9,10,1.2);s.add(s.fill);
 s.J=jerome();s.mk=[0,1,2].map(monk);s.Li=lion();s.D=donkey();s.C=[camel(0),camel(1)];s.Mr=[merchant(0),merchant(1)];s.rp=rope();s.add(s.J.g,...s.mk.map(p=>p.g),s.Li.g,s.D.g,...s.C.map(c=>c.g),...s.Mr.map(p=>p.g),s.rp);
 s.wood=bundle(8,1.05);s.Li.b.add(s.wood);s.wood.position.set(0,1.4,-.05);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(p.g.rotation.x,ry,0)};
 s.reset=()=>{[s.J,...s.mk,...s.Mr].forEach(p=>{p.re(p);p.g.visible=false;p.barefoot(false);p.step(0,5,0)});[s.Li,s.D,...s.C].forEach(a=>{a.g.visible=false;a.g.rotation.set(0,0,0);a.g.scale.setScalar(1);a.pose(0)});s.basin.visible=s.table.visible=s.thorn.visible=s.rp.visible=s.wood.visible=false;s.Li.thorn.visible=true;s.star.set(ni?1:0,0);s.doors.forEach((d,k)=>d.rotation.y=(k*2-1)*1.25)};
 s.tick=t=>{s.sky.tick(t);s.lamp.l.tick(t);s.lant.tick(t)};return s};
// ---- the hills and pastures outside Bethlehem
const hb=(x,z)=>.35*Math.sin(x*.22+.3)+.25*Math.sin(x*.5+z*.35)+.15*Math.sin(z*.6-x*.2)+Math.max(0,-z-6)*.16+Math.max(0,z-6)*.12;
const hH=(x,z)=>{const r=ss(1.5,.7,Math.abs(z+2.2));return lerp(hb(x,z),hb(x,-2.2)*.7+.05,r)};
S.hills=(mode='day')=>{const s=new T.Scene(),ni=mode=='night',dk=ni||mode=='dusk',dy=mode=='day';
 s.sky=stormSky(SKY[mode]);s.add(s.sky);s.fog=new T.FogExp2({day:'#e8dcc0',gold:'#f0c8a0',dusk:'#4a3a64',night:'#0c1430'}[mode],ni?.012:.011);if(dk)stars(s,ni?800:200);
 const geo=new T.PlaneGeometry(160,160,260,260);geo.rotateX(-PI/2);const p=geo.attributes.position,col=[],gA=new T.Color('#a8a060'),gB=new T.Color('#c8b878'),gC=new T.Color('#7a8a48'),rd=new T.Color('#c8a878'),c=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=hH(x,z);p.setY(i,y);c.copy(gA).lerp(gB,.5+.5*Math.sin(x*.4+z*.3)*Math.sin(z*.7-x*.35)).lerp(gC,.4*ss(.3,.9,Math.sin(x*.9-z*.5)*Math.sin(z*1.3+x*.2))).lerp(rd,ss(.75,.35,Math.abs(z+2.2+.15*Math.sin(x*.5))));col.push(c.r,c.g,c.b)}
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();s.add(mesh(geo,M({vertexColors:true,map:grassT,roughness:1}),[0,0,0],[0,0,0],1,{c:0}));
 for(let i=0;i<60;i++){const z=-30+rnd(i)*42,x=(rnd(i+.4)-.5)*50;if(Math.abs(z+2.2)<1.6||(Math.abs(x)<9&&z>-5&&z<8))continue;const o=olive(i+.7,.8+rnd(i+.2)*.6);o.position.set(x,hH(x,z)-.05,z);o.rotation.y=rnd(i)*6;s.add(o)}
 s.tree=olive(9.3,1.5);s.tree.position.set(-2.4,hH(-2.4,1.4)-.05,1.4);s.add(s.tree);
 // dry-stone terrace walls
 const rm=M({map:limeT(1,1),roughness:1,flatShading:true});const rg=new T.DodecahedronGeometry(.22,0),im=new T.InstancedMesh(rg,rm,900),o3=new T.Object3D();let k=0;for(const zw of[4.5,8,-6.5,-10]){for(let x=-24;x<24&&k<900;x+=.36){const z=zw+.5*Math.sin(x*.2+zw);o3.position.set(x,hH(x,z)+.12,z);o3.rotation.set(rnd(k)*3,rnd(k+.5)*3,0);o3.scale.set(1+rnd(k+.2)*.5,.7,1);o3.updateMatrix();im.setMatrixAt(k++,o3.matrix)}}im.count=k;im.castShadow=im.receiveShadow=true;s.add(im);
 for(let i=0;i<50;i++){const z=-1+rnd(i+.15)*12,x=(rnd(i+.45)-.5)*16,r=.1+rnd(i+.9)*.3;if(Math.abs(z+2.2)<1.2||Math.hypot(x,z-1)<2.2)continue;s.add(ink(mesh(new T.DodecahedronGeometry(r,0),rm,[x,hH(x,z)+r*.2,z],[rnd(i)*3,rnd(i+1)*3,0],[1.3,.7,1])))}
 K.tufts(s,260,hH,i=>[(rnd(i)-.5)*14,-1+rnd(i+.5)*12],'#b8a858');
 const tw=town(dk);tw.position.set(-6,hH(-6,-34)-1,-34);s.add(tw);s.town=tw;
 s.star=bigStar();s.star.position.set(-10,40,-90);s.add(s.star);
 const LT={day:[['#fff4e0','#a89060',1.25],[[10,22,8],3.6,'#fff2d8']],gold:[['#ffd8b0','#8a6a48',1.05],[[22,8,-10],3.2,'#ffb870']],dusk:[['#6a60b0','#3a2a40',.7],[[-10,6,-20],.9,'#ff9a7a']],night:[['#3a4a8a','#141420',.55],[[-10,14,-10],.6,'#a8c0ff']]}[mode];
 s.add(new T.HemisphereLight(...LT[0]));s.key=dirL(s,LT[1][0],LT[1][1],LT[1][2],10,[0,0,-1]);s.fill=new T.PointLight('#ffe8d0',ni?.5:.8,12,1.1);s.add(s.fill);
 s.J=jerome();s.Li=lion();s.D=donkey();s.C=[camel(0),camel(1)];s.Mr=[merchant(0),merchant(1)];s.rp=rope();s.add(s.J.g,s.Li.g,s.D.g,...s.C.map(c=>c.g),...s.Mr.map(p=>p.g),s.rp);
 s.wood=bundle(8,1.05);s.Li.b.add(s.wood);s.wood.position.set(0,1.4,-.05);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,hH(x,z)+dy,z);p.g.rotation.set(p.g.rotation.x,ry,0)};
 s.reset=()=>{[s.J,...s.Mr].forEach(p=>{p.re(p);p.g.visible=false;p.step(0,5,0)});[s.Li,s.D,...s.C].forEach(a=>{a.g.visible=false;a.g.rotation.set(0,0,0);a.pose(0)});s.Li.thorn.visible=false;s.rp.visible=s.wood.visible=s.tree.visible=false;s.star.set(ni?1:0,0)};
 s.tick=t=>s.sky.tick(t);return s};
// ---- Jerome's cell at night
S.cell=()=>{const s=new T.Scene();s.background=new T.Color('#000');const sw=M({map:stoneT('#b8a088',3,2,'#5a4a3a')}),wd=M({map:TX.wood('#6a4428',5,2,2)});
 s.add(box(9,.2,9,M({map:cobT('#8a7a64','#3a3028',7,7)}),[0,-.1,0]),box(9,5,.3,sw,[0,2.5,-2.6]),box(.3,5,9,sw,[-3.2,2.5,0]),box(.3,5,9,sw,[3.2,2.5,0]),box(9,.2,9,M({color:'#2a2018'}),[0,4.3,0]));for(let i=0;i<5;i++)s.add(box(.25,.3,9,wd,[-2.4+i*1.2,4.1,0]));
 const wv=tex(256,400,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#060c30');q.addColorStop(1,'#2a3a7a');x.fillStyle=q;x.fillRect(0,0,w,h);for(let i=0;i<50;i++){x.fillStyle='#fff';x.globalAlpha=.3+rnd(i)*.7;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h*.75,2.5,2.5)}x.globalAlpha=1;const g=x.createRadialGradient(w*.4,h*.3,0,w*.4,h*.3,60);g.addColorStop(0,'rgba(255,250,230,1)');g.addColorStop(.15,'rgba(255,240,200,.6)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(w*.4-70,h*.3-1.5,140,3);x.fillRect(w*.4-1.5,h*.3-70,3,140);x.fillStyle='#0a0e22';x.beginPath();x.moveTo(0,h);for(let a=0;a<=w;a+=8)x.lineTo(a,h*.86-12*Math.sin(a*.03)-((a>w*.5&&a<w*.75)?18:0));x.lineTo(w,h);x.fill();x.fillStyle='#ffb850';for(let i=0;i<7;i++)x.fillRect(w*.45+i*14,h*.84-((i%3)*5),4,4)});
 const ws=new T.Shape();ws.moveTo(-.55,0);ws.lineTo(-.55,1.1);ws.absarc(0,1.1,.55,PI,0,true);ws.lineTo(.55,0);ws.closePath();const wg=new T.ShapeGeometry(ws);const uv=wg.attributes.uv,pp=wg.attributes.position;for(let i=0;i<pp.count;i++)uv.setXY(i,(pp.getX(i)+.55)/1.1,pp.getY(i)/1.65);s.add(mesh(wg,new T.MeshBasicMaterial({map:wv}),[-1.3,1.5,-2.44],[0,0,0],1,{c:0,r:0}));s.wg=glow('rgba(200,220,255,1)',3);s.wg.position.set(-1.3,2.2,-2.3);s.wg.material.opacity=.25;s.add(s.wg);
 // shelves with scrolls and books
 const sh_=G();for(let r=0;r<3;r++){sh_.add(box(.4,.05,2.0,wd,[0,.9+r*.6,0]));for(let k=0;k<6;k++)rnd(r*7+k)>.4?sh_.add(cyl(.06,.06,.36,M({color:['#e8d8b0','#d8c098','#c8b088'][k%3]}),[0,1.0+r*.6,-.8+k*.32],[0,0,PI/2])):sh_.add(box(.3,.36,.12,M({color:['#6a2a1a','#3a4a2a','#5a3a1a'][k%3]}),[0,1.1+r*.6,-.8+k*.32]))}ink(sh_);sh_.position.set(2.85,0,-.6);s.add(sh_);
 s.lect=ink(G(cyl(.06,.1,1.15,wd,[0,.57,0]),cyl(.3,.34,.06,wd,[0,.03,0]),box(.66,.05,.46,wd,[0,1.2,0],[-.45,0,0])));const cx=codex();cx.position.set(0,1.25,.0);cx.rotation.x=-.45;s.lect.add(cx);s.lect.position.set(.15,0,-.45);s.add(s.lect);
 s.lp=oilLamp(5,true);s.lp.position.set(.55,1.18,-.3);s.add(s.lp);const st0=ink(G(cyl(.05,.07,1.1,wd,[0,.55,0]),cyl(.12,.1,.04,wd,[0,1.1,0])));st0.position.set(.55,0,-.3);s.add(st0);
 s.add(new T.HemisphereLight('#5a6ab0','#3a2820',.7));s.key=dirL(s,[-3,4,-6],.5,'#9ab0ff',5,[0,1,0]);s.fill=new T.PointLight('#ffd8b0',.9,8,1.2);s.add(s.fill);
 s.J=jerome();s.Li=lion();s.add(s.J.g,s.Li.g);const pen=cyl(.006,.004,.2,M({color:'#f0ece0'}),[0,0,0],[.6,0,0]);hold(s.J,pen,s.J.hR,[0,.06,.03]);s.pen=pen;
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 s.reset=()=>{s.J.re(s.J);s.Li.pose(0);s.Li.thorn.visible=false};s.tick=t=>s.lp.tick(t);return s};
// ======== timeline
const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const at=(s,p,x,z,ry=0,dy=0)=>s.at(p,x,z,ry,dy);
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
const wpos=o=>{o.updateWorldMatrix(true,true);return o.getWorldPosition(V())};
const loc=(p,w)=>{p.g.updateMatrixWorld(true);return p.g.worldToLocal(w.clone()).toArray()};
const run=(p,t,sp=9)=>{const w=Math.sin(t*sp);p.arms([-.42,1.75+.15*w,.3],[.42,1.75-.15*w,.3]);p.step(t,sp,.22);return Math.abs(w)*.04};
const kneel=(p,d=.5)=>{p.g.position.y-=d;p.hd.rotation.x=.25};
const HOOK=P(0,1).s,ROAR=P(13,0).s,PULL=P(6,1).s+.5,LIFT=P(5,0).s,THORN=P(5,1).s,SAW=P(12,1).s,DONK=P(12,3).s,LAST=P(18,1).s;
const JX=2.35,JZ=-.25,JR=-.9;
const reading=(s,t,k=0)=>{const m=s.mk;[[.6,1.3],[1.6,2.05],[-.3,.25]].forEach(([x,z],i)=>{at(s,m[i],x,z,ryTo(x,z,JX,JZ));m[i].arms([-.2,1.05,.32],[.2,1.05,.32]);m[i].hd.rotation.x=.12;m[i].face(t,{open:.8,ly:-.1,smile:.2})});
 at(s,s.J,JX,JZ,JR);s.J.arms([-.22,1.15,.42],[.22,1.15,.42]);s.J.face(t,{open:.7,ly:-.5,mouth:k?talk(t,0,1e9,.1):.08,smile:.15})};
// 0 a lion walked into a monastery
add(0,HOOK-.12,'yard:eve',(s,t,u)=>{s.tick(t);reading(s,t);s.mk.forEach(m=>m.g.visible=false);s.J.g.visible=false;const L=s.Li;at(s,L,0,lerp(-7.4,-4.9,u),0);L.pose(t,{walk:1,limp:1,sp:5,sad:.3});
 const[a,b]=sh(t,.01);look([.9+a,.42+b,-1.3],[0,1.15,-5.2],40)});
// and every monk ran for his life
add(HOOK-.12,P(1,0).s-.22,'yard:eve',(s,t,u)=>{s.tick(t);const L=s.Li;at(s,L,0,-4.5,0);L.pose(t,{limp:1,sad:.2,look:.2*Math.sin(t)});
 const m=s.mk;[[.6,1.3,-2.4,2.4],[1.6,2.05,2.9,3.0],[-.3,.25,-2.8,-.2]].forEach(([x,z,x1,z1],i)=>{const k=E3(clamp(u*1.15-i*.08));const px=lerp(x,x1,k),pz=lerp(z,z1,k);at(s,m[i],px,pz,ryTo(x,z,x1,z1),run(m[i],t+i,10));m[i].face(t,{open:1,fear:1,mouth:.5,lx:i?.5:-.5})});
 at(s,s.J,JX,JZ,ryTo(JX,JZ,0,-4.5));s.J.arms([-.22,1.0,.32],[.22,1.0,.32]);s.J.face(t,{open:.95,awe:.4,lx:.2});
 look([lerp(-.8,-.5,u),4.2,lerp(9.2,8.6,u)],[.3,.6,-.6],52)});
// 1 title: Bethlehem on its ridge at dusk
add(P(1,0).s-.22,st(2),'hills:dusk',(s,t,u)=>{s.tick(t);s.star.set(.9*ss(.2,.8,u),t);s.star.position.set(-14,26,-90);const e=E3(u);look([lerp(1.5,.8,e),lerp(4.6,5.2,e),lerp(11,9.5,e)],[-6,2.6,-34],lerp(30,27,e))});
// 2 beside the cave where Christ was born
add(st(2),P(2,1).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);s.star.set(.7,t);s.star.position.set(12,22,-70);const e=E3(u);look([lerp(-1.4,-.6,e),lerp(3.2,3.7,e),lerp(-2.6,-3.4,e)],[8.2,lerp(2.2,3.2,e),-35],lerp(26,22,e))});
// an old scholar named Jerome was turning the Bible into Latin
const writing=(s,t,ly=-.55)=>{const J=s.J;at(s,J,.15,-1.05,0);J.arms([-.08,1.22,.5],[.22,1.18,.45]);const w=Math.sin(t*7);J.arms([-.08+.05*w,1.22+.01*Math.cos(t*14),.5],[.22,1.18,.45]);J.hd.rotation.x=.2;J.face(t,{open:.65,ly,smile:.1})};
add(P(2,1).s-.12,st(3),'cell',(s,t,u)=>{s.tick(t);writing(s,t);s.Li.g.visible=false;const e=E3(u);look([lerp(1.6,1.1,e),lerp(1.7,1.75,e),lerp(1.5,1.0,e)],[.15,lerp(1.5,1.65,e),-.8],38)});
// 3 one evening, as the brothers sat reading
add(st(3),P(3,1).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);reading(s,t,1);look([lerp(-1.2,-.7,u),1.85,lerp(4.4,3.9,u)],[1.3,1.35,.6],40)});
// a lion came limping through the gate
add(P(3,1).s-.12,st(4),'yard:eve',(s,t,u)=>{s.tick(t);reading(s,t);const L=s.Li;at(s,L,0,lerp(-6.2,-3.9,u),0);L.pose(t,{walk:1,limp:1,sp:5,sad:.5});
 look([lerp(-1.4,-1.1,u),1.3,lerp(.4,.1,u)],[0,1.0,lerp(-5.2,-3.8,u)],40)});
// 4 the monks scattered
add(st(4),P(4,1).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);const L=s.Li;at(s,L,0,-3.6,0);L.pose(t,{limp:.6,sad:.4,look:.25*Math.sin(t*1.3)});
 const m=s.mk;[[.6,1.3,-3.2,1.6],[1.6,2.05,3.8,3.8],[-.3,.25,-3.8,-1.2]].forEach(([x,z,x1,z1],i)=>{const k=E3(clamp(u*1.3-i*.1));at(s,m[i],lerp(x,x1,k),lerp(z,z1,k),ryTo(x,z,x1,z1),run(m[i],t+i*.7,11));m[i].face(t,{open:1,fear:1,mouth:.55})});
 at(s,s.J,JX,JZ,ryTo(JX,JZ,0,-3.6));s.J.face(t,{open:.95,awe:.3});look([-.6,4.2,5.2],[.6,.6,-1.2],44)});
// but Jerome stood up
add(P(4,1).s-.12,P(4,2).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);const J=s.J,r=ryTo(JX,JZ,0,-3.6);at(s,J,JX,JZ,r);J.arms([-.3,.85,.12],[.3,.85,.12]);J.face(t,{open:.9,lx:.1,smile:ss(.3,.9,u)*.35,stern:.2});const[q,h]=front(J,lerp(1.05,.85,u),.25,-.1);look(q,[h[0],h[1]-.05,h[2]],34)});
// and walked toward it, as if to welcome a guest
add(P(4,2).s-.12,st(5),'yard:eve',(s,t,u)=>{s.tick(t);const L=s.Li;at(s,L,0,-3.6,0);L.pose(t,{sad:.4,ly:.2,look:.15});const J=s.J;const k=ss(0,.75,u);const x=lerp(JX,.75,k),z=lerp(JZ,-1.9,k);at(s,J,x,z,ryTo(x,z,0,-3.6),k<1?walk(J,t,4.4,.16)*(1-k):0);J.step(t,4.4,.14*(1-k));
 const o=ss(.55,1,u);if(o>0)J.arms([-.55*o-.3*(1-o),lerp(.85,1.3,o),lerp(.12,.38,o)],[.55*o+.3*(1-o),lerp(.85,1.3,o),lerp(.12,.38,o)]);J.face(t,{open:.85,smile:.55*o,lx:0});
 look([lerp(3.4,2.4,u),1.7,lerp(1.6,.6,u)],[.3,1.25,-2.9],40)});
// 5 the lion held up its paw
add(st(5),P(5,1).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);const L=s.Li;at(s,L,0,-3.2,0);L.pose(t,{lift:ss(LIFT+.2,LIFT+1.1,t),sad:.9,ly:.3});at(s,s.J,.75,-1.6,ryTo(.75,-1.6,0,-3.2));s.J.arms([-.5,1.2,.36],[.5,1.2,.36]);s.J.face(t,{open:.9,smile:.3});
 look([lerp(-1.7,-1.5,u),1.0,lerp(.5,.2,u)],[-.1,.9,-2.3],42)});
// a thorn driven deep into it
add(P(5,1).s-.12,st(6),'yard:eve',(s,t,u)=>{s.tick(t);const L=s.Li;at(s,L,0,-3.2,0);L.pose(t,{lift:1,sad:1,ly:.3});const pw=wpos(L.footR);look([pw.x-lerp(.55,.45,u),pw.y+.22,pw.z+lerp(1.15,.95,u)],[pw.x+.02,pw.y+.02,pw.z],34)});
// 6 Jerome had the brothers wash the foot
const care=(s,t)=>{const L=s.Li;at(s,L,0,-3.2,0);L.pose(t,{lie:1,lift:.75,sad:.5,ly:-.1});const pw=wpos(L.footR);s.basin.visible=true;s.basin.position.set(pw.x-.05,0,pw.z+.05);
 const m=s.mk[2];at(s,m,pw.x-.75,pw.z-.1,ryTo(pw.x-.75,pw.z-.1,pw.x,pw.z));kneel(m,.55);const a=loc(m,pw.clone().add(V(0,.02,0)));m.arms(a,[a[0]+.12,a[1]-.04,a[2]-.02]);m.face(t,{open:.85,ly:-.6,awe:.2});
 const J=s.J;const jx=pw.x+.62,jz=pw.z+.05;at(s,J,jx,jz,ryTo(jx,jz,pw.x,pw.z));kneel(J,.35);return pw};
add(st(6),P(6,1).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);const pw=care(s,t);const J=s.J;J.arms(loc(J,pw.clone().add(V(.05,.05,.02))),loc(J,V(.1,1.05,-2.55)));J.face(t,{open:.8,ly:-.6,smile:.2});
 look([pw.x+.1,1.45,pw.z+lerp(2.9,2.6,u)],[pw.x,.55,pw.z-.4],42)});
// he drew out the thorn
add(P(6,1).s-.12,P(6,2).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);const pw=care(s,t);const J=s.J;const k=ss(PULL-.2,PULL+.5,t);const hp=pw.clone().add(V(.06+.25*k,.06+.22*k,.03+.12*k));J.arms(loc(J,hp),loc(J,pw.clone().add(V(-.05,-.05,.03))));J.face(t,{open:.85,ly:-.5,smile:.25*k,stern:.3*(1-k)});
 s.Li.thorn.visible=t<PULL;s.thorn.visible=t>=PULL;J.g.updateMatrixWorld(true);const hw_=J.hR.getWorldPosition(V());s.thorn.position.copy(hw_).add(V(0,.06,0));s.thorn.rotation.set(.4,0,-.8);
 s.Li.pose(t,{lie:1,lift:.75,sad:.5*(1-k),happy:.6*k,ly:-.1});look([pw.x+.05,pw.y+.75,pw.z+1.7],[pw.x+.1,pw.y+.25,pw.z],36)});
// and the lion never left
add(P(6,2).s-.12,st(7),'yard:eve',(s,t,u)=>{s.tick(t);reading(s,t);s.mk.forEach(m=>m.g.visible=false);s.mk[1].g.visible=true;const L=s.Li;at(s,L,JX-.5,JZ+.9,-.9-PI/2+.4);L.pose(t,{lie:1,happy:1,ly:.3});L.thorn.visible=false;
 look([lerp(-.2,.2,u),1.25,lerp(3.6,3.0,u)],[JX-.4,.95,JZ+.4],36)});
// 7 they gave it a job
add(st(7),P(7,1).s-.12,'hills:day',(s,t,u)=>{s.tick(t);const x=lerp(-4,-1.2,u);at(s,s.D,x+1.6,-2.2,PI/2);s.D.pose(t,{walk:1,load:1});at(s,s.Li,x,-2.2,PI/2);s.Li.pose(t,{walk:1,sp:5.6,happy:.6,look:-.2});look([x+1.2,1.4,2.6],[x+.8,1.0,-2.2],40)});
// to guard the donkey that hauled the monastery's firewood
add(P(7,1).s-.12,st(8),'hills:day',(s,t,u)=>{s.tick(t);const x=lerp(-1,1.4,u);at(s,s.D,x+1.5,-2.2,PI/2);s.D.pose(t,{walk:1,load:1,look:.15*Math.sin(t)});at(s,s.Li,x,-2.2,PI/2);s.Li.pose(t,{walk:1,sp:5.6,look:-.3,ly:.1});look([x+4.8,1.5,.9],[x+.9,1.05,-2.2],38)});
// 8 but one hot day, the lion fell asleep in the pasture
add(st(8),P(8,2).s-.12,'hills:day',(s,t,u)=>{s.tick(t);at(s,s.Li,-2.4,2.0,PI/2+.3);const k=ss(.3,.75,u);s.Li.pose(t,{lie:1,sleep:k,sad:0});s.tree.visible=true;at(s,s.D,.6,.6,-.6);s.D.pose(t,{graze:1});const e=E3(u);look([lerp(3,-.6,e),lerp(3.2,1.0,e),lerp(7,4.2,e)],[-2.0,lerp(1.2,.6,e),2.0],lerp(48,34,e))});
// and merchants with camels
const caravan=(s,t,c,o={})=>{const sp=o.sp||1,rn=o.run||0;const R=PI/2;at(s,s.C[0],c-2.4,-2.2,R);at(s,s.C[1],c-5,-2.2,R);s.C.forEach((q,i)=>q.pose(t+i,{walk:1,sp:4.2*sp}));
 if(!o.noMer){at(s,s.Mr[0],c-3.7,-1.25,R,walk(s.Mr[0],t,4.8));s.Mr[0].step(t,4.8,.15);s.Mr[0].face(t,{open:.8,lx:.3})}};
add(P(8,2).s-.12,P(8,3).s-.12,'hills:day',(s,t,u)=>{s.tick(t);at(s,s.Li,-2.4,2.0,PI/2+.3);s.Li.pose(t,{lie:1,sleep:1});s.tree.visible=true;at(s,s.D,.6,.6,-.6);s.D.pose(t,{graze:1,look:-.3});const c=lerp(-3,1.6,u);caravan(s,t,c);
 const M1=s.Mr[1];at(s,M1,c-1.2,-1.4,PI/2+.3,walk(M1,t,4.8));M1.step(t,4.8,.15);M1.face(t,{open:.9,lx:.6,smile:.3});look([1.6,1.1,6.0],[-1.0,1.0,-.6],42)});
// led the donkey away
add(P(8,3).s-.12,st(9),'hills:day',(s,t,u)=>{s.tick(t);at(s,s.Li,-2.4,2.0,PI/2+.3);s.Li.pose(t,{lie:1,sleep:1});s.tree.visible=true;const c=lerp(1.6,3.6,u);caravan(s,t,c);
 const M1=s.Mr[1],k=E3(u);const mx=lerp(1.4,3.6,k),mz=lerp(.2,-1.9,k);const r=ryTo(.6,.6,3.8,-2.2);at(s,M1,mx,mz,r,walk(M1,t,4.4));M1.step(t,4.4,.15);M1.arms([-.36,.95,.3],[.32,1.25,-.2]);M1.face(t,{open:.8,lx:-.4,smile:.4});
 at(s,s.D,mx-.8*Math.sin(r),mz-.8*Math.cos(r),r);s.D.pose(t,{walk:1});s.rp.visible=true;s.rp.set(wpos(M1.hL),wpos(s.D.hd).add(V(0,-.08,.15)),.15);look([-1.0,1.3,3.6],[2.2,1.0,-.8],40)});
// 9 the lion searched everywhere
add(st(9),P(9,1).s-.12,'hills:gold',(s,t,u)=>{s.tick(t);const x=lerp(-2,1,u);at(s,s.Li,x,-2.2,PI/2);s.Li.pose(t,{walk:1,sp:5,look:.5*Math.sin(t*1.6),alarm:.6,sad:.3});look([x+3.2,1.3,.6],[x,1.2,-2.2],38)});
// then it came home alone, and waited at the gate, ashamed
add(P(9,1).s-.12,st(10),'yard:eve',(s,t,u)=>{s.tick(t);const k=ss(.05,.45,u);at(s,s.Li,0,lerp(-6.4,-4.4,ss(0,.35,u)),0);s.Li.pose(t,{walk:1-k,sp:4,lie:ss(.4,.65,u),sad:1,ly:-.2});look([lerp(1.5,1.2,u),1.25,lerp(-.6,-1.2,u)],[0,.75,-4.5],38)});
// 10 the brothers were certain
add(st(10),P(10,1).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);at(s,s.Li,0,-4.2,0);s.Li.pose(t,{lie:1,sad:1,ly:.3});const m=s.mk;[[-1.1,-1.5],[0,-1.2],[1.1,-1.6]].forEach(([x,z],i)=>{at(s,m[i],x,z,ryTo(x,z,0,-4.2));m[i].arms([-.3,.9,.25],[.3,.9,.25]);m[i].face(t,{open:.85,stern:1,lx:i==1?0:(i?-.3:.3),ly:-.3})});
 const q=ss(P(10,0).s+.6,P(10,0).s+1.1,t);m[1].arms([-.2,lerp(.9,1.5,q),lerp(.25,.62,q)],[.3,.9,.25]);look([2.4,1.6,-4.5],[-.1,1.35,-1.4],48)});
// it had eaten the donkey!
add(P(10,1).s-.12,st(11),'yard:eve',(s,t,u)=>{s.tick(t);at(s,s.Li,0,-4.2,0);s.Li.pose(t,{lie:1,alarm:ss(.0,.3,u),sad:.4,ly:.2});const m=s.mk[1];at(s,m,.35,-2.6,ryTo(.35,-2.6,0,-4.2));m.arms([-.1,1.45,.62],[.3,.9,.25]);m.face(t,{open:.9,stern:1,mouth:talk(t,P(10,1).s,P(10,1).e,.2)});
 look([-1.0,1.3,-1.5],[0,.85,-3.8],40)});
// 11 so Jerome said, let the lion do the donkey's work
add(st(11),P(11,2).s-.12,'yard:eve',(s,t,u)=>{s.tick(t);const J=s.J;at(s,J,.8,-1.7,ryTo(.8,-1.7,0,-4.2));const q=ss(st(11)+.4,st(11)+.9,t);J.arms([-.22,lerp(.9,1.68,q),lerp(.15,.34,q)],[.3,.85,.12]);J.face(t,{open:.85,mouth:talk(t,P(11,1).s,P(11,1).e,.12),smile:.35,stern:.25,lx:-.2});
 const[c,h]=front(J,lerp(1.15,.95,u),-.3,-.12);look(c,[h[0],h[1]-.12,h[2]],36)});
// and it carried the firewood, without a growl
add(P(11,2).s-.12,st(12),'hills:day',(s,t,u)=>{s.tick(t);const x=lerp(-2,.6,u);at(s,s.Li,x,-2.2,PI/2);s.wood.visible=true;s.Li.pose(t,{walk:1,sp:4.6,sad:.25,ly:-.1});look([x+2.4,1.25,1.6],[x+.2,1.3,-2.2],38)});
// 12 then one day, on the road
add(st(12),SAW-.12,'hills:gold',(s,t,u)=>{s.tick(t);s.wood.visible=true;const k=ss(.55,1,u);at(s,s.Li,lerp(-.5,0,ss(0,.5,u)),.8,PI/2);s.Li.pose(t,{walk:1-k,sp:4.6,look:.9*k,alarm:.4*k});look([3.4,1.6,4.2],[0,1.1,.8],38)});
// it saw a caravan of camels
add(SAW-.12,P(12,2).s-.12,'hills:gold',(s,t,u)=>{s.tick(t);s.wood.visible=true;at(s,s.Li,0,.8,PI/2);s.Li.pose(t,{look:1.0,alarm:.5});const c=lerp(-4.5,-2.6,u);caravan(s,t,c);at(s,s.D,c,-2.2,PI/2);s.D.pose(t,{walk:1});at(s,s.Mr[1],c+.9,-2.9,PI/2,walk(s.Mr[1],t,4.8));s.Mr[1].step(t,4.8,.15);s.Mr[1].arms([-.36,.95,.3],[.32,1.0,-.35]);s.rp.visible=true;s.rp.set(wpos(s.Mr[1].hL),wpos(s.D.hd).add(V(0,-.08,.15)),.12);
 look([2.2,2.8,3.8],[-3.4,1.0,-2.2],40)});
// and at the front, on a rope
add(P(12,2).s-.12,DONK-.12,'hills:gold',(s,t,u)=>{s.tick(t);const c=lerp(-2.4,-1.4,u);caravan(s,t,c);at(s,s.D,c,-2.2,PI/2);s.D.pose(t,{walk:1,look:.3});at(s,s.Mr[1],c+.9,-2.9,PI/2,walk(s.Mr[1],t,4.8));s.Mr[1].step(t,4.8,.15);s.Mr[1].arms([-.36,.95,.3],[.32,1.0,-.35]);s.rp.visible=true;s.rp.set(wpos(s.Mr[1].hL),wpos(s.D.hd).add(V(0,-.08,.15)),.12);
 look([c+2.3,1.4,.5],[c+.6,1.0,-2.2],44)});
// its donkey
add(DONK-.12,st(13),'hills:gold',(s,t,u)=>{s.tick(t);s.wood.visible=true;at(s,s.Li,0,.8,PI/2);s.Li.pose(t,{look:1.0,alarm:1,ly:-.1});const h=wpos(s.Li.hd);look([h.x+1.15,h.y+.1,h.z-1.4],[h.x,h.y-.05,h.z],lerp(34,30,u))});
// 13 the lion roared
add(st(13),P(13,1).s-.12,'hills:gold',(s,t,u)=>{s.tick(t);at(s,s.Li,0,.8,-PI/2+.3);const r=ss(ROAR-.1,ROAR+.25,t)*(1-ss(P(13,0).e+.1,P(13,0).e+.5,t));s.Li.pose(t,{roar:r,alarm:1-r});const h=wpos(s.Li.hd);const[a,b]=sh(t*3,.03*r);look([h.x-1.25+a,h.y+.1+b,h.z+.55],[h.x,h.y,h.z],34)});
// the merchants ran
add(P(13,1).s-.12,P(13,2).s-.12,'hills:gold',(s,t,u)=>{s.tick(t);s.C.forEach((q,i)=>{at(s,q,-2.6-i*2.6,-2.2,PI/2+.4*(i?1:-1));q.pose(t,{})});at(s,s.D,-.6,-2.2,PI/2);s.D.pose(t,{});
 s.Mr.forEach((m,i)=>{const x0=-1.6-i*2.4;at(s,m,x0-1.4*u,lerp(-1.4,.6,u)+i*.3,ryTo(0,0,-.7,1),run(m,t+i,11));m.face(t,{open:1,fear:1,mouth:.6})});at(s,s.Li,lerp(1.6,1.1,u),-1.2,-PI/2-.4);s.Li.pose(t,{roar:.3,alarm:.4});look([-.6,1.7,3.6],[-2.6,1.1,-2.6],44)});
// and it drove the whole caravan right to the monastery door
add(P(13,2).s-.12,P(13,3).s-.12,'hills:gold',(s,t,u)=>{s.tick(t);const c=lerp(-3,1,u);at(s,s.D,c,-2.2,PI/2);s.D.pose(t,{walk:1,sp:11});s.C.forEach((q,i)=>{at(s,q,c-2-i*2.4,-2.2+(i?-.3:.3),PI/2);q.pose(t+i,{walk:1,sp:7})});at(s,s.Li,c-7.2,-2.2,PI/2);s.Li.pose(t,{walk:1,sp:8,happy:.3,alarm:.3});
 look([c+4.2,1.1,-.2],[c-2.4,1.3,-2.2],40)});
add(P(13,3).s-.12,st(14),'yard:day',(s,t,u)=>{s.tick(t);const z=lerp(-8.5,-2.8,u);at(s,s.D,0,z+1.5,0);s.D.pose(t,{walk:1,sp:7});at(s,s.C[0],0,z-1.0,0);s.C[0].pose(t,{walk:1,sp:4.8});at(s,s.C[1],0,z-3.6,0);s.C[1].pose(t,{walk:1,sp:4.8});
 const m=s.mk;[[-2.2,0],[2.0,-.2],[-1.7,1.5]].forEach(([x,z0],i)=>{at(s,m[i],x,z0,ryTo(x,z0,0,-4));m[i].arms([-.36,1.3,.32],[.36,1.3,.32]);m[i].face(t,{open:1,awe:1,mouth:.45,smile:.3})});at(s,s.J,2.4,1.6,ryTo(2.4,1.6,0,-4));s.J.face(t,{open:.95,awe:.4,smile:.5});
 look([lerp(-.2,.2,u),1.6,5.6],[0,1.4,-2.6],44)});
// 14 it went from brother to brother, bowing its great head
add(st(14),st(15),'yard:day',(s,t,u)=>{s.tick(t);const m=s.mk;const X=[-1.5,0,1.5];X.forEach((x,i)=>{at(s,m[i],x,.6,PI);m[i].arms([-.3,.9,.2],[.3,.9,.2]);m[i].face(t,{open:.9,smile:.6,awe:.3,ly:-.4})});
 const k=u*2.6;const i=Math.min(2,Math.floor(k)),f=k-i;const bw=Math.sin(clamp(f/.75)*PI);at(s,s.Li,lerp(-1.5,1.5,E3(clamp(u*1.05))),-.55,0);s.Li.pose(t,{bow:bw,happy:1,walk:bw<.2?.6:0,sp:5});
 look([3.6,1.5,-2.6],[0,1.0,.1],40)});
// 15 the merchants knelt and begged forgiveness
add(st(15),P(15,1).s-.12,'yard:day',(s,t,u)=>{s.tick(t);const J=s.J;at(s,J,0,1.6,PI);J.arms([-.3,.85,.12],[.3,.85,.12]);J.face(t,{open:.85,ly:-.4,smile:.2});s.Mr.forEach((m,i)=>{const x=i?.55:-.55;at(s,m,x,.45,0);kneel(m,.55);m.hd.rotation.x=.35;m.arms([-.08,1.05,.42],[.08,1.05,.42]);m.face(t,{open:.6,ly:.2,fear:.3})});
 at(s,s.Li,-2.4,-.4,PI/2-.3);s.Li.pose(t,{lie:1,happy:.5});at(s,s.D,-2.6,2.6,PI/2+.6);s.D.pose(t,{look:.3});look([lerp(2.8,2.5,u),1.35,lerp(2.9,2.6,u)],[0,.95,.9],38)});
// and Jerome forgave them
add(P(15,1).s-.12,P(15,2).s-.12,'yard:day',(s,t,u)=>{s.tick(t);const J=s.J;at(s,J,0,1.6,PI);const q=ss(P(15,1).s,P(15,1).s+.6,t);J.arms([-.28,lerp(.9,1.85,q),lerp(.12,.38,q)],[.3,.85,.12]);J.face(t,{open:.85,ly:-.35,smile:.7});s.Mr.forEach((m,i)=>{at(s,m,i?.55:-.55,.45,0);kneel(m,.55);m.hd.rotation.x=-.05;m.face(t,{open:.95,ly:.6,awe:.4,smile:.3*q})});
 const[c,h]=front(J,.95,.35,.05);look([c[0],c[1]-.25,c[2]],[h[0],h[1]-.1,h[2]],38)});
// and fed them as his guests
add(P(15,2).s-.12,st(16),'yard:day',(s,t,u)=>{s.tick(t);s.table.visible=true;s.table.position.set(0,0,0);const m=s.mk;[[-1.5,.7,1.2],[1.5,.7,-1.2],[-.5,1.0,PI]].forEach(([x,z,r],i)=>{at(s,m[i],x,z+(i==2?0:-.7),r)});m[0].face(t,{smile:.7,mouth:talk(t,0,1e9,.12)});m[1].face(t,{smile:.6});m[2].face(t,{smile:.6});
 s.Mr.forEach((p,i)=>{at(s,p,i?.6:-.6,-.95,0);p.arms([-.2,1.05,.42],[.25,1.0,.4]);p.face(t,{smile:.8,mouth:talk(t,i?1e9:0,1e9,.15),open:.85})});at(s,s.J,.5,1.0,PI);s.J.face(t,{smile:.8,open:.8});at(s,s.Li,-2.6,-1.0,PI/2);s.Li.pose(t,{lie:1,happy:1});at(s,s.D,-2.6,.4,PI/2+.3);s.D.pose(t,{look:-.2});
 look([lerp(-3.6,-3.0,u),2.4,lerp(3.8,3.2,u)],[0,1.0,0],42)});
// 16 this is a legend
const iconic=(s,t)=>{writing(s,t,-.5);at(s,s.Li,1.35,-.35,-PI/2-.25);s.Li.pose(t,{lie:1,sleep:1,happy:.3})};
add(st(16),st(17),'cell',(s,t,u)=>{s.tick(t);iconic(s,t);const e=E3(u);look([lerp(-1.4,-.4,e),lerp(2.1,1.9,e),lerp(4.0,4.5,e)],[.55,1.0,-.5],38)});
// 17 painters have put a lion at Jerome's feet
add(st(17),st(18),'cell',(s,t,u)=>{s.tick(t);iconic(s,t);look([.25,1.95,4.7],[.6,1.0,-.5],lerp(39,37,u))});
// 18 because in Bethlehem, of all places, even the wild things learn to kneel
add(st(18),vo.total,'hills:night',(s,t,u)=>{s.tick(t);s.star.set(1,t);s.star.position.set(-10,24,-90);const gy=hH(1,1.2);const J=s.J,r=ryTo(1,1,-6,-34);at(s,J,1.0,1.2,r);J.arms([-.3,.85,.15],[.3,.85,.15]);J.face(t,{open:.85,ly:.5,smile:.5,awe:.2});
 const k=ss(LAST-.3,LAST+.8,t);at(s,s.Li,1.85,1.45,r);s.Li.pose(t,{bow:k*.6,lie:k,happy:.4,ly:.6*(1-k),walk:0});
 const e=E3(clamp(u*1.15));look([lerp(2.6,2.3,e),gy+lerp(1.5,2.4,e),lerp(-1.4,4.4,e)],[lerp(1.3,-3,e),gy+lerp(1.5,.4,e),lerp(1.2,-34,e)],lerp(38,46,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(THORN|ROARED|EATEN|RAN|SCATTERED|ASHAMED|LIFE|DEEP|ASLEEP|AWAY|GROWL)$/,GOLD=/^(LION|LION'S|JEROME|JEROME'S|BETHLEHEM|CHRIST|BIBLE|LATIN|GUEST|GUESTS|DONKEY|DONKEY'S|CAMELS|FORGAVE|FORGIVENESS|KNEEL|LEGEND|GERASIMUS|PAW|JOB|FIREWOOD|CARAVAN|WILD|MONASTERY|PAINTERS)$/;

const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,8,14,.2)');g.addColorStop(1,'rgba(6,8,14,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[HOOK,ROAR,PULL,LIFT,THORN,SAW,DONK,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'yard:eve':1.15,'yard:day':.95,'yard:night':1.3,'hills:day':.9,'hills:gold':.95,'hills:dusk':1.6,'hills:night':1.35,cell:1.15};
const F0=st(17)-.05,F1=st(18)+.1;
const frameC=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const b=70;const g=q.createLinearGradient(0,0,W,H);g.addColorStop(0,'#8a5a14');g.addColorStop(.25,'#f0c860');g.addColorStop(.5,'#9a6a1a');g.addColorStop(.75,'#ffd870');g.addColorStop(1,'#7a4a10');q.fillStyle=g;q.fillRect(0,0,W,H);q.clearRect(b,b,W-2*b,H-2*b);q.strokeStyle='rgba(60,30,0,.8)';q.lineWidth=6;q.strokeRect(b-3,b-3,W-2*b+6,H-2*b+6);q.strokeStyle='rgba(255,240,180,.6)';q.lineWidth=3;q.strokeRect(18,18,W-36,H-36);q.strokeRect(40,40,W-80,H-80);for(let i=0;i<60;i++){const a=i/60;for(const[x,y]of[[a*W,b/2],[a*W,H-b/2],[b/2,a*H],[W-b/2,a*H]]){q.fillStyle='rgba(255,230,150,.5)';q.beginPath();q.arc(x,y,5,0,7);q.fill();q.fillStyle='rgba(80,40,0,.5)';q.beginPath();q.arc(x+1.5,y+1.5,2,0,7);q.fill()}}return c})();
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.fill)S0.fill.position.copy(cam.position);S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.26;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const fr=t>F0&&t<F1;if(fr){const q=clamp((t-F0)/.6);x.globalAlpha=q*.6;x.filter='sepia(.55) saturate(1.3) contrast(1.08) blur(1.2px)';x.drawImage(R.domElement,0,0);x.filter='none';x.globalAlpha=1;x.globalAlpha=q;const k=lerp(1.08,1,1-(1-q)**3);x.save();x.translate(W/2,H/2);x.scale(k,k);x.drawImage(frameC,-W/2,-H/2);x.restore();x.globalAlpha=1}
 for(const [z,a] of[[ROAR+.15,.35],[PULL,.18],[DONK+.1,.12]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,225,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.35*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,860);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE LION',-230,104,'#fff','rgba(255,255,255,.5)','10px');ln('OF BETHLEHEM',-100,112,'#ffc93a','rgba(255,200,80,.8)','4px');ln('SAINT JEROME',15,52,'#fff','rgba(255,255,255,.5)','8px');ln('BETHLEHEM · LATE 4TH CENTURY',100,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,1).e+1.0,P(18,1).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
