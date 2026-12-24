// Saint Brendan and the Island That Swam (Navigatio Sancti Brendani, ch. X; Ireland and the Atlantic, 6th century): lit 3D cartoon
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
const cobT=(c='#8a7e74',d='#3a3430',rx=6,ry=6)=>tex(512,512,(x,w,h)=>{x.fillStyle=d;x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=-1;i<12;i++){const k=r*13+i;x.fillStyle=[c,'#9a8c7e','#746a64','#a09488'][(rnd(k)*4)|0];x.beginPath();x.roundRect(i*43+(r%2)*21+3+rnd(k+.2)*3,r*42.7+3,36+rnd(k+.5)*4,36,13);x.fill();x.fillStyle='rgba(255,245,225,.13)';x.beginPath();x.ellipse(i*43+(r%2)*21+18,r*42.7+14,11,6,0,0,7);x.fill()}},rx,ry);
const S={};
const hold=(p,o,h,off=[0,0,0])=>{p.g.add(o);const a=p.arms;p.arms=(r,l)=>{a(r,l);o.position.copy(h.position).add(V(...off))};p.arms([-.32,.8,.1],[.32,.8,.1])};

// ======== the sea
const WV=(x,z,t,a=1)=>a*(.2*Math.sin(.31*x+.83*t)+.13*Math.sin(.23*z-.61*t+1.1)+.08*Math.sin(.52*(x+z)+1.27*t+2)+.045*Math.sin(1.07*x-.71*z+1.9*t+.4)+.025*Math.sin(1.9*z+.8*x-2.6*t));
const waveN=()=>{const n=256,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),d=q.createImageData(n,n);const P2=PI*2/n;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){let dx=0,dz=0;[[3,1,.5],[1,4,.4],[5,-2,.3],[-2,7,.2],[9,5,.12],[13,-7,.08]].forEach(([a,b,w],k)=>{const ph=(a*i+b*j)*P2+k;const c_=Math.cos(ph)*w;dx+=a*c_;dz+=b*c_});const nx=-dx*.05,nz=-dz*.05,l=Math.hypot(nx,nz,1);const o=(j*n+i)*4;d.data[o]=(nx/l*.5+.5)*255;d.data[o+1]=(nz/l*.5+.5)*255;d.data[o+2]=(1/l*.5+.5)*255;d.data[o+3]=255}
 q.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(30,30);return t};
function ocean(col,env,amp=1){const geo=new T.PlaneGeometry(260,260,230,230);geo.rotateX(-PI/2);const p=geo.attributes.position,b=p.array.slice();const wn=waveN();
 const m=new T.MeshStandardMaterial({color:col,roughness:.38,metalness:.1,envMap:env,envMapIntensity:.7,normalMap:wn,normalScale:new T.Vector2(.22,.22)});const o=mesh(geo,m,[0,0,0],[0,0,0],1,{c:0});o.frustumCulled=false;
 o.tick=(t,c)=>{const cx=Math.round(c.x/1.13)*1.13,cz=Math.round(c.z/1.13)*1.13;o.position.set(cx,0,cz);for(let i=0;i<p.count;i++){const x=b[i*3]+cx,z=b[i*3+2]+cz;p.setY(i,WV(x,z,t,amp))}p.needsUpdate=true;geo.computeVertexNormals();wn.offset.set(t*.004,t*.007)};return o}
// soft ring of foam around something sitting in the water
const foamT=tex(512,256,(x,w,h)=>{for(let i=0;i<1400;i++){const a=rnd(i)*PI*2,r=.86+.14*rnd(i+.3)+.05*Math.sin(a*9);x.fillStyle=`rgba(240,248,255,${.15+.4*rnd(i+.6)})`;x.beginPath();x.ellipse(w/2+Math.cos(a)*w*.45*r,h/2+Math.sin(a)*h*.45*r,3+rnd(i+.9)*9,2+rnd(i+.2)*4,a,0,7);x.fill()}});
const foam=()=>{const m=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:foamT,transparent:true,depthWrite:false,opacity:.8}),[0,.05,0],[-PI/2,0,0],1,{c:0,r:0});return m};
function splash(n=220){const o=points(n,'#eef6ff',.2,soft('rgba(255,255,255,1)'));o.material.opacity=.9;o.v=[...Array(n)].map((_,i)=>[(rnd(i)-.5)*2,1+rnd(i+.4)*2.4,(rnd(i+.8)-.5)*2]);
 o.set=(c,t0,t,sz=[6,3],pw=3)=>{const dt=t-t0;o.visible=dt>0&&dt<2.6;if(!o.visible)return;for(let i=0;i<n;i++){const v=o.v[i],d=dt*(.6+.6*rnd(i+.1));o.p[i*3]=c.x+v[0]*sz[0]*(.4+d*.5);o.p[i*3+1]=Math.max(-.2,c.y+v[1]*pw*d-4.9*d*d);o.p[i*3+2]=c.z+v[2]*sz[1]*(.4+d*.5)}o.geo.attributes.position.needsUpdate=true;o.material.opacity=.9*(1-dt/2.6)};return o}
