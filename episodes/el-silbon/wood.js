// Woodcut kit. Every scene is drawn twice: once on a colour plate, once on a key plate.
// On the key plate, red = tone cut with screen A (sky lines), green = tone cut with screen B (body lines), blue = solid ink.
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');const path=require('path');
GlobalFonts.registerFromPath(path.join(__dirname,'node_modules/@fontsource/alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff2'),'Slab');
const W=1080,H=1920,TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const M={key:false};                                  // which plate is being drawn
const rgb=k=>`rgb(${k[0]|0},${k[1]|0},${k[2]|0})`;
const F=(k,c)=>M.key?(typeof k=='number'?rgb([0,k,0]):rgb(k)):(c||'rgba(0,0,0,0)');
const INK=()=>M.key?'rgb(0,0,255)':'rgba(0,0,0,0)';
const CUT=c=>M.key?'rgb(0,0,0)':c;                    // carved away: pure colour shows
const LG=(x,x0,y0,x1,y1,k0,k1,c)=>{if(!M.key)return c;const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,rgb(k0));g.addColorStop(1,rgb(k1));return g};
const RG=(x,cx,cy,r0,r1,k0,k1,c)=>{if(!M.key)return c;const g=x.createRadialGradient(cx,cy,r0,cx,cy,r1);g.addColorStop(0,rgb(k0));g.addColorStop(1,rgb(k1));return g};
const poly=(x,p,f,lw)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fillStyle=f;x.fill();if(lw){x.lineWidth=lw;x.lineJoin='round';x.strokeStyle=INK();x.stroke()}};
const smooth=(x,p,f,lw)=>{const n=p.length;x.beginPath();for(let i=0;i<=n;i++){const a=p[i%n],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?x.quadraticCurveTo(a[0],a[1],m[0],m[1]):x.moveTo(m[0],m[1])}x.closePath();x.fillStyle=f;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK();x.stroke()}};
const ell=(x,a,b,r,s,f,lw,ro=0)=>{x.beginPath();x.ellipse(a,b,r,s,ro,0,TAU);x.fillStyle=f;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK();x.stroke()}};
const line=(x,p,w,f)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.strokeStyle=f;x.stroke()};
const at=(x,a,b,s,r,fn)=>{x.save();x.translate(a,b);x.rotate(r);Array.isArray(s)?x.scale(s[0],s[1]):x.scale(s,s);fn(x);x.restore()};
// a single stroke of the gouge, tapered at both ends
const gouge=(x,a,b,l,an,w,f,bend=0)=>at(x,a,b,1,an,x=>{x.beginPath();x.moveTo(-l/2,0);x.quadraticCurveTo(0,-w+bend,l/2,0);x.quadraticCurveTo(0,w+bend,-l/2,0);x.fillStyle=f;x.fill()});
// crescent of sound
const arc=(x,cx,cy,r,a0,a1,w,f)=>{const n=26,p=[];for(let i=0;i<=n;i++){const u=i/n,a=lerp(a0,a1,u),q=w*Math.sin(u*Math.PI)**.6;p.push([cx+Math.cos(a)*(r+q/2),cy+Math.sin(a)*(r+q/2)])}for(let i=n;i>=0;i--){const u=i/n,a=lerp(a0,a1,u),q=w*Math.sin(u*Math.PI)**.6;p.push([cx+Math.cos(a)*(r-q/2),cy+Math.sin(a)*(r-q/2)])}poly(x,p,f)};
const sound=(x,cx,cy,dir,t,{n=6,gap=90,r0=60,spread=.6,w=20,c='#e7a83c',life=1,sp=1.3}={})=>{for(let i=0;i<n;i++){const k=(i+(t*sp)%1),r=r0+k*gap,f=Math.sin(clamp(k/n)*Math.PI)**.5*life;if(f>.05)arc(x,cx,cy,r,dir-spread,dir+spread,w*f*(.6+.5*k/n),CUT(c))}};
// --- printing
const noise=(sx,sy,seed)=>{const gw=Math.ceil(W/sx)+2,gh=Math.ceil(H/sy)+2,g=new Float32Array(gw*gh);for(let i=0;i<g.length;i++)g[i]=rnd(i*1.37+seed*91.7);return(a,b)=>{const u=a/sx,v=b/sy,i=u|0,j=v|0;let p=u-i,q=v-j;p=p*p*(3-2*p);q=q*q*(3-2*q);const o=j*gw+i;return lerp(lerp(g[o],g[o+1],p),lerp(g[o+gw],g[o+gw+1],p),q)}};
const n1=noise(120,40,1),n2=noise(26,9,2),n3=noise(300,300,3);
function screen(type,cx=0,cy=0,per=15){const o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let a=0;a<W;a++){let p;const w=n1(a,y)-.5,v=n2(a,y)-.5;
 if(type=='rings')p=Math.hypot(a-cx,y-cy)/per+w*1.1;
 else if(type=='rays'){const r=Math.hypot(a-cx,y-cy),m=r>1500?300:r>760?200:r>380?120:r>190?64:32;p=Math.atan2(y-cy,a-cx)/TAU*m+w*.35}
 else if(type=='waves')p=(y+26*Math.sin(a*.006+y*.004)+12*Math.sin(a*.017))/per+w*1.3;
 else if(type=='slant')p=(a*.78+y*.62+20*Math.sin(y*.008))/per+w*.9;
 else if(type=='up')p=(a+22*Math.sin(y*.007))/per+w*.9;
 let d=Math.abs(p-Math.floor(p)-.5)*2*225+v*60+15;o[y*W+a]=clamp(d,3,252)}return o}
