// Illuminated-manuscript kit: parchment page, gold leaf, flat tempera colours with brown outlines.
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const path=require('path');
const FD=path.join(__dirname,'node_modules/@fontsource/grenze-gotisch/files/');
GlobalFonts.registerFromPath(FD+'grenze-gotisch-latin-700-normal.woff2','Goth');
GlobalFonts.registerFromPath(FD+'grenze-gotisch-latin-900-normal.woff2','GothB');
const W=1080,H=1920,TAU=Math.PI*2,PX=60,PY=150,PW=960,PH=1200;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const C={ink:'#3a2416',parch:'#efe0bd',lapis:'#2b4c9b',lapisD:'#1b2f66',night:'#141d3d',verm:'#c3372b',vermD:'#8c2219',green:'#3f7d4c',greenD:'#25523a',verd:'#5f9a78',ochre:'#c98a2e',rose:'#d58b8f',white:'#f7f0de',skin:'#f1d3b3',brown:'#7a4a28',grey:'#9a9488',stone:'#c9b9a0',purple:'#6d3f73'};
const OUT={w:5};
const poly=(x,p,f,lw=OUT.w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();if(f){x.fillStyle=f;x.fill()}if(lw){x.lineWidth=lw;x.lineJoin='round';x.strokeStyle=C.ink;x.stroke()}};
const smooth=(x,p,f,lw=OUT.w)=>{const n=p.length;x.beginPath();for(let i=0;i<=n;i++){const a=p[i%n],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?x.quadraticCurveTo(a[0],a[1],m[0],m[1]):x.moveTo(m[0],m[1])}x.closePath();if(f){x.fillStyle=f;x.fill()}if(lw){x.lineWidth=lw;x.lineJoin='round';x.strokeStyle=C.ink;x.stroke()}};
const ell=(x,a,b,r,s,f,lw=OUT.w,ro=0)=>{x.beginPath();x.ellipse(a,b,Math.max(.1,r),Math.max(.1,s),ro,0,TAU);if(f){x.fillStyle=f;x.fill()}if(lw){x.lineWidth=lw;x.strokeStyle=C.ink;x.stroke()}};
const line=(x,p,w,f=C.ink,cap='round')=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.lineWidth=w;x.lineCap=cap;x.lineJoin='round';x.strokeStyle=f;x.stroke()};
const curve=(x,p,w,f=C.ink)=>{x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){const m=[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2];x.quadraticCurveTo(p[i][0],p[i][1],i==p.length-2?p[i+1][0]:m[0],i==p.length-2?p[i+1][1]:m[1])}x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.strokeStyle=f;x.stroke()};
const at=(x,a,b,s,r,fn)=>{x.save();x.translate(a,b);x.rotate(r||0);Array.isArray(s)?x.scale(s[0],s[1]):x.scale(s,s);fn(x);x.restore()};
// gold leaf with a slow sheen that travels across it
const gold=(x,x0,y0,x1,y1,t=0)=>{const g=x.createLinearGradient(x0,y0,x1,y1),p=((t*.18)%1.6)-.3;g.addColorStop(0,'#a77d26');g.addColorStop(clamp(p-.18),'#c99d3c');g.addColorStop(clamp(p),'#fbe9a4');g.addColorStop(clamp(p+.18),'#c99d3c');g.addColorStop(1,'#8f6a1f');return g};
const vgrad=(x,y0,y1,a,b)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
// punched dots around a halo
const halo=(x,a,b,r,t)=>{ell(x,a,b,r,r,gold(x,a-r,b-r,a+r,b+r,t),4);ell(x,a,b,r*.8,r*.8,null,2.5);for(let i=0;i<22;i++){const q=i/22*TAU;ell(x,a+Math.cos(q)*r*.9,b+Math.sin(q)*r*.9,3,3,'#8f6a1f',0)}};
const face=(x,a,b,r,o={})=>{ell(x,a,b,r*.82,r,C.skin,4);const lk=(o.look||0)*r*.1,e=o.eye==null?1:o.eye;
 for(const s of[-1,1]){const ex=a+s*r*.33+lk,ey=b-r*.12;line(x,[[ex-r*.17,ey-r*.2],[ex,ey-r*.27],[ex+r*.17,ey-r*.2]],2.5);if(e>.2){ell(x,ex,ey,r*.15,r*.08*e,'#fff',2);ell(x,ex+lk*.3,ey,r*.06,r*.06*Math.min(1,e),C.ink,0)}else line(x,[[ex-r*.14,ey],[ex+r*.14,ey+2]],3)}
 line(x,[[a+lk,b-r*.08],[a+lk-r*.07,b+r*.22],[a+lk+r*.05,b+r*.26]],2.5);line(x,[[a-r*.16+lk,b+r*.52],[a+r*.16+lk,b+r*.52]],4,o.mouthC||'#b4473d');ell(x,a-r*.45,b+r*.3,r*.13,r*.08,'rgba(214,110,110,.35)',0);ell(x,a+r*.45,b+r*.3,r*.13,r*.08,'rgba(214,110,110,.35)',0)};
