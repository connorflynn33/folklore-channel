// ======== timeline
window.get=k=>get(k);const sc=[];let cache={};const get=k=>{if(cache[k])return cache[k];const[a,b]=k.split(':');return cache[k]=S[a](b)};
const add=(a,b,set,f)=>sc.push({a,b,set,f});
const p_=(i,j)=>P(i,j).s-.12;
const pray=p=>p.arms([.1,1.15,.32],[-.1,1.12,.32]);
const BZ=-6.9; // where Basil stands before the tribunal
const sitMo=(s,t,f={})=>{s.at(s.Mo,0,-10.7,0,.9);s.Mo.arms(f.point?[-.3,1.75,.62]:[-.4,1.1,.4],[.4,1.1,.4]);s.Mo.face(t,{open:.8,stern:.9,ly:-.25,...f})};
const standB=(s,t,f={})=>{s.at(s.B,0,BZ,PI);s.B.arms([-.12,1.0,.36],[.12,1.0,.36]);s.B.face(t,{open:.85,ly:.35,...f})};
const guards=(s,t)=>{[[-2.3,-7.6,PI/2],[2.3,-7.6,-PI/2],[-2.6,-10.4,.3],[2.6,-10.4,-.3]].forEach(([x,z,r],i)=>{s.at(s.gd[i],x,z,r,i>1?1.28:0);s.gd[i].face(t+i,{open:.8,stern:.8})})};
const court=(s,t,o={})=>{s.tick(t,o);sitMo(s,t,o.mo||{});standB(s,t,o.b||{});guards(s,t);if(o.halo!=null){s.B.halo.visible=o.halo>.01;s.B.halo.scale.setScalar(Math.max(.001,o.halo))}};
const MO=()=>{const h=V(0,1.82+.9,-10.7);return h};
const BH=()=>V(0,1.82,BZ);
const vwalk=(s,t,z,stag=0)=>{const V_=s.V;const b=walk(V_,t,3.4,.04);s.at(V_,0,z,PI,b*(1-stag));V_.step(t,stag?1.5:3.4,.1);V_.arms([-.13,1.2,.42],[.13,1.2,.42]);V_.gift.visible=true;V_.g.updateMatrixWorld(true);const m=hw(V_,V_.hR).lerp(hw(V_,V_.hL),.5);V_.gift.position.set(m.x,m.y-.12,m.z);V_.face(t,{open:.9,ly:.3,fear:stag*.4,mouth:.1+stag*.2})};
const altarB=(s,t,f={})=>{s.at(s.B,0,-19.45,0,.75);s.B.vest.visible=true;s.B.arms([-.35,1.45,.45],[.35,1.45,.45]);s.B.face(t,{open:.7,ly:.1,...f})};
// 0 hook: obey the emperor or lose everything; one frail bishop
add(0,p_(0,2),'court:',(s,t,u)=>{court(s,t,{mo:{mouth:talk(t,P(0,0).s,P(0,1).e,.1)}});const e=E3(u);look([lerp(.5,.25,e),lerp(1.3,1.6,e),lerp(-7.2,-8.0,e)],[0,lerp(2.6,2.75,e),-10.7],lerp(40,34,e))});
add(p_(0,2),st(1),'court:',(s,t,u)=>{court(s,t);const e=E3(u);look([lerp(3.4,2.8,e),lerp(6.4,7.2,e),lerp(-12.6,-13.2,e)],[0,1.0,BZ],lerp(40,34,e))});
// 1 title: Caesarea in Cappadocia, around 371
add(st(1),st(2),'city:cw',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(-.5,.5,e),lerp(2.4,6,e),lerp(8,4,e)],[0,lerp(4,9,e),-80],46)});
// 2 the emperor Valens backed a teaching that denied Christ was truly God
add(st(2),p_(2,2),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V;s.at(V_,-1,4.6,PI);V_.arms([-.42,1.0,.3],[.42,1.0,.3]);V_.face(t,{open:.8,stern:.7,ly:-.45});const[c,h]=front(V_,lerp(1.2,1.0,u),.4,.15);look(c,[h[0],h[1]-.25,h[2]],38)});
add(p_(2,2),st(3),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V;s.at(V_,-1,4.6,PI);V_.face(t,{});const e=E3(u);look([lerp(-1,-.5,e),lerp(9,8,e),lerp(6.5,5.5,e)],[0,0,lerp(.5,0,e)],44)});
// 3 he wanted every church in the East to obey; many bishops gave way
add(st(3),p_(3,2),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V;const x=lerp(-3,2,u);s.at(V_,x,4.3,PI,walk(V_,t,3,.06));V_.step(t,3,.1);V_.arms([-.3,1.6,.5],[.42,1.0,.3]);V_.face(t,{open:.85,stern:.8,ly:-.4});const e=E3(u);look([x-3.2,2.6,7.8],[x,1.6,3.6],40)});
add(p_(3,2),st(4),'maproom:',(s,t,u)=>{s.tick(t,{out:[P(3,2).s-.2,P(3,2).e+.2]});look([0,lerp(9.5,8.6,u),2.2],[0,0,-.4],50)});
// 4 but in Caesarea there was a bishop named Basil; given his fortune to the poor; frail, and he would not bend
add(st(4),p_(4,1),'maproom:',(s,t,u)=>{s.tick(t,{dark:1});const c=CITIES[CAES];look([c[0]+lerp(1.2,.9,u),.55,c[1]+lerp(1.6,1.2,u)],[c[0],.2,c[1]],36)});
add(p_(4,1),p_(4,2),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B,z=lerp(-9,-6.5,u);s.at(B,.4,z,0,walk(B,t,3.4,.1));B.step(t,3.4,.12);B.face(t,{open:.8,ly:.05});const e=E3(u);look([lerp(1.8,1.4,e),1.3,z+lerp(5,4,e)],[.3,2.0,z],40)});
add(p_(4,2),p_(4,3),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,-1.8,1.4,-PI/2-.2);B.arms([-.15,1.15,.55],[.3,.9,.2]);B.face(t,{open:.8,smile:.45,ly:-.1});B.g.updateMatrixWorld(true);s.bread.visible=true;const h=hw(B,B.hR);s.bread.position.set(h.x,h.y+.05,h.z);
 [[-2.9,1.0,PI/2],[-3.0,2.0,PI/2+.3],[-3.4,.2,PI/2-.2],[-3.6,2.8,PI/2+.5]].forEach(([x,z,r],i)=>{const p=s.pf[i];s.at(p,x,z,r);p.face(t+i,{open:.8,smile:.3,ly:.1});if(i==0)p.arms([-.2,1.15,.5],[.2,1.15,.5])});const e=E3(u);look([lerp(-1.2,-1.5,e),1.7,lerp(4.6,4.0,e)],[-2.5,1.5,1.3],42)});
