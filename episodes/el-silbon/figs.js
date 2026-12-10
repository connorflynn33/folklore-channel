// People, the Whistler and props for El Silbón
const K=require('./wood.js');Object.assign(globalThis,K);
const C={cream:'#ecd9a6',paper:'#e9d8b0',ochre:'#dd9431',red:'#b8301f',dred:'#7d1c18',teal:'#1f5c66',night:'#174650',brown:'#95522b',skin:'#b8703c',bone:'#e4d3a2',green:'#5d7240',straw:'#cf9a45'};
const seg=(x,p,q,w,k,c,o=7)=>{line(x,[p,q],w+o*2,INK());line(x,[p,q],w,F(k,c))};
const limb=(x,px,py,a1,l1,a2,l2,w1,w2,k,c,k2,c2)=>{const e=[px+Math.sin(a1)*l1,py+Math.cos(a1)*l1],h=[e[0]+Math.sin(a2)*l2,e[1]+Math.cos(a2)*l2];line(x,[[px,py],e],w1+12,INK());line(x,[e,h],w2+12,INK());line(x,[[px,py],e],w1,F(k,c));line(x,[e,h],w2,F(k2||k,c2||c));return h};
// Ramiro from the side, facing right, feet at the origin, about 420 tall
function man(x,a,b,s,o={}){const w=o.walk,run=o.run||0,A=run?.85:.42,sw=w==null?.1:Math.sin(w)*A,bob=w==null?0:Math.abs(Math.cos(w))*(8+run*14);at(x,a,b-bob,[o.left?-s:s,s],o.lean||0,x=>{
 const kn=q=>w==null?0:Math.max(0,Math.cos(w+q))*(run?1.5:.6);
 const foot=(h,q)=>smooth(x,[[h[0]-16,h[1]-4],[h[0]+8,h[1]-10],[h[0]+44,h[1]+6],[h[0]+42,h[1]+16],[h[0]-16,h[1]+16]],INK());
 const armB=o.armB||[-sw*1.1,-sw*1.1+.35+run*.9],armF=o.armF||[sw*1.1,sw*1.1+.35+run*.9];
 limb(x,4,-315,armB[0],72,armB[1],66,30,22,150,C.cream,110,C.skin);
 foot(limb(x,-6,-188,-sw,88,-sw-kn(Math.PI),84,44,30,175,C.brown));foot(limb(x,6,-188,sw,88,sw-kn(0),84,44,30,120,C.brown));
 smooth(x,[[-38,-338],[8,-350],[40,-330],[46,-262],[40,-180],[46,-160],[-46,-160],[-40,-190],[-48,-270]],M.key?LG(x,-40,0,46,0,[0,210,0],[0,20,0]):C.cream,7);
 poly(x,[[-42,-196],[44,-196],[44,-178],[-44,-178]],F(40,C.red),5);
 for(let i=0;i<3;i++)ell(x,26+i*3,-312+i*36,4,4,INK());
 at(x,6,-346,1,o.nod||0,x=>{line(x,[[0,10],[2,-12]],34,INK());line(x,[[0,10],[2,-12]],22,F(150,C.skin));
  smooth(x,[[-30,-6],[-36,-60],[-10,-86],[30,-78],[36,-52],[52,-34],[38,-28],[36,-8],[10,6],[-14,4]],M.key?LG(x,-36,0,44,0,[0,220,0],[0,20,0]):C.skin,6);
  smooth(x,[[18,-24],[46,-26],[42,-14],[18,-14]],INK());ell(x,-6,-40,7,11,F(160,C.skin),4);
  if(o.scared){ell(x,26,-48,10,12,CUT('#fff3d2'),4);ell(x,29,-48,4,5,INK())}else line(x,[[18,-48],[32,-47]],6,INK());
  if(o.hat!==false){ell(x,2,-70,82,15,F(60,C.straw),6,-.05);smooth(x,[[-38,-74],[-34,-120],[-14,-132],[6,-122],[28,-132],[40,-112],[42,-76]],M.key?LG(x,-38,0,42,0,[0,190,0],[0,10,0]):C.straw,6);line(x,[[-36,-82],[40,-84]],10,INK())}});
 const h=limb(x,0,-318,armF[0],74,armF[1],68,32,23,M.key?60:0,C.cream,70,C.skin);ell(x,h[0],h[1]+4,13,14,F(70,C.skin),5);
 if(o.lantern){const q=h[0],r=h[1]+14;line(x,[[q,r],[q,r+16]],5,INK());poly(x,[[q-16,r+16],[q+16,r+16],[q+20,r+62],[q-20,r+62]],CUT('#ffdf86'),8);poly(x,[[q-20,r+18],[q,r+4],[q+20,r+18]],INK())}})}