// --- the page, drawn once
const noise=(sx,sy,seed)=>{const gw=Math.ceil(W/sx)+2,gh=Math.ceil(H/sy)+2,g=new Float32Array(gw*gh);for(let i=0;i<g.length;i++)g[i]=rnd(i*1.37+seed*91.7);return(a,b)=>{const u=a/sx,v=b/sy,i=u|0,j=v|0;let p=u-i,q=v-j;p=p*p*(3-2*p);q=q*q*(3-2*q);const o=j*gw+i;return lerp(lerp(g[o],g[o+1],p),lerp(g[o+gw],g[o+gw+1],p),q)}};
const tex=createCanvas(W,H);{const x=tex.getContext('2d'),d=x.createImageData(W,H),n1=noise(260,260,1),n2=noise(40,40,2),n3=noise(6,6,3),n4=noise(2,2,4);
 for(let y=0;y<H;y++)for(let a=0;a<W;a++){const i=(y*W+a)*4,e=Math.min(a,W-a,y*.8,(H-y)*.8),v=Math.min(1,e/140);let k=.80+.1*n1(a,y)+.06*n2(a,y)+.035*n3(a,y)+.03*n4(a,y);k*=lerp(.72,1,v**.6);
  const s=n1(a*1.7+400,y*1.3)>.83?.9:1;d.data[i]=255*Math.min(1,k*1.02*s);d.data[i+1]=255*Math.min(1,k*.97*s);d.data[i+2]=255*Math.min(1,k*.86*s);d.data[i+3]=255}x.putImageData(d,0,0)}
const leaf=(x,a,b,s,r,f)=>at(x,a,b,s,r,x=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(14,-14,30,-10,40,0);x.bezierCurveTo(30,10,14,14,0,0);x.fillStyle=f;x.fill();x.lineWidth=2.5;x.strokeStyle=C.ink;x.stroke()});
const page=createCanvas(W,H);{const x=page.getContext('2d');x.fillStyle='#f3e6c6';x.fillRect(0,0,W,H);
 // ivy border down the left and along the bottom
 const vine=(p,seed)=>{curve(x,p,5,C.ink);curve(x,p,2.5,'#6b8f5a');for(let i=1;i<p.length-1;i++){const[a,b]=p[i],q=rnd(i+seed);leaf(x,a,b,1.1,q*TAU,i%3==0?C.verm:i%3==1?C.lapis:C.green);ell(x,a+18*Math.cos(q*9),b+18*Math.sin(q*9),7,7,gold(x,a-8,b-8,a+8,b+8,0),2)}};
 const L=[];for(let i=0;i<=34;i++)L.push([28+10*Math.sin(i*1.3),40+i*55]);vine(L,1);
 const B=[];for(let i=0;i<=19;i++)B.push([40+i*55,1872+10*Math.sin(i*1.7)]);vine(B,7);
 const R=[];for(let i=0;i<=34;i++)R.push([1052+10*Math.sin(i*1.1+2),40+i*55]);vine(R,4);
 // frame around the miniature: gold fillet, a red band and a blue band with white dots
 const band=(o,f,lw)=>{x.lineWidth=lw;x.strokeStyle=f;x.strokeRect(PX-o,PY-o,PW+2*o,PH+2*o)};band(22,C.ink,30);band(22,C.lapis,24);band(6,C.verm,12);
 for(let i=0;i<120;i++){const u=i/120,per=2*(PW+PH)+176,d=u*per;let a,b;const w=PW+44,h=PH+44;if(d<w){a=PX-22+d;b=PY-22}else if(d<w+h){a=PX+PW+22;b=PY-22+d-w}else if(d<2*w+h){a=PX+PW+22-(d-w-h);b=PY+PH+22}else{a=PX-22;b=PY+PH+22-(d-2*w-h)}ell(x,a,b,3.2,3.2,'#f7f0de',0)}
 // ruling for the text block
 x.globalAlpha=.16;for(let i=0;i<5;i++)line(x,[[90,1420+i*94],[990,1420+i*94]],1.4,C.verm);x.globalAlpha=1}
