const fs=require('fs');Object.assign(globalThis,require('./illum.js'));
const vo=JSON.parse(fs.readFileSync('vo.json')),P=(i,j=0,k='s')=>vo.lines[i].parts[j][k];
const END=vo.total-.2;
const oc=createCanvas(W,H),ox=oc.getContext('2d');
// a ribbon scroll with a word on it
function scroll(x,cx,cy,w,txt,k,t,c=C.verm){if(k<=0)return;x.save();x.globalAlpha=Math.min(1,k*1.5);at(x,cx,cy,.85+.15*k,0,x=>{const h=96,e=w/2;
 poly(x,[[-e-70,-h/2+24],[-e-20,-h/2+30],[-e-40,0],[-e-20,h/2+30],[-e-70,h/2+24],[-e-46,12]],'#d8c49a');poly(x,[[e+70,-h/2+24],[e+20,-h/2+30],[e+40,0],[e+20,h/2+30],[e+70,h/2+24],[e+46,12]],'#d8c49a');
 smooth(x,[[-e,-h/2],[0,-h/2-10],[e,-h/2],[e+6,0],[e,h/2],[0,h/2-10],[-e,h/2],[-e-6,0]],'#f4e8c8');x.font='78px GothB';x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.fillText(txt,0,4,w-20)});x.restore()}