add(p_(4,3),st(5),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,.4,-6.5,0);B.face(t,{open:.85,stern:.5,ly:.05});const[c,h]=front(B,lerp(1.1,.95,u),.3,-.05);look(c,[h[0],h[1]-.12,h[2]],36)});
// 5 so the emperor sent his prefect Modestus to break him
add(st(5),p_(5,1),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V,Mo=s.Mo;s.at(V_,0,-6.6,0,.05);V_.arms([.25,1.65,.7],[.42,1.0,.3]);V_.face(t,{open:.85,stern:1,mouth:talk(t,P(5,0).s,P(5,0).e,.1)});s.at(Mo,.2,-4.4,PI);Mo.hd.rotation.x=.25;Mo.arms([-.15,1.05,.4],[.15,1.05,.4]);Mo.face(t,{open:.7});const e=E3(u);look([lerp(-2.6,-2.2,e),1.9,lerp(-2.6,-3.0,e)],[0,1.8,-6.2],40)});
add(p_(5,1),st(6),'court:',(s,t,u)=>{court(s,t,{mo:{open:.75,stern:1,smile:.2,ly:-.1}});const c=MO();look([c.x+lerp(.5,.3,u),c.y-.1,c.z+lerp(2.6,2.2,u)],[c.x,c.y-.12,c.z],36)});
// 6 Modestus faced him from his high seat, and named the punishments
add(st(6),p_(6,2),'court:',(s,t,u)=>{court(s,t,{mo:{point:u>.45,mouth:talk(t,P(6,1).s,P(6,1).e,.12)}});const e=E3(u);look([lerp(.6,.55,e),2.0,BZ+lerp(1.4,1.0,e)],[0,2.5,-10.7],lerp(44,40,e))});
add(p_(6,2),p_(6,3),'court:',(s,t,u)=>{court(s,t);const g=s.gd[0];s.at(g,-1.4,-7.2,PI/2+.4);g.arms([-.3,.9,.4],[.3,.9,.4]);s.chest.visible=true;s.chest.position.set(-.9,0,-6.9);s.chest.rotation.y=.3;s.lidG.rotation.x=-1.6*E3(ss(.1,.6,u));look([-.2,1.9,-4.9],[-.9,.4,-6.9],40)});
add(p_(6,3),p_(6,4),'court:',(s,t,u)=>{court(s,t);const g=s.gd[1];s.at(g,1.1,-7.3,-PI/2-.3);g.arms([-.3,1.5,.5],[.3,.9,.3]);g.g.updateMatrixWorld(true);s.chain.visible=true;const h=hw(g,g.hR);s.chain.position.copy(h);s.chain.rotation.z=.25*Math.sin(t*3.2);g.face(t,{stern:1,open:.8});const[c_,hd_]=front(g,1.2,.45,-.25);look(c_,[h.x,h.y-.45,h.z],40)});
add(p_(6,4),p_(6,5),'court:',(s,t,u)=>{court(s,t);const ir=s.irons.position;look([ir.x-lerp(1.3,1.0,u),ir.y+.3,ir.z+lerp(1.3,1.0,u)],[ir.x,ir.y-.35,ir.z],38)});
add(p_(6,5),st(7),'court:',(s,t,u)=>{court(s,t,{ray:1.2});const g=s.gd[3];g.face(t,{stern:1,open:.85});g.g.updateMatrixWorld(true);const k=E3(ss(0,.5,u));g.arms([-.3,lerp(1.0,1.9,k),.45],[.42,1.1,.2]);g.g.updateMatrixWorld(true);s.blade.visible=true;s.blade.position.copy(hw(g,g.hR));s.blade.rotation.set(0,.3,-.2+.2*k);const h=s.blade.position;look([h.x-1.3,h.y+.1,h.z+1.6],[h.x,h.y+.5,h.z],38)});
// 7 Take my goods? I own a worn cloak, and a few books
add(st(7),p_(7,1),'court:',(s,t,u)=>{court(s,t,{b:{open:.8,ly:.3,smile:.15,mouth:talk(t,P(7,0).s,P(7,0).e,.1)}});const[c,h]=front(s.B,lerp(1.0,.9,u),-.35,-.05);look(c,[h[0],h[1]-.1,h[2]],36)});
add(p_(7,1),st(8),'cell:',(s,t,u)=>{s.tick(t);const e=E3(u);look([lerp(-1.7,.4,e),lerp(1.5,1.6,e),lerp(.6,.5,e)],[lerp(-1.2,.6,e),lerp(1.8,1.5,e),-1.9],40)});
// 8 Exile? The whole earth is God's. Wherever you send me, I am at home.
add(st(8),p_(8,1),'court:',(s,t,u)=>{court(s,t,{mo:{stern:1,mouth:.08}});const c=MO();look([c.x-.4,c.y-.25,c.z+lerp(2.4,2.1,u)],[c.x,c.y-.1,c.z],36)});
add(p_(8,1),p_(8,3),'valley:vd',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-2,.2,s.TOP);B.arms([-.5,1.2,.3],[.5,1.2,.3]);B.face(t,{open:.85,ly:.2});const e=E3(u);look([lerp(-6,-3,e),lerp(2.5,5,e),lerp(16,12,e)],[0,lerp(3,2.4,e),-4],46)});
add(p_(8,3),st(9),'valley:vd',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-2,.2,s.TOP);B.arms([-.5,1.2,.35],[.5,1.2,.35]);B.face(t,{open:.85,smile:.55,ly:.1});const[c,h]=front(B,lerp(1.5,1.3,u),.5,-.15);look(c,[h[0],h[1]-.2,h[2]],38)});
// 9 Torture? This body is so weak, the first blow would finish it.
add(st(9),p_(9,1),'court:',(s,t,u)=>{court(s,t);const ir=s.irons.position;look([ir.x+lerp(.1,-.1,u),ir.y+.2,ir.z+1.4],[ir.x-1.2,ir.y+.6,ir.z-5],42)});
add(p_(9,1),st(10),'court:',(s,t,u)=>{court(s,t,{b:{open:.7,ly:-.5,smile:.25}});s.B.arms([-.14,1.3,.42],[.14,1.3,.42]);const[c,h]=front(s.B,lerp(1.25,1.1,u),.25,-.2);look(c,[h[0],h[1]-.3,h[2]],38)});
// 10 And death? Death would be a kindness. It would only bring me to God sooner.
add(st(10),p_(10,1),'court:',(s,t,u)=>{court(s,t,{mo:{stern:1,open:.9}});s.Mo.hd.rotation.x=.12;const c=MO();look([c.x+.35,c.y-.3,c.z+lerp(2.3,1.9,u)],[c.x,c.y-.15,c.z],36)});
add(p_(10,1),st(11),'court:',(s,t,u)=>{const k=ss(.1,.8,u);court(s,t,{ray:.5,gold:k,halo:E3(k),b:{open:.6,ly:.6,smile:.4}});const[c,h]=front(s.B,lerp(1.6,1.15,u),-.3,-.35);look(c,[h[0],h[1]+.05,h[2]],38)});
// 11 Modestus stared; No one, he said, has ever spoken to me like this
add(st(11),p_(11,1),'court:',(s,t,u)=>{court(s,t,{gold:.4,mo:{stern:0,awe:.8,open:1,mouth:.12}});s.Mo.hd.rotation.x=-.05*E3(u);const c=MO();look([c.x,c.y-.1,c.z+lerp(2.0,1.7,u)],[c.x,c.y-.06,c.z],34)});
add(p_(11,1),st(12),'court:',(s,t,u)=>{court(s,t,{gold:.4,mo:{stern:.5,awe:.3,open:.9,mouth:talk(t,P(11,2).s,P(11,2).e,.12)}});const b=BH();look([b.x-.55,b.y+.15,b.z+.9],[0,2.7,-10.7],32)});
// 12 Perhaps, said Basil, you have never met a bishop.
add(st(12),p_(12,2),'court:',(s,t,u)=>{court(s,t,{gold:.5,b:{open:.8,ly:.4,smile:.35}});const[c,h]=front(s.B,lerp(1.25,1.05,u),.3,-.08);look(c,[h[0],h[1]-.12,h[2]],36)});
add(p_(12,2),st(13),'court:',(s,t,u)=>{court(s,t,{gold:.9,b:{open:1,ly:.4,smile:.3,mouth:talk(t,P(12,2).s,P(12,2).e,.1)}});const[c,h]=front(s.B,lerp(1.1,.9,E3(u)),-.1,-.04);look(c,[h[0],h[1]-.06,h[2]],34)});
// 13 Modestus went back to the emperor; We are beaten, he said, by that bishop
add(st(13),p_(13,1),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V,Mo=s.Mo;s.at(V_,0,-7.2,0,.05);V_.face(t,{open:.85,ly:-.2});const z=lerp(-1,-4.6,E3(clamp(u*1.2)));s.at(Mo,.1,z,PI,u<.8?walk(Mo,t,3,.06):0);Mo.step(t,u<.8?3:0,.1);look([1.5,2.1,z+3.4],[0,1.7,-6.6],42)});
add(p_(13,1),st(14),'maproom:',(s,t,u)=>{s.tick(t);const V_=s.V,Mo=s.Mo;s.at(V_,0,-7.2,0,.05);V_.face(t,{open:.9,stern:.9,fear:.15,ly:-.1});s.at(Mo,.1,-4.6,PI);Mo.hd.rotation.x=.3;Mo.arms([-.15,1.05,.4],[.15,1.05,.4]);Mo.face(t,{open:.55,mouth:talk(t,P(13,1).s,P(13,2).e,.12)});const[c,h]=front(V_,lerp(1.4,1.15,u),-.3,-.1);look(c,[h[0],h[1]-.15,h[2]],38)});
// 14 So Valens came himself, on the feast of the Epiphany; the church was packed; the psalms rolled like thunder
add(st(14),p_(14,2),'city:cw',(s,t,u)=>{s.tick(t);const V_=s.V;[0,1,2,3,4,5].forEach(i=>{const p=s.pf[i];const x=[-1.6,1.6,-2.2,2.2,-1,1][i],z=lerp(-14,-22,u)+[0,0,1.6,1.6,3.4,3.4][i];s.at(p,x,z,PI,walk(p,t+i,3.6,.08));p.step(t+i,3.6,.12)});const e=E3(u);look([lerp(.8,.2,e),lerp(1.8,2.6,e),lerp(-6,-12,e)],[0,lerp(3,5,e),-36],44)});
add(p_(14,2),st(15),'church:',(s,t,u)=>{s.tick(t,{sing:1});altarB(s,t);const e=E3(u);look([lerp(.4,0,e),lerp(1.9,4.2,e),lerp(5,-1,e)],[0,lerp(2.2,3.6,e),-20],lerp(48,44,e))});
// 15 Basil at the altar, still as a pillar; the emperor came forward with his gift; he staggered; someone reached out to steady him
add(st(15),p_(15,2),'church:',(s,t,u)=>{s.tick(t,{sing:1});altarB(s,t,{open:.75,ly:.25});const[c,h]=front(s.B,lerp(1.6,1.3,u),.3,-.2);look(c,[h[0],h[1]-.25,h[2]],38)});
add(p_(15,2),p_(15,3),'church:',(s,t,u)=>{s.tick(t,{sing:1,awe:.5});altarB(s,t);const z=lerp(-6,-12,u);vwalk(s,t,z);const e=E3(u);look([lerp(.8,.6,e),1.9,z+lerp(-3.6,-3.2,e)],[0,1.6,z],40)});
add(p_(15,3),p_(15,4),'church:',(s,t,u)=>{s.tick(t,{awe:.8});altarB(s,t);const z=lerp(-12.4,-13.4,E3(u));vwalk(s,t,z,1);const k=E3(ss(.1,.7,u));s.V.g.rotation.order='YXZ';s.V.g.rotation.z=.16*k*Math.sin(t*5)+.1*k;s.V.g.rotation.x=.1*k;s.V.g.position.y-=.1*k;look([1.6,1.7,z-2.6],[0,1.4,z],40)});
add(p_(15,4),st(16),'church:',(s,t,u)=>{s.tick(t,{awe:.8});altarB(s,t);const z=-13.4;vwalk(s,t,z,1);s.V.g.rotation.order='YXZ';s.V.g.rotation.z=lerp(.12,.02,E3(u));s.V.g.position.y-=lerp(.08,0,E3(u));const D=s.D;const k=E3(ss(0,.5,u));s.at(D,lerp(1.8,1.0,k),z-.6,-PI/2-.5);D.arms([-.2,lerp(1.0,1.5,k),lerp(.3,.55,k)],[.3,.9,.2]);D.face(t,{open:.9,awe:.4,ly:.1});look([-1.9,1.8,z-2.8],[.4,1.5,z],40)});
// 16 his closest friend Gregory of Nazianzus told this at Basil's funeral, as he remembered it
add(st(16),p_(16,2),'church:f',(s,t,u)=>{s.tick(t,{pray:1,ray:.4});s.bier.visible=true;const Gr=s.Gr;s.at(Gr,1.8,-14.4,-.6);Gr.arms([-.35,1.45,.5],[.3,.9,.2]);Gr.face(t,{open:.8,ly:-.05,mouth:talk(t,P(16,0).s,P(16,1).e,.08)});const e=E3(u);look([lerp(-2.6,-1.8,e),lerp(2.6,2.2,e),lerp(-6,-8,e)],[.8,1.4,-14],42)});
add(p_(16,2),st(17),'church:f',(s,t,u)=>{s.tick(t,{pray:1,ray:.4});s.bier.visible=true;const Gr=s.Gr;s.at(Gr,1.8,-14.4,-.6);Gr.arms([-.35,1.45,.5],[.3,.9,.2]);Gr.face(t,{open:.75,ly:-.05,mouth:talk(t,P(16,2).s,P(16,3).e,.1)});const[c,h]=front(Gr,lerp(1.3,1.1,u),-.35,-.05);look(c,[h[0],h[1]-.12,h[2]],38)});
// 17 Basil kept his church; and the Church keeps his feast on the second of January
add(st(17),p_(17,1),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-28.8,0);B.arms([-.42,1.3,.4],[.42,1.3,.4]);B.face(t,{open:.85,smile:.45});s.pf.forEach((p,i)=>{s.at(p,[-1.8,1.8,-2.6,2.6,-1,1][i],-25.8+[0,0,-1.4,-1.4,1.1,1.1][i],PI);p.face(t+i,{})});const e=E3(u);look([lerp(2.8,2.2,e),lerp(2.2,2.8,e),lerp(-19.5,-21,e)],[0,3.0,-29],46)});
add(p_(17,1),st(18),'church:',(s,t,u)=>{s.tick(t,{sing:1});altarB(s,t,{open:.7,smile:.3,ly:.2});s.B.halo.visible=true;const e=E3(u);look([lerp(0,.2,e),lerp(1.6,2.0,e),lerp(-11,-13.5,e)],[0,2.4,-19.4],lerp(42,36,e))});
// 18 They threatened to take everything; you cannot rob a man who has already given everything to God
add(st(18),p_(18,1),'court:',(s,t,u)=>{s.tick(t,{ray:1});guards(s,t);[0,1,2,3].forEach(i=>s.gd[i].g.visible=false);const e=E3(u);look([lerp(.4,.2,e),lerp(1.4,1.8,e),lerp(-5.4,-6.8,e)],[0,2.2,-10.9],lerp(42,38,e))});
add(p_(18,1),p_(18,3),'city:cw',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,-1.8,1.4,-PI/2-.2);B.halo.visible=true;B.arms([-.15,1.15,.55],[.3,.9,.2]);B.face(t,{open:.8,smile:.55,ly:-.1});B.g.updateMatrixWorld(true);s.bread.visible=true;const h=hw(B,B.hR);s.bread.position.set(h.x,h.y+.05,h.z);
 [[-2.9,1.0,PI/2],[-3.0,2.0,PI/2+.3],[-3.4,.2,PI/2-.2],[-3.6,2.8,PI/2+.5]].forEach(([x,z,r],i)=>{const p=s.pf[i];s.at(p,x,z,r);p.face(t+i,{open:.85,smile:.5,ly:.1});if(i==0)p.arms([-.2,1.15,.5],[.2,1.15,.5])});const e=E3(u);look([lerp(-1.1,-1.5,e),lerp(1.75,1.9,e),lerp(4.8,4.3,e)],[-2.6,1.6,1.4],lerp(42,46,e))});