// corners: gold bosses, drawn per frame so they shimmer
const corners=(x,t)=>{for(const[a,b]of[[PX-22,PY-22],[PX+PW+22,PY-22],[PX-22,PY+PH+22],[PX+PW+22,PY+PH+22]]){at(x,a,b,1,t*.0,x=>{poly(x,[[0,-38],[38,0],[0,38],[-38,0]],gold(x,-38,-38,38,38,t),4);ell(x,0,0,14,14,C.verm,3)})}};
// --- backgrounds behind the miniature (cached)
const bgs={};
function bg(kind){if(bgs[kind])return bgs[kind];const c=createCanvas(PW,PH),x=c.getContext('2d');
 if(kind=='diaper'||kind=='diaperD'){const d=kind=='diaperD',s=64;x.fillStyle=d?'#1d2650':C.lapis;x.fillRect(0,0,PW,PH);for(let j=-1;j<PH/s*2+2;j++)for(let i=-1;i<PW/s+2;i++){const a=i*s+(j%2?s/2:0),b=j*s/2;if(j%2==0)poly(x,[[a,b-s/2],[a+s/2,b],[a,b+s/2],[a-s/2,b]],d?'#4a1a22':C.verm,0);ell(x,a,b,4,4,d?'#8a7030':'#e8c869',0)}
  x.globalAlpha=.5;for(let j=0;j<PH/s*2+2;j++)for(let i=0;i<PW/s+2;i++){const a=i*s+(j%2?s/2:0),b=j*s/2;line(x,[[a-s/2,b],[a,b-s/2]],1.5,'#f3e6c6')}x.globalAlpha=1}
 if(kind=='stars'||kind=='starsR'){x.fillStyle=vgrad(x,0,PH,kind=='starsR'?'#2a0f1c':'#0f1636',kind=='starsR'?'#5a1c22':'#26356e');x.fillRect(0,0,PW,PH);for(let i=0;i<90;i++){const a=rnd(i)*PW,b=rnd(i+.5)*PH*.9,r=5+rnd(i+.7)*7;x.fillStyle='#e3c46a';x.beginPath();for(let k=0;k<10;k++){const q=k/10*TAU-Math.PI/2,rr=k%2?r*.4:r;x.lineTo(a+Math.cos(q)*rr,b+Math.sin(q)*rr)}x.fill()}}
 if(kind=='gold'){x.fillStyle='#c79b3a';x.fillRect(0,0,PW,PH);for(let j=0;j<PH;j+=26)for(let i=0;i<PW;i+=26){const q=((i+j)/26)%2;ell(x,i+(j/26%2?13:0),j,q?3:2,q?3:2,'#9c7424',0)}for(let i=0;i<14;i++){x.globalAlpha=.25;ell(x,rnd(i)*PW,rnd(i+.3)*PH,120,40,'#f5dc8c',0,rnd(i+.6)*3)}x.globalAlpha=1}
 if(kind=='dusk'){x.fillStyle=vgrad(x,0,PH,'#3a2a5e','#c4654a');x.fillRect(0,0,PW,PH);for(let i=0;i<40;i++){const a=rnd(i)*PW,b=rnd(i+.5)*PH*.4;ell(x,a,b,3,3,'#f0d27a',0)}}
 if(kind=='rose'){const s=70;x.fillStyle='#8a2c3a';x.fillRect(0,0,PW,PH);for(let j=0;j<PH/s+2;j++)for(let i=0;i<PW/s+2;i++){const a=i*s+(j%2?s/2:0),b=j*s;at(x,a,b,1,0,x=>{for(let k=0;k<4;k++){const q=k*TAU/4;ell(x,Math.cos(q)*10,Math.sin(q)*10,8,8,'#d9a24a',0)}ell(x,0,0,5,5,'#f6e3a0',0)})}}
 return bgs[kind]=c}