// ======== Jasconius, the great fish: an island of black stone that is really a back
const WL=32,CY=-1.4,VS=.8,NX=150,NA=48;
const WR=u=>{let r=.42+3.7*Math.pow(ss(0,.62,u),.85);if(u>.84)r*=Math.sqrt(Math.max(0,1-((u-.84)/.16)**2))*.75+.25*(1-ss(.84,1,u));return r};
const WB=(x,a)=>{const k=Math.max(0,Math.cos(a));return k*(.14*Math.sin(x*1.7+a*5)*Math.sin(x*.9-a*7)+.07*Math.sin(x*4.3+a*11)+.05*Math.sin(x*7.1-a*17))};
const topY=(lx,lz)=>{const u=clamp((lx+WL/2)/WL),r=WR(u);const a=Math.asin(clamp(lz/r,-.99,.99));return CY+(r*Math.cos(a)+WB(lx,a))*VS+.02};
function whale(){const g=G();const N=(NX+1)*(NA+1),pos=new Float32Array(N*3),col=[],idx=[],uv=[],base=[];
 const dark=new T.Color('#363a40'),slate=new T.Color('#5c6066'),pale=new T.Color('#8a8a84'),moss=new T.Color('#3e4a2a'),belly=new T.Color('#9aa2a8'),lip=new T.Color('#121014'),bar=new T.Color('#b8b4a4');
 for(let i=0;i<=NX;i++){const u=i/NX,x=-WL/2+u*WL,r=WR(u);for(let j=0;j<=NA;j++){const a=j/NA*PI*2;const b=WB(x,a);const yc=(r*Math.cos(a)+b)*VS,zc=(r+b*.5)*Math.sin(a);base.push([i,yc,zc]);uv.push(u*6,j/NA*2);
  const top=Math.cos(a);let c=slate.clone().lerp(dark,.5+.5*Math.sin(x*1.3+a*4)*Math.sin(x*.7));if(top<-.2)c.lerp(belly,ss(-.2,-.7,top)*(.55+.25*Math.sin(a*40)));
  if(top>.3){const n=rnd(Math.floor(x*2.3)*31+Math.floor(a*9));if(n>.72)c.lerp(pale,.55);else if(n<.18)c.lerp(moss,.6)}if(top>-.1&&top<.4&&rnd(i*7+j*3)>.9)c.lerp(bar,.6);
  if(u>.7&&Math.abs(a-PI*.63)<.035||u>.7&&Math.abs(a-(PI*2-PI*.63))<.035)c.copy(lip);if(u>.7)c.lerp(dark,.2);col.push(c.r,c.g,c.b)}}
 for(let i=0;i<NX;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
 const sk=tex(512,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){x.fillStyle=`rgba(${rnd(i)>.5?'40,36,34':'255,255,250'},${.1+rnd(i+.4)*.25})`;x.beginPath();x.ellipse(rnd(i+.1)*w,rnd(i+.2)*h,2+rnd(i+.3)*12,1+rnd(i+.5)*6,rnd(i+.7)*3,0,7);x.fill()}},1,1);
 const body=mesh(geo,M({vertexColors:true,map:sk,bumpMap:sk,bumpScale:4,roughness:.7}),[0,0,0]);body.frustumCulled=false;g.add(body);
 // stones and weed lying on the back
 const stM=[M({color:'#5a5856',flatShading:true}),M({color:'#3a3836',flatShading:true}),M({color:'#7a766c',flatShading:true})],wdM=M({color:'#3a4220'});const lumps=[];
 for(let k=0;k<110;k++){const lx=-8+rnd(k+.1)*20,lz=(rnd(k+.3)-.5)*5.2;if(Math.hypot(lx-3.2,lz-.5)<1.8)continue;const s=.07+rnd(k+.5)*.24;const m=mesh(new T.DodecahedronGeometry(s,0),stM[k%3],[0,0,0],[rnd(k)*3,rnd(k+.2)*3,0],[1,.55,1.1]);g.add(m);lumps.push([m,lx,lz,s*.25])}
 for(let k=0;k<50;k++){const lx=-10+rnd(k+7.1)*23,lz=(rnd(k+7.3)-.5)*6;const m=mesh(new T.ConeGeometry(.05,.3+rnd(k)*.3,5),wdM,[0,0,0],[(rnd(k+1)-.5)*1.2,0,(rnd(k+2)-.5)*1.2]);g.add(m);lumps.push([m,lx,lz,.1])}
 // a few bleached sticks of driftwood
 const dw=M({color:'#b8aa90',roughness:1});for(let k=0;k<3;k++){const m=cyl(.05,.06,1.4-k*.3,dw,[0,0,0],[0,k*1.3,PI/2-.1]);g.add(m);lumps.push([m,-3+k*3.5,1.5-k*1.2,.04])}
 // eye
 const eye=G(sph(.62,M({color:'#d8c8a0',roughness:.3}),[0,0,0],[1,1,.55]),mesh(new T.CircleGeometry(.38,28),new T.MeshBasicMaterial({color:'#c8861a'}),[0,0,.345],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.17,20),new T.MeshBasicMaterial({color:'#060404'}),[0,0,.347],[0,0,0],1,{c:0}),mesh(new T.CircleGeometry(.07,12),new T.MeshBasicMaterial({color:'#fff'}),[.1,.11,.349],[0,0,0],1,{c:0}));
 const lid=mesh(new T.SphereGeometry(.68,28,14,0,PI*2,0,PI/2),M({color:'#2e3034',roughness:.6}),[0,0,0],[0,0,0],[1,1,.62]);const lid2=mesh(new T.SphereGeometry(.68,28,14,0,PI*2,0,PI/2),M({color:'#2e3034',roughness:.6}),[0,0,0],[PI,0,0],[1,1,.62]);eye.add(lid,lid2);
 const eyes=[1,-1].map(s=>{const e=eye.clone(true);e.s=s;g.add(e);return e});
 // flippers and flukes
 const finS=new T.Shape();finS.moveTo(0,0);finS.bezierCurveTo(.5,.6,2.4,.5,3.4,.05);finS.bezierCurveTo(2.3,-.25,.6,-.45,0,-.3);const finG=new T.ExtrudeGeometry(finS,{depth:.14,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2});finG.translate(0,0,-.07);
 const fm=M({color:'#34363a',roughness:.65});const fins=[1,-1].map(s=>{const f=mesh(finG,fm);g.add(f);f.s=s;return f});
 const flS=new T.Shape();flS.moveTo(0,0);flS.bezierCurveTo(-.6,1.2,-1.6,2.6,-3.0,3.4);flS.bezierCurveTo(-2.4,2.1,-2.1,.9,-1.6,.25);flS.lineTo(-1.6,-.25);flS.bezierCurveTo(-2.1,-.9,-2.4,-2.1,-3.0,-3.4);flS.bezierCurveTo(-1.6,-2.6,-.6,-1.2,0,0);
 const flG=new T.ExtrudeGeometry(flS,{depth:.16,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:20});flG.translate(.3,0,-.08);flG.rotateX(PI/2);const fluke=mesh(flG,fm);g.add(fluke);
 const sp=[...Array(NX+1)].map(()=>({x:0,y:0,z:0,th:0,pit:0}));
 const o={g,body,eyes,fluke,fins,sp,
  set(t,{curl=0,wave=0,ph=0,open=0,fin=0}={}){let x=WL/2,z=0,th=0;const ds=WL/NX;for(let i=NX;i>=0;i--){const s=(NX-i)/NX;th=curl*5.2*Math.pow(s,1.3);const yw=wave*Math.sin(ph-s*5.5)*s*s*2.6;const q=sp[i];if(i<NX){x-=Math.cos(th)*ds;z-=Math.sin(th)*ds}q.x=x;q.z=z;q.y=yw;q.th=th}
   for(let i=0;i<=NX;i++){const a=sp[Math.max(0,i-1)],b=sp[Math.min(NX,i+1)];sp[i].pit=Math.atan2(b.y-a.y,(i?2:1)*ds)}
   for(let v=0;v<base.length;v++){const[i,yc,zc]=base[v],q=sp[i];pos[v*3]=q.x-Math.sin(q.th)*zc*-1*0-Math.sin(q.th)*zc;pos[v*3+1]=q.y+yc+CY;pos[v*3+2]=q.z+Math.cos(q.th)*zc}
   geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();
   const on=(m,lx,lz,dy)=>{const i=Math.round(clamp((lx+WL/2)/WL)*NX),q=sp[i];m.position.set(q.x-Math.sin(q.th)*lz,q.y+topY(lx,lz)-dy*0+dy,q.z+Math.cos(q.th)*lz)};lumps.forEach(([m,lx,lz,dy])=>on(m,lx,lz,dy));
   const ie=Math.round(.835*NX),qe=sp[ie],re=WR(.835),ae=1.32;eyes.forEach(e=>{const zc=re*Math.sin(ae)*e.s*.97;e.position.set(qe.x-Math.sin(qe.th)*zc,qe.y+CY+re*Math.cos(ae)*VS,qe.z+Math.cos(qe.th)*zc);e.rotation.set(0,(e.s>0?0:PI)-qe.th,0);e.children[4].rotation.x=-lerp(0,1.2,open);e.children[5].rotation.x=PI+lerp(0,1.15,open)});
   const iF=Math.round(.66*NX),qf=sp[iF],rf=WR(.66);fins.forEach(f=>{const zc=rf*.86*f.s;f.position.set(qf.x-Math.sin(qf.th)*zc,qf.y+CY-rf*.35*VS,qf.z+Math.cos(qf.th)*zc);f.rotation.set(f.s*(.5+.3*fin*Math.sin(t*2)),-qf.th+f.s*(-2.2),-.35)});
   const q0=sp[0];fluke.position.set(q0.x,q0.y+CY+.05,q0.z);fluke.rotation.set(0,-q0.th,q0.pit*1.6)}};
 o.set(0);return o}
// ======== the currach: oxhide over a wicker frame
const hideT=tex(1024,256,(x,w,h)=>{x.fillStyle='#8a5e34';x.fillRect(0,0,w,h);blotT(x,w,h);for(let k=0;k<6;k++){const px=k*w/5;x.strokeStyle='#1e140c';x.lineWidth=7;x.beginPath();x.moveTo(px,0);x.bezierCurveTo(px+20,h*.3,px-20,h*.7,px,h);x.stroke();x.strokeStyle='#d8b888';x.lineWidth=2;for(let y=4;y<h;y+=12){x.beginPath();x.moveTo(px-8,y);x.lineTo(px+8,y+5);x.stroke()}}x.fillStyle='#24180e';x.fillRect(0,h*.47,w,10)},1,1);
function blotT(x,w,h){for(let i=0;i<500;i++){x.fillStyle=`rgba(${rnd(i)>.5?'40,24,10':'200,150,100'},${.08+rnd(i+.3)*.12})`;x.beginPath();x.ellipse(rnd(i+.1)*w,rnd(i+.2)*h,8+rnd(i+.4)*40,4+rnd(i+.5)*16,rnd(i+.6)*3,0,7);x.fill()}}
function currach(){const g=G(),hull=G();g.add(hull);const nx=60,na=20,pts=[],ix=[],uv=[];const HL=3.3;
 for(let i=0;i<=nx;i++){const u=i/nx*2-1,bm=.92*Math.pow(Math.max(0,1-u*u),.55),dp=.72*Math.pow(Math.max(0,1-u*u),.4)+.02,gy=.55+.4*u**4;for(let j=0;j<=na;j++){const a=(j/na-.5)*PI;pts.push(u*HL,gy-dp*Math.cos(a)-(.55-.4)*0,bm*Math.sin(a));uv.push(i/nx,j/na)}}
 for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,b,a+1,b,b+1,a+1)}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
 hull.add(mesh(geo,M({map:hideT,roughness:.5,side:2})));
 const wk=M({color:'#b8945a',roughness:.9}),wd=M({map:TX.wood('#6a4a2a',2)});
 // gunwales, ribs and thwarts
 for(const s of[-1,1]){const c=[];for(let i=0;i<=30;i++){const u=i/30*2-1;c.push(V(u*HL,.55+.4*u**4+.02,s*.92*Math.pow(Math.max(0,1-u*u),.55)))}hull.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c),60,.045,8),wd))}
 for(let k=1;k<12;k++){const u=k/12*2-1,bm=.92*Math.pow(1-u*u,.55),dp=.72*Math.pow(1-u*u,.4),gy=.55+.4*u**4;const c=[];for(let j=0;j<=10;j++){const a=(j/10-.5)*PI;c.push(V(u*HL,gy-dp*Math.cos(a)*.96,bm*Math.sin(a)*.96))}hull.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c),20,.022,6),wk))}
 for(const u of[-.55,-.2,.2,.55]){const bm=.92*Math.pow(1-u*u,.55);hull.add(box(.2,.05,bm*1.9,wd,[u*HL,.32,0]))}
 // mast, yard and sail with a red cross
 const mast=G(cyl(.06,.07,4.2,wd,[0,2.2,0]),cyl(.03,.03,2.7,wd,[0,3.9,0],[PI/2,0,0]));mast.position.x=.6;hull.add(mast);
 const sg=new T.PlaneGeometry(2.6,2.3,16,12),sp=sg.attributes.position,sb=sp.array.slice();const sail=mesh(sg,M({map:tex(256,256,(x,w,h)=>{x.fillStyle='#e6d8b8';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=5){x.fillStyle='rgba(120,90,50,.1)';x.fillRect(i,0,2,h)}x.fillStyle='rgba(120,90,50,.12)';for(let i=0;i<4;i++)x.fillRect(i*64,0,3,h);x.strokeStyle='#a8282a';x.lineWidth=16;x.beginPath();x.moveTo(w/2,52);x.lineTo(w/2,h-40);x.moveTo(w*.28,h*.43);x.lineTo(w*.72,h*.43);x.stroke();x.lineWidth=9;x.beginPath();x.arc(w/2,h*.43,34,0,7);x.stroke()}),side:2,roughness:.95}),[0,0,0],[0,PI/2,0]);sail.position.set(.6,2.7,0);hull.add(sail);
 const oar=()=>{const o=G(cyl(.025,.025,2.4,wd,[0,0,0]),box(.03,.5,.16,wd,[0,-1.2,0]));return o};const oars=[-1,1].map(s=>{const o=oar();o.position.set(-.4,.62,s*.95);hull.add(o);o.s=s;return o});
 const steer=G(cyl(.03,.03,2.6,wd,[0,0,0]),box(.04,.6,.2,wd,[0,-1.25,0]));steer.position.set(-3.2,.95,.25);steer.rotation.set(.2,0,-.75);hull.add(steer);ink(hull);
 const o={g,hull,sail,oars,
  set(t,{sail:sf=1,row=0,billow=1}={}){sail.visible=sf>0;for(let i=0;i<sp.count;i++){const x=sb[i*3],y=sb[i*3+1];const k=1-(x/1.3)**2,m=1-((y-.1)/1.15)**2;sp.setZ(i,(.32+.06*Math.sin(t*2.1+y))*billow*Math.max(0,k)*Math.max(0,m*.7+.3))}sp.needsUpdate=true;sg.computeVertexNormals();
   oars.forEach(q=>{const a=t*3.2;q.visible=row>0;q.rotation.set(q.s*(1.15+.18*Math.sin(a)),.45*Math.cos(a),0)})}};
 o.set(0);return o}