add(p_(18,3),vo.total,'valley:vd',(s,t,u)=>{s.tick(t);const B=s.B;s.at(B,0,-2,.2,s.TOP);B.halo.visible=true;pray(B);B.face(t,{open:.3,smile:.3,ly:.3});const e=E3(clamp(u*1.15));look([lerp(1.2,10,e),lerp(2.6,14,e),lerp(2.2,20,e)],[0,lerp(2.6,3,e),lerp(-2,-10,e)],lerp(38,52,e))});
sc.forEach((s,i)=>{if(i<sc.length-1)s.b=sc[i+1].a});

// ======== CAPTIONS + GRADE
const RED=/^(EVERYTHING|BREAK|CONFISCATION|EXILE|TORTURE|DEATH|BLOW|BEATEN|STAGGERED|DENIED|OBEY|EMPEROR|THREATENED|ROB)$/,GOLD=/^(BASIL|BISHOP|GOD|GOD'S|CHRIST|CHURCH|CAESAREA|CAPPADOCIA|POOR|KINDNESS|HOME|EPIPHANY|PSALMS|THUNDER|ALTAR|PILLAR|GREGORY|NAZIANZUS|FEAST|JANUARY|BEND|FRIEND|STEADY)$/;
const chunk=s=>{const w=s.toUpperCase().split(' '),o=[];let c=[];for(const x of w){c.push(x);if(c.join(' ').length>13||c.length>=3){o.push(c.join(' '));c=[]}}if(c.length){if(o.length&&c.join(' ').length<5)o[o.length-1]+=' '+c.join(' ');else o.push(c.join(' '))}return o};
const caps=[];L.forEach(l=>l.parts.forEach(p=>{const c=chunk(p.t),w=s=>s.length+3,tot=c.reduce((q,s)=>q+w(s),0);let t=p.s;c.forEach((s,i)=>{const d=(p.e-p.s)*w(s)/tot;caps.push({s:t,e:i==c.length-1?p.e+.22:t+d,w:s});t+=d})}));caps.forEach((c,i)=>{if(caps[i+1])c.e=Math.min(c.e,caps[i+1].s)});
const out=document.createElement('canvas');out.width=W;out.height=H;const x=out.getContext('2d',{willReadFrequently:true});const b1=document.createElement('canvas');b1.width=270;b1.height=480;const bx=b1.getContext('2d');
const vig=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const g=q.createRadialGradient(W/2,H*.46,H*.24,W/2,H*.48,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(8,8,18,.16)');g.addColorStop(1,'rgba(8,8,18,.6)');q.fillStyle=g;q.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(()=>{const c=document.createElement('canvas');c.width=270;c.height=480;const q=c.getContext('2d'),d=q.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd(i*.37+c.width)*255;d.data[i+3]=rnd(i*.71)*12}q.putImageData(d,0,0);return c});
function words(s,cy,size,k=1){const ws=s.split(' ');x.save();x.translate(W/2,cy);x.scale(k,k);x.font=`900 ${size}px Mont`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=size*.26;let tw=ws.reduce((a,w)=>a+x.measureText(w).width,0)+sp*(ws.length-1);const f=Math.min(1,950/tw);x.scale(f,f);let a=-tw/2;for(const w of ws){const c=w.replace(/[“”.,?!:]/g,'');const r=RED.test(c),g=GOLD.test(c);x.shadowColor=r?'rgba(255,40,60,.75)':g?'rgba(255,200,80,.7)':'rgba(255,255,255,.6)';x.shadowBlur=26;x.strokeStyle='#0a0a10';x.lineWidth=size*.2;x.strokeText(w,a,0);x.shadowBlur=0;x.fillStyle=r?'#f03048':g?'#ffc93a':'#fff';x.fillText(w,a,0);a+=x.measureText(w).width+sp}x.restore()}
window.scenes=sc.map(s=>[s.a,s.b]);window.KN=[0,0];window.total=vo.total;window.SETS=sc.map(s=>s.set);
const EXP={'court:':1.25,'city:cw':1.0,'maproom:':1.15,'valley:vd':1.0,'cell:':.85,'church:':1.05,'church:f':1.15};
const T0=P(1,0).s-.1,T1=st(2)-.05;
window.frame=(t)=>{let i=sc.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=sc.length-1;const s=sc[i],S0=get(s.set);
 S0.reset();cam.up.set(0,1,0);
 R.toneMappingExposure=EXP[s.set];s.f(S0,t,clamp((t-s.a)/(s.b-s.a)));if(S0.tick&&!/s\.tick\(|court\(s/.test(s.f.toString()))S0.tick(t);if(S0.post)S0.post(t);if(S0.fl){S0.fl.position.copy(cam.position).add(V(0,4,0));S0.fl.target.position.copy(cam.position).add(cam.getWorldDirection(V()).multiplyScalar(12))}S0.updateMatrixWorld();R.render(S0,cam);
 x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(R.domElement,0,0);
 bx.globalCompositeOperation='source-over';bx.filter='brightness(1.1) contrast(2.0) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';x.globalCompositeOperation='screen';x.globalAlpha=.2;x.drawImage(b1,0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.drawImage(vig,0,0);x.drawImage(grain[Math.floor(t*15)%4],0,0,W,H);
 const tc=t>T0&&t<T1;
 const c=caps.find(c=>t>=c.s-.04&&t<c.e);if(c&&!tc){const q=clamp((t-c.s+.04)/.13);words(c.w,1380,86,lerp(.82,1,1-(1-q)**3)+.05*Math.sin(q*PI))}
 if(tc){const q=clamp((t-T0)/.3)*clamp((T1-t)/.25),k=lerp(1.5,1,1-(1-clamp((t-T0)/.3))**3)+.015*(t-T0);x.fillStyle=`rgba(0,0,0,${.3*q})`;x.fillRect(0,0,W,H);x.save();x.translate(W/2,820);x.scale(k,k);x.globalAlpha=q;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const ln=(s,y,z,col,sh,ls)=>{x.font=`900 ${z}px Mont`;x.letterSpacing=ls||'0px';x.shadowColor=sh;x.shadowBlur=40;x.strokeStyle='#0a0a10';x.lineWidth=z*.16;x.strokeText(s,0,y);x.shadowBlur=0;x.fillStyle=col;x.fillText(s,0,y)};ln('THE BISHOP',-250,124,'#fff','rgba(255,255,255,.5)','8px');ln('WHO WOULD',-120,104,'#fff','rgba(255,255,255,.5)','8px');ln('NOT BEND',0,124,'#ff4a5a','rgba(255,60,80,.8)','8px');ln('SAINT BASIL THE GREAT',110,56,'#ffc93a','rgba(255,200,80,.8)','4px');ln('CAESAREA · CAPPADOCIA · c. 371',185,36,'#f0e8e0','rgba(0,0,0,.6)','4px');x.letterSpacing='0px';x.restore();x.globalAlpha=1}
 const fi=ss(0,.35,t);if(fi<1){x.fillStyle=`rgba(0,0,0,${1-fi})`;x.fillRect(0,0,W,H)}const fo=ss(P(18,3).e+.6,P(18,3).e+1.7,t);if(fo>0){x.fillStyle=`rgba(0,0,0,${fo})`;x.fillRect(0,0,W,H)}
 return i};
window.jpg=(t,q=.93)=>{frame(t);return out.toDataURL('image/jpeg',q).slice(23)};
window.ready=1;
