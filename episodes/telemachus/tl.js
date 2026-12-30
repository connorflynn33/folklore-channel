// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const FIGHT=[];
const CLASH=t=>{const k=Math.round((t*3.1-PI/2)/PI);return(k*PI+PI/2)/3.1};
// world point at angle a on the ellipse of circle-space radius r
const ep=(a,r,y=0)=>[Math.sin(a)*r*KX,y,Math.cos(a)*r];
// gladiator pose: sw 0 guard, .5 sword high, 1 cut forward
const GUARD=[-.32,1.2,.42],HIGH=[-.18,1.9,.3],CUT=[-.06,1.42,.88];
function gpose(p,s,x,z,ry,t,o={}){const{sw=0,sp=0,amp=0,face={},shield=1,down=0}=o;s.at(p,x,z,ry);p.vis(true);const a=ss(0,.5,sw),b=ss(.5,1,sw);const h=down?[-.38,.92,.28]:[0,1,2].map(i=>lerp(lerp(GUARD[i],HIGH[i],a),CUT[i],b));p.arms(h,shield?[.3,1.12,.5]:[.3,.82,.12]);p.g.updateMatrixWorld(true);const hh=hw(p,p.hR),sh=p.g.localToWorld(V(-.25,1.4,0));const d=hh.clone().sub(sh).normalize();if(!down)d.y+=.9;else d.add(V(0,0,0).addScaledVector(wdir(p),.5));p.hold(d);p.shield.visible=!!shield;p.stance(t,sp,amp);p.face(t,{open:.8,stern:.7,...face})}
const fight=(s,t,k=1)=>{const th=.35*Math.sin(t*.45),c=Math.cos(th),n=Math.sin(th);const d=1.25+.15*Math.sin(t*1.1);const ph=t*3.1;const s1=.5+.5*Math.sin(ph),s2=.5+.5*Math.sin(ph+PI);
 gpose(s.g1,s,FC[0]-c*d,FC[2]-n*d,Math.atan2(c,n),t,{sw:s1*k,sp:3,amp:.06,face:{stern:.8,mouth:.12+.2*s1}});gpose(s.g2,s,FC[0]+c*d,FC[2]+n*d,Math.atan2(-c,-n),t,{sw:s2*k,sp:3,amp:.06,face:{stern:.9,mouth:.12+.2*s2}});
 const fr=((ph-PI/2)/PI)%1,on=k>.5&&(fr<.12||fr>.94);if(on){const a=s.g1.sword.localToWorld(V(0,.7,0)),b=s.g2.sword.localToWorld(V(0,.7,0));const m=a.lerp(b,.5);s.spark.forEach((g,i)=>{g.visible=true;g.position.copy(m);g.material.opacity=1-clamp(Math.min(fr,1-fr)*8);g.scale.setScalar((i?.7:1.4)*(1+Math.sin(t*60)*.2))})}};