// --- landscape pieces
const water=(x,y0,y1,t,o={})=>{const c=o.c||C.lapis;poly(x,[[-400,y0],[1400,y0],[1400,y1],[-400,y1]],c,0);const n=Math.ceil((y1-y0)/38);
 for(let j=0;j<n;j++){const y=y0+20+j*38,o2=(t*(o.sp||28)*(j%2?1:-1)+j*61)%120;for(let i=-3;i<11;i++){const a=i*120+o2;x.beginPath();x.moveTo(a,y);x.bezierCurveTo(a+20,y-14,a+44,y-14,a+58,y);x.bezierCurveTo(a+44,y-6,a+24,y-4,a+10,y+4);x.lineWidth=3;x.strokeStyle=o.line||'rgba(240,235,220,.75)';x.stroke()}}
 line(x,[[-400,y0],[1400,y0]],5)};
const tree=(x,a,b,s,t,c=C.green,c2=C.greenD,sd=0)=>at(x,a,b,s,Math.sin(t*.9+sd)*.015,x=>{poly(x,[[-16,0],[-10,-180],[10,-180],[16,0]],C.brown);line(x,[[0,-150],[-40,-210]],12,C.ink);line(x,[[0,-150],[-40,-210]],6,C.brown);
 const L=[[0,-300,105],[-70,-240,70],[70,-240,72],[-40,-360,60],[45,-370,62]];for(const[p,q,r]of L)ell(x,p,q,r,r*.92,c,5);for(const[p,q,r]of L)for(let i=0;i<9;i++){const u=rnd(i+p+sd)*TAU,v=rnd(i+q+sd)*r*.7;leaf(x,p+Math.cos(u)*v-10,q+Math.sin(u)*v,.5,u,c2)}});
const darkTree=(x,a,b,s,t,sd=0)=>tree(x,a,b,s,t,'#24433a','#13271f',sd);
const rocks=(x,a,b,s,c=C.stone,c2='#a5937a',sd=0)=>at(x,a,b,s,0,x=>{const R=[[-180,0,190,120],[60,-20,170,170],[-60,-150,130,110],[120,-190,100,90]];for(const[p,q,w,h]of R){smooth(x,[[p-w/2,q],[p-w/2+10,q-h*.7],[p-w*.1,q-h],[p+w*.3,q-h*.92],[p+w/2,q-h*.4],[p+w/2,q]],c);line(x,[[p-w*.3,q-h*.55],[p+w*.2,q-h*.65]],4,c2);line(x,[[p-w*.1,q-h*.3],[p+w*.35,q-h*.3]],4,c2)}});
const hill=(x,y,c,amp=40,sd=0)=>{const p=[[-300,1400]];for(let i=0;i<=12;i++)p.push([-300+i*130,y-Math.sin(i*.9+sd)*amp-rnd(i+sd)*amp*.6]);p.push([1300,1400]);smooth(x,p,c)};
const town=(x,a,b,s,t,o={})=>at(x,a,b,s,0,x=>{const lit=o.lit||0;
 const wall=(p,q,w,h,c)=>{poly(x,[[p,q],[p,q-h],[p+w,q-h],[p+w,q]],c||'#ead7c0');for(let i=0;i<Math.floor(w/40);i++)poly(x,[[p+i*40+6,q-h],[p+i*40+6,q-h-22],[p+i*40+26,q-h-22],[p+i*40+26,q-h]],c||'#ead7c0',4)};
 const roof=(p,q,w,h,c=C.verm)=>poly(x,[[p-10,q],[p+w/2,q-h],[p+w+10,q]],c);
 const win=(p,q,l)=>{smooth(x,[[p-11,q+30],[p-11,q],[p,q-16],[p+11,q],[p+11,q+30]],l?'#f3cf6a':C.ink,3)};
 wall(-420,0,840,120,'#d9c2a5');for(let i=0;i<6;i++)win(-350+i*140,-70,lit&&i%2);
 poly(x,[[-260,-120],[-260,-300],[-120,-300],[-120,-120]],'#ead7c0');roof(-260,-300,140,120);win(-190,-240,lit);
 poly(x,[[-90,-120],[-90,-260],[60,-260],[60,-120]],'#f0e2cf');roof(-90,-260,150,90,C.lapis);win(-15,-210,lit);
 // church with spire
 poly(x,[[90,-120],[90,-330],[260,-330],[260,-120]],'#efe5d4');roof(90,-330,170,100);poly(x,[[150,-330],[150,-520],[200,-520],[200,-330]],'#efe5d4');poly(x,[[140,-520],[175,-640],[210,-520]],C.lapis);
 line(x,[[175,-640],[175,-700]],8,C.ink);line(x,[[155,-680],[195,-680]],8,C.ink);line(x,[[175,-640],[175,-700]],4,'#e8c869');line(x,[[155,-680],[195,-680]],4,'#e8c869');win(175,-460,lit);smooth(x,[[150,-120],[150,-200],[175,-226],[200,-200],[200,-120]],C.ink,3);
 wall(290,-120,120,260,'#e3cfb3');roof(285,-380,130,110);win(350,-300,lit);
 if(o.banner){const w=Math.sin(t*3)*10;line(x,[[350,-490],[350,-620]],6);poly(x,[[350,-620],[470,-610+w],[450,-580+w*.5],[470,-550+w],[350,-560]],o.banner)}});
