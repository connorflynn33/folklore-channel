// Shadow-puppet kit: backdrops, paper, puppets, props, captions
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const path=require('path');const F=p=>path.join(__dirname,'node_modules/@fontsource',p);
GlobalFonts.registerFromPath(F('grenze-gotisch/files/grenze-gotisch-latin-700-normal.woff2'),'Title');
GlobalFonts.registerFromPath(F('alegreya-sans/files/alegreya-sans-latin-800-normal.woff2'),'Cap');
GlobalFonts.registerFromPath(F('alegreya/files/alegreya-latin-700-normal.woff2'),'Serif');
const W=1080,H=1920,TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const INK='#0b0710';
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return '#'+a.map((v,i)=>Math.round(lerp(v,b[i],t)).toString(16).padStart(2,'0')).join('')};
const rgba=(h,a)=>{const c=hex(h);return `rgba(${c[0]},${c[1]},${c[2]},${a})`};
// --- static overlays
const paper=(()=>{const c=createCanvas(W,H),x=c.getContext('2d');
 for(let i=0;i<5200;i++){const a=rnd(i)*W,b=rnd(i+.3)*H,l=8+rnd(i+.6)*46,an=(rnd(i+.8)-.5)*1.2;x.strokeStyle=rnd(i+.1)>.5?`rgba(255,240,210,${.02+rnd(i+.2)*.045})`:`rgba(20,5,0,${.03+rnd(i+.2)*.06})`;x.lineWidth=.6+rnd(i+.4)*1.6;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+l*.5,b+an*14,a+l,b+an*l*.5);x.stroke()}
 for(let i=0;i<9;i++){x.fillStyle='rgba(30,8,0,.05)';x.fillRect(0,i*213+rnd(i)*30,W,2+rnd(i+.5)*3)}
 return c})();
const vig=(()=>{const c=createCanvas(W,H),x=c.getContext('2d');const g=x.createRadialGradient(W/2,820,420,W/2,900,1240);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,'rgba(6,2,8,.32)');g.addColorStop(1,'rgba(4,1,6,.88)');x.fillStyle=g;x.fillRect(0,0,W,H);return c})();
const glow=(x,cx,cy,r,col,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.4,rgba(col,a*.42));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)};
// lamp-lit backdrop. p={hot,mid,edge,cx,cy}
function backdrop(x,t,p){const f=1+.025*Math.sin(t*9.1)+.02*Math.sin(t*23.7+1);const g=x.createRadialGradient(p.cx,p.cy,30,p.cx,p.cy,1350*f);g.addColorStop(0,p.hot);g.addColorStop(.35,p.mid);g.addColorStop(1,p.edge);x.fillStyle=g;x.fillRect(0,0,W,H);x.drawImage(paper,0,0)}
const poly=(x,pts,fill)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();if(fill){x.fillStyle=fill;x.fill()}};
const smooth=(x,pts,fill)=>{const n=pts.length;x.beginPath();for(let i=0;i<=n;i++){const a=pts[i%n],b=pts[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?x.quadraticCurveTo(a[0],a[1],m[0],m[1]):x.moveTo(m[0],m[1])}x.closePath();if(fill){x.fillStyle=fill;x.fill()}};
const circ=(x,a,b,r,f)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fillStyle=f;x.fill()};
const ell=(x,a,b,r,s,f,ro=0)=>{x.beginPath();x.ellipse(a,b,r,s,ro,0,TAU);x.fillStyle=f;x.fill()};
const line=(x,pts,w,c)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.strokeStyle=c;x.stroke()};
const at=(x,a,b,s,r,fn)=>{x.save();x.translate(a,b);x.rotate(r);Array.isArray(s)?x.scale(s[0],s[1]):x.scale(s,s);fn(x);x.restore()};
function hills(x,y,amp,seed,col,off=0,step=.004){x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=12){const u=(i+off)*step+seed;x.lineTo(i,y+amp*(Math.sin(u)+.5*Math.sin(u*2.3+1)+.22*Math.sin(u*5.1)))}x.lineTo(W,H);x.closePath();x.fillStyle=col;x.fill()}
function pine(x,a,b,h,col,light){at(x,a,b,h/300,0,x=>{x.fillStyle=col;x.fillRect(-9,-40,18,60);for(let k=0;k<5;k++){const y=-30-k*50,w=92-k*16;x.beginPath();x.moveTo(0,y-92);x.quadraticCurveTo(w*.3,y-34,w,y+4);for(let j=0;j<6;j++){const u=w-(j+.5)*w/3;x.lineTo(u,y-12);x.lineTo(w-(j+1)*w/3,y+6)}x.quadraticCurveTo(-w*.3,y-34,0,y-92);x.fill();if(light&&k<4){x.fillStyle=light;for(const s of[-1,1]){x.beginPath();x.moveTo(s*w*.18,y-30);x.lineTo(s*w*.45,y-12);x.lineTo(s*w*.2,y-14);x.fill()}x.fillStyle=col}}})}
// hand mill; spin in turns. lit = colour shining through carvings
function mill(x,a,b,s,spin,lit,ink=INK){at(x,a,b,s,0,x=>{
 x.fillStyle=ink;poly(x,[[-128,0],[-104,-34],[104,-34],[128,0],[112,0],[96,-14],[-96,-14],[-112,0]],ink);
 x.beginPath();x.roundRect(-112,-92,224,62,16);x.fill();                 // lower stone
 poly(x,[[96,-74],[158,-58],[158,-44],[96,-40]],ink);                     // spout
 x.beginPath();x.roundRect(-98,-166,196,68,[26,26,8,8]);x.fill();        // upper stone
 x.fillStyle=lit;x.fillRect(-98,-97,196,4);
 for(let i=0;i<9;i++){const th=(i/9+spin)*TAU,c=Math.cos(th);if(c<.08)continue;const px=Math.sin(th)*88;x.save();x.translate(px,-131);x.scale(c,1);x.fillStyle=lit;const k=i%3;
  if(k==0)poly(x,[[0,-20],[11,0],[0,20],[-11,0]],lit);else if(k==1){x.fillRect(-3,-20,6,40);poly(x,[[3,-18],[14,-6],[3,0]],lit)}else{x.fillRect(-3,-20,6,40);poly(x,[[-13,-12],[13,6],[13,12],[-13,-5]],lit)}x.restore()}
 for(let i=0;i<7;i++)circ(x,-84+i*28,-61,5.5,lit);
 const th=spin*TAU,hx=Math.sin(th)*74,hy=-168+Math.cos(th)*9;            // crank peg
 ell(x,0,-166,94,12,ink);x.fillStyle=ink;x.beginPath();x.roundRect(hx-8,hy-74,16,76,8);x.fill();circ(x,hx,hy-74,15,ink);circ(x,hx,hy-74,5,lit)})}