const drops=(x,a,b,t0,t,dir=1)=>{for(let i=0;i<16;i++){const u=t-t0-i*.05;if(u<0||u>1.2)continue;const vx=(420+rnd(i)*380)*dir,vy=-300-rnd(i+.5)*300;const px=a+vx*u,py=b+vy*u+600*u*u;ell(x,px,py,9,13,'#cfe6f2',3,Math.atan2(vy+1200*u,vx));x.save();x.globalAlpha=.6*(1-u/1.2);ell(x,px,py,18,18,'#f6f0c0',0);x.restore()}};
const ground=(x,y,c='#8c9a52',c2='#6f7d3c')=>{poly(x,[[-400,y],[1400,y],[1400,1500],[-400,1500]],c);for(let i=0;i<40;i++){const a=rnd(i)*1300-150,b=y+20+rnd(i+.4)*260;line(x,[[a,b],[a+8,b-24]],4,c2);line(x,[[a+12,b],[a+24,b-20]],4,c2)}};
const ripple=(x,a,b,t,n=3,s=1)=>{for(let i=0;i<n;i++){const u=(t*.6+i/n)%1;x.save();x.globalAlpha=(1-u)*.9;ell(x,a,b,(40+u*200)*s,(10+u*40)*s,null,4);x.restore()}};
// scenes: a = start, z = zoom gained over the scene, cam = custom camera [cx,cy,zoom], bg = background behind the miniature
const S=[
{a:0,z:.08,bg:'diaper',d:(x,t,u)=>{const real=ss(P(1,1)-.1,P(1,1)+.5,t);town(x,480,880,.8,t);ground(x,880,'#b8a27a','#8d7a56');
 const px=lerp(-80,260,u/10.9);tarasque(x,px+120,1100,.55,t,{effigy:1,walk:u*2.2,glow:real,jaw:.2+real*.6,lift:.2});
 line(x,[[px+380,980],[px+520,1010],[px+700,1040]],6,C.brown);
 for(let i=0;i<3;i++)person(x,px+560+i*140,1120+i*8,.42,t,{walk:u*5+i,c:[C.lapis,C.green,C.purple][i],arms:[[-120,-260],[-110,-250]],hood:i==1?C.verm:null});
 for(let i=0;i<4;i++)person(x,60+i*250,1210,.5,t,{c:[C.ochre,C.rose,C.verd,C.lapis][i],arms:[[-80,-300-40*Math.max(0,Math.sin(t*4+i))],[80,-300-40*Math.max(0,Math.sin(t*4+i+1))]],look:.6,eye:1-real*.0})}},
{a:P(2)-.4,z:.08,bg:'diaperD',d:(x,t,u)=>{const blk=ss(P(2,2)-.1,P(2,2)+.8,t);hill(x,760,'#6f7f52',30,2);town(x,520,860,.85,t);water(x,960,1300,t,{c:'#24407e'});rocks(x,90,980,.6,'#b7a68e');darkTree(x,880,960,.8,t,3);
 scroll(x,480,180,520,'NERLUC',ss(P(2,1)+.3,P(2,1)+.9,t),t);
 if(blk>0){x.save();x.globalAlpha=blk*.45;x.fillStyle='#0a0710';x.fillRect(-400,-400,1800,2000);x.restore();scroll(x,480,320,600,'The Black Place',blk,t,C.ink)}}},
{a:P(3)-.3,z:.1,bg:'stars',d:(x,t,u)=>{const q=ss(P(3,1)+.6,P(3,1)+2.2,t);for(let i=0;i<6;i++)darkTree(x,-60+i*190,840+(i%2)*30,.95+rnd(i)*.3,t,i);
 water(x,860,1300,t,{c:'#1c3170'});
 if(q>0){const sx=lerp(1050,260,q);for(let i=0;i<6;i++){const h=60+Math.sin(i/5*Math.PI)*70;poly(x,[[sx+i*70-22,862],[sx+i*70,862-h*Math.min(1,q*3)],[sx+i*70+22,862]],'#d9cfa8',4)}ripple(x,sx+180,880,t,3,1.2)}}},
{a:P(4)-.3,z:.06,bg:'diaperD',d:(x,t,u)=>{const J=P(4,1)+.6,v=t-J,hit=v>0?1:0,sh=hit*Math.exp(-v*2.5);for(let i=0;i<4;i++)darkTree(x,80+i*260,700,.7,t,i+9);
 water(x,720,1300,t,{c:'#203a7a'});const bx=lerp(180,460,ss(0,J-P(4)+.3,u)),tilt=hit*(.25*Math.sin(v*7)*Math.exp(-v)+.15*ss(0,1.5,v));
 if(hit){x.save();x.globalAlpha=.4*ss(0,.5,v);ell(x,bx+40,1000,340,110,'#05081a',0);x.restore()}
 at(x,bx+Math.sin(t*60)*sh*12,800+ss(0,2,v)*40,1,tilt,x=>{person(x,30,-30,.42,t,{c:C.ochre,hood:'#6a5a3a',arms:[[-60,-210],[90,-260]],look:hit?-1:.4});line(x,[[100,-140],[200,60]],8,C.brown);boat(x,0,0,1,0)});
 ripple(x,bx,850,t,2,.8);if(hit)ripple(x,bx+30,880,v*2,4,1.4)}},
{a:P(5)-.3,z:.09,bg:'stars',d:(x,t,u)=>{const f=ss(P(5,1)-.3,P(5,1)+1.2,t);water(x,760,1300,t,{c:'#1d3a6c',sp:12});boat(x,470,800+Math.sin(t*1.3)*8,1.1,Math.PI+.08*Math.sin(t));
 ell(x,700,830+Math.sin(t*1.7)*6,50,14,'#6a5a3a',4);fume(x,200,780,t,.3+f*.9);fume(x,560,760,t+2,.2+f*.8);
 if(f>0){x.save();x.globalAlpha=f*.35;x.fillStyle='#4f6a2a';x.fillRect(-400,-400,1800,2000);x.restore()}}},
{a:P(6)-.3,cam:(t,u)=>[480,700,1+u*.03],bg:'starsR',d:(x,t,u)=>{const up=ss(P(6)-.2,P(6,1)+.6,t),tt=ss(P(6,1)-.1,P(6,1)+.6,t);
 tarasque(x,120,1500-up*420,1.25,t,{lift:.6,jaw:.15+.5*ss(P(6,1),P(6,1)+.4,t),glow:up});water(x,1080,1300,t,{c:'#1d2e5a'});fume(x,700,700,t,.4*up);
 if(tt>0){x.save();x.globalAlpha=tt;at(x,480,260,.9+.1*tt,0,x=>{poly(x,[[-420,-110],[420,-110],[420,110],[-420,110]],'#f4e8c8');x.lineWidth=10;x.strokeStyle=C.ink;x.strokeRect(-420,-110,840,220);
  poly(x,[[-405,-95],[-235,-95],[-235,95],[-405,95]],gold(x,-405,-95,-235,95,t),4);x.font='190px GothB';x.textAlign='center';x.textBaseline='middle';x.fillStyle=C.verm;x.fillText('T',-320,10);x.fillStyle=C.ink;x.font='132px GothB';x.textAlign='left';x.fillText('arasque',-215,12)});x.restore()}}},
{a:P(7)-.3,bg:'gold',cam:(t,u)=>{const K=[[P(7)-.3,[860,640,1.7]],[P(7,1)-.15,[600,560,1.55]],[P(7,2)-.15,[540,880,1.6]],[P(7,3)-.15,[200,780,1.6]],[P(7,3,'e')+.3,[480,700,1.02]]];let c=K[0][1];for(let i=1;i<K.length;i++){const k=ss(K[i][0]-.25,K[i][0]+.45,t);c=c.map((v,j)=>lerp(v,K[i][1][j],k))}return c},
 d:(x,t,u)=>{ground(x,1000,'#8c9a52');tarasque(x,520,1000,.82,t,{lift:.3,jaw:.3+.2*Math.sin(t*1.5),walk:t*1.2,glow:.6});fume(x,900,620,t,.5)}},
{a:P(8)-.3,z:.07,bg:'diaper',d:(x,t,u)=>{const gone=t>P(8,1)-.1;
 if(!gone){for(let i=0;i<4;i++)tree(x,700+i*150,960,.75,t,C.greenD,'#163322',i);ground(x,960);for(let i=0;i<3;i++)person(x,lerp(80,300,u/2.2)+i*170,1100-i*30,.62,t,{walk:u*6+i*1.3,helm:1,c:[C.white,C.verm,C.lapis][i],spear:1,shield:[C.verm,C.lapis,C.green][i],arms:[[-70,-260],[70,-270]]});return}
 const v=t-P(8,1)+.1;for(let i=0;i<4;i++)darkTree(x,80+i*260,700,.7,t,i+20);water(x,720,1300,t,{c:'#203a7a',sp:10});
 at(x,520,860+Math.sin(t*1.6)*8,1,.4+.05*Math.sin(t),x=>{smooth(x,[[-55,-70],[55,-70],[50,20],[0,80],[-50,20]],C.verm);poly(x,[[-6,-60],[6,-60],[6,60],[-6,60]],'#f7f0de',0);poly(x,[[-45,-12],[45,-12],[45,2],[-45,2]],'#f7f0de',0)});
 at(x,300,900+Math.sin(t*1.2+1)*6,1,-.2,x=>{line(x,[[-120,0],[110,0]],9);line(x,[[-120,0],[110,0]],4,C.brown)});ripple(x,520,880,t,2,.7)}},
{a:P(9)-.3,z:.05,bg:'gold',d:(x,t,u)=>{const bx=lerp(-160,430,ss(0,4.5,u));for(let i=0;i<14;i++){const q=i/14*Math.PI+Math.PI;line(x,[[820+Math.cos(q)*120,300+Math.sin(q)*120],[820+Math.cos(q)*(220+20*Math.sin(t*2+i)),300+Math.sin(q)*(220+20*Math.sin(t*2+i))]],8,'#fbe9a4')}
 ell(x,820,300,110,110,'#f6df8a',5);hill(x,860,'#7d8f5a',24,5);water(x,900,1300,t,{c:C.lapis,sp:18});
 at(x,bx,960+Math.sin(t*1.4)*8,1,.03*Math.sin(t*1.2),x=>{martha(x,0,-10,.68,t,{look:.5,hL:[-90,-280]});boat(x,0,0,1.2,0)});
 scroll(x,480,170,560,'Sancta Martha',ss(P(9,1),P(9,1)+.6,t),t)}},
{a:P(10)-.3,z:.08,bg:'diaper',d:(x,t,u)=>{town(x,500,860,.7,t);ground(x,860,'#a7b16a','#7c874a');martha(x,760,1150,.78,t,{look:-.6,hL:[-60,-300],raise:.15});
 for(let i=0;i<3;i++)person(x,130+i*170,1150+i*10,.58,t,{kneel:1,c:[C.ochre,C.purple,C.verd][i],hood:i==1?C.white:null,look:.8,arms:[[20,-300+Math.sin(t*2+i)*14],[90,-300+Math.sin(t*2+i)*14]]})}},
{a:P(11)-.3,z:.04,bg:'stars',d:(x,t,u)=>{const o=u*110;for(let i=0;i<7;i++){const p=((i*220-o*.6)%1540+1540)%1540-280;darkTree(x,p,860,.75,t,i)}ground(x,880,'#3c4b32','#25301f');
 martha(x,480,1180,.85,t,{walk:u*3.2,look:.3,hL:[-70,-260],raise:.08});for(let i=0;i<5;i++){const p=((i*330-o*1.6)%1650+1650)%1650-300;if(Math.abs(p-480)>300)darkTree(x,p,1420,1.25,t,i+30)}
 if(t>P(11,1)-.1){x.save();x.globalAlpha=.25;x.fillStyle='#000';x.fillRect(-400,-400,1800,2000);x.restore()}}},
{a:P(12)-.3,z:.1,bg:'starsR',d:(x,t,u)=>{water(x,960,1300,t,{c:'#1d2e5a',sp:10});ground(x,960,'#3c4b32','#25301f');x.save();x.beginPath();x.rect(-400,-400,1800,1360);x.clip();
 rocks(x,860,960,.7,'#8a7f70','#6a6052',2);x.restore();line(x,[[160,1010],[380,980]],9);line(x,[[160,1010],[380,980]],4,C.brown);at(x,420,1000,.6,.5,x=>smooth(x,[[-55,-70],[55,-70],[50,20],[0,80],[-50,20]],C.lapis));
 tarasque(x,560,1010,.62,t,{lift:-.9,jaw:.25+.25*Math.sin(t*4),crouch:.15});darkTree(x,30,1080,.8,t,4);martha(x,130,1090,.42,t,{look:.8,hL:[-60,-300]})}},
{a:P(13)-.3,bg:'starsR',cam:(t,u)=>{const k=ss(P(13,1),P(13,1)+1.2,t);return[lerp(560,600,k),lerp(700,620,k),lerp(1.05,1.35,k)]},d:(x,t,u)=>{const L=ss(P(13)-.1,P(13,0,'e')+.4,t),S_=ss(P(13,1)-.1,P(13,1)+.35,t);
 tarasque(x,1050,1500,1.45,t,{flip:1,lift:lerp(-.8,.75,L),jaw:S_*.55,glow:S_});if(S_>0&&t<P(13,1)+.5){x.save();x.globalAlpha=(1-ss(P(13,1)+.1,P(13,1)+.5,t))*.5;x.fillStyle='#ff3020';x.fillRect(-400,-400,1800,2000);x.restore()}}},
{a:P(14)-.3,bg:'gold',cam:(t,u)=>[480,640,1.05+.12*ss(0,6,u)],d:(x,t,u)=>{const r=ss(P(14)-.1,P(14)+1.1,t),sp=t>P(14,1)?t-P(14,1):null;ground(x,1060,'#8c9a52');
 martha(x,360,1230,1.15,t,{raise:r,glow:r,look:1,hL:[-100,-240],sprinkle:sp!=null?sp*9:null});
 tarasque(x,1250,1120,.85,t,{flip:1,lift:.6-.3*ss(P(14,1),P(14,1)+1,t),jaw:.5-.4*ss(P(14,1),P(14,1)+1.5,t),glow:1-r*.8});
 if(sp!=null)for(let k=0;k<3;k++)drops(x,190,850,P(14,1)+k*.55,t,1)}},
{a:P(15)-.3,bg:'gold',cam:(t,u)=>[520,760,1.05+.06*ss(0,5,u)],d:(x,t,u)=>{const lie=ss(P(15)+.2,P(15,1)+.6,t);ground(x,1060,'#8c9a52');
 for(let i=0;i<12;i++){x.save();x.globalAlpha=.5*lie;const q=i/12*TAU+t*.2;line(x,[[230+Math.cos(q)*120,640+Math.sin(q)*120],[230+Math.cos(q)*(330+30*Math.sin(t*2+i)),640+Math.sin(q)*(330+30*Math.sin(t*2+i))]],10,'#fbe9a4');x.restore()}
 martha(x,230,1180,.95,t,{raise:1,glow:1,look:1,hL:[-90,-260]});tarasque(x,1000,1100,.72,t,{flip:1,crouch:lie,lift:.4-lie*1.4,jaw:.2*(1-lie),calm:lie,glow:.4*(1-lie)})}},
{a:P(16)-.3,z:.05,bg:'diaper',d:(x,t,u)=>{const o=u*90;town(x,900-o*.3,830,.55,t);ground(x,850,'#a7b16a','#7c874a');for(let i=0;i<3;i++)tree(x,((i*420-o)%1300+1300)%1300-200,880,.55,t,C.green,C.greenD,i);
 const w=u*3.2,mx=640,my=1200,hl=[mx+80,my-250*.8];martha(x,mx,my,.8,t,{walk:w,look:-.5,belt:false,hL:[-80,-250],raise:.2,flip:1});
 const nx=420,ny=1080;line(x,[hl,[lerp(hl[0],nx,.5),lerp(hl[1],ny,.5)+40],[nx,ny]],8,C.ink);line(x,[hl,[lerp(hl[0],nx,.5),lerp(hl[1],ny,.5)+40],[nx,ny]],4,'#f7f0de');
 tarasque(x,80,1230,.55,t,{walk:u*3,calm:.8,lift:-.1})}},
{a:P(17)-.3,z:.09,bg:'diaperD',d:(x,t,u)=>{town(x,480,760,.6,t);ground(x,780,'#9aa166','#6f7d3c');const thr=t>P(17,1)-.1;
 for(let i=0;i<5;i++){const ph=Math.max(0,Math.sin(t*3+i*1.7)),st=i%2==0;person(x,90+i*200,1180+(i%2)*40,.62,t,{c:[C.verm,C.ochre,C.lapis,C.purple,C.green][i],look:1,stone:st&&thr,spear:!st,hood:i==3?C.brown:null,
  arms:st?[[-70,-250],[60,thr?-460-ph*40:-300]]:[[-60,-250],[70,-280]],helm:i==1})}
 if(thr)for(let i=0;i<10;i++){const s0=P(17,1)+i*.3,v=t-s0;if(v<0||v>1)continue;const a=100+rnd(i)*700,px=a+v*900,py=900-Math.sin(v*Math.PI)*380;ell(x,px,py,20,16,C.grey,4)}}},
{a:P(18)-.3,z:.08,bg:'starsR',d:(x,t,u)=>{const sh=ss(P(18)+.3,P(18,0,'e')+.8,t);ground(x,1000,'#4f5a38','#363f25');
 tarasque(x,640,1040,.8,t,{flip:1,crouch:1,lift:-.25,calm:1+sh*.4});for(let i=0;i<14;i++)ell(x,120+rnd(i+3)*760,1030+rnd(i+5)*200,14+rnd(i)*10,11+rnd(i)*8,C.grey,4);
 for(let i=0;i<4;i++){const v=t-P(18)-i*.7;if(v<0||v>.6)continue;ell(x,100+v*1100+i*60,700+v*v*900,18,14,C.grey,4)}
 x.save();x.globalAlpha=.25+.2*sh;x.fillStyle='#0b0812';x.fillRect(-400,-400,1800,2000);x.restore()}},
{a:P(19)-.3,z:.06,bg:'diaper',d:(x,t,u)=>{hill(x,800,'#7d8f5a',30,7);town(x,480,900,.9,t,{banner:C.verm});water(x,960,1300,t,{c:C.lapis,sp:18});
 at(x,800,950,.3,0,x=>tarasque(x,0,0,1,t,{effigy:1,calm:.3}));scroll(x,480,180,620,'TARASCON',ss(P(19,1)-.1,P(19,1)+.5,t),t)}},
{a:P(20)-.3,bg:'dusk',cam:(t,u)=>{const k=ss(P(21)-.4,P(21)+1.6,t);return[480,lerp(560,820,k),lerp(1.02,1.25,k)]},d:(x,t,u)=>{hill(x,700,'#4c5a40',40,3);
 at(x,480,720,1,0,x=>{poly(x,[[-200,0],[-200,-260],[140,-260],[140,0]],'#d9cdb8');poly(x,[[-220,-260],[-30,-380],[160,-260]],C.vermD);poly(x,[[150,0],[150,-430],[250,-430],[250,0]],'#d9cdb8');poly(x,[[136,-430],[200,-600],[264,-430]],C.lapisD);
  line(x,[[200,-600],[200,-660]],8);line(x,[[178,-638],[222,-638]],8);
  for(const p of[-130,-30,70])smooth(x,[[p-16,-60],[p-16,-150],[p,-176],[p+16,-150],[p+16,-60]],'#f3cf6a',3);x.save();x.globalAlpha=.35+.15*Math.sin(t*2);ell(x,-30,-110,200,100,'rgba(250,210,110,.5)',0);x.restore()});
 rocks(x,160,820,.7,'#7d7466','#5d5548',4);rocks(x,800,830,.6,'#7d7466','#5d5548',8);water(x,900,1300,t,{c:'#1d2e5a',sp:10,line:'rgba(240,200,140,.6)'});
 const k=t-P(21)-.6;if(k>0){const q=Math.sin(clamp(k/2.4)*Math.PI);for(let i=0;i<5;i++)poly(x,[[560+i*60-18,902],[560+i*60,902-q*(40+Math.sin(i/4*Math.PI)*40)],[560+i*60+18,902]],'#c9c09a',4);ripple(x,680,930,t,3,1)}}}];