const boat=(x,a,b,s,r,c='#8a5a32')=>at(x,a,b,s,r,x=>{smooth(x,[[-170,-40],[-120,30],[0,46],[120,30],[175,-44],[100,-20],[-100,-20]],c);for(let i=0;i<2;i++)line(x,[[-140+i*10,-10+i*16],[140-i*10,-12+i*16]],3);line(x,[[-170,-40],[175,-44]],4)});
// --- figures. People are drawn with feet at (0,0), about 520 high at scale 1.
function person(x,a,b,s,t,o={}){at(x,a,b,[s*(o.flip?-1:1),s],0,x=>{const k=o.kneel?1:0,bob=o.walk!=null?Math.abs(Math.sin(o.walk))*8:0,tun=o.c||C.verm,hose=o.hose||C.lapisD;x.translate(0,-bob);
 if(!k){const w=o.walk!=null?Math.sin(o.walk)*26:0;line(x,[[-22,-200],[-26-w,-4]],30,C.ink);line(x,[[-22,-200],[-26-w,-4]],22,hose);line(x,[[22,-200],[26+w,-4]],30,C.ink);line(x,[[22,-200],[26+w,-4]],22,hose);ell(x,-34-w,-4,26,11,C.ink,0);ell(x,34+w,-4,26,11,C.ink,0)}
 else{poly(x,[[-60,0],[-70,-40],[60,-60],[80,-10]],hose)}
 const y0=k?-80:-180;poly(x,[[-70,y0],[-50,y0-210],[50,y0-210],[70,y0]],tun);line(x,[[-60,y0-30],[60,y0-30]],8,'#e8c869');line(x,[[-49,y0-128],[49,y0-128]],8,C.ink);
 const sh=[-40,y0-200],sh2=[40,y0-200],A=o.arms||[[-80,y0-90],[80,y0-90]];
 for(const[p,h]of[[sh,A[0]],[sh2,A[1]]]){const m=[(p[0]+h[0])/2+(h[0]<p[0]?-10:10),(p[1]+h[1])/2+12];line(x,[p,m,h],30,C.ink);line(x,[p,m,h],22,tun);ell(x,h[0],h[1],13,13,C.skin,4)}
 if(o.spear){const h=A[1];line(x,[[h[0]-20,h[1]+180],[h[0]+20,h[1]-260]],9,C.ink);line(x,[[h[0]-20,h[1]+180],[h[0]+20,h[1]-260]],4,C.brown);poly(x,[[h[0]+20,h[1]-260],[h[0]+12,h[1]-310],[h[0]+38,h[1]-300]],'#cfd3d6',3)}
 if(o.stone){const h=A[1];ell(x,h[0],h[1]-22,22,18,C.grey,4)}
 if(o.shield)at(x,-60,y0-110,1,.1,x=>{smooth(x,[[-55,-70],[55,-70],[50,20],[0,80],[-50,20]],o.shield);poly(x,[[-6,-60],[6,-60],[6,60],[-6,60]],'#f7f0de',0);poly(x,[[-45,-12],[45,-12],[45,2],[-45,2]],'#f7f0de',0)});
 const hy=y0-262;if(o.helm){poly(x,[[-46,hy+50],[-46,hy-40],[-30,hy-62],[30,hy-62],[46,hy-40],[46,hy+50]],'#bfc3c4');line(x,[[-38,hy-4],[38,hy-4]],8,C.ink);line(x,[[0,hy+10],[0,hy+44]],5,C.ink)}
 else{face(x,0,hy,52,{look:o.look||0,eye:o.eye});if(o.hood)smooth(x,[[-64,hy+40],[-62,hy-40],[-30,hy-76],[30,hy-76],[62,hy-40],[64,hy+40],[46,hy+50],[46,hy-20],[0,hy-56],[-46,hy-20],[-46,hy+50]],o.hood);else smooth(x,[[-48,hy-6],[-44,hy-50],[0,hy-64],[44,hy-50],[48,hy-6],[30,hy-38],[-30,hy-38]],o.hair||C.brown)}})}
