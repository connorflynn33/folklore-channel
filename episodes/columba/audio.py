import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: river and Highland wind, a curlew, a torch, footsteps on heather,
# splashes and swimming, the riverbed, the beast's roar, a harp and drones in D Dorian and a wordless choir.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(565)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];BURST,SIGN,HALT,FLEE,DIVE=C['knocks']
Z=lambda:np.zeros((N,2));mu,fx,amb,hit=Z(),Z(),Z(),Z()
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
hpf=lambda x,f,o=2:sosfilt(butter(o,f,'high',fs=sr,output='sos'),x)
nz=lambda d:rg.normal(size=int(d*sr));tt=lambda d:np.arange(int(d*sr))/sr;F=lambda m:440*2**((m-69)/12)
def add(b,s,t,g=1,p=0):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    n=min(len(s),N-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*np.cos((p+1)*np.pi/4);b[i:i+n,1]+=s[:n]*g*np.sin((p+1)*np.pi/4)
env=lambda a,b,f=.4:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
def verb(x,d=1.6,mix=.3):
    ir=rg.normal(size=int(d*sr))*np.exp(-tt(d)*4/d);ir=lp(ir,5000);y=np.convolve(x,ir)[:len(x)];return x+mix*y/np.abs(ir).sum()*40
# where we are
deep=env(S[10],S[11],.08);iona=env(S[22],S[23],.2);today=env(S[23],S[24],.3);river=np.clip(1-deep-iona-today,0,1)
# river flow and wind
fl=bp(rg.normal(size=N),120,900)*(.6+.4*np.sin(T*.37)**2)+.4*bp(rg.normal(size=N),1500,5000)*(.5+.5*np.sin(T*1.3+1)**2);fl=fl*(river*.55+today*.4)
amb[:,0]+=fl;amb[:,1]+=np.roll(fl,700)
w=bp(rg.normal(size=N),200,700)*(.4+.6*np.sin(T*.21)**2)*(river*.5+today*.6);amb[:,0]+=np.roll(w,300);amb[:,1]+=w
# curlew: a rising, bubbling call far off
def curlew(d=1.4):t=tt(d);f=1900+700*np.clip(t/d,0,1)**.7+120*np.sin(2*np.pi*11*t)*(t>d*.5);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/d)**2
for t,g,p in((S[2]+.4,.05,-.7),(S[3]+3.2,.03,.6),(S[23]+.8,.05,.5),(S[24]+2.5,.03,-.6)):add(fx,curlew(),t,g,p)
# a torch by the cairn: crackle
for t in np.arange(S[1],S[5],.05):
    if np.interp(t,T,env(S[1],S[2],.2)+env(S[4],S[5],.2))>.5 and rg.random()<.4:add(fx,hpf(nz(.015),2000)*np.exp(-tt(.015)*300),t,.06+.08*rg.random()**2,rg.uniform(-.4,.4))
# footsteps on heather
def step(d=.1):return bp(nz(d),300,3000)*np.exp(-tt(d)*40)
for t in np.arange(S[3]+.2,S[4]-.4,.38):add(fx,step(),t+rg.random()*.04,.12,rg.uniform(-.3,.3))
# the dive, swimming strokes
def spl(d=1.2,lo=300,hi=6000):return bp(nz(d),lo,hi)*np.exp(-tt(d)*4)*np.minimum(1,tt(d)/.01)
add(fx,bp(nz(.5),200,2000)*np.exp(-tt(.5)*8),P(5,1),.12,0)
add(fx,spl(1.5),DIVE+.38,.55,.1);add(fx,lp(nz(.3),300)*np.exp(-tt(.3)*15),DIVE+.38,.6,0)
for a,b in((DIVE+1.4,S[10]),(S[11],S[13]),(S[18],S[19]+2)):
    for t in np.arange(a,b,.48):add(fx,spl(.3,600,5000),t,.07,rg.uniform(-.3,.3))