const sitT=(s,dy=0)=>s.cseat(s.T,TR,TA,dy);
const CZ=[[6,-.07],[6,-.035],[6,.035],[6,.07],[5,-.07],[7,-.07],[5,.075],[7,-.04],[7,.07]];
const sitCZ=(s,t,o={})=>{const{cheer=0,anger=0,still=0,stand=0}=o;s.cz.forEach((p,i)=>{const[k,da]=CZ[i];const up=stand*(i%3!=2?1:0);s.cseat(p,k,TA+da,up*.55);const w=Math.sin(t*(5+i)+i);if(anger&&(i%2==0||stand)){p.arms([-.2,1.35+.15*w,.75],[.3,.95,.3]);p.face(t+i,{open:.9,stern:1,mouth:.3+.2*Math.abs(w),ly:-.3})}else if(cheer&&i%3!=1){p.arms([-.35,1.9+.15*w,.25],[.35,1.85-.15*w,.25]);p.face(t+i,{open:1,smile:.7,mouth:.35+.25*Math.abs(w),ly:-.35})}else if(still){p.arms([-.12,1.0,.36],[.12,1.0,.36]);p.face(t+i,{open:1,awe:.6,mouth:.25,ly:-.35})}else p.face(t+i,{open:.85,smile:.3,ly:-.3})})};
const camAt=(p,o)=>{p.g.updateMatrixWorld(true);return p.hd.getWorldPosition(V()).toArray()};
const TS=[FC[0]+1.2,FC[2]+1.4]; // where Telemachus stands, and falls
// T climbing over the parapet and dropping to the sand (u 0..1)
const climb=(s,t,u)=>{const T_=s.T;let r,y,lean=0;if(u<.4){const k=E3(u/.4);r=lerp(15.3,14.2,k);y=lerp(3.9,4.5,k)+.25*Math.sin(PI*k);lean=.3*k}else if(u<.75){const k=(u-.4)/.35;r=lerp(14.2,13.2,k);y=lerp(4.5,0,k*k);lean=.3}else{const k=(u-.75)/.25;r=13.2;y=-.35*Math.sin(PI*Math.min(1,k*1.4))*(1-k);lean=.3*(1-k)}const[x,,z]=ep(TA,r);s.at(T_,x,z,Math.atan2(-x,-z),y);T_.g.rotation.x=lean;T_.arms(u<.75?[-.35,1.55,.45]:[-.45,1.2,.35],u<.75?[.35,1.55,.45]:[.45,1.2,.35]);T_.face(t,{open:1,stern:.5,ly:-.3})};
const RUN0=ep(TA,13.2),RUNP=u=>[lerp(RUN0[0],FC[0],E3(u)),lerp(RUN0[2],FC[2]+.2,E3(u))];
const between=(s,t,o={})=>{const{raise=1,froze=0}=o;s.at(s.T,FC[0],FC[2]+.2,0);s.T.arms([-.78,1.5,.25],[.78,1.5,.25]);s.T.face(t,{open:1,stern:.6,mouth:o.mouth||.1});
 gpose(s.g1,s,FC[0]-1.7,FC[2],PI/2,t,{sw:raise?.5:0,face:{stern:froze?0:.8,awe:froze,open:1,fear:froze*.3}});gpose(s.g2,s,FC[0]+1.7,FC[2],-PI/2,t,{sw:raise?.5:0,face:{stern:froze?0:.9,awe:froze,open:1,fear:froze*.3}})};