const hatProp=(x,a,b,s,r)=>at(x,a,b,s,r,x=>{ell(x,0,0,150,30,F(70,C.straw),9);smooth(x,[[-72,-6],[-66,-92],[-28,-116],[8,-98],[50,-116],[78,-84],[80,-6]],M.key?LG(x,-72,0,80,0,[0,220,0],[0,10,0]):C.straw,9);line(x,[[-70,-20],[78,-22]],18,F([0,0,0],C.red));line(x,[[-72,-8],[80,-10]],5,INK())});
// Ramiro's face, front on
function face(x,a,b,s,o={}){const E=o.eye??1,lk=o.look||[0,0],br=o.brow||0;at(x,a,b,s,o.tilt||0,x=>{
 smooth(x,[[-420,900],[-380,470],[-160,360],[160,360],[380,470],[420,900]],M.key?LG(x,-400,0,400,0,[0,230,0],[0,30,0]):C.cream,14);
 poly(x,[[-100,220],[100,220],[120,400],[0,480],[-120,400]],F(190,C.skin),12);
 for(const q of[-1,1])ell(x,q*226,10,36,66,F(q<0?200:60,C.skin),11);
 smooth(x,[[-214,-200],[214,-200],[226,20],[196,190],[110,318],[0,350],[-110,318],[-196,190],[-226,20]],M.key?LG(x,-220,0,210,0,[0,235,0],[0,0,0]):C.skin,14);
 for(const q of[-1,1]){for(let i=0;i<5;i++)gouge(x,q*(120+i*12),110+i*26,90-i*8,q*(-1.1),7,i%2?INK():CUT('#d99a5c'));
  at(x,q*96,-26,1,0,x=>{ell(x,0,4,68,(40*E+8),F(170,C.skin));ell(x,0,0,56,36*E+2,CUT('#fff2cf'),10);if(E>.25){ell(x,lk[0]*26,lk[1]*18,Math.min(22,30*E),Math.min(22,30*E),INK());ell(x,lk[0]*26+8,lk[1]*18-8,6,6,CUT('#fff2cf'))}});
  line(x,[[q*36,-88-br*q*0+br*26],[q*96,-112-br*14],[q*160,-92-br*20]],22,INK())}
 smooth(x,[[-24,-40],[24,-40],[34,70],[62,118],[40,146],[-40,146],[-62,118],[-34,70]],M.key?LG(x,-60,0,50,0,[0,220,0],[0,0,0]):C.skin);line(x,[[30,-20],[38,70],[64,116],[42,146],[-42,146],[-62,118]],10,INK());
 const m=o.mouth||0; // -1 open in fear, 0 flat, 1 smile
 if(m<-.05)ell(x,0,236,44,14-m*40,INK());else{line(x,[[-74,228-m*26],[-40,236+m*8],[0,240+m*14],[40,236+m*8],[74,228-m*26]],12,INK());if(m>.5)poly(x,[[-50,230],[50,230],[34,252],[-34,252]],CUT('#f4e3b4'),7)}
 smooth(x,[[0,168],[70,164],[128,206],[112,222],[60,204],[0,206],[-60,204],[-112,222],[-128,206],[-70,164]],INK());
 for(let i=0;i<7;i++)gouge(x,-84+i*28,190,26,1.2+(i-3)*-.25,3,CUT(C.ochre));
 smooth(x,[[-240,-190],[-228,-420],[-90,-500],[0,-462],[90,-500],[228,-420],[240,-190]],M.key?LG(x,-240,0,240,0,[0,235,0],[0,10,0]):C.straw,14);
 smooth(x,[[-226,-250],[0,-222],[226,-250],[232,-178],[0,-150],[-232,-178]],F([0,0,0],C.red),9);
 smooth(x,[[-520,-170],[-300,-236],[0,-196],[300,-236],[520,-170],[300,-128],[0,-112],[-300,-128]],M.key?LG(x,-500,0,500,0,[0,220,0],[0,20,0]):C.straw,14);
 smooth(x,[[-222,-128],[0,-104],[222,-128],[214,-96],[0,-66],[-214,-96]],INK())})}