// Saint Martha: red gown, blue mantle, white veil, gold halo
function martha(x,a,b,s,t,o={}){at(x,a,b,[s*(o.flip?-1:1),s],0,x=>{const w=o.walk!=null?Math.sin(o.walk):0,bob=o.walk!=null?Math.abs(w)*6:0;x.translate(0,-bob);
 halo(x,0,-470,74,t);
 poly(x,[[-56,-385],[56,-385],[100+w*10,0],[-100+w*10,0]],C.verm);for(let i=0;i<4;i++)line(x,[[-30+i*20,-300],[-50+i*34+w*8,-6]],3);
 smooth(x,[[-62,-400],[-80,-300],[-120+w*10,-60],[-136+w*12,0],[-50+w*10,0],[-40,-200],[-10,-370]],C.lapis);smooth(x,[[62,-400],[80,-300],[120+w*10,-60],[136+w*12,0],[60+w*10,0],[42,-200],[10,-370]],C.lapis);
 line(x,[[-50+w*10,-4],[-40,-200]],5,'#e8c869');line(x,[[60+w*10,-4],[42,-200]],5,'#e8c869');
 if(o.belt==null){line(x,[[-40,-250],[40,-250]],9,C.ink);line(x,[[-40,-250],[40,-250]],5,'#f7f0de')}
 smooth(x,[[-62,-400],[-58,-470],[-30,-530],[30,-530],[58,-470],[62,-400],[30,-380],[-30,-380]],'#f7f0de');face(x,0,-468,42,{look:o.look||0,eye:o.eye});
 smooth(x,[[-48,-450],[-44,-505],[0,-522],[44,-505],[48,-450],[38,-490],[-38,-490]],'#f7f0de',4);
 // right hand: the cross, raised by o.raise
 const r=o.raise||0,hR=[lerp(70,92,r),lerp(-250,-560,r)];line(x,[[50,-385],[lerp(110,120,r),lerp(-300,-470,r)],hR],34,C.ink);line(x,[[50,-385],[lerp(110,120,r),lerp(-300,-470,r)],hR],26,C.lapis);
 if(o.cross!==false){const cx=hR[0],cy=hR[1];line(x,[[cx,cy+150],[cx,cy-170]],14,C.ink);line(x,[[cx,cy+150],[cx,cy-170]],8,'#a5713e');line(x,[[cx-60,cy-100],[cx+60,cy-100]],14,C.ink);line(x,[[cx-60,cy-100],[cx+60,cy-100]],8,'#a5713e');
  if(o.glow){x.save();x.globalAlpha=o.glow;for(let i=0;i<16;i++){const q=i/16*TAU+t*.3;line(x,[[cx+Math.cos(q)*70,cy-100+Math.sin(q)*70],[cx+Math.cos(q)*(170+40*Math.sin(t*3+i)),cy-100+Math.sin(q)*(170+40*Math.sin(t*3+i))]],6,'#f6df8a')}x.restore()}}
 ell(x,hR[0],hR[1],14,14,C.skin,4);
 // left hand: holy-water sprinkler, or the leash, or folded
 const hL=o.hL||[-80,-250];line(x,[[-50,-385],[-110,-310],hL],34,C.ink);line(x,[[-50,-385],[-110,-310],hL],26,C.lapis);
 if(o.sprinkle!=null){const q=-.6+Math.sin(o.sprinkle)*.6;at(x,hL[0],hL[1],1,q,x=>{line(x,[[0,0],[0,-120]],10,C.ink);line(x,[[0,0],[0,-120]],5,'#a5713e');ell(x,0,-138,20,24,'#d8d4c8',4)})}
 ell(x,hL[0],hL[1],14,14,C.skin,4)})}