S.forEach((s,i)=>s.b=i<S.length-1?S[i+1].a:vo.total+.6);
fs.writeFileSync('cues.json',JSON.stringify({scenes:S.map(s=>[s.a,s.b]),total:vo.total+.6,
 REAL:P(1,1),BLACK:P(2,2),RIVER:P(3,1),JOLT:P(4,1)+.6,TITLE:P(6,1),HEAD:P(7),KNIGHTS:P(8),GONE:P(8,1),MARTHA:P(9),WOODS:P(11),FEED:P(12),SAW:P(13,1),CROSS:P(14),WATER:P(14,1),LAMB:P(15),LEAD:P(16),STONES:P(17,1),NOFIGHT:P(18),TOWN:P(19,1),CHURCH:P(20),WATCH:P(21),END}));
// captions: blackletter in the text block, key words rubricated in red
const HOT=/^(monster|real|nerluc|black|river|never|poison|tarasque|lion|turtle|bear|serpent|none|martha|lazarus|jesus|alone|sword|armour|beast|feeding|saw|cross|holy|lamb|afraid|stones|spears|fought|tarascon|watch)\b/i;
const caps=[];vo.lines.forEach((l,i)=>l.parts.forEach((p,j)=>{const nx=l.parts[j+1]?l.parts[j+1].s:(vo.lines[i+1]?vo.lines[i+1].start:1e9);caps.push({s:p.s-.05,e:Math.min(p.e+.4,nx-.05),w:p.t.split(' ')})}));
function caption(x,t){const c=caps.find(c=>t>=c.s&&t<c.e);if(!c)return;x.save();x.font='84px GothB';x.textBaseline='middle';x.textAlign='left';const sp=22,ms=w=>x.measureText(w).width,Wd=v=>v.reduce((s,w)=>s+ms(w),0)+(v.length-1)*sp;
 let ls=[c.w];if(Wd(c.w)>880){let best=1e9;for(let i=1;i<c.w.length;i++){const a=c.w.slice(0,i),b=c.w.slice(i),m=Math.max(Wd(a),Wd(b));if(m<best){best=m;ls=[a,b]}}}
 const q=ss(0,.12,t-c.s);x.globalAlpha=q;ls.forEach((l,i)=>{const y=1575+(i-(ls.length-1)/2)*104;let a=540-Wd(l)/2;l.forEach((v,k)=>{x.fillStyle=HOT.test(v)?C.verm:'#2a1a12';x.fillText(v,a,y);a+=ms(v)+sp})});x.restore()}