// float a boat on the waves
const ride=(B,x,z,yaw,t,amp=1,sink=.42)=>{const h=WV(x,z,t,amp),hx=WV(x+1.5,z,t,amp)-WV(x-1.5,z,t,amp),hz=WV(x,z+.8,t,amp)-WV(x,z-.8,t,amp);B.g.position.set(x,h-sink,z);B.g.rotation.set(Math.atan2(hz,1.6)*.6*Math.cos(yaw),yaw,Math.atan2(hx,3)*.8)};
// ======== fire, cauldron
const flameT=tex(64,128,(x,w,h)=>{const q=x.createRadialGradient(32,92,2,32,80,58);q.addColorStop(0,'rgba(255,250,210,1)');q.addColorStop(.3,'rgba(255,190,70,.9)');q.addColorStop(.7,'rgba(230,80,20,.4)');q.addColorStop(1,'rgba(160,30,0,0)');x.fillStyle=q;x.beginPath();x.moveTo(32,4);x.bezierCurveTo(60,60,62,110,32,124);x.bezierCurveTo(2,110,4,60,32,4);x.fill()});
function fire(sz=1){const g=G();const fl=[...Array(6)].map((_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:flameT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));g.add(s);return s});
 const logs=G();const lm=M({color:'#3a2414',roughness:1}),em=M({color:'#ff7a2a',emissive:'#ff5a10',emissiveIntensity:1.4});for(let i=0;i<5;i++)logs.add(cyl(.05,.06,.7,i%2?lm:lm,[0,.06,0],[PI/2,i*1.1,0]));logs.add(sph(.18,em,[0,.03,0],[1.2,.35,1.2]));g.add(logs);
 const smoke=[...Array(10)].map((_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft('rgba(70,64,62,1)'),transparent:true,depthWrite:false,opacity:.3}));g.add(s);return s});
 const emb=points(40,'#ffb050',.06,soft('rgba(255,200,120,1)'));emb.material.blending=T.AdditiveBlending;g.add(emb);
 const l=new T.PointLight('#ff9a4a',14,14,1.6);l.position.y=.6;l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.004;g.add(l);const gl=glow('rgba(255,150,60,1)',3.2);gl.position.y=.4;g.add(gl);
 g.set=(t,k=1)=>{g.visible=k>.01;fl.forEach((s,i)=>{const f=1+.18*Math.sin(t*(9+i*1.7)+i)+.1*Math.sin(t*23+i*3);s.scale.set((.42+.12*rnd(i))*sz*k,(.8+.4*rnd(i+.3))*sz*k*f,1);s.position.set((rnd(i+.5)-.5)*.3*sz,.32*sz*k*f,(rnd(i+.7)-.5)*.3*sz)});
  smoke.forEach((s,i)=>{const p=((t*.3+i/10)%1);s.position.set(.3*Math.sin(i*2+t*.4)+p*.8,.8+p*4*sz,.2*Math.cos(i*3));s.scale.setScalar((.6+p*2.2)*sz);s.material.opacity=.16*Math.sin(p*PI)*k});
  for(let i=0;i<40;i++){const p=((t*.5*(.6+rnd(i))+rnd(i+.3))%1);emb.p.set([(rnd(i+.1)-.5)*.6+.3*Math.sin(t*2+i)*p,.2+p*2.2*sz,(rnd(i+.2)-.5)*.6],i*3)}emb.geo.attributes.position.needsUpdate=true;emb.visible=k>.3;
  l.intensity=14*k*(1+.12*Math.sin(t*13)+.08*Math.sin(t*29));gl.material.opacity=.5*k};return g}
function cauldron(){const g=G(),ir=M({color:'#262422',metalness:.6,roughness:.45}),wd=M({map:TX.wood('#5a4028',1)});
 const pot=mesh(new T.LatheGeometry([[0,0],[.18,.01],[.3,.08],[.34,.22],[.32,.38],[.27,.44],[.29,.47]].map(p=>new T.Vector2(...p)),30),Object.assign(ir,{side:2}));const pg=G(pot);pg.position.y=.55;g.add(pg);
 const wat=mesh(new T.CircleGeometry(.27,24),M({color:'#6a5a3a',roughness:.2}),[0,.42,0],[-PI/2,0,0]);pg.add(wat);
 for(let i=0;i<3;i++){const a=i/3*PI*2;const st=cyl(.03,.035,1.9,wd,[0,0,0]);span(st,V(Math.cos(a)*.75,0,Math.sin(a)*.75),V(0,1.65,0));g.add(st)}g.add(cyl(.008,.008,.62,ir,[0,1.33,0]));
 const bub=[...Array(14)].map((_,i)=>{const b=sph(.02,M({color:'#8a7a5a',roughness:.1}),[0,0,0]);pg.add(b);return b});
 const steam=[...Array(8)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:soft('rgba(240,240,240,1)'),transparent:true,depthWrite:false,opacity:0}));pg.add(s);return s});
 g.set=(t,boil=0)=>{bub.forEach((b,i)=>{const p=((t*2.4+rnd(i))%1);b.visible=boil>.05;const r=.2*Math.sqrt(rnd(i+.4));b.position.set(Math.cos(i*2.4)*r,.42+.02*Math.sin(p*PI),Math.sin(i*2.4)*r);b.scale.setScalar(boil*(.4+1.4*Math.sin(p*PI)))});
  steam.forEach((s,i)=>{const p=((t*.4+i/8)%1);s.position.set(.15*Math.sin(i*2+t),.5+p*1.4,.15*Math.cos(i*3));s.scale.setScalar(.3+p*.9);s.material.opacity=.32*boil*Math.sin(p*PI)})};ink(g);return g}
function chalice(){return ink(G(mesh(new T.LatheGeometry([[0,0],[.07,0],[.06,.015],[.015,.04],[.012,.1],[.025,.12],[.012,.14],[.05,.16],[.07,.22],[.072,.25]].map(p=>new T.Vector2(...p)),24),Object.assign(goldM.clone(),{side:2}))))}
function lantern(){const g=G(),fr=M({color:'#2a2420',metalness:.5,roughness:.5});g.add(box(.16,.02,.16,fr,[0,.12,0]),box(.16,.02,.16,fr,[0,-.12,0]),mesh(new T.ConeGeometry(.11,.1,4),fr,[0,.18,0],[0,PI/4,0]),mesh(new T.TorusGeometry(.04,.008,6,12),fr,[0,.25,0]));
 g.add(mesh(new T.BoxGeometry(.13,.22,.13),new T.MeshBasicMaterial({color:'#ffd890',transparent:true,opacity:.75})));const l=new T.PointLight('#ffb060',4,8,1.6);g.add(l);const gl=glow('rgba(255,190,100,1)',1.1);g.add(gl);g.tick=t=>{l.intensity=4*(1+.1*Math.sin(t*11))};g.l=l;return g}