const limb=(x,a,b,w1,w2,l1,l2,r1,r2,ink,lit,end)=>at(x,a,b,1,r1,x=>{poly(x,[[-w1,0],[w1,0],[w2,l1],[-w2,l1]],ink);circ(x,0,0,w1,ink);circ(x,0,l1,w2*1.05,ink);at(x,0,l1,1,r2,x=>{poly(x,[[-w2,0],[w2,0],[w2*.72,l2],[-w2*.72,l2]],ink);end&&end(x,l2)});circ(x,0,l1,3.6,lit)});
// jointed puppet facing right, feet at origin, ~400 tall. o:{kind,walk,armF:[a,b],armB:[a,b],hold,lean,lit}
function puppet(x,a,b,s,o){const ink=o.ink||INK,lit=o.lit,k=o.kind,w=o.walk??null,fat=k=='rich'?1.75:k=='captain'?1.2:1;
 const sw=w==null?.1:Math.sin(w)*.55,bob=w==null?0:Math.abs(Math.cos(w))*9;
 at(x,a,b-bob,s,o.lean||0,x=>{
 const foot=(x,l)=>{smooth(x,[[-13,l-8],[12,l-10],[46,l+6],[46,l+16],[-14,l+16]],ink)};
 const knee=q=>w==null?0:Math.max(0,-Math.sin(w+q+.9))*.9;
 limb(x,-10,-178,21,15,84,80,sw,knee(Math.PI)*1,ink,lit,foot);limb(x,10,-178,21,15,84,80,-sw,knee(0),ink,lit,foot);
 const arm=(q)=>limb(x,0,-310,17,12,72,70,-q[0],-(q[1]||0),ink,lit,(x,l)=>{circ(x,0,l+5,13,ink);poly(x,[[2,l+2],[20,l+10],[16,l+18],[0,l+16]],ink);if(q[2])q[2](x,l)});
 o.armB&&arm(o.armB);
 // coat
 smooth(x,[[-34,-332],[30,-332],[44*fat,-250],[52*fat,-190],[64*fat**.6,-118],[-66*fat**.5,-118],[-50*fat**.6,-200],[-44,-280]],ink);
 x.fillStyle=lit;for(let i=0;i<7;i++){const px=lerp(-50,50*fat**.6,i/6);poly(x,[[px-6,-138],[px,-150],[px+6,-138],[px,-126]],lit)}
 if(k=='poor'){x.strokeStyle=lit;x.lineWidth=3;x.strokeRect(-20,-232,26,26);x.beginPath();x.moveTo(-26,-238);x.lineTo(12,-200);x.stroke()}
 else if(k=='rich'){for(let i=0;i<5;i++)circ(x,52+[0,10,14,14,12][i],-300+i*32,5.5,lit);line(x,[[-40,-196],[84,-196]],5,lit)}
 else{for(let i=0;i<4;i++)circ(x,24+i*3,-300+i*36,5.5,lit);line(x,[[-40,-204],[58,-204]],4,lit)}
 // head in profile
 at(x,2,-336,1,o.nod||0,x=>{
  smooth(x,[[-18,8],[-16,-18],[-36,-40],[-34,-78],[0,-94],[32,-80],[36,-58],[58,-44],[38,-34],[40,-22],[34,-8],[14,0],[16,10]],ink);
  if(k!='rich')smooth(x,[[8,-24],[40,-26],[48,0],k=='captain'?[40,58]:[30,40],[4,20],[-8,-6]],ink);else smooth(x,[[10,-14],[40,-18],[44,2],[20,14],[-8,10]],ink);
  poly(x,[[14,-60],[27,-58],[25,-51],[15,-52]],lit);
  if(k=='poor')smooth(x,[[-42,-58],[-30,-96],[-30,-120],[-66,-128],[-96,-100],[-52,-156],[6,-134],[40,-84],[44,-66]],ink),line(x,[[-34,-74],[34,-76]],4,lit);
  if(k=='rich'){ell(x,2,-80,72,11,ink,-.05);x.fillStyle=ink;x.beginPath();x.roundRect(-34,-142,66,62,10);x.fill();line(x,[[-32,-94],[30,-96]],6,lit);x.strokeStyle=ink;x.lineWidth=9;x.beginPath();x.moveTo(-28,-104);x.quadraticCurveTo(-60,-176,-96,-150);x.stroke()}
  if(k=='captain'){smooth(x,[[-78,-92],[-40,-84],[0,-74],[54,-76],[84,-94],[40,-122],[6,-142],[-34,-122]],ink);line(x,[[-52,-92],[4,-84],[58,-92]],4,lit)}});
 o.armF&&arm(o.armF);circ(x,0,-310,4,lit);
 })}