function frame(t){let i=S.findIndex(s=>t<s.b);if(i<0)i=S.length-1;const s=S[i],u=t-s.a;
 ox.setTransform(1,0,0,1,0,0);ox.globalAlpha=1;ox.globalCompositeOperation='source-over';ox.drawImage(page,0,0);
 ox.save();ox.beginPath();ox.rect(PX,PY,PW,PH);ox.clip();ox.drawImage(bg(s.bg),PX,PY);ox.translate(PX,PY);
 const cam=s.cam?s.cam(t,u):[480,640,1.02+(s.z||0)*u/(s.b-s.a)];ox.translate(480,600);ox.scale(cam[2],cam[2]);ox.translate(-cam[0],-cam[1]-(cam[1]==640?-40:0));
 s.d(ox,t,u);ox.restore();corners(ox,t);
 ox.font='46px Goth';ox.textAlign='center';ox.textBaseline='middle';ox.fillStyle=C.verm;ox.fillText('Legenda Aurea  ·  De Sancta Martha',540,78);ox.font='34px Goth';ox.fillStyle='#6a4a32';ox.fillText('fol. cv',960,1830);
 caption(ox,t);ox.globalCompositeOperation='multiply';ox.drawImage(tex,0,0);ox.globalCompositeOperation='source-over';
 const f=Math.min(ss(0,.5,t),1-ss(END,END+.6,t));if(f<1){ox.globalAlpha=1-f;ox.fillStyle='#0c0806';ox.fillRect(0,0,W,H);ox.globalAlpha=1}return oc}