# underwater: muffled, bubbles, a heartbeat of the deep
uw=lp(rg.normal(size=N),220)*deep*1.4;amb[:,0]+=uw;amb[:,1]+=uw
for t in np.arange(S[10],S[11],.07):
    if rg.random()<.35:d=.05;add(fx,np.sin(2*np.pi*(500+rg.random()*900)*tt(d)*(1+tt(d)*8))*np.exp(-tt(d)*60),t,.05,rg.uniform(-.6,.6))
def thump(f=45):d=.5;t=tt(d);return np.sin(2*np.pi*f*t*(1+.6*np.exp(-t*20)))*np.exp(-t*8)
for t in np.arange(S[10]+.3,S[11],.82):add(hit,thump(),t,.5);add(hit,thump(40),t+.22,.3)
# the eye opens: a low groan
def groan(d=2.2,f0=55):t=tt(d);f=f0*(1+.15*np.sin(2*np.pi*.7*t))*(1-.1*t/d);ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,12));return bp(s,60,900)*np.sin(np.pi*t/d)
add(hit,groan(),P(6,1)+.1,.45)
# the burst: water exploding, the roar
add(fx,spl(3.0,150,7000),BURST+.25,1.0,-.2);add(fx,spl(2.0,80,1200),BURST+.3,.7,.2)
def roar(d=2.6,f0=90):t=tt(d);f=f0*(1+.3*np.exp(-t*2))*(1+.03*np.sin(2*np.pi*13*t));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)*(1/k) for k in range(1,25));s=s+.8*rg.normal(size=len(t))*(.6+.4*np.sin(ph));o=bp(s,90,500)+.7*bp(s,600,1100)+.3*bp(s,1800,2600);return o*np.clip(t/.12,0,1)*np.clip((d-t)/.8,0,1)
add(hit,roar(),P(7,1)-.05,.45,-.1);add(hit,roar(2.0,70),P(7,2)+.2,.3,.1)
def boom(d=3,f=40):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.2*np.exp(-t*18)))/sr)*np.exp(-t*2)+.35*lp(nz(d),180)*np.exp(-t*4)
add(hit,boom(),BURST+.3,.7);add(hit,boom(3,34),P(0,2)-.1,.45)
# the hook: a ripple and a deep bubble
add(fx,spl(1.0,200,1500),.9,.2);add(hit,groan(2.0,48),1.0,.3)
# the sign of the cross: a shimmer; the command: a low bell
def shimmer(d=3.0,base=74):
    t=tt(d);s=np.zeros(len(t))
    for k,m in enumerate([0,5,7,12,14,17,19,24]):
        t0=k*.1;i=int(t0*sr);q=t[:len(t)-i];s[i:]+=np.sin(2*np.pi*F(base+m)*q)*np.exp(-q*1.5)
    return s/np.abs(s).max()
add(hit,shimmer(4,74),SIGN,.16);add(hit,shimmer(3,79),SIGN+.7,.12)
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
add(hit,bell(F(50),7),HALT-.05,.22);add(hit,bell(F(45),7),P(10,3)-.05,.2)
# the flight: a sucking whoosh backward, a splash going away
def whoosh(d=1.6):t=tt(d);x=nz(d);return bp(x,300,2500)*np.sin(np.pi*t/d)**2*(1-t/d*.5)
add(fx,whoosh(),FLEE+.1,.5,-.3);add(fx,spl(2.5,100,3000),FLEE+.35,.6,-.4);add(fx,spl(2.0,100,2500),FLEE+1.3,.3,-.7);add(hit,boom(2.5,30),FLEE+.3,.4)
# rowing: oar dips and a creak
for t in np.arange(S[20]+.2,S[21],2*np.pi/3.4):
    add(fx,spl(.4,400,4000),t+.4,.12,.3);c=tt(.25);add(fx,bp(np.sin(2*np.pi*(180+80*c)*c)*np.sign(np.sin(2*np.pi*40*c)),150,1500)*np.sin(np.pi*c/.25),t,.05,.3)