// The Tarasque, facing right, feet at y=0. o: jaw, lift (head up), crouch, calm, walk, glow, effigy
function tarasque(x,a,b,s,t,o={}){at(x,a,b,[s*(o.flip?-1:1),s],0,x=>{const cr=o.crouch||0,jw=o.jaw||0,lf=o.lift||0,wk=o.walk,ef=o.effigy;
 const body=ef?'#4f8a56':'#3d6b45',bodyD=ef?'#2f5c3a':'#24432e',belly=ef?'#d9c36a':'#b9b06a',shell=ef?'#5f8f4a':'#4b6a3a',plate=ef?'#7aa75a':'#647d44';
 x.translate(0,cr*60);
 // tail
 const tw=Math.sin(t*1.3)*30*(1-cr*.7),T=[[-300,-200],[-430,-160+tw*.3],[-540,-60+tw*.6],[-520,60*(1-cr)+tw],[-420,90*(1-cr)+tw*.6],[-360,40]];curve(x,T,70,C.ink);curve(x,T,60,body);curve(x,T,18,bodyD);
 at(x,-360,40,1,.6,x=>poly(x,[[-10,-30],[60,0],[-10,30],[10,0]],bodyD,5));
 // legs: far side first
 const leg=(p,far,i)=>{const ph=wk!=null?Math.sin(wk+i*2.1+(far?Math.PI:0)):0,k=1-cr*.75,fx=p+ph*40,top=[p,-210];const knee=[p+ph*20+16,-100*k-10*(1-k)],foot=[fx,-6];
  const c=far?bodyD:body;line(x,[top,knee,foot],far?72:80,C.ink);line(x,[top,knee,foot],far?62:70,c);
  for(let j=0;j<3;j++){const cx=foot[0]+18+j*16;line(x,[[cx,foot[1]-6],[cx+16,foot[1]+6],[cx+22,foot[1]+16]],10,C.ink);line(x,[[cx,foot[1]-6],[cx+16,foot[1]+6],[cx+22,foot[1]+16]],5,'#efe6cc')}};
 [-230,-40,150].forEach((p,i)=>leg(p+30,1,i));
 smooth(x,[[-310,-250],[260,-250],[300,-180],[200,-130],[-240,-130],[-330,-180]],belly);for(let i=0;i<8;i++)line(x,[[-250+i*62,-225],[-240+i*62,-140]],3);
 // shell with plates and a crest of spikes
 x.save();x.beginPath();x.moveTo(-360,-210);x.bezierCurveTo(-330,-520,250,-560,290,-210);x.closePath();x.fillStyle=shell;x.fill();x.clip();
 for(let j=0;j<4;j++)for(let i=-4;i<5;i++){const cx=i*92+(j%2?46:0),cy=-250-j*80,r=46;const p=[];for(let k=0;k<6;k++){const q=k/6*TAU+Math.PI/6;p.push([cx+Math.cos(q)*r,cy+Math.sin(q)*r*.82])}poly(x,p,plate,4);ell(x,cx,cy,9,7,'#e0c66a',2)}x.restore();
 x.beginPath();x.moveTo(-360,-210);x.bezierCurveTo(-330,-520,250,-560,290,-210);x.closePath();x.lineWidth=6;x.strokeStyle=C.ink;x.stroke();
 for(let i=0;i<9;i++){const u=i/8,px=lerp(-300,240,u),py=-210-Math.sin(u*Math.PI)*300+10;const an=lerp(-1.2,1.2,u)*.6;at(x,px,py,1,an,x=>poly(x,[[-20,4],[0,-70-Math.sin(u*Math.PI)*20],[20,4]],'#efe6cc',4))}
 line(x,[[-360,-210],[290,-210]],22,C.ink);line(x,[[-360,-210],[290,-210]],14,ef?'#c4372b':C.ochre);for(let i=0;i<14;i++)ell(x,-340+i*46,-210,5,5,'#f7f0de',0);
 [-230,-40,150].forEach((p,i)=>leg(p,0,i));
 // neck and lion head
 const hx=430,hy=lerp(-330,-430,lf)+cr*230,hr=o.headTurn||0;line(x,[[230,-260],[330,(hy-260)/2-20],[hx-40,hy+20]],120,C.ink);line(x,[[230,-260],[330,(hy-260)/2-20],[hx-40,hy+20]],106,body);
 at(x,hx,hy,1,lerp(.05,-.15,lf)+cr*.25,x=>{
  for(let i=0;i<16;i++){const q=i/16*TAU,r=132+(i%2)*20;at(x,Math.cos(q)*r*.75-20,Math.sin(q)*r*.75,1,q,x=>smooth(x,[[-20,-26],[60,0],[-20,26]],i%2?'#b76a24':C.ochre,4))}
  ell(x,-10,0,110,104,'#d39a4c',5);
  // jaws
  const jo=jw*.5;at(x,60,40,1,jo,x=>{smooth(x,[[-60,-10],[120,-6],[140,20],[60,46],[-40,40]],'#c98c42');for(let i=0;i<5;i++)poly(x,[[10+i*24,-6],[22+i*24,-32*jw-4],[32+i*24,-6]],'#f7f0de',3)});
  if(jw>.05){x.save();x.globalAlpha=Math.min(1,jw*3);smooth(x,[[40,20],[150,10],[140,40+jw*40],[40,50]],C.vermD,0);x.restore()}
  smooth(x,[[-20,-60],[110,-40],[156,0],[150,30],[60,36],[-30,30]],'#d9a252');for(let i=0;i<5;i++)poly(x,[[50+i*22,32],[60+i*22,32+16+jw*14],[70+i*22,32]],'#f7f0de',3);
  ell(x,150,6,12,9,C.ink,0);line(x,[[60,-40],[100,-20],[130,-24]],4);
  // eye
  const calm=o.calm||0,ey=[30,-34];ell(x,ey[0],ey[1],30,Math.max(1,22*lerp(1,.35,calm)),calm>.5?'#e8c869':'#f2d04a',5);if(calm<1.3)ell(x,ey[0]+6,ey[1],8,Math.max(1,18*lerp(1,.3,calm)),C.ink,0);
  if(o.glow){x.save();x.globalAlpha=o.glow*(.7+.3*Math.sin(t*9));ell(x,ey[0],ey[1],48,40,'rgba(230,40,30,.55)',0);ell(x,ey[0],ey[1],24,18,'#ff5a3a',0);x.restore()}
  line(x,[[0,-64],[60,-58+calm*8]],9);smooth(x,[[-70,-80],[-40,-140],[-10,-80]],'#d39a4c',4)});
 if(ef){for(const p of[-240,180]){ell(x,p,10,44,44,'#7a4a28',5);ell(x,p,10,10,10,C.ink,0);for(let i=0;i<6;i++){const q=i/6*TAU+t*2;line(x,[[p,10],[p+Math.cos(q)*40,10+Math.sin(q)*40]],4)}}}})}
// breath of poison
const fume=(x,a,b,t,k=1,c='rgba(150,190,80,.55)')=>{for(let i=0;i<9;i++){const u=((t*.25+i/9)%1),r=30+u*110;x.save();x.globalAlpha=Math.sin(u*Math.PI)*k;at(x,a+u*260+Math.sin(t+i)*20,b-u*120+Math.sin(t*1.3+i*2)*30,1,u*3+i,x=>{x.beginPath();x.arc(0,0,r,0,TAU*.8);x.lineWidth=12;x.strokeStyle=c;x.stroke();x.beginPath();x.arc(r*.3,0,r*.5,0,TAU*.7);x.lineWidth=7;x.stroke()});x.restore()}};
module.exports={createCanvas,W,H,TAU,PX,PY,PW,PH,clamp,lerp,ss,rnd,C,OUT,poly,smooth,ell,line,curve,at,gold,vgrad,halo,face,tex,page,corners,bg,water,tree,darkTree,rocks,hill,town,boat,person,martha,tarasque,fume,leaf};