// The Whistler, front on. mouth: 0 = lips pursed to whistle, 1 = the long grin
function whistler(x,a,b,s,o={}){const m=o.mouth||0,E=o.eye??1,t=o.t||0;at(x,a,b,s,o.tilt||0,x=>{
 for(let i=0;i<26;i++){const q=(i/25-.5)*2,l=360+rnd(i)*260;poly(x,[[q*170-22,-210],[q*170+22,-210],[q*(250+rnd(i+.4)*60)+Math.sin(t*1.5+i)*12,l]],INK())}
 smooth(x,[[-160,-240],[160,-240],[172,-60],[128,120],[112,300],[58,430],[0,452],[-58,430],[-112,300],[-128,120],[-172,-60]],M.key?RG(x,0,40,30,330,[0,10,0],[0,235,0],C.bone):C.bone,14);
 for(const q of[-1,1]){smooth(x,[[q*28,-96],[q*92,-128],[q*150,-84],[q*136,-8],[q*80,22],[q*34,-20]],INK());
  if(E>0){const j=o.look||[0,0];ell(x,q*86+j[0]*14,-52+j[1]*14,26*E,26*E,CUT(o.eyeC||C.red));ell(x,q*86+j[0]*14,-52+j[1]*14,14*E,14*E,CUT('#ffd873'));ell(x,q*86+j[0]*14,-52+j[1]*14,6*E,7*E,INK())}
  smooth(x,[[q*150,40],[q*70,96],[q*64,200],[q*96,290],[q*116,180]],F(225,C.bone));for(let i=0;i<6;i++)gouge(x,q*(112-i*5),70+i*34,86,q*(-.9-i*.05),6,i%2?INK():CUT(C.paper));
  for(let i=0;i<4;i++)gouge(x,q*(70+i*8),-150-i*16,120,q*.22,5,INK())}
 poly(x,[[-12,-40],[12,-40],[30,92],[0,116],[-30,92]],F(120,C.bone),8);ell(x,-14,98,8,10,INK());ell(x,14,98,8,10,INK());
 if(m<1){const k=1-m;for(let i=0;i<20;i++){const q=i/20*TAU;gouge(x,Math.cos(q)*66,232+Math.sin(q)*60,60*k,q,6*k,INK())}ell(x,0,232,44*k+2,40*k+2,F(90,'#b98a5c'),8*k+1);ell(x,0,232,20*k,21*k,INK())}
 if(m>0){const w=176*m,h=74*m;smooth(x,[[-w,150+60*(1-m)],[-w*.6,214],[0,230],[w*.6,214],[w,150+60*(1-m)],[w*.74,214+h*.9],[0,236+h*1.25],[-w*.74,214+h*.9]],INK());
  for(let r=0;r<2;r++)for(let i=0;i<11;i++){const q=(i-5)/5.6,yy=r?238+h*.88-Math.abs(q)**2*h*.62:228-Math.abs(q)**2.2*h*.62;const tw=w*.066,th=h*.36*(1-.45*Math.abs(q));poly(x,r?[[q*w*.86-tw,yy],[q*w*.86+tw,yy],[q*w*.86+tw*.6,yy-th],[q*w*.86-tw*.5,yy-th]]:[[q*w*.9-tw,yy],[q*w*.9+tw,yy],[q*w*.9+tw*.5,yy+th],[q*w*.9-tw*.6,yy+th]],CUT('#efdca4'))}}
 smooth(x,[[-196,-210],[-176,-470],[-60,-560],[10,-500],[96,-548],[186,-450],[200,-210]],M.key?LG(x,-196,0,200,0,[0,120,120],[0,200,0]):'#5a3b22',14);
 const br=[];for(let i=0;i<=24;i++){const q=i/24;br.push([lerp(-640,640,q),-190-Math.sin(q*Math.PI)*40+rnd(i)*26+Math.abs(q-.5)*70])}for(let i=24;i>=0;i--){const q=i/24;br.push([lerp(-620,620,q),-130+Math.sin(q*Math.PI)*8+rnd(i+.5)*34+Math.abs(q-.5)*60])}poly(x,br,M.key?LG(x,-600,0,600,0,[0,170,60],[0,215,0]):'#5a3b22',12);
 smooth(x,[[-184,-140],[0,-116],[184,-140],[180,-96],[0,-84],[-180,-96]],INK())})}