const[,,mode,...a]=process.argv;
if(mode=='info')console.log(S.map((s,i)=>i+':'+s.a.toFixed(2)).join(' '),vo.total);
if(mode=='stills'){const n=a.length,cw=360,ch=640,col=Math.min(n,5),o=createCanvas(cw*col,ch*Math.ceil(n/col)),y=o.getContext('2d');a.forEach((t,i)=>y.drawImage(frame(+t),cw*(i%col),ch*Math.floor(i/col),cw,ch));fs.writeFileSync('sheet.jpg',o.toBuffer('image/jpeg',88))}
if(mode=='full'){fs.writeFileSync('full.jpg',frame(+a[0]).toBuffer('image/jpeg',90))}
if(mode=='render'){const{spawn}=require('child_process');(async()=>{for(const i of a.map(Number)){const s=S[i],f0=Math.round(s.a*30),f1=Math.round(s.b*30),tmp=`sc${i}.tmp.mp4`;if(fs.existsSync(`sc${i}.mp4`))continue;const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',tmp],{stdio:['pipe','inherit','inherit']});const done=new Promise(r=>ff.on('close',r));for(let f=f0;f<f1;f++){const b=Buffer.from(frame(f/30+1e-4).getContext('2d').getImageData(0,0,W,H).data.buffer);if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();if(await done)throw 'fail '+i;fs.renameSync(tmp,`sc${i}.mp4`);console.log('scene',i,f1-f0)}})()}