// ======== people
function brendan(){const p=person({robe:'#e2d6bc',skin:'#e6b08e',hair:'#d8d2c8',bald:1,beard:3,beardC:'#e4e0d8',brow:'#d8d2c8',iris:'#2a4a6a',seed:.4,nose:'#d08a70',wide:1.0,belt:'#5a3a22',bh:.03});
 cloak(p,'#5a4632',{border:'#c8a050',w:1.03});p.g.add(mesh(new T.TorusGeometry(.2,.075,10,28),M({map:TX.cloth('#4a3a2a',3,1)}),[0,1.5,-.04],[PI/2+.15,0,0],[1.12,1,1.2]));
 p.hd.add(sph(.2,M({color:'#d8d2c8',roughness:.9}),[0,-.06,-.12],[1.12,1.1,.85]));
 const staff=G(cyl(.025,.03,2.1,M({map:TX.wood('#6a4a2a',1)}),[0,0,0]),mesh(new T.TorusGeometry(.09,.025,8,16,PI*1.3),M({map:TX.wood('#6a4a2a',1)}),[.06,1.08,0],[0,0,-.4]));p.staff=staff;p.g.add(staff);staff.visible=false;
 feetOf(p,'#5a3a22','#e6b08e');p.re=()=>{reset(p);staff.visible=false};return p}
const MK=[{robe:'#6e5a44',skin:'#ecbc98',hair:'#7a3a1a',beard:1},{robe:'#8a8070',skin:'#d8a07a',hair:'#1a1410',beard:0},{robe:'#4e4034',skin:'#f0c4a4',hair:'#c89a5a',beard:2},{robe:'#7a6a58',skin:'#c88a64',hair:'#3a2618',beard:3},{robe:'#5e5448',skin:'#e4b090',hair:'#a85a2a',beard:0}];
function monk(i){const o=MK[i];const p=person({robe:o.robe,skin:o.skin,hair:o.hair,bald:1,beard:o.beard,beardC:o.hair,seed:.2+i*.23,iris:['#3a5a2a','#2a1a10','#3a4a6a','#2a1a10','#4a3a2a'][i],nose:'#c88060',wide:[1.08,.92,1.15,1,.96][i],belt:'#2a1e14'});
 p.hd.add(sph(.2,M({color:o.hair,roughness:.9}),[0,-.06,-.12],[1.12,1.1,.85]));feetOf(p,'#4a3020',o.skin);
 p.g.add(mesh(new T.TorusGeometry(.2,.07,10,28),M({map:TX.cloth(o.robe,3,1)}),[0,1.5,-.04],[PI/2+.15,0,0],[1.1,1,1.2]));p.re=()=>reset(p);return p}
const kneel=(p,d=.5)=>{p.g.position.y-=d;p.hd.rotation.x=.2};
const sit=(p)=>{p.g.position.y-=.62};
// ======== sets
const SKY={day:{top:'#2a64b8',mid:'#8ab8e0',bot:'#e6eef0',cd:'#c8ccd4',cl:'#ffffff',sun:'#fff4d0',sd:[.4,.7,-.6],cov:.35,brk:.6,speed:.5},
 gold:{top:'#3a5aa0',mid:'#d8a890',bot:'#ffd8a0',cd:'#c89a90',cl:'#fff0d8',sun:'#ffc870',sd:[-.5,.2,-.8],cov:.4,brk:.85,speed:.4},
 morn:{top:'#4a74b8',mid:'#c8b8b0',bot:'#ffd8a8',cd:'#a8a0a8',cl:'#fff4e0',sun:'#ffd8a0',sd:[.3,.14,1],cov:.45,brk:.8,speed:.4},
 dusk:{top:'#141a44',mid:'#5a3a6a',bot:'#e0704a',cd:'#2a2448',cl:'#a8607a',sun:'#ff8a50',sd:[.6,.04,-.8],cov:.5,brk:.7,speed:.3},
 night:{top:'#02040e',mid:'#06102a',bot:'#14244a',cd:'#0a1228',cl:'#223258',sun:'#c8d8ff',sd:[-.4,.5,-.8],cov:.12,brk:.3,speed:.2},
 dawn:{top:'#2a3a7a',mid:'#c87a8a',bot:'#ffb070',cd:'#6a4a6a',cl:'#ffc0a0',sun:'#ffb060',sd:[-.7,.06,-.7],cov:.4,brk:.9,speed:.4},
 sun:{top:'#3a5ab0',mid:'#f0a878',bot:'#ffe0a0',cd:'#d88a70',cl:'#fff0c8',sun:'#ffd070',sd:[.0,.08,-1],cov:.3,brk:1,speed:.35}};
const SEA={day:'#1e5a78',gold:'#2a4a68',morn:'#3a7a8a',dusk:'#2a3458',night:'#0a1630',dawn:'#3a4a6a',sun:'#24486a'};
const FOG={day:['#b8ccd8',.006],gold:['#e0b8a0',.007],morn:['#d8c8c0',.006],dusk:['#4a3a5a',.013],night:['#0a1428',.012],dawn:['#c89090',.008],sun:['#f0c8a0',.006]};
const SUN={day:['#fff0d8',2.6],gold:['#ffc890',2.4],morn:['#ffd8b0',2.4],dusk:['#ff9a70',1.4],night:['#8aa8ff',1.0],dawn:['#ffb090',2.0],sun:['#ffd090',2.6]};
const HEMI={day:['#a8c8f0','#3a4a50',1.1],gold:['#c8b0c0','#3a3040',1.1],morn:['#c0c8e0','#4a4a40',1.1],dusk:['#7a6aa8','#2a2034',1.2],night:['#4a5a98','#10121e',1.0],dawn:['#b8a0c8','#3a3448',1.2],sun:['#d8c0c0','#3a3040',1.1]};
const FILL={day:['#e8f0ff',.5],gold:['#ffe0c8',.6],morn:['#fff0e0',.6],dusk:['#c8a8ff',.9],night:['#a8b8ff',.7],dawn:['#ffd0c0',.9],sun:['#ffe8d0',.6]};
function stars(s,n=600){const st_=points(n,'#fff',.55);for(let i=0;i<n;i++){const a=rnd(i)*PI*2,b=.08+rnd(i+.5)*1.3;st_.p.set([Math.cos(a)*Math.cos(b)*140,Math.sin(b)*140,Math.sin(a)*Math.cos(b)*140],i*3)}st_.material.fog=false;s.add(st_);return st_}
function sunDisc(s,dir,col,sz){s=s.dome;const d=V(...dir).normalize();const g=glow(col,sz);g.position.copy(d.multiplyScalar(120));s.add(g);const g2=glow(col,sz*.25);g2.position.copy(g.position);s.add(g2);return g}
function common(s,mode,amp=1){s.dome=G();s.add(s.dome);s.sky=stormSky(SKY[mode]);s.dome.add(s.sky);const[fc,fd]=FOG[mode];s.fog=new T.FogExp2(fc,fd);
 const pm=new T.PMREMGenerator(R),es=new T.Scene();es.add(stormSky(SKY[mode]));const env=pm.fromScene(es,.02,.1,400).texture;
 s.sea=ocean(SEA[mode],env,amp);s.add(s.sea);if(mode=='night'||mode=='dusk')s.stars=stars(s.dome,mode=='night'?900:220);
 if(mode=='night'){const mn=glow('rgba(230,236,255,1)',9);mn.position.set(-40,38,-80);s.dome.add(mn);const m2=mesh(new T.CircleGeometry(2.2,40),new T.MeshBasicMaterial({color:'#f4f6ff',fog:false}),[-40,38,-80]);m2.lookAt(0,0,0);s.dome.add(m2)}
 else sunDisc(s,SKY[mode].sd,mode=='day'?'rgba(255,250,230,1)':'rgba(255,200,120,1)',mode=='day'?14:30);
 const[hc,hg,hi]=HEMI[mode];s.add(new T.HemisphereLight(hc,hg,hi));const[sc,si]=SUN[mode];const d=SKY[mode].sd;s.sun=dirL(s,[d[0]*60,Math.max(d[1],.25)*60,d[2]*60],si,sc,16,[0,0,0]);s.sun.shadow.camera.far=200;
 s.fl=new T.DirectionalLight(FILL[mode][0],FILL[mode][1]);s.add(s.fl,s.fl.target);
 s.at=(p,x,z,ry=0,dy=0)=>{p.g.visible=true;p.g.position.set(x,dy,z);p.g.rotation.set(0,ry,0)};
 s.tick=t=>{s.sky.tick(t);s.lan&&s.lan.tick(t)};s.post=t=>{s.sea.tick(t,cam.position);s.dome.position.copy(cam.position);const f=cam.getWorldDirection(V());const c=cam.position.clone().addScaledVector(f,8);c.y=0;s.sun.position.set(c.x+d[0]*60,Math.max(d[1],.25)*60,c.z+d[2]*60);s.sun.target.position.copy(c)}}