// profile of a mouth under a hat, whistling to the right
function lips(x,a,b,s,t){at(x,a,b,s,0,x=>{const p=Math.sin(t*9)*4;
 smooth(x,[[-900,-900],[-120,-900],[-60,-520],[-20,-300],[60,-250],[190,-120],[214,-70],[150,-30],[96,-14],[104,20],[168+p,44],[186+p,70],[160+p,92],[186+p,112],[168+p,140],[100,168],[110,230],[150,320],[110,420],[-40,470],[-240,480],[-300,700],[-300,1300],[-900,1300]],M.key?LG(x,-560,-100,190,0,[0,252,60],[0,0,0]):C.bone,16);
 for(let i=0;i<9;i++)gouge(x,60-i*4,20+i*18-70+i*8,120-i*4,.5-i*.13,6,INK());
 for(let i=0;i<8;i++)gouge(x,-120-i*16,-60+i*52,210,1.05-i*.08,10,i%2?INK():CUT(C.paper));
 for(let i=0;i<9;i++)line(x,[[-40+i*18-(i>4?(i-4)*9:0),300+rnd(i)*120],[-46+i*18-(i>4?(i-4)*9:0),314+rnd(i)*120]],7,INK());
 ell(x,122,-58,18,11,INK(),0,-.3);ell(x,174+p,91,15,9,INK());
 for(let i=0;i<30;i++){const q=-560+i*15;poly(x,[[q,-400],[q+26,-400],[q-20+Math.sin(t*2+i)*12,60+rnd(i)*420]],INK())}
 smooth(x,[[-1000,-330],[-420,-420],[0,-330],[420,-240],[470,-190],[400,-178],[0,-232],[-420,-290],[-1000,-190]],M.key?LG(x,-600,0,440,0,[0,255,120],[0,90,0]):'#5a3b22',16);
 smooth(x,[[-900,-380],[-420,-400],[-60,-330],[-70,-900],[-900,-1200]],M.key?LG(x,-600,0,-60,0,[0,255,160],[0,150,0]):'#5a3b22',16)})}
const bone=(x,a,b,l,w,r,c=C.bone)=>at(x,a,b,1,r,x=>{for(const[o,f]of[[8,INK()],[0,F(45,c)]]){line(x,[[-l/2,0],[l/2,0]],w+o*2,f);for(const q of[-1,1])for(const z of[-1,1])ell(x,q*l/2+q*w*.2,z*w*.5,w*.62+o,w*.58+o,f)}});
const skull=(x,a,b,s,r=0)=>at(x,a,b,s,r,x=>{smooth(x,[[-60,-10],[-56,-70],[0,-96],[56,-70],[60,-10],[40,24],[34,60],[-34,60],[-40,24]],M.key?LG(x,-60,0,60,0,[0,200,0],[0,0,0]):C.bone,8);ell(x,-26,-18,18,20,INK());ell(x,26,-18,18,20,INK());poly(x,[[0,6],[9,26],[-9,26]],INK());for(let i=-2;i<3;i++)line(x,[[i*12,42],[i*12,58]],5,INK())});
const sack=(x,a,b,s,r=0)=>at(x,a,b,s,r,x=>{smooth(x,[[-30,-190],[30,-190],[60,-150],[150,-40],[170,90],[90,170],[-90,170],[-170,90],[-150,-40],[-60,-150]],M.key?LG(x,-170,-60,170,60,[0,250,0],[0,70,0]):'#a0703a',11);for(let i=0;i<7;i++)gouge(x,-90+i*30,-60+rnd(i)*80,150,1.5+(i-3)*-.12,7,i%2?INK():CUT(C.ochre));bone(x,46,-196,120,20,-1.1);bone(x,-26,-214,130,20,-1.9);line(x,[[-44,-164],[44,-164]],16,INK())});
function palm(x,a,b,h,s,t,c=C.green,k=[0,140,60]){const sw=Math.sin(t*.8+a)*8;line(x,[[a,b],[a+sw*.4,b-h*.5],[a+sw,b-h]],26*s,INK());line(x,[[a+6*s,b],[a+sw*.4+6*s,b-h*.5],[a+sw+5*s,b-h]],7*s,F(60,C.ochre));
 for(let i=0;i<13;i++){const q=-Math.PI*1.16+i/12*Math.PI*1.32+Math.sin(t*1.1+i)*.03,l=(150+rnd(i+a)*40)*s;at(x,a+sw+Math.cos(q)*l*.62,b-h+Math.sin(q)*l*.62,1,q,x=>{const p=[];for(let j=0;j<=8;j++){const v=(j/8-.5)*2.1;p.push([Math.cos(v)*l*.5-l*.2,Math.sin(v)*l*.42]);if(j<8){const z=v+.13;p.push([Math.cos(z)*l*.27-l*.2,Math.sin(z)*l*.3])}}p.push([-l*.62,0]);poly(x,p,F(k,c),5*s)})}}