const stoneT0=P(13,2).s-.2,stoneT1=P(13,3).s+.6;
const fallen=(s,t)=>{s.at(s.T,TS[0],TS[1],.4,.3);s.T.g.rotation.order='YXZ';s.T.g.rotation.z=PI/2;s.T.arms([-.35,.95,.45],[.35,.8,.3]);s.T.face(t,{open:0})};
const stoneO=()=>[stoneT0,stoneT1];
// 0 hook: the crowd roaring; one small monk climbs down into the arena
add(0,p_(0,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t);const e=E3(u);look([lerp(7,4,e),lerp(13.5,11.5,e),lerp(25,22,e)],[FC[0],lerp(1.5,.8,e),FC[2]-1],lerp(42,38,e))});
add(p_(0,1),st(1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.7}});fight(s,t);climb(s,t,clamp(u*1.1+.05));const w=ep(TA,6.6);const e=E3(u);look([w[0]-1.8,lerp(1.5,1.1,e),w[2]],[RUN0[0]+.2,lerp(3.8,2.6,e),RUN0[2]],50)});
// 1 title: Rome, New Year's Day, 404
add(st(1),st(2),'street:',(s,t,u)=>{const bob=(i)=>walk(s.cz[i],t+i,4,.12);s.cz.forEach((p,i)=>{const x=(i%3-1)*2.2+(rnd(i)-.5),z=lerp(4,-2,u)-Math.floor(i/3)*2.4;s.at(p,x,z,PI,bob(i));p.step(t+i,4,.14);p.face(t+i,{smile:.4})});const e=E3(u);look([lerp(1.5,-.5,e),lerp(2.2,3.4,e),lerp(10,8,e)],[0,lerp(5,9,e),-60],46)});
// 2 the emperors were Christian now; but one old cruelty had never ended
add(st(2),p_(2,1),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,s.THR[0],s.THR[2],0,s.THR[1]-.55+.1);H.arms([-.42,.95,.34],[.42,.95,.34]);H.face(t,{open:.85,ly:.05});const e=E3(u);look([lerp(.6,.3,e),lerp(2.4,2.2,e),lerp(-3,-5.2,e)],[0,lerp(2.6,1.9,e),-10.6],38)});
add(p_(2,1),st(3),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.25}});const g=s.g1;gpose(g,s,-AX+.8,0,PI/2,t,{down:1,face:{stern:1,ly:0}});const e=E3(u);look([-AX+lerp(7,4.6,e),lerp(1.3,1.6,e),lerp(2.2,1.2,e)],[-AX,1.7,0],40)});
// 3 in the arena men still fought each other to the death; while the crowd cheered
add(st(3),p_(3,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t);const a=lerp(-.25,.2,E3(u));look([FC[0]+Math.sin(a)*5.4,lerp(1.1,1.5,u),FC[2]+Math.cos(a)*5.4],[FC[0],1.6,FC[2]],40)});
add(p_(3,2),st(4),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});sitCZ(s,t,{cheer:1});const c=ep(TA,13.0,4.1);const e=E3(u);look([c[0],lerp(5.0,5.6,e),c[2]],[ep(TA,21)[0],lerp(5.6,7.2,e),ep(TA,21)[2]],lerp(46,42,e))});
// 4 emperors had tried to ban it; the crowds would not let it go
add(st(4),p_(4,1),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,.6,-7.6,-.3);H.arms([-.22,1.3,.42],[.22,1.3,.42]);s.scroll.visible=true;s.scroll.position.copy(hw(H,H.hR).lerp(hw(H,H.hL),.5));s.scroll.rotation.set(0,-.3,0);H.face(t,{open:.8,stern:.8,ly:-.4});const[c,h]=front(H,lerp(1.15,1.0,u),.35,-.05);look(c,[h[0],h[1]-.15,h[2]],36)});
add(p_(4,1),st(5),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t);const e=E3(u);look([FC[0]+lerp(-2,1,e),.6,FC[2]+6.5],[FC[0],lerp(5,7,e),-24],lerp(52,48,e))});
// 5 far away in the East lived a monk named Telemachus; he prayed, he fasted, and owned almost nothing
add(st(5),p_(5,1),'desert:dd',(s,t,u)=>{const e=E3(u);look([lerp(6,3.5,e),lerp(3.4,2.4,e),lerp(8,4.5,e)],[-.2,lerp(2.8,2.0,e),-8.5],46)});
add(p_(5,1),p_(5,2),'desert:dd',(s,t,u)=>{const T_=s.T;s.at(T_,-.4,-7.4,.15,s.dune(-.4,-7.4));T_.arms([-.32,.85,.15],[.3,.85,.15]);s.stf.visible=true;holdAt(s.stf,T_,T_.hL,-.3);T_.arms([-.32,.82,.12],[.34,1.05,.3]);holdAt(s.stf,T_,T_.hL,-.3);T_.face(t,{open:.85,smile:.35,ly:.05});const[c,h]=front(T_,lerp(1.5,1.2,u),-.5,-.1);look(c,[h[0],h[1]-.25,h[2]],38)});
add(p_(5,2),p_(5,4),'desert:dd',(s,t,u)=>{const T_=s.T;s.at(T_,1.8,-6.6,PI,s.dune(1.8,-6.6)-.48);T_.hd.rotation.x=.25;pray(T_);T_.face(t,{open:.15});const e=E3(u);look([lerp(4.3,4.1,e),lerp(1.5,1.6,e),lerp(-8.3,-8.5,e)],[1.7,1.0,-6.8],46)});
add(p_(5,4),st(6),'desert:dd',(s,t,u)=>{const T_=s.T;s.at(T_,-2.2,-6.4,.5,s.dune(-2.2,-6.4)-.55);T_.arms([-.3,.9,.35],[.3,.9,.35]);T_.face(t,{open:.7,smile:.35,ly:-.3});const e=E3(u);look([lerp(.8,1.6,e),lerp(1.4,1.9,e),lerp(-2.6,-1.6,e)],[-2.4,.7,-7.0],42)});
// 6 he came west to Rome, a stranger in a plain robe
add(st(6),p_(6,1),'desert:dk',(s,t,u)=>{const T_=s.T;const x=lerp(4,1,u);s.at(T_,x,8,-PI/2,s.dune(x,8)+walk(T_,t,4,.1));T_.step(t,4,.14);s.stf.visible=true;T_.arms([-.3,.85,.1],[.36,1.05,.32]);holdAt(s.stf,T_,T_.hL,-.3);T_.face(t,{open:.8,ly:.1});const e=E3(u);look([x-lerp(3.4,2.6,e),lerp(1.0,1.3,e),8+lerp(3.4,3.0,e)],[x-.5,s.dune(x,8)+1.7,8],42)});
add(p_(6,1),st(7),'street:',(s,t,u)=>{const T_=s.T;const z=lerp(2,0,u);s.at(T_,.6,z,PI,walk(T_,t,3.6,.1));T_.step(t,3.6,.12);T_.face(t,{open:1,awe:.6,ly:.6,lx:.1});s.cz.slice(0,6).forEach((p,i)=>{const x=[-2.4,2.6,-1.4,3.2,-3.4,1.8][i],zz=lerp(1,-2,u)-[0,1.4,2.8,-1.6,3.2,4.4][i];s.at(p,x,zz,PI,walk(p,t+i,4.2,.12));p.step(t+i,4.2,.14);p.face(t+i,{smile:.4})});const[c,h]=front(T_,lerp(2.3,2.0,u),.6,-.3);look(c,[h[0],h[1]+.1,h[2]],46)});
// 7 the whole city was going to the games; so he went with them
add(st(7),p_(7,1),'street:',(s,t,u)=>{s.cz.forEach((p,i)=>{const x=(i%3-1)*2.3+(rnd(i+2)-.5),z=lerp(-4,-10,u)-Math.floor(i/3)*2.2;s.at(p,x,z,PI,walk(p,t+i,4.4,.12));p.step(t+i,4.4,.14);p.face(t+i,{smile:.5})});const T_=s.T;s.at(T_,.4,lerp(-1.5,-7.5,u),PI,walk(T_,t,4.2,.1));T_.step(t,4.2,.12);const e=E3(u);look([lerp(-1,1,e),lerp(2.4,2.9,e),lerp(5.5,3,e)],[0,lerp(5,8,e),-60],44)});
add(p_(7,1),st(8),'street:',(s,t,u)=>{const T_=s.T,z=lerp(-14,-17,u);s.at(T_,-.8,z,PI,walk(T_,t,3.8,.1));T_.step(t,3.8,.12);T_.face(t,{open:.85,ly:.2});[0,1,2,3].forEach(i=>{const p=s.cz[i+3];s.at(p,[1.6,2.8,-2.6,3.2][i],z-[3,5,6.5,8][i],PI,walk(p,t+i,4,.12));p.step(t+i,4,.14);p.face(t+i,{smile:.5})});look([-.3,2.0,z+3.0],[-.8,2.8,z-12],46)});
// 8 he sat high in the stands; and watched two men walk out to kill each other
add(st(8),p_(8,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.3}});sitT(s);s.T.face(t,{open:.85,ly:-.3,lx:-.3});s.T.arms([-.2,.95,.36],[.2,.95,.36]);sitCZ(s,t,{});const[c,h]=front(s.T,lerp(1.9,1.5,u),.3,.05);look(c,[h[0],h[1]-.3,h[2]],40)});
add(p_(8,1),st(9),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.8}});sitT(s);sitCZ(s,t,{cheer:.6});[s.g1,s.g2].forEach((g,i)=>{const x=lerp(-20,-12,u)+i*.2,z=i?-1.2:1.2;gpose(g,s,x,z,PI/2,t,{sw:0,sp:4,amp:.12,face:{stern:.9}})});const h=V(...camAt(s.T)),f=wdir(s.T);look([h.x-f.x*.35,h.y+.8,h.z-f.z*.35],[lerp(-17,-11,u),.8,0],lerp(30,26,u))});
// 9 swords flashed; the crowd roared; and Telemachus stood up
add(st(9),p_(9,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t*1.2);look([FC[0]-.6,1.5,FC[2]+3.8],[FC[0],1.75,FC[2]],44)});
add(p_(9,1),p_(9,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});fight(s,t*1.2);sitT(s);sitCZ(s,t,{cheer:1});const e=E3(u);look([FC[0]-3,lerp(.6,1.2,e),FC[2]-4],[ep(TA,20)[0],lerp(6,7,e),ep(TA,20)[2]],lerp(50,46,e))});
add(p_(9,2),st(10),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:1}});const k=E3(ss(.1,.55,u));sitT(s,.55*k);s.T.arms([-.2,lerp(.95,.8,k),lerp(.36,.15,k)],[.2,lerp(.95,.8,k),lerp(.36,.15,k)]);s.T.face(t,{open:1,stern:.6*k,ly:-.4});sitCZ(s,t,{cheer:1});const[c,h]=front(s.T,1.5,.2,lerp(-.75,-.4,k));look(c,[h[0],h[1]-lerp(.6,.1,k),h[2]],38)});
// 10 he climbed down over the wall, onto the sand; and ran between the swords
add(st(10),p_(10,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.9}});fight(s,t*1.2);climb(s,t,u);const w=ep(TA,7);look([w[0]+1.6,lerp(1.4,1.1,u),w[2]],[RUN0[0],lerp(3.6,2.2,E3(u)),RUN0[2]],50)});
add(p_(10,2),st(11),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.8}});fight(s,t*1.2,1-ss(.85,1,u));const[x,z]=RUNP(u);s.at(s.T,x,z,Math.atan2(FC[0]-RUN0[0],FC[2]-RUN0[2]),walk(s.T,t,9,.4)*1.6);s.T.step(t,9,.3);s.T.face(t,{open:1,stern:.6});const cz=lerp(z-4.5,z-4,u);look([x+lerp(-1.6,-1,u),1.1,cz],[x,1.5,z],44)});
// 11 Stop! In the name of Christ, stop!
add(st(11),p_(11,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.4}});between(s,t,{mouth:talk(t,P(11,0).s,P(11,0).e,.5)});const[c,h]=front(s.T,1.25,.1,-.05);look(c,[h[0],h[1]-.1,h[2]],40)});
add(p_(11,1),p_(11,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:.15}});between(s,t,{mouth:talk(t,P(11,1).s,P(11,1).e,.3)});const e=E3(u);look([FC[0]+lerp(.3,.1,e),.55,FC[2]-lerp(3.2,2.8,e)],[FC[0],2.0,FC[2]+.2],50)});
add(p_(11,2),st(12),'arena:ad',(s,t,u)=>{s.tick(t,{c:{cheer:0,still:ss(0,.4,u)}});between(s,t,{mouth:talk(t,P(11,2).s,P(11,2).e,.6)});const[c,h]=front(s.T,lerp(.95,.85,u),-.15,-.02);look(c,[h[0],h[1]-.06,h[2]],38)});
// 12 the two fighters froze; for a moment the whole arena went quiet
add(st(12),p_(12,1),'arena:ad',(s,t,u)=>{s.tick(t,{c:{still:1}});between(s,t,{froze:1});const g=s.g2;g.face(t,{open:1,awe:.9,lx:-.4});g.g.updateMatrixWorld(true);const h=g.hd.getWorldPosition(V());look([h.x-lerp(2.6,2.3,u),h.y-.12,h.z+lerp(2.5,2.2,u)],[h.x-.3,h.y-.3,h.z],40)});
add(p_(12,1),st(13),'arena:ad',(s,t,u)=>{s.tick(t,{c:{still:1}});between(s,t,{froze:1,raise:0});const e=E3(u);look([FC[0]+lerp(2,-2,e),lerp(14,16,e),FC[2]+lerp(16,18,e)],[FC[0],0,FC[2]-3],lerp(48,52,e))});
// 13 the crowd turned on him; furious that their show was spoiled; they threw stones; until the peacemaker lay still
add(st(13),p_(13,1),'arena:as',(s,t,u)=>{s.tick(t,{c:{anger:1,stand:1}});sitCZ(s,t,{anger:1,stand:1});const c=ep(TA,13.0,4.4);look([c[0]+.4,lerp(6.6,6.3,u),c[2]],[ep(TA,21)[0],lerp(7.0,7.3,u),ep(TA,21)[2]],44)});
add(p_(13,1),p_(13,2),'arena:as',(s,t,u)=>{s.tick(t,{c:{anger:1,stand:1}});sitCZ(s,t,{anger:1,stand:1});s.at(s.T,TS[0],TS[1],0);s.T.arms([-.5,1.3,.4],[.5,1.3,.4]);s.T.face(t,{open:1,ly:.4});[s.g1,s.g2].forEach((g,i)=>gpose(g,s,FC[0]+(i?3.2:-2.6),FC[2]-3,i?-.9:.9,t,{sw:0,face:{open:1,fear:.5}}));const e=E3(u);look([TS[0]+lerp(2.4,2.0,e),1.3,TS[1]-lerp(4.2,3.6,e)],[TS[0]-.4,lerp(5,6,e),20],50)});
add(p_(13,2),p_(13,3),'arena:as',(s,t,u)=>{s.tick(t,{c:{anger:1,stand:1},stones:stoneO()});s.at(s.T,TS[0],TS[1],0);pray(s.T);s.T.face(t,{open:.35,ly:.2});[s.g1,s.g2].forEach((g,i)=>gpose(g,s,FC[0]+(i?3.2:-3.2),FC[2]-2.2,i?-.6:.6,t,{sw:0,face:{open:1,fear:.6}}));const e=E3(u);look([TS[0]-lerp(1.8,2.4,e),lerp(1.6,1.9,e),TS[1]-lerp(5.5,6.5,e)],[TS[0],2.2,TS[1]+4],46)});
add(p_(13,3),st(14),'arena:as',(s,t,u)=>{s.tick(t,{c:{still:1,stand:1},stones:stoneO(),ray:ss(.2,1,u)});fallen(s,t);[s.g1,s.g2].forEach((g,i)=>gpose(g,s,FC[0]+(i?3.2:-3.2),FC[2]-2.2,i?-.6:.6,t,{sw:0,shield:0,face:{open:1,awe:.8}}));const e=E3(u);look([TS[0]+lerp(1,0,e),lerp(9,12,e),TS[1]+lerp(6.5,7.5,e)],[TS[0],0,TS[1]-.4],lerp(40,44,e))});
// 14 Honorius heard of it; counted Telemachus among the martyrs; and ended the gladiator fights
add(st(14),p_(14,1),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;s.at(H,s.THR[0],s.THR[2],0,s.THR[1]-.55+.1);H.arms([-.42,.95,.34],[.42,.95,.34]);H.face(t,{open:.9,fear:.2,ly:-.15,mouth:.12});const M_=s.ms;s.at(M_,.9,-8.4,PI-.25,-.48);M_.hd.rotation.x=.3;M_.arms([-.2,1.1,.45],[.2,1.1,.45]);M_.face(t,{open:.6,mouth:talk(t,P(14,0).s+.4,P(14,0).e,.12)});const e=E3(u);look([lerp(2.6,2.2,e),lerp(1.8,1.9,e),lerp(-5.4,-6.2,e)],[0,1.5,-9.6],40)});
add(p_(14,1),p_(14,2),'arena:ak',(s,t,u)=>{s.tick(t,{ray:1,dropped:1});const T_=s.T;s.at(T_,TS[0],TS[1],.25);pray(T_);T_.halo.visible=true;T_.halo.scale.setScalar(Math.max(.001,E3(ss(.15,.5,u))));T_.face(t,{open:.55,smile:.45,ly:.2});const[c,h]=front(T_,lerp(1.25,1.05,u),.35,-.1);look(c,[h[0],h[1]-.12,h[2]],38)});
add(p_(14,2),st(15),'palace:',(s,t,u)=>{s.tick(t);const H=s.H;const k=E3(ss(0,.35,u));s.at(H,s.THR[0],s.THR[2]+.25*k,0,(s.THR[1]-.55+.1)*(1-k));H.arms([-.3,lerp(.95,1.65,k),lerp(.34,.55,k)],[.42,.95,.34]);H.face(t,{open:.9,stern:.8});const e=E3(u);look([lerp(.4,.2,e),lerp(1.3,1.1,e),lerp(-6.2,-6.8,e)],[0,2.0,-10.4],40)});
// 15 Theodoret wrote this down; historians argue; the Church keeps his feast on the first of January
add(st(15),p_(15,2),'arena:ak',(s,t,u)=>{s.tick(t,{dropped:1,grille:lerp(3,0,ss(.1,.8,u))});const e=E3(u);look([FC[0]-1.2+lerp(0,.8,e),.45,FC[2]+2.6],[-AX,1.6,0],lerp(40,36,e))});
add(p_(15,2),p_(15,3),'arena:ak',(s,t,u)=>{s.tick(t,{dropped:1,grille:0});const e=E3(u);look([lerp(18,10,e),lerp(17,20,e),lerp(16,22,e)],[0,0,0],48)});
add(p_(15,3),st(16),'desert:dd',(s,t,u)=>{const e=E3(u);look([lerp(3.6,3.2,e),lerp(1.0,1.2,e),lerp(-4.4,-5.0,e)],[1.8,lerp(.7,1.0,e),-7.6],40)});
// 16 he carried no sword; he only stepped between two; and Rome put its swords away
add(st(16),p_(16,1),'arena:ak',(s,t,u)=>{s.tick(t,{ray:1,dropped:1});const T_=s.T;s.at(T_,TS[0],TS[1],.25);T_.arms([-.12,1.0,.36],[.12,1.0,.36]);T_.halo.visible=true;T_.face(t,{open:.75,smile:.5,ly:.1});const[c,h]=front(T_,lerp(1.5,1.25,u),-.35,-.15);look(c,[h[0],h[1]-.2,h[2]],38)});
add(p_(16,1),p_(16,2),'arena:ad',(s,t,u)=>{s.tick(t,{c:{still:1}});between(s,t,{froze:1});const e=E3(u);look([FC[0]+lerp(-.4,.4,e),1.0,FC[2]+lerp(5.6,5,e)],[FC[0],1.7,FC[2]],44)});
add(p_(16,2),vo.total,'arena:ak',(s,t,u)=>{s.tick(t,{dropped:1,grille:0});const e=E3(clamp(u*1.1));look([FC[0]+lerp(.6,12,e),lerp(.6,22,e),FC[2]+lerp(2.4,28,e)],[FC[0]+lerp(-.2,0,e),lerp(.1,1,e),FC[2]+lerp(-.2,-8,e)],lerp(36,50,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});
sc.forEach((s,i)=>{if(/fight\(s/.test(s.f.toString()))FIGHT.push([s.a,s.b])});

// ======== CAPTIONS + GRADE
const RED=/^(BLOOD|DEATH|KILL|STONES|SWORDS|SWORD|CRUELTY|FURIOUS|ROARED|ROARING|STOP|FLASHED|ARENA|FIGHTS|GLADIATOR)$/,GOLD=/^(TELEMACHUS|CHRIST|ROME|MONK|MARTYRS|PEACEMAKER|CHURCH|EAST|PRAYED|HONORIUS|THEODORET|JANUARY|FEAST|QUIET|CHRISTIAN|BETWEEN|AWAY|FASTED|NEW|YEAR'S)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(16,10,6,.16)');g.addColorStop(1,'rgba(16,10,6,.6)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[stoneT0,stoneT1];window.FIGHT=FIGHT;window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'arena:ad':.92,'arena:as':1.12,'arena:ak':1.05,'street:':.95,'desert:dd':1.05,'desert:dk':1.0,'palace:':1.15};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE MONK',-230,130,'#fff','rgba(255,255,255,.5)','8px');ln('IN THE ARENA',-90,112,'#ff4a5a','rgba(255,60,80,.8)','8px');ln('SAINT TELEMACHUS',30,58,'#ffc93a','rgba(255,200,80,.8)','4px');ln('ROME · NEW YEAR’S DAY · 404',110,38,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(16,3).e+.8,P(16,3).e+2.1,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