S.sea=(mode='day')=>{const s=new T.Scene();common(s,mode);
 s.B=currach();s.add(s.B.g);s.Br=brendan();s.add(s.Br.g);s.mk=[0,1,2,3,4].map(i=>{const p=monk(i);s.add(p.g);return p});
 s.W=whale();s.add(s.W.g);s.fm=foam();s.add(s.fm);s.fire=fire();s.add(s.fire);s.pot=cauldron();s.add(s.pot);s.sp=splash();s.add(s.sp);s.sp2=splash(160);s.add(s.sp2);
 s.lan=lantern();s.add(s.lan);s.cup=chalice();s.add(s.cup);s.cr=K.cross(1.6,'#5a4028');s.add(ink(s.cr));
 s.cand=[0,1].map(i=>{const c=K.candle();c.l.castShadow=false;s.add(c);return c});
 s.reset=()=>{s.Br.re();s.mk.forEach(m=>m.re());[s.Br,...s.mk].forEach(p=>p.g.visible=false);s.fire.scale.setScalar(1);s.pot.position.set(0,0,0);[s.W.g,s.fm,s.fire,s.pot,s.lan,s.cup,s.cr,...s.cand,s.sp,s.sp2].forEach(o=>o.visible=false);s.B.g.visible=true;s.W.g.position.set(0,0,0);s.W.g.rotation.set(0,0,0);s.W.set(0);s.fire.set(0,0);s.B.set(0,{})};return s};
// the coast of Kerry: a cove of sand between cliffs
const CE=x=>-9+21*ss(5,11,Math.abs(x));
const cn=(x,z)=>.8*Math.sin(x*.4+z*.3)+.5*Math.sin(x*1.1-z*.7)+.25*Math.sin(x*2.3+z*1.9);
const CH=(x,z)=>{const e=CE(x)+.6*Math.sin(x*.9);const cliff=(8.5+cn(x,z))*ss(e+1.6,e-1.2,z);const beach=clamp(1.1-.17*(z+9),-2.2,1.5)+.04*Math.sin(x*2+z*3);return Math.max(cliff,beach,-3)};
S.coast=(mode='morn')=>{const s=new T.Scene();common(s,mode,.8);
 const geo=new T.PlaneGeometry(90,70,260,200);geo.rotateX(-PI/2);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,CH(p.getX(i),p.getZ(i)));geo.computeVertexNormals();
 const nm=geo.attributes.normal,cl=[],gr=new T.Color('#5a8a3a'),gr2=new T.Color('#7a9a4a'),rk=new T.Color('#5a5a58'),rk2=new T.Color('#7a7268'),sd=new T.Color('#d8c090'),ws=new T.Color('#8a7a5a');
 for(let i=0;i<p.count;i++){const y=p.getY(i),ny=nm.getY(i),x=p.getX(i),z=p.getZ(i);let c;if(y<1.6&&ny>.8){c=sd.clone().lerp(ws,ss(.4,-.3,y))}else if(ny>.72)c=gr.clone().lerp(gr2,.5+.5*Math.sin(x*.7+z*.5));else{c=rk.clone().lerp(rk2,.5+.5*Math.sin(y*3+x*.8));if(rnd(i)>.93)c.lerp(new T.Color('#c8903a'),.4)}cl.push(c.r,c.g,c.b)}
 geo.setAttribute('color',new T.Float32BufferAttribute(cl,3));const rkT=tex(512,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<1500;i++){x.fillStyle=`rgba(${rnd(i)>.5?'0,0,0':'255,255,255'},.15)`;x.fillRect(rnd(i+.1)*w,rnd(i+.2)*h,2+rnd(i+.3)*14,1+rnd(i+.4)*4)}},14,14);
 s.add(mesh(geo,M({vertexColors:true,map:rkT,bumpMap:rkT,bumpScale:3,roughness:.95}),[0,0,0],[0,0,0],1,{c:0}));
 K.tufts(s,400,CH,i=>{const x=(rnd(i)>.5?1:-1)*(9+rnd(i+.3)*12);const z=CE(x)-1.5-rnd(i+.6)*12;return[x,z]},'#6a8a3a');
 // far headlands
 const hm=K.mountains(-60,10,'#5a6a7a',13,240);hm.rotation.y=PI;hm.position.z=70;s.add(hm);
 // a stone cross on the cliff and the beehive cells of the monastery
 const stn=M({map:stoneT('#8a8478',1,1)});const cr=G(box(.3,2.2,.2,stn,[0,1.1,0]),box(1.1,.28,.2,stn,[0,1.6,0]),mesh(new T.TorusGeometry(.32,.07,8,24),stn,[0,1.6,0]));cr.position.set(-9,CH(-9,0),0);cr.rotation.y=.4;s.add(ink(cr));
 for(let k=0;k<3;k++){const x=-13-k*2.6,z=-3+k*1.6;const bh=mesh(new T.SphereGeometry(1.2,24,14,0,PI*2,0,PI/2),M({map:stoneT('#7a746a',2,1)}),[x,CH(x,z)-.1,z],[0,0,0],[1,1.25,1]);s.add(bh)}
 s.B=currach();s.add(s.B.g);s.Br=brendan();s.add(s.Br.g);s.mk=[0,1,2,3,4].map(i=>{const p=monk(i);s.add(p.g);return p});
 const tarM=M({color:'#0c0a08',roughness:.2});s.pot=G(mesh(new T.LatheGeometry([[0,0],[.2,0],[.24,.2],[.22,.3]].map(p=>new T.Vector2(...p)),20),Object.assign(tarM.clone(),{color:new T.Color('#3a2a1a'),side:2})),mesh(new T.CircleGeometry(.21,20),tarM,[0,.27,0],[-PI/2,0,0]));s.add(ink(s.pot));
 s.brush=G(cyl(.015,.015,.5,M({color:'#8a6a40'}),[0,.25,0]),cyl(.03,.02,.1,M({color:'#1a1410'}),[0,0,0]));
 s.reset=()=>{s.Br.re();s.mk.forEach(m=>m.re());[s.Br,...s.mk].forEach(p=>p.g.visible=false);s.pot.visible=false;s.B.set(0,{sail:0})};return s};

// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const at=(s,p,x,z,ry=0,dy=0)=>s.at(p,x,z,ry,dy);
const ryTo=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
const wpos=o=>{o.updateWorldMatrix(true,true);return o.getWorldPosition(V())};
const E3=x=>x*x*(3-2*x);
const QY=new T.Quaternion(),UPV=V(0,1,0);
// put a person in the boat (local boat coords, x forward)
const inB=(s,p,lx,lz,ry=PI/2,dy=0)=>{const B=s.B.g;B.updateMatrixWorld(true);p.g.visible=true;p.g.position.copy(B.localToWorld(V(lx,-.2+dy,lz)));QY.setFromAxisAngle(UPV,ry);p.g.quaternion.copy(B.quaternion).multiply(QY)};
// put a person on the whale's back (local whale coords)
const onW=(s,p,lx,lz,ry=0,dy=0)=>{const W=s.W.g;W.updateMatrixWorld(true);p.g.visible=true;p.g.position.copy(W.localToWorld(V(lx,topY(lx,lz)+dy,lz)));p.g.rotation.set(0,ry+W.rotation.y,0)};
const onWo=(s,o,lx,lz,dy=0)=>{const W=s.W.g;W.updateMatrixWorld(true);o.visible=true;o.position.copy(W.localToWorld(V(lx,topY(lx,lz)+dy,lz)))};
const run=(p,t,sp=9)=>{const w=Math.sin(t*sp);p.arms([-.42,1.55+.15*w,.3],[.42,1.55-.15*w,.3]);p.step(t,sp,.22);return Math.abs(w)*.04};
const pray=(p)=>{p.arms([-.06,1.25,.36],[.06,1.25,.36])};
const MOVE=P(0,1).s,RISE=P(8,1).s,REV=st(9),PULL=P(10,1).s,OFF=P(10,2).s,LAST=P(17,1).s,FLK=P(11,0).s+1.2,CURL=P(14,1).s;
// whale on the surface, still as rock; then stirring
const WY=-.05;
const wh=(s,t,o={})=>{const W=s.W;W.g.visible=true;const{x=0,z=0,yaw=0,y=WY,pitch=0,roll=0}=o;W.g.position.set(x,y+.05*Math.sin(t*.4),z);W.g.rotation.set(roll,yaw,pitch);W.set(t,o);s.fm.visible=o.foam!==0;s.fm.position.set(x,.06,z);s.fm.rotation.set(-PI/2,0,yaw);s.fm.scale.set(WL*.9,8.4,1);s.fm.material.opacity=o.foam==null?.6:o.foam};
const MOOR=[1.2,4.9];
const moored=(s,t)=>{const W=s.W.g;W.updateMatrixWorld(true);const w=W.localToWorld(V(MOOR[0],0,MOOR[1]));ride(s.B,w.x,w.z,W.rotation.y,t,1,.3);s.B.set(t,{sail:0})};
const camp=(s,t,k=1,boil=0)=>{onWo(s,s.fire,3.2,.5,0);s.fire.set(t,k);onWo(s,s.pot,3.2,.5,-.02);s.pot.set(t,boil)};
// 0 hook: a fire on a bare island at dawn
add(0,MOVE-.12,'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t);moored(s,t);camp(s,t,1,.5);const R_=[[1.6,-.6],[4.6,-.8],[4.8,1.6],[1.8,1.8]];s.mk.slice(0,4).forEach((m,i)=>{const[x,z]=R_[i];onW(s,m,x,z,ryTo(x,z,3.2,.5));m.arms([-.3,1.0,.3],[.3,1.0,.3]);m.face(t,{open:.8,smile:.4})});inB(s,s.Br,.4,.1,0);s.Br.face(t,{ly:.4,lx:-.3,smile:.2});
 const e=E3(u);look([lerp(18,12,e),lerp(10,5.5,e),lerp(20,13,e)],[2.0,.6,0],40)});