const grass=(x,y,n,sd,h,t,off=0,c)=>{for(let i=0;i<n;i++){const a=((rnd(i+sd)*1300-off)%1300+1300)%1300-110,l=h*(.5+rnd(i+sd+.3)*.8),b=(rnd(i+sd+.6)-.5)*60+Math.sin(t*1.3+i)*10,w=7+rnd(i)*7;poly(x,[[a-w,y+30],[a+w,y+30],[a+b,y-l]],c&&i%3==0?CUT(c):INK())}if(c)poly(x,[[-200,y+6],[300,y-4],[800,y+8],[1300,y],[1300,2200],[-200,2200]],INK())};
const ground=(x,y,c,k0=[0,90,0],k1=[0,230,120],y1=1700)=>poly(x,[[-200,y+6],[100,y-5],[420,y+4],[760,y-6],[1300,y+5],[1300,2200],[-200,2200]],M.key?LG(x,0,y,0,y1,k0,k1):c,9);
const sky=(x,c,m,k0=[0,0,0],k1=[225,0,0],mc='#f3e2b4')=>{x.fillStyle=M.key?RG(x,m[0],m[1],m[2],1500,k0,k1):c;x.fillRect(-400,-400,1900,2800);if(m[3]!==0)ell(x,m[0],m[1],m[2],m[2],CUT(mc),9)};
const stars=(x,n,sd,y1)=>{for(let i=0;i<n;i++){const a=rnd(i+sd)*1080,b=rnd(i+sd+.4)*y1,r=5+rnd(i+.7)*9;for(let j=0;j<2;j++)gouge(x,a,b,r*3,j*Math.PI/2,r*.45,CUT('#f3e2b4'))}};
const hammock=(x,a,b,w,t,k,c,sd)=>{const s=Math.sin(t*.9+sd)*8,L=[a-w*.4+s,b-70],R=[a+w*.4+s,b-70];
 for(const[p,e]of[[L,a-w*.56],[R,a+w*.56]])for(let i=0;i<4;i++)line(x,[[e,b-250],[p[0]+(p===L?1:-1)*i*16,p[1]+i*22]],5,INK());
 smooth(x,[[a-w*.1+s,b-20],[a-w*.02+s,b-96],[a+w*.12+s,b-112],[a+w*.26+s,b-84],[a+w*.36+s,b-60],[a+w*.2+s,b+30]],M.key?LG(x,a-w*.1,0,a+w*.36,0,[0,40,0],[0,200,0]):C.cream,10);
 at(x,a-w*.19+s,b-46,1.3,-.95,x=>{smooth(x,[[-52,30],[-58,-14],[-30,-44],[14,-44],[34,-34],[40,-58],[52,-32],[66,-22],[60,10],[30,34]],M.key?LG(x,0,-50,0,40,[0,0,0],[0,210,0]):C.skin,8);smooth(x,[[-62,36],[-70,-16],[-42,-56],[-6,-52],[-16,-20],[-26,30]],INK());line(x,[[14,-26],[24,-20],[36,-24]],6,INK())});
 smooth(x,[L,[a-w*.3+s,b-20],[a-w*.12+s,b-6],[a+w*.12+s,b-14],[a+w*.3+s,b-28],R,[a+w*.36+s,b+40],[a+w*.2+s,b+126],[a+s,b+150],[a-w*.2+s,b+126],[a-w*.36+s,b+40]],M.key?LG(x,a-w/2,0,a+w/2,0,[0,30,0],k):c,10);
 for(let i=0;i<13;i++){const q=(i-6)/6;gouge(x,a+q*w*.28+s,b+56-Math.abs(q)*16,150*(1-.45*Math.abs(q)),1.57+q*-.35,6,i%2?INK():CUT(C.paper))}};
// head and shoulders in shadow, waist at the origin, about 620 tall
const shade=(x,hat)=>{smooth(x,[[-150,60],[-140,-120],[-196,-250],[-186,-350],[-90,-392],[-46,-420],[46,-420],[90,-392],[186,-350],[196,-250],[140,-120],[150,60]],INK());poly(x,[[-44,-380],[44,-380],[40,-470],[-40,-470]],INK());ell(x,0,-500,72,90,INK());if(hat){ell(x,0,-542,190,24,INK());smooth(x,[[-84,-540],[-76,-650],[-20,-672],[0,-654],[24,-672],[76,-650],[84,-540]],INK())}else for(let i=0;i<9;i++)gouge(x,(i-4)*15,-570+Math.abs(i-4)*5,60,1.57+(i-4)*.22,12,INK())};
module.exports={C,seg,limb,man,hatProp,face,whistler,lips,bone,skull,sack,palm,grass,ground,sky,stars,shade,hammock};