function ham(x,a,b,s,r,lit){at(x,a,b,s,r,x=>{smooth(x,[[-20,-30],[30,-52],[84,-36],[100,10],[70,48],[10,44],[-22,18]],INK);line(x,[[-18,-4],[-58,-12]],15,INK);circ(x,-62,-20,11,INK);circ(x,-64,-4,11,INK);x.strokeStyle=lit;x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.arc(34,0,14+i*13,-.9,.9);x.stroke()}})}
function dead(x,a,b,s,t,i,lit,reach=1){const sw=Math.sin(t*1.6+i*1.9)*.035;at(x,a,b,[-s,s],sw,x=>{
 smooth(x,[[-58,10],[-64,-160],[-44,-320],[-30,-396],[4,-432],[44,-404],[48,-350],[38,-318],[56,-160],[84,10]],INK);
 for(let k=0;k<7;k++)poly(x,[[-62+k*21,6],[-50+k*21,40+14*Math.sin(t*3+k+i)],[-38+k*21,6]],INK);
 ell(x,18,-366,21,26,lit);ell(x,24,-372,6,8,INK);ell(x,9,-372,5,8,INK);x.fillStyle=INK;for(let k=0;k<4;k++)x.fillRect(6+k*7,-353,3,10);
 x.strokeStyle=lit;x.lineWidth=3.5;for(let k=0;k<4;k++){x.beginPath();x.moveTo(-28,-270+k*24);x.quadraticCurveTo(8,-254+k*24,38,-272+k*24);x.stroke()}
 const r=-(1.15+.18*Math.sin(t*2.4+i*2))*reach;limb(x,14,-292,13,8,92,86,r,-.25,INK,lit,(x,l)=>{for(let k=-1;k<3;k++)line(x,[[0,l],[k*7,l+30]],5,INK)})})}