add(MOVE-.12,st(1),'sea:dawn',(s,t,u)=>{s.tick(t);const k=ss(MOVE,MOVE+1.2,t);wh(s,t,{y:WY+.7*k,roll:.06*k*Math.sin(t*2.2),pitch:.03*k,wave:.3*k,ph:t*2});moored(s,t);camp(s,t,1,1);s.sp.set(V(2,0,4.2),MOVE+.1,t,[8,2],2.4);
 const R_=[[1.6,-.6],[4.6,-.8],[4.8,1.6],[1.8,1.8]];s.mk.slice(0,4).forEach((m,i)=>{const[x,z]=R_[i];onW(s,m,x,z,ryTo(x,z,3.2,.5)+k*(i%2?.5:-.5));m.arms([-.45,1.4+.4*k,.3],[.45,1.4+.4*k,.3]);m.face(t,{open:1,fear:k,mouth:.2+.4*k})});inB(s,s.Br,.4,.1,0);s.Br.face(t,{fear:.3*k,open:1});
 const[a,b]=sh(t*4,.06*k);look([11+a,4.2+b,12.5],[2.6,1.0+b*.5,.2],40)});
// 1 Ireland, the sixth century (title)
add(st(1),st(2),'coast:morn',(s,t,u)=>{s.tick(t);s.B.g.position.set(0,CH(0,-4.5)+.19,-4.5);s.B.g.rotation.set(0,-PI/2,0);s.B.set(t,{sail:0});at(s,s.Br,9.6,5.6,0,CH(9.6,5.6));s.Br.staff.visible=true;s.Br.staff.position.set(-.38,1.0,.12);
 const e=E3(u);look([lerp(-2,2,e),lerp(13,11,e),lerp(32,28,e)],[0,1,-4],46)});
// 2 an abbot named Brendan
const cliff=(s,t)=>{const h=CH(9.6,5.6);at(s,s.Br,9.6,5.6,.15,h);s.Br.staff.visible=true;s.Br.staff.position.set(-.4,1.0,.14);s.Br.arms([-.36,1.18,.16],[.3,.82,.1]);s.Br.face(t,{open:.85,ly:.15,smile:.2});s.B.g.position.set(0,CH(0,-4.5)+.19,-4.5);s.B.g.rotation.set(0,-PI/2,0);return h};
add(st(2),P(2,1).s-.12,'coast:morn',(s,t,u)=>{s.tick(t);const h=cliff(s,t);const[c,hh]=front(s.Br,lerp(1.25,1.05,u),.35,-.12);look(c,[hh[0],hh[1]-.15,hh[2]],36)});
add(P(2,1).s-.12,st(3),'coast:morn',(s,t,u)=>{s.tick(t);const h=cliff(s,t);s.Br.face(t,{open:.85,ly:.3,smile:.3});const e=E3(u);look([10.3,h+2.3+e*.4,5.6-2.0-e*.8],[lerp(9.4,7,e),h+lerp(1.4,-2,e),lerp(8,40,e)],lerp(38,46,e))});
// 3 his boat: wicker, oxhide, tar
const beach=(s,t)=>{s.B.g.position.set(0,CH(0,-4.5)+.19,-4.5);s.B.g.rotation.set(0,-PI/2,0);s.B.set(t,{sail:0})};
add(st(3),P(3,1).s-.12,'coast:morn',(s,t,u)=>{s.tick(t);beach(s,t);const e=E3(u);look([lerp(1.6,1.0,e),3.6,lerp(-7.6,-4.6,e)],[0,.3,lerp(-5.0,-3.6,e)],40)});
add(P(3,1).s-.12,P(3,2).s-.12,'coast:morn',(s,t,u)=>{s.tick(t);beach(s,t);const e=E3(u);look([lerp(3.6,3.0,e),1.2,lerp(-7.4,-3.6,e)],[0,.45,lerp(-5.4,-2.6,e)],38)});
add(P(3,2).s-.12,st(4),'coast:morn',(s,t,u)=>{s.tick(t);beach(s,t);const m=s.mk[0];at(s,m,1.25,-3.7,-.5,CH(1.25,-3.7));kneel(m,.45);s.pot.position.set(1.3,CH(1.3,-3.0),-3.0);s.pot.visible=true;
 if(!s.brush.parent)m.g.add(s.brush);const w=Math.sin(t*3.2);m.arms([-.25,1.0,.48+.06*w],[.25,.85,.25]);s.brush.position.copy(m.hR.position);s.brush.rotation.set(0,0,-1.1+.2*w);m.face(t,{open:.75,ly:-.4,smile:.3});
 const at_=s.mk[2];at(s,at_,-1.4,-2.4,PI/2+.5,CH(-1.4,-2.4));at_.arms([-.3,.9,.2],[.3,.9,.2]);at_.face(t,{lx:.4,smile:.4});look([3.6,1.7,-1.2],[1.0,.8,-3.7],36)});
// 4 for weeks they sailed
const sailX=t=>t*1.6;
const crew=(s,t,sing=0)=>{const sp=[[-1.5,.35],[-1.5,-.35],[-.3,.38],[-.3,-.38],[1.55,0]];s.mk.forEach((m,i)=>{const[x,z]=sp[i];inB(s,m,x,z,PI/2,0);sit(m);m.arms([-.26,.95,.25],[.26,.95,.25]);m.face(t,{open:.8,ly:.2,mouth:sing?.2+.14*Math.abs(Math.sin(t*2.2+i)):.08,smile:.3})});inB(s,s.Br,2.4,0,PI/2,.36);s.Br.face(t,{open:.85,ly:.2,smile:.3})};
add(st(4),P(4,2).s-.12,'sea:day',(s,t,u)=>{s.tick(t);const x=sailX(t);ride(s.B,x,0,0,t,1,.3);s.B.set(t,{});crew(s,t,1);look([x+lerp(10,6,u),lerp(6,4,u),lerp(12,9,u)],[x,1.4,0],40)});
add(P(4,2).s-.12,st(5),'sea:gold',(s,t,u)=>{s.tick(t);const x=sailX(t);ride(s.B,x,0,0,t,1,.3);s.B.set(t,{});crew(s,t,1);const B=s.B.g;B.updateMatrixWorld(true);const c=B.localToWorld(V(lerp(1.2,.6,u),1.7,2.9)),q=B.localToWorld(V(-.9,.9,0));look(c.toArray(),q.toArray(),44)});
// 5 Holy Saturday: a strange black island
const IX=-18;
add(st(5),P(5,1).s-.12,'sea:dusk',(s,t,u)=>{s.tick(t);wh(s,t,{foam:.4});const x=lerp(IX,IX+5,u);ride(s.B,x,4.6,0,t,1,.3);s.B.set(t,{billow:.6});crew(s,t,0);look([x-4,3.2,11],[x+12,.4,0],42)});
add(P(5,1).s-.12,P(5,2).s-.12,'sea:dusk',(s,t,u)=>{s.tick(t);wh(s,t,{foam:.4});const x=lerp(-6,-2.5,E3(u));ride(s.B,x,4.7,0,t,1,.3);s.B.set(t,{billow:.3});crew(s,t,0);s.Br.face(t,{open:1,awe:.4,lx:-.4});look([x+9,1.4,13],[x+2,.6,2],40)});
add(P(5,2).s-.12,st(6),'sea:dusk',(s,t,u)=>{s.tick(t);wh(s,t,{foam:.4});moored(s,t);const e=E3(u);look([lerp(-6,4,e),8.5,lerp(-2.5,-2,e)],[lerp(-5,5,e),1.2,lerp(.8,.6,e)],42)});
// 6 they prayed all night; Brendan stayed in the boat
const night=(s,t)=>{wh(s,t,{foam:.3});moored(s,t);const K_=[[.6,1.6],[1.8,2.0],[3.0,1.7],[1.2,.7],[2.6,.8]];s.mk.forEach((m,i)=>{const[x,z]=K_[i];onW(s,m,x,z,0.15*(i-2));kneel(m,.42);pray(m);m.hd.rotation.x=.3;m.face(t,{open:.3,ly:-.4})});onWo(s,s.lan,1.9,1.2,.15)};
add(st(6),P(6,2).s-.12,'sea:night',(s,t,u)=>{s.tick(t);night(s,t);inB(s,s.Br,.4,0,-PI/2+.3,0);sit(s.Br);look([lerp(-2.4,-1.8,u),2.8,lerp(6.6,6.0,u)],[2.0,1.9,1.4],40)});
add(P(6,2).s-.12,st(7),'sea:night',(s,t,u)=>{s.tick(t);night(s,t);inB(s,s.Br,.4,0,-PI/2+.3,0);sit(s.Br);s.Br.arms([-.2,1.15,.32],[.2,1.15,.32]);s.Br.face(t,{open:.7,ly:.2,smile:.2});const[c,h]=front(s.Br,lerp(1.4,1.2,u),-.4,-.05);look(c,[h[0],h[1]-.1,h[2]],38)});
// 7 at dawn he sang Mass; then the cauldron and the fire
const shore=[[.8,2.3],[1.7,2.5],[2.6,2.4],[.3,1.5],[3.1,1.6]];
add(st(7),P(7,1).s-.12,'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t);moored(s,t);shore.forEach(([x,z],i)=>{const m=s.mk[i];onW(s,m,x,z,ryTo(x,z,1.2,4.6));kneel(m,.42);pray(m);m.face(t,{open:.8,ly:.2,smile:.2})});
 inB(s,s.Br,.4,0,-PI/2,.36);const q=ss(st(7)+.2,st(7)+.9,t);s.Br.arms([-.12,lerp(1.1,1.95,q),.36],[.12,lerp(1.1,1.95,q),.36]);s.cup.visible=true;s.cup.position.copy(hw(s.Br).lerp(hw(s.Br,s.Br.hL),.5)).add(V(0,.06,0));s.Br.face(t,{open:.8,ly:.6,mouth:talk(t,0,1e9,.1),awe:.3});
 look([lerp(-2.4,-2.0,u),1.5,lerp(8.8,8.2,u)],[.9,1.4,4.0],38)});