const paper=new Uint8Array(W*H),speck=new Uint8Array(W*H);{const a=noise(3,3,5),b=noise(90,7,6),c=noise(4,15,7),d=noise(1.4,1.4,9);for(let y=0;y<H;y++)for(let q=0;q<W;q++){const i=y*W+q;paper[i]=232+14*a(q,y)+9*d(q,y);const s=b(q,y)*.5+c(q,y)*.5;speck[i]=s>.8?110+400*(s-.8):a(q,y)>.95?90:0}}
const kc=createCanvas(W,H),kx=kc.getContext('2d'),cc=createCanvas(W,H),cx=cc.getContext('2d'),oc=createCanvas(W,H),ox=oc.getContext('2d'),od=ox.createImageData(W,H),cache={};
const scr=s=>cache[s.join()]||(cache[s.join()]=screen(...s));
function print(draw,A,B,tick,ink=[20,14,17]){const a=scr(A),b=scr(B);
 for(const[key,x]of[[true,kx],[false,cx]]){M.key=key;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.fillStyle=key?'#000':'#e9d8b0';x.fillRect(0,0,W,H);if(!key)x.translate(3,-2);draw(x)}
 const K=kx.getImageData(0,0,W,H).data,C=cx.getImageData(0,0,W,H).data,O=od.data,N=W*H,sh=[0,W*2+1,W*4-1][tick%3];
 for(let i=0,j=0;i<N;i++,j+=4){const q=i+sh<N?i+sh:i;let v=K[j+2]*(1-speck[i]/255),r=K[j],g=K[j+1];
  if(r>10){const z=(r-a[q])*6.5+128;if(z>v)v=z}if(g>10){const z=(g-b[q])*6.5+128;if(z>v)v=z}
  v=v<0?0:v>247?247:v;const p=paper[i]/255,m=v/255,n=(1-m)*p;O[j]=C[j]*n+ink[0]*m;O[j+1]=C[j+1]*n+ink[1]*m;O[j+2]=C[j+2]*n+ink[2]*m;O[j+3]=255}
 ox.putImageData(od,0,0);return oc}
module.exports={createCanvas,W,H,TAU,clamp,lerp,ss,rnd,M,F,INK,CUT,LG,RG,poly,smooth,ell,line,at,gouge,arc,sound,print,ox,oc};