function herring(x,a,b,s,r,lit,wag=0,ink=INK){at(x,a,b,s,r,x=>{smooth(x,[[-46,0],[-20,-17],[22,-16],[52,-2],[22,15],[-20,15]],ink);at(x,-40,0,1,wag,x=>poly(x,[[4,0],[-32,-22],[-22,0],[-32,22]],ink));circ(x,34,-4,4.5,lit);x.strokeStyle=lit;x.lineWidth=2.6;for(let i=0;i<3;i++){x.beginPath();x.arc(8-i*16,0,9,-1,1);x.stroke()}})}
function ship(x,a,b,s,r,lit,t,o={}){at(x,a,b,s,r,x=>{
 for(const[m,h]of[[-150,470],[70,560]]){x.fillStyle=INK;x.fillRect(m-7,-h-90,14,h);const bil=1+.06*Math.sin(t*1.7+m);
  for(const[y0,y1,w]of[[-h-60,-h+90,120],[-h+104,-h+232,150]]){x.beginPath();x.moveTo(m-w,y0);x.lineTo(m+w,y0);x.quadraticCurveTo(m+w+46*bil,(y0+y1)/2,m+w*.96,y1);x.quadraticCurveTo(m,y1-34,m-w*.96,y1);x.quadraticCurveTo(m-w+46*bil,(y0+y1)/2,m-w,y0);x.fillStyle=INK;x.fill();x.strokeStyle=lit;x.lineWidth=4;for(let k=1;k<4;k++){const u=m-w+k*w/2;x.beginPath();x.moveTo(u,y0+16);x.quadraticCurveTo(u+44*bil,(y0+y1)/2,u,y1-34);x.stroke()}}
  const f=Math.sin(t*5+m)*9;poly(x,[[m,-h-92],[m+74,-h-82+f],[m+60,-h-70+f],[m+76,-h-54+f],[m,-h-56]],INK)}
 line(x,[[-300,-112],[-150,-540],[70,-630],[390,-150]],3.5,INK);line(x,[[300,-110],[420,-176]],13,INK);
 x.beginPath();x.moveTo(-330,-158);x.lineTo(-236,-150);x.lineTo(-226,-92);x.lineTo(230,-92);x.lineTo(262,-128);x.lineTo(356,-136);x.quadraticCurveTo(318,30,190,52);x.lineTo(-210,52);x.quadraticCurveTo(-306,16,-330,-158);x.fillStyle=INK;x.fill();
 for(let k=0;k<7;k++)circ(x,-190+k*62,-38,11,lit);line(x,[[-296,-72],[300,-72]],4,lit);x.fillStyle=lit;x.fillRect(-308,-136,22,26);x.fillRect(-276,-134,22,26);
 o.deck&&o.deck(x)})}
function sea(x,y,amp,t,sp,col,trim){x.beginPath();x.moveTo(-5,H);const f=i=>{const u=((i+t*sp)%180+180)%180/180;return y-amp*Math.pow(Math.sin(u*Math.PI),.75)+amp*.5*Math.sin(t*1.4+i*.006)};for(let i=-5;i<=W+5;i+=9)x.lineTo(i,f(i));x.lineTo(W+5,H);x.closePath();x.fillStyle=col;x.fill();if(trim){x.beginPath();for(let i=-5;i<=W+5;i+=9)i<0?x.moveTo(i,f(i)+22):x.lineTo(i,f(i)+22);x.strokeStyle=trim;x.lineWidth=4;x.stroke()}}
function wrapCaps(lines){ // "a|b|c" -> timed chunks
 const out=[];for(const l of lines){const ch=l.caps.split('|'),wt=s=>s.replace(/[^a-z]/gi,'').length+2+(/[.,]$/.test(s.trim())?5:0);const tot=ch.reduce((a,c)=>a+wt(c),0);let t=l.start;ch.forEach((c,i)=>{const d=(l.end-l.start)*wt(c)/tot;out.push({s:t,e:i==ch.length-1?l.end+.25:t+d,w:c.trim()});t+=d})}return out}
function caption(x,t,caps,acc){const c=caps.find(c=>t>=c.s&&t<c.e);if(!c)return;const p=ss(0,.12,t-c.s);x.save();x.translate(W/2-20,1430);x.scale(.94+.06*p,.94+.06*p);x.globalAlpha=.35+.65*p;x.font='78px Cap';x.textAlign='center';x.textBaseline='middle';
 const ws=c.w.split(' ');let ls=[[]];for(const w of ws){const tr=[...ls[ls.length-1],w].join(' ');if(x.measureText(tr).width>800)ls.push([w]);else ls[ls.length-1].push(w)}
 ls.forEach((l,i)=>{const y=(i-(ls.length-1)/2)*86,s=l.join(' ');x.lineJoin='round';x.lineWidth=20;x.strokeStyle='rgba(8,3,10,.9)';x.strokeText(s,0,y);x.fillStyle='#fff3da';x.fillText(s,0,y)});x.restore()}
GlobalFonts.registerFromPath(F('shippori-mincho/files/shippori-mincho-latin-800-normal.woff2'),'Mincho');GlobalFonts.registerFromPath(F('shippori-mincho/files/shippori-mincho-latin-ext-800-normal.woff2'),'MinchoX');module.exports={limb,createCanvas,W,H,TAU,INK,clamp,lerp,ss,rnd,mix,rgba,glow,backdrop,poly,smooth,circ,ell,line,at,hills,pine,mill,puppet,ham,dead,herring,ship,sea,wrapCaps,caption,vig,paper};