add(P(7,1).s-.12,st(8),'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t);moored(s,t);const k=ss(P(7,1).s+.6,P(7,2).s+.4,t);camp(s,t,k,0);
 const m0=s.mk[0];onW(s,m0,2.5,.0,ryTo(2.5,0,3.2,.5));kneel(m0,.42);m0.arms([-.15,.95,.5],[.15,.95,.5]);m0.face(t,{open:.8,ly:-.4,smile:.3});const m1=s.mk[1];onW(s,m1,4.0,1.0,ryTo(4,1,3.2,.5));m1.arms([-.2,1.6,.35],[.2,1.6,.35]);m1.face(t,{open:.8,ly:.3,smile:.3});
 [2,3,4].forEach((i,j)=>{const[x,z]=[[2.2,1.8],[4.4,-.7],[1.9,-1.0]][j];onW(s,s.mk[i],x,z,ryTo(x,z,3.2,.5));s.mk[i].face(t,{smile:.5,open:.8})});inB(s,s.Br,.4,0,-PI/2-.3,.36);
 look([lerp(5.8,5.2,u),3.3,lerp(5.8,5.0,u)],[3.2,2.2,.5],40)});
// 8 the water began to boil; the ground rose like a wave
add(st(8),RISE-.12,'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t);moored(s,t);camp(s,t,1,ss(st(8),st(8)+1.2,t));const P_=wpos(s.pot);look([P_.x+1.5,P_.y+1.9,P_.z+1.7],[P_.x,P_.y+.85,P_.z],lerp(36,32,u))});
add(RISE-.12,st(9),'sea:dawn',(s,t,u)=>{s.tick(t);const k=ss(RISE,RISE+1.6,t);wh(s,t,{y:WY+.9*k,roll:.08*k*Math.sin(t*1.8),pitch:.05*k,wave:.4*k,ph:t*2});moored(s,t);camp(s,t,1,1);
 const R_=[[2.5,0],[4.0,1.0],[2.2,1.8],[4.4,-.7],[1.9,-1.0]];s.mk.forEach((m,i)=>{const[x,z]=R_[i];onW(s,m,x+k*.2*Math.sin(t*3+i),z,ryTo(x,z,3.2,.5)+k*(i%2?.8:-.8));m.arms([-.5,1.2+.5*k,.25],[.5,1.2+.5*k*Math.sin(t*5+i),.25]);m.face(t,{open:1,fear:k,mouth:.15+.4*k})});
 const[a,b]=sh(t*4,.08*k);look([6.8+a,3.5+b+k*.8,7.0],[3.0,2.1+k*.8,.4],42)});
// 9 the island was moving! the head lifts and an eye opens
add(REV,st(10),'sea:dawn',(s,t,u)=>{s.tick(t);const k=E3(u);wh(s,t,{y:WY+.9+.4*k,pitch:.06+.12*k,wave:.4,ph:t*2,open:ss(.1,.6,u)});moored(s,t);camp(s,t,1,1);s.sp2.set(V(13,.5,4),REV+.05,t,[4,2],2.2);
 const[a,b]=sh(t*3,.03);look([21+a,1.6+b,14.5],[12.5,1.6+k*.6,3.2],36)});
// 10 they ran; Brendan pulled them in; they pushed off
const WS=(t)=>({y:WY+1.2,pitch:.1,roll:.05*Math.sin(t*1.5),wave:.5,ph:t*2.2,open:1});
add(st(10),PULL-.12,'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t,WS(t));moored(s,t);camp(s,t,1,1);const R_=[[1.0,2.2],[2.0,1.4],[.2,1.6],[2.8,1.0],[1.4,.6]];s.mk.forEach((m,i)=>{const[x,z]=R_[i];const q=clamp(u*1.2-i*.08);onW(s,m,lerp(x,1.2+(i-2)*.4,q),lerp(z,3.0,q),ryTo(x,z,1.2,4.6),run(m,t+i*.3,10));m.face(t,{open:1,fear:1,mouth:.5})});inB(s,s.Br,.4,.3,0,.36);s.Br.arms([-.4,1.4,.4],[.4,1.4,.4]);s.Br.face(t,{open:1,mouth:talk(t,0,1e9,.2)});
 look([-5.5,4.8,13.5],[1.6,2.3,2.4],42)});
add(PULL-.12,OFF-.12,'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t,WS(t));moored(s,t);camp(s,t,1,1);inB(s,s.Br,.2,.35,0,.36);const q=Math.abs(Math.sin(u*PI*1.5));s.Br.arms([-.18,lerp(1.1,1.45,q),.62],[.18,lerp(1.1,1.45,q),.62]);s.Br.face(t,{open:.9,stern:.4,mouth:.2});
 const m=s.mk[1];const B=s.B.g;B.updateMatrixWorld(true);const w=B.localToWorld(V(.2,0,1.5));m.g.visible=true;m.g.position.set(w.x,lerp(-.7,-.1,ss(.2,.9,u)),w.z);m.g.rotation.set(0,B.rotation.y+PI,0);m.arms([-.18,1.55,.55],[.18,1.55,.55]);m.face(t,{open:1,fear:.8,mouth:.4,ly:.4});
 [0,2,3].forEach((i,j)=>{inB(s,s.mk[i],-.8-j*.8,-.3+j*.25,PI/2,0);sit(s.mk[i]);s.mk[i].face(t,{fear:.6,open:1})});B.updateMatrixWorld(true);look(B.localToWorld(V(3.6,1.7,1.4)).toArray(),B.localToWorld(V(.2,1.0,.9)).toArray(),40)});
add(OFF-.12,st(11),'sea:dawn',(s,t,u)=>{s.tick(t);wh(s,t,WS(t));camp(s,t,1,1);const W=s.W.g;W.updateMatrixWorld(true);const d=E3(u)*4.5;const w=W.localToWorld(V(MOOR[0]-d*.3,0,MOOR[1]+d));ride(s.B,w.x,w.z,-.2*u,t,1,.3);s.B.set(t,{sail:0,row:1});crew(s,t,0);s.mk.forEach(m=>m.face(t,{fear:.8,open:1}));inB(s,s.Br,2.4,0,-PI/2,.36);
 look([w.x+1,2.6,w.z+9],[w.x-1,1.0,w.z-3],44)});
// 11 the island swam away with the fire still burning, two miles out
const away=t=>clamp((t-st(11))/12);
add(st(11),P(11,1).s-.12,'sea:dawn',(s,t,u)=>{s.tick(t);const a=away(t);wh(s,t,{x:a*22,y:WY+1.0-.6*a,pitch:.04,wave:.8,ph:t*2.4,open:1,foam:.7});camp(s,t,1,.5);s.sp2.set(V(-12+a*22,0,0),FLK+.6,t,[3,3],3);
 ride(s.B,1.2-2,9.6,-.2,t,1,.3);s.B.set(t,{sail:0});look([-6,1.8,15],[2+a*14,1.6,0],42)});
add(P(11,1).s-.12,st(12),'sea:dawn',(s,t,u)=>{s.tick(t);const a=away(t);wh(s,t,{x:a*90+10,y:WY+.6,pitch:.03,wave:.6,ph:t*2.4,open:1,foam:.6});camp(s,t,1.2,.5);s.fire.scale.setScalar(2.4);ride(s.B,-6,9.6,-.2,t,1,.3);s.B.set(t,{sail:0});crew(s,t,0);s.mk.forEach(m=>m.face(t,{fear:.5,open:1,lx:.5}));
 const B=s.B.g;B.updateMatrixWorld(true);const c=B.localToWorld(V(-3.2,2.9,-1.4));look(c.toArray(),[a*90+14,.6,0],34)});
