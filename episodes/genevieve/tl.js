// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const GZ=-12.6; // where Genevieve stands, between the carts and the gate
const gat=(s,t,f={},ry=0)=>{s.at(s.G,0,GZ,ry);s.G.face(t,{open:.85,ly:.05,...f})};
// the townsmen around the carts: loading sacks
const MEN=[[-2.4,2.6,PI/2],[-.1,1.2,-PI/2],[2.5,-3.4,-PI/2],[.3,-4.6,PI/2],[-.9,-6.6,-PI/2],[-.8,-5.0,-PI/2+.3],[2.2,-7.2,-PI/2-.4],[-1.9,-6.0,.6]];
const load=(s,t,k=1)=>s.men.forEach((m,i)=>{const[x,z,r]=MEN[i];s.at(m,x,z,r);const w=.5+.5*Math.sin(t*2.6+i*1.3);m.arms([-.28,lerp(.9,1.5,w*k),.42],[.28,lerp(.9,1.5,w*k),.42]);m.hd.rotation.x=.15*w*k;m.face(t+i,{open:.8,stern:.4,ly:-.1})});
const crowd=(s,t,f={})=>s.men.forEach((m,i)=>{const x=(i%4-1.5)*1.25+(rnd(i)-.5)*.3,z=GZ+4.2+Math.floor(i/4)*1.3;s.at(m,x,z,PI+(x*-.08));m.face(t+i,{open:.85,ly:.05,...f})});
// 0 hook: an army of Huns; Paris packing to run; one woman told them: stay, and pray
add(0,p_(0,1),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.ride(t,t,-9,-5,1,1,.8);const e=E3(u);look([lerp(8,7,e),lerp(.8,1.1,e),lerp(3,2,e)],[lerp(-3,2,e),1.6,-6],42)});
add(p_(0,1),p_(0,2),'paris:pd',(s,t,u)=>{s.tick(t);load(s,t);const e=E3(u);look([lerp(-2.9,-2.6,e),2.0,lerp(6.2,5.4,e)],[-1.2,1.2,1.6],42)});
add(p_(0,2),st(1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:ss(P(0,3).s-.3,P(0,3).s+.4,t)*.9});gat(s,t,{mouth:talk(t,P(0,3).s,P(0,4).e,.1),ly:.1});crowd(s,t);s.men.forEach(m=>m.g.visible=false);const[c,h]=front(s.G,lerp(1.5,1.0,E3(u)),.2,-.05);look(c,[h[0],h[1]-.12,h[2]],38)});
// 1 title: Paris, 451
add(st(1),st(2),'paris:pd',(s,t,u)=>{s.tick(t);load(s,t);const e=E3(u);look([lerp(6,3,e),lerp(20,14,e),lerp(22,16,e)],[0,lerp(0,1.5,e),lerp(-6,-9,e)],46)});
// 2 Attila the Hun was burning his way across Gaul; word came that Paris was next
add(st(2),p_(2,1),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.at(s.At,-2,-10,.3);s.At.arms([-.4,1.0,.35],[.42,1.0,.2]);s.At.face(t,{open:.8,stern:1,ly:-.05,lx:-.2});const[c,h]=front(s.At,lerp(1.25,1.05,u),-.5,-.05);look(c,[h[0],h[1]-.15,h[2]],38)});
add(p_(2,1),p_(2,2),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.ride(t,t-p_(2,1),-20,-21,1,.9,1.1);const e=E3(u);look([lerp(-7,-8,e),lerp(2.2,2.6,e),lerp(-15,-17,e)],[-14,2.6,-30],44)});
add(p_(2,2),st(3),'paris:pd',(s,t,u)=>{s.tick(t);const m0=s.men[0];const z=lerp(-9,-2,u);s.at(m0,.4,z,0,walk(m0,t,7,.4));m0.step(t,7,.2);m0.face(t,{open:1,fear:.6,mouth:.35});s.men.slice(1).forEach((m,i)=>{const[x,zz]=MEN[i+1];s.at(m,x,zz,ryTo(x,zz,.4,z));m.face(t+i,{open:1,fear:.4,ly:.05})});look([lerp(2.6,2.2,u),2.4,z+4.6],[.4,1.5,z],42)});
// 3 men loaded their carts, ready to flee with everything they owned
add(st(3),p_(3,1),'paris:pd',(s,t,u)=>{s.tick(t);load(s,t,1.2);const e=E3(u);look([lerp(3.2,2.6,e),lerp(1.5,1.7,e),lerp(-.2,-1.6,e)],[1.4,1.2,-4],40)});
add(p_(3,1),st(4),'paris:pd',(s,t,u)=>{s.tick(t);s.carts.forEach((c,i)=>{c.position.z=s.CP[i][1]-u*1.6});s.men.forEach((m,i)=>{const[x,z]=MEN[i];s.at(m,x*.7,z-u*1.6,PI,walk(m,t+i,4.2,.1));m.step(t+i,4.2,.12);m.face(t+i,{open:.8,ly:.05})});const e=E3(u);look([lerp(.5,.2,e),lerp(2.6,2.2,e),lerp(10,7.5,e)],[0,1.8,-14],42)});
// 4 but a woman named Genevieve stood in their way; since she was a girl she had given her life to God
add(st(4),p_(4,1),'paris:pd',(s,t,u)=>{s.tick(t);const k=E3(clamp(u*1.4));s.at(s.G,lerp(-3.2,0,k),GZ,lerp(PI/2,0,k),k<1?walk(s.G,t,4,.15):0);s.G.step(t,k<1?4:0,.12);s.G.face(t,{open:.85,ly:.05});look([2.4,1.7,GZ+5],[-.6,1.5,GZ],40)});
add(p_(4,1),p_(4,2),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.6});gat(s,t,{stern:.2});s.G.arms([-.6,1.15,.2],[.6,1.15,.2]);crowd(s,t,{fear:.15});const e=E3(u);look([lerp(1.2,.8,e),lerp(3.4,3.0,e),GZ+lerp(10,8.5,e)],[0,1.5,GZ],38)});
add(p_(4,2),st(5),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.5});gat(s,t,{open:.45,ly:-.2});pray(s.G);const k=E3(u);const m=wpos(s.G.medal);const[c,h]=front(s.G,lerp(.55,1.25,k),.15,lerp(-.55,-.05,k));look(c,[lerp(m.x,h[0],k),lerp(m.y,h[1]-.1,k),lerp(m.z,h[2],k)],36)});
// 5 Do not run, she said. Fast. Pray. God will spare this city.
add(st(5),p_(5,1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.5});gat(s,t,{mouth:talk(t,P(5,0).s,P(5,0).e,.1),ly:.1});s.G.arms([-.35,1.3,.5],[.35,1.0,.3]);crowd(s,t);const e=E3(u);look([lerp(-1.6,-1.3,e),1.75,GZ+lerp(4.2,3.6,e)],[0,1.6,GZ],38)});
add(p_(5,1),p_(5,2),'paris:pd',(s,t,u)=>{s.tick(t);crowd(s,t,{fear:.2,stern:.3});gat(s,t);const m=s.men[1];const[c,h]=front(m,lerp(1.0,.9,u),.3,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(5,2),p_(5,3),'paris:pd',(s,t,u)=>{s.tick(t);crowd(s,t,{awe:.2});gat(s,t);const m=s.men[6];const[c,h]=front(m,lerp(1.0,.9,u),.35,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(5,3),st(6),'paris:pd',(s,t,u)=>{s.tick(t,{ray:1.2});gat(s,t,{ly:.5,open:.9,smile:.2,mouth:talk(t,P(5,3).s,P(5,3).e,.1)});s.G.arms([-.5,1.7,.45],[.5,1.7,.45]);const e=E3(u);look([lerp(.7,.5,e),lerp(1.2,1.0,e),GZ+lerp(2.3,1.9,e)],[0,2.2,GZ],40)});
// 6 she gathered the women of Paris in the baptistery, and they prayed through the nights and days
add(st(6),p_(6,2),'bapt:',(s,t,u)=>{s.tick(t);s.pray(t);s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.hd.rotation.x=.25;s.G.face(t,{open:.3,ly:-.3});const e=E3(u);look([lerp(4.6,4.0,e),lerp(3.6,3.0,e),lerp(4.6,4.0,e)],[0,.5,0],48)});
add(p_(6,2),st(7),'bapt:',(s,t,u)=>{s.tick(t,{gold:.5*u});s.pray(t,{sing:1});s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.hd.rotation.x=.1;s.G.face(t,{open:.35+.2*u,ly:.2,mouth:.1});const[c,h]=front(s.G,lerp(1.2,1.0,u),.35,.05);look(c,[h[0],h[1]-.1,h[2]],36)});
// 7 but the men were afraid, and fear turned ugly; a false prophet; some began to talk of killing her
add(st(7),p_(7,2),'paris:pn',(s,t,u)=>{s.tick(t);crowd(s,t,{stern:.9,fear:.3});[1,2,5,6].forEach((j,i)=>{s.men[j].arms([-.3,1.6,.4],[.3,.9,.2]);s.torch(i,s.men[j])});const e=E3(u);look([lerp(-.5,.5,e),1.7,GZ+lerp(1.6,2.2,e)],[0,1.7,GZ+6],42)});
add(p_(7,2),p_(7,3),'paris:pn',(s,t,u)=>{s.tick(t);crowd(s,t,{stern:1});[1,2,5,6].forEach((j,i)=>{s.men[j].arms([-.3,1.6,.4],[.3,.9,.2]);s.torch(i,s.men[j])});const m=s.men[0];m.arms([-.3,1.7,.7],[.3,.9,.2]);m.face(t,{stern:1,open:.9,mouth:talk(t,P(7,2).s,P(7,2).e,.14)});const[c,h]=front(m,lerp(1.1,.95,u),.4,-.05);look(c,[h[0]-.1,h[1]-.05,h[2]],38)});
add(p_(7,3),st(8),'paris:pn',(s,t,u)=>{s.tick(t);crowd(s,t,{stern:1});[1,2,5,6].forEach((j,i)=>{s.men[j].arms([-.3,1.6,.4],[.3,.9,.2]);s.torch(i,s.men[j])});gat(s,t,{open:.8,fear:.1,ly:.1});s.G.arms([-.12,1.05,.36],[.12,1.05,.36]);const e=E3(u);look([lerp(.5,.2,e),lerp(2.0,1.8,e),GZ-lerp(3.4,4.2,e)],[0,1.5,GZ+4],42)});
// 8 then a traveller came up the road from Auxerre: the archdeacon of the great bishop Germanus
add(st(8),p_(8,2),'gaul:gd',(s,t,u)=>{s.tick(t);const A=s.A,z=lerp(-14,-8,u);s.at(A,.5,z,0,walk(A,t,3.6,.12));A.step(t,3.6,.14);A.face(t,{open:.85,ly:.05});const e=E3(u);look([lerp(-1.6,-1.0,e),lerp(1.0,1.3,e),z+lerp(6,5,e)],[.4,1.9,z],40)});
add(p_(8,2),st(9),'gaul:gd',(s,t,u)=>{s.tick(t);const A=s.A,z=lerp(-8,-6.5,u);s.at(A,.5,z,0,walk(A,t,3.6,.12));A.step(t,3.6,.14);A.face(t,{open:.85,ly:.1,smile:.1});const[c,h]=front(A,1.1,.35,-.05);look(c,[h[0],h[1]-.1,h[2]],38)});
// 9 years before, Germanus had blessed her when she was a little girl; now the old bishop was dead, and he had sent her blessed bread
add(st(9),p_(9,3),'gaul:gd',(s,t,u)=>{s.tick(t);const Ge=s.Ge,gi=s.girl;s.at(gi,6,-2,-PI/2+.3);gi.g.scale.setScalar(.62);gi.medal.visible=u>.55;gi.face(t,{open:.95,ly:.6,smile:.3});s.at(Ge,7.2,-1.6,-PI/2-.3);Ge.halo.visible=true;Ge.hd.rotation.x=.35;const k=E3(ss(.1,.5,u));Ge.arms([-.15,lerp(1.0,1.15,k),lerp(.3,.55,k)],[.3,.9,.2]);Ge.face(t,{open:.6,smile:.4,ly:-.5});const e=E3(u);look([lerp(4.4,4.7,e),1.4,lerp(1.6,1.2,e)],[6.6,1.2,-1.8],40)});
add(p_(9,3),st(10),'gaul:gd',(s,t,u)=>{s.tick(t);const A=s.A;s.at(A,.5,-6,0);A.arms([-.13,1.1,.42],[.13,1.1,.42]);A.face(t,{open:.7,ly:-.35});A.g.updateMatrixWorld(true);s.bread.visible=true;const m=hw(A,A.hR).lerp(hw(A,A.hL),.5);s.bread.position.set(m.x,m.y+.04,m.z);const e=E3(u);look([lerp(1.3,.9,e),lerp(1.9,1.8,e),-6+lerp(1.5,1.1,e)],[.5,1.3,-5.8],38)});
// 10 Leave her alone, he told them. Germanus knew her. She belongs to God.
add(st(10),p_(10,1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.4});crowd(s,t,{fear:.2,awe:.3});gat(s,t,{ly:.05},0);s.at(s.A,1.4,GZ+1.6,-.15);s.A.arms([-.5,1.6,.45],[.5,1.6,.45]);s.A.face(t,{open:.95,stern:.6,mouth:talk(t,P(10,0).s,P(10,0).e,.12)});const e=E3(u);look([lerp(-1.2,-.8,e),3.1,GZ+lerp(6.6,5.8,e)],[1.2,1.8,GZ+1.6],40)});
add(p_(10,1),st(11),'paris:pd',(s,t,u)=>{const k=ss(.3,.8,u);s.tick(t,{ray:.5+.8*k});gat(s,t,{open:.8,smile:.35*k,ly:-.2},.9);s.at(s.A,1.15,GZ+.75,ryTo(1.15,GZ+.75,0,GZ));s.A.arms([-.13,1.2,.5],[.13,1.2,.5]);s.A.face(t,{open:.8,smile:.3});s.A.g.updateMatrixWorld(true);s.bread.visible=true;const m=hw(s.A,s.A.hR).lerp(hw(s.A,s.A.hL),.5);s.bread.position.set(m.x,m.y+.04,m.z);s.G.arms([-.1,1.15,.45],[.1,1.15,.45]);s.G.halo.visible=k>.01;s.G.halo.scale.setScalar(Math.max(.01,k));const e=E3(u);look([lerp(-1.75,-1.5,e),lerp(1.9,1.85,e),GZ+lerp(4.0,3.6,e)],[.58,1.55,GZ+.38],40)});
// 11 the anger broke; the carts stood still; and Paris stayed, and prayed
add(st(11),p_(11,1),'paris:pd',(s,t,u)=>{s.tick(t,{ray:.6});crowd(s,t,{open:.5,ly:-.4});s.men.forEach(m=>{m.hd.rotation.x=.3*E3(u)});const e=E3(u);look([lerp(-.3,.2,e),2.3,GZ+lerp(.4,.8,e)],[0,1.4,GZ+5],42)});
add(p_(11,1),p_(11,2),'paris:pd',(s,t,u)=>{s.tick(t);s.carts.forEach((c,i)=>c.position.z=s.CP[i][1]-1.6);const e=E3(u);look([lerp(1.6,1.2,e),lerp(4.6,4.0,e),lerp(9.5,8,e)],[0,.8,-4],44)});
add(p_(11,2),st(12),'bapt:',(s,t,u)=>{s.tick(t,{gold:.8});s.pray(t,{men:1,sing:1});s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.halo.visible=true;s.G.face(t,{open:.3,ly:-.3});const e=E3(u);look([lerp(-.4,.4,e),lerp(4.6,4.2,e),lerp(-6.2,-5.8,e)],[0,.6,1.5],46)});
// 12 and Attila turned away; his army never came to Paris; it marched south, on Orleans
add(st(12),p_(12,2),'gaul:gm',(s,t,u)=>{s.tick(t,{tor:1,torZ:-30});const k=E3(ss(.35,.85,u));s.at(s.At,0,-6,lerp(PI,PI/2+.6,k),gh(0,-6));s.At.hd.rotation.y=-.3*k;s.At.arms(k>.5?[-.3,1.6,.7]:[-.4,1.0,.35],[.42,1.0,.2]);s.At.face(t,{open:.8,stern:1,ly:-.05});look([lerp(1.4,1.8,u),1.6,-6+lerp(2.4,2.0,u)],[0,1.9,-6],40)});
add(p_(12,2),st(13),'gaul:gm',(s,t,u)=>{s.tick(t,{tor:1,torZ:-34,torX:-(t-p_(12,2))*4});s.ride(t,t-p_(12,2),10,-14,-1,.8,1.1);const e=E3(u);look([lerp(8,10,e),lerp(2.0,3.4,e),lerp(2,4,e)],[lerp(4,-6,e),1.6,-16],44)});
// 13 so says her Life, written eighteen years after her death; historians still argue why Attila turned
add(st(13),p_(13,3),'bapt:',(s,t,u)=>{s.tick(t,{ray:.4});const e=E3(u);const L_=s.lec.position;look([L_.x+lerp(.5,.35,e),lerp(1.95,1.85,e),L_.z+lerp(.95,.75,e)],[L_.x,1.3,L_.z],38)});
add(p_(13,3),st(14),'paris:pm',(s,t,u)=>{s.tick(t);s.carts.forEach((c,i)=>c.position.z=s.CP[i][1]-1.6);const e=E3(u);look([lerp(-9,-6,e),lerp(16,15,e),lerp(-32,-33,e)],[0,1,-4],44)});
// 14 once on a dark night the wind blew out her candle; she took it in her hand, and it lit again
const walkers=(s,t,z,still)=>{const G_=s.G;s.at(G_,0,z,PI,still?0:walk(G_,t,3.2,.05));G_.step(t,still?0:3.2,.1);G_.arms([-.1,1.2,.38],[.3,.9,.2]);[[-.95,.5],[.95,.7]].forEach(([x,dz],i)=>{const w=s.Wm[i];s.at(w,x,z+dz,PI,still?0:walk(w,t+i,3.2,.12));w.step(t+i,still?0:3.2,.1);w.face(t+i,{open:.85,ly:.05})});G_.g.updateMatrixWorld(true);const h=hw(G_,G_.hR).lerp(hw(G_,G_.hL),.5);s.cdl.visible=true;s.cdl.position.set(h.x,h.y+.1,h.z);s.cf.visible=s.cf.o>.01;s.cf.position.set(h.x,h.y+.3,h.z);s.cf.tick(t);return h};
add(st(14),p_(14,2),'gaul:gn',(s,t,u)=>{s.tick(t);s.cf.set(1);const z=lerp(-2,-5,u);walkers(s,t,z);s.G.face(t,{open:.85,ly:.05});const e=E3(u);look([lerp(.8,.6,e),2.0,z+lerp(3.8,3.4,e)],[0,1.2,z-10],44)});
add(p_(14,2),p_(14,3),'gaul:gn',(s,t,u)=>{s.tick(t);const o=1-ss(.15,.35,u);s.cf.set(o);const h=walkers(s,t,-5.4,1);s.G.face(t,{open:1,fear:.3*(1-o),ly:-.1});s.Wm.forEach((w,i)=>w.face(t+i,{open:1,fear:.6*(1-o)}));const[c,hh]=front(s.G,lerp(1.2,1.0,u),.2,-.2);look(c,[hh[0],hh[1]-.35,hh[2]],38)});
add(p_(14,3),st(15),'gaul:gn',(s,t,u)=>{s.tick(t);const k=ss(.35,.55,u);s.cf.set(k*(1+.5*Math.exp(-(u-.5)*10)*(u>.5)));const h=walkers(s,t,-5.4,1);s.G.arms([-.1,1.25,.42],[.1,1.2,.42]);s.G.halo.visible=k>.01;s.G.halo.scale.setScalar(Math.max(.01,k));s.G.face(t,{open:.7+.2*k,smile:.35*k,ly:-.35});s.Wm.forEach((w,i)=>w.face(t+i,{open:1,awe:k,ly:.05}));const[c,hh]=front(s.G,lerp(1.05,1.25,u),-.25,-.2);look(c,[hh[0],hh[1]-.3,hh[2]],38)});
// 15 Paris made her its patron, and keeps her feast on the third of January
add(st(15),st(16),'paris:pm',(s,t,u)=>{s.tick(t,{ray:1});gat(s,t,{open:.85,smile:.45,ly:.1},PI);s.G.halo.visible=true;s.G.arms([-.45,1.35,.4],[.45,1.35,.4]);const e=E3(u);look([lerp(.8,.4,e),lerp(1.4,1.8,e),GZ-lerp(5.6,4.4,e)],[0,2.2,GZ],42)});
// 16 fear told Paris to run; a woman told it to pray; Paris still remembers which one was right
add(st(16),p_(16,1),'gaul:gs',(s,t,u)=>{s.tick(t,{tor:1});s.ride(t,t-st(16),-9,-9,1,1,1.0);const e=E3(u);look([0,lerp(1.0,1.3,e),5],[0,1.6,-10],lerp(44,40,e))});
add(p_(16,1),p_(16,2),'bapt:',(s,t,u)=>{s.tick(t,{gold:1});s.pray(t,{men:1});s.at(s.G,0,3.0,PI,-.42);pray(s.G);s.G.halo.visible=true;s.G.hd.rotation.x=.05;s.G.face(t,{open:.45,ly:.3,smile:.2});const[c,h]=front(s.G,lerp(1.2,1.0,u),-.3,.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(16,2),vo.total,'paris:pm',(s,t,u)=>{s.tick(t,{ray:.8});s.carts.forEach((c,i)=>c.position.z=s.CP[i][1]-1.6);gat(s,t,{open:.8,smile:.4},PI);s.G.halo.visible=true;pray(s.G);const e=E3(clamp(u*1.1));look([lerp(.6,10,e),lerp(1.8,18,e),GZ-lerp(3.2,31,e)],[0,lerp(2,0,e),lerp(GZ,-4,e)],lerp(40,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(HUNS|RUN|ATTILA|BURNING|FLEE|FEAR|UGLY|FALSE|PROPHET|KILLING|NEXT|ARMY|DEAD|ANGER)$/,GOLD=/^(GENEVIEVE|GOD|PRAY|PRAYED|STAY|STAYED|FAST|BAPTISTERY|GERMANUS|BLESSED|BREAD|CANDLE|LIT|PATRON|FEAST|JANUARY|AUXERRE|SPARE|LIFE|PARIS|WOMAN|ARCHDEACON)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(10,8,20,.16)');g.addColorStop(1,'rgba(10,8,20,.6)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[0,0];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'gaul:gs':1.15,'gaul:gd':1.0,'gaul:gm':1.05,'gaul:gn':1.35,'paris:pd':1.15,'paris:pn':1.3,'paris:pm':1.0,'bapt:':1.2};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE HUNS',-250,124,'#ff4a5a','rgba(255,60,80,.8)','8px');ln('ARE COMING.',-120,100,'#fff','rgba(255,255,255,.5)','8px');ln('SHE SAID: STAY.',0,92,'#fff','rgba(255,255,255,.5)','6px');ln('SAINT GENEVIEVE',110,62,'#ffc93a','rgba(255,200,80,.8)','4px');ln('PARIS · AD 451',185,38,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,3).e+.6,P(16,3).e+1.7,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