# Iona: candle, quill, the sea outside
sea=bp(rg.normal(size=N),150,1200)*(.4+.6*np.clip(np.sin(2*np.pi*T/6.5),0,1)**2)*iona*.5;amb[:,0]+=sea;amb[:,1]+=np.roll(sea,900)
for t in np.arange(S[22],S[23],.06):
    if rg.random()<.3:add(fx,hpf(nz(.04),3000)*np.sin(np.pi*tt(.04)/.04),t,.035,.2)
# a short-lived wake on the loch
add(fx,spl(1.5,300,3000),P(15,2)-.2,.12,.4)
# ===== music: D Dorian
tense=env(S[6]-1,S[14],1.0);holy=env(S[14],S[19],.8);warm=env(S[19],S[22],.8)+env(S[24],S[24]+20,1.2)
def pad(ms,g,bright=800):
    for m in ms:
        f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.1*T+m)))/sr;s=np.zeros(N)
        for k in range(1,8):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
        s=lp(s,bright)*g;mu[:,0]+=s;mu[:,1]+=np.roll(s,240)
pad((38,45),.18*(1-deep))
pad((50,57),.07*(env(-1,S[6],1)+warm))
pad((46,53),.12*tense*(1-deep))
pad((50,57,62,65),.09*holy,1200)
pad((50,57,62,66),.08*warm,1200)
# harp (Karplus-Strong)
def pluck(m,d=2.2,b=.997):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);o=np.zeros(int(d*sr))
    for i in range(len(o)):o[i]=buf[i%n];buf[i%n]=b*.5*(buf[i%n]+buf[(i+1)%n])
    return lp(o,4000)*np.exp(-tt(d)*1.0)
cache={}
def pk(m):
    if m not in cache:cache[m]=pluck(m)
    return cache[m]
def harp(a,b,beat,g,pat):
    t=a;k=0
    while t<b-.3:
        r,ch=pat[(k//8)%len(pat)]
        if k%8==0:add(mu,pk(r-12),t,g*1.2,0)
        add(mu,pk(ch[[0,1,2,3,2,1,2,3][k%8]]),t,g*.8,rg.uniform(-.5,.5));t+=beat;k+=1
dor=[(50,[62,65,69,74]),(48,[60,64,67,72]),(50,[62,65,69,74]),(45,[61,64,69,73])]
maj=[(50,[62,66,69,74]),(55,[62,67,71,74]),(50,[62,66,69,74]),(57,[61,64,69,76])]
harp(S[2]+.1,S[6],.4,.08,dor)
harp(S[19]+1.0,S[22],.42,.07,maj)
harp(S[22]+.2,S[23]+1.5,.5,.05,dor)
harp(S[24]+.3,S[24]+12,.48,.07,maj)
# tension: low pulsing strings
for t in np.arange(S[6],S[14]-.2,.3):
    if S[10]<=t<S[11]:continue
    s=t>=BURST;d=.28;x=tt(d);f=F(38 if not s else 37)
    add(mu,lp(np.sign(np.sin(2*np.pi*f*x))*.5+np.sin(2*np.pi*2*f*x),500)*np.exp(-x*6),t,.06+.04*s)
# choir
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,500+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,250,400)*.5
    return o*np.clip(x/.25,0,1)*np.clip((d-x)/.4,0,1)
def chord(t,ms,d,g):
    for m in ms:
        for dt in(-.06,.05):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
chord(P(0,2,'e')+.1,(50,57,62,65),2.4,.03)
chord(SIGN-.2,(50,57,62,66,69),5.5,.04);chord(HALT,(50,57,62,66),4.5,.035);chord(P(10,3)-.1,(55,62,67,71,74),4.5,.04)
chord(S[21]+.2,(50,57,62,66,69),5.8,.035)
chord(P(16,2)-.1,(50,57,62,66,69,74),6.5,.045)
# ===== mix: duck under the voice; muffle everything underwater
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.72*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6+hit*.7)*.4
m=deep[:,None];bed=bed*(1-m)+np.stack([lp(bed[:,0],400),lp(bed[:,1],400)],1)*m*1.3
END=P(16,4,'e')+2.2
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