// 12 the brothers were shaking; but Brendan only smiled
const drift=(s,t)=>{ride(s.B,-6,9.6,-.2,t,1,.3);s.B.set(t,{sail:0});crew(s,t,0)};
add(st(12),P(12,1).s-.12,'sea:gold',(s,t,u)=>{s.tick(t);drift(s,t);s.mk.forEach((m,i)=>{m.face(t+i,{fear:1,open:1,mouth:.3});m.arms([-.16+.02*Math.sin(t*30+i),1.2,.3],[.16,1.2+.02*Math.sin(t*27+i),.3])});const B=s.B.g;B.updateMatrixWorld(true);const c=B.localToWorld(V(1.4,1.4,1.8)),q=B.localToWorld(V(-.9,.9,0));look(c.toArray(),q.toArray(),lerp(42,38,u))});
add(P(12,1).s-.12,st(13),'sea:gold',(s,t,u)=>{s.tick(t);drift(s,t);s.Br.face(t,{open:.8,smile:ss(0,.5,u),ly:-.2});const[c,h]=front(s.Br,lerp(1.15,.95,u),.3,-.1);look(c,[h[0],h[1]-.12,h[2]],36)});
// 13 that was no island; it is a fish, the greatest in the ocean
add(st(13),P(13,1).s-.12,'sea:gold',(s,t,u)=>{s.tick(t);drift(s,t);inB(s,s.Br,2.0,0,-PI/2,.36);s.Br.arms([-.34,1.25,.3],[.3,.85,.12]);s.Br.face(t,{open:.85,smile:.5,mouth:talk(t,P(13,0).s,P(13,0).e,.12)});s.mk.forEach((m,i)=>m.face(t,{open:1,awe:.5,ly:.2}));
 const B=s.B.g;B.updateMatrixWorld(true);const c=B.localToWorld(V(-.2,1.95,2.3)),q=B.localToWorld(V(2.0,1.65,0));look(c.toArray(),q.toArray(),40)});
add(P(13,1).s-.12,st(14),'sea:gold',(s,t,u)=>{s.tick(t);drift(s,t);const x=lerp(-30,6,u);wh(s,t,{x,z:-3,y:WY+.4,wave:.9,ph:t*2.2,open:1,foam:.5});s.mk.forEach(m=>m.face(t,{awe:1,open:1,mouth:.3,lx:-.4}));s.Br.face(t,{smile:.6,open:.9});look([-3.5,4.8,24],[-6,0,2],44)});
// 14 its name is Jasconius; it tries to bring its tail to its head
add(st(14),CURL-.12,'sea:gold',(s,t,u)=>{s.tick(t);wh(s,t,{x:0,z:0,y:WY+.5,pitch:.05,wave:.5,ph:t*2.2,open:1,foam:.5});s.B.g.visible=false;look([lerp(16.5,15.5,u),2.0,lerp(10,9,u)],[10.8,-.1,3.6],34)});
add(CURL-.12,st(15),'sea:gold',(s,t,u)=>{s.tick(t);const c=Math.sin(clamp(u*1.08)*PI*.5)*.92+.05*Math.sin(t*1.4);wh(s,t,{x:0,z:0,y:WY+.15,curl:c,wave:.2,ph:t*1.8,open:1,foam:0});s.B.g.visible=false;look([7,lerp(50,45,u),-3],[7,0,-8],40);cam.up.set(0,0,-1);cam.lookAt(7,0,-8.5)});
// 15 every Easter after, the great fish came back; Mass on its back
const easter=(s,t)=>{wh(s,t);moored(s,t);onWo(s,s.cr,3.6,.3,0);s.cr.rotation.set(0,-PI/2,0);s.cand.forEach((c,i)=>{onWo(s,c,3.4,-.5+i*1.6,0);c.tick(t+i)});const R_=[[1.6,-.9],[1.4,1.3],[.4,-.2],[.4,1.0],[.9,-1.9]];s.mk.forEach((m,i)=>{const[x,z]=R_[i];onW(s,m,x,z,PI/2+(z-.3)*-.15);m.arms([-.2,1.1,.32],[.2,1.1,.32]);m.face(t,{open:.85,ly:.3,smile:.4,mouth:.18+.14*Math.abs(Math.sin(t*1.7+i))})});onW(s,s.Br,3.0,.3,-PI/2)};
add(st(15),P(15,2).s-.12,'sea:sun',(s,t,u)=>{s.tick(t);easter(s,t);s.Br.arms([-.3,1.4,.3],[.3,1.4,.3]);s.Br.face(t,{open:.85,ly:.2,smile:.4});const e=E3(u);look([lerp(9,6.5,e),lerp(6,3.6,e),lerp(12,9,e)],[2.0,1.6,.3],40)});
add(P(15,2).s-.12,st(16),'sea:sun',(s,t,u)=>{s.tick(t);easter(s,t);const q=ss(P(15,2).s,P(15,2).s+.8,t);s.Br.arms([-.12,lerp(1.1,2.12,q),lerp(.36,.3,q)],[.12,lerp(1.1,2.12,q),lerp(.36,.3,q)]);s.cup.visible=true;s.cup.position.copy(hw(s.Br).lerp(hw(s.Br,s.Br.hL),.5)).add(V(0,.06,0));s.Br.face(t,{open:.8,ly:.6,awe:.3,mouth:talk(t,0,1e9,.1)});
 const[c,hh]=front(s.Br,lerp(1.4,1.25,u),.35,.5);look(c,[hh[0],hh[1]+.15,hh[2]],40)});
// 16 this is a legend
add(st(16),st(17),'sea:night',(s,t,u)=>{s.tick(t);const x=sailX(t);ride(s.B,x,0,0,t,1,.3);s.B.set(t,{billow:.7});crew(s,t,0);s.lan.visible=true;inB(s,{g:s.lan},2.9,0,0,1.6);const e=E3(u);look([x+lerp(8,14,e),lerp(2.6,6,e),lerp(9,16,e)],[x-lerp(2,10,e),lerp(1.5,4,e),-lerp(6,20,e)],42)});
// 17 the ground beneath his feet was alive, and carrying him on
add(st(17),vo.total,'sea:sun',(s,t,u)=>{s.tick(t);const x=sailX(t)-180;ride(s.B,x,0,0,t,1,.3);s.B.set(t,{});crew(s,t,1);s.Br.face(t,{smile:.6,open:.85,ly:.3});const k=ss(LAST-1.5,LAST+1.5,t);wh(s,t,{x:x+6,z:-7.5,y:WY-1.6+1.4*k,wave:.7,ph:t*2,open:.6,foam:.5*k});
 const e=E3(clamp(u*1.1));look([x+lerp(-7,-14,e),lerp(2.4,13,e),lerp(8,22,e)],[x+lerp(1,14,e),lerp(1.2,0,e),lerp(-1,-20,e)],lerp(40,46,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
// ======== CAPTIONS + GRADE
const RED=/^(MOVE|MOVING|BOIL|WAVE|RAN|SHAKING|ALIVE)$/,GOLD=/^(BRENDAN|BRENDAN'S|IRELAND|ISLAND|OCEAN|GOD|SAINTS|WICKER|OXHIDE|TAR|PRAYER|HOLY|SATURDAY|BLACK|MASS|CAULDRON|EASTER|FIRE|FISH|JASCONIUS|TAIL|HEAD|LEGEND|SMILED|MONKS)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(4,10,18,.2)');g.addColorStop(1,'rgba(4,10,18,.7)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=Math.random()*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'').replace(/'S$/,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[MOVE,RISE,REV,PULL,OFF,FLK,CURL,LAST];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'sea:dawn':1.0,'coast:morn':.95,'sea:day':.85,'sea:gold':.95,'sea:dusk':1.5,'sea:night':1.7,'sea:sun':.95};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.24;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 for(const [z,a] of[[MOVE+.1,.2],[REV+.05,.3],[FLK+.6,.12]]){const fz=t-z;if(fz>0&&fz<.9){x.fillStyle=`rgba(255,246,235,${a*Math.exp(-fz*4)})`;x.fillRect(0,0,W,H)}}
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE ISLAND',-230,110,'#fff','rgba(255,255,255,.5)','8px');ln('THAT SWAM',-100,120,'#ffc93a','rgba(255,200,80,.8)','6px');ln('SAINT BRENDAN THE NAVIGATOR',15,46,'#fff','rgba(255,255,255,.5)','5px');ln('IRELAND · 6TH CENTURY',95,40,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(17,3).e+1.0,P(17,3).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;window.dbg=()=>{frame(89);const s=get('sea:gold');s.W.body.geometry.computeBoundingBox();const bb=s.W.body.geometry.boundingBox;return JSON.stringify([bb.min,bb.max,s.W.g.position,s.sea.position])};
