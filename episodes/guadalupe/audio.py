import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound: wind and crickets before dawn, a chorus of birds at Tepeyac, frost chimes,
# footsteps, falling roses, candles, a pilgrims' murmur, plucked strings and a wordless choir written for this episode.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1531)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];HOOK,SPILL=C['knocks']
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
room=env(-1,S[2],.15)+env(S[8],S[9],.15)+env(S[15],S[18],.15)
pre=env(S[2],S[3],.3)+env(S[9],S[13],.3);dawn=env(S[3],S[8],.3)+env(S[13],S[14],.3);day=env(S[14],S[15],.3)
book=env(S[18],S[19],.2);bas=env(S[19],S[21]+1,.4);END=P(16,1,'e')+2.2
# room tone
rt=lp(rg.normal(size=N),260)*.3*(room+book);amb[:,0]+=rt;amb[:,1]+=np.roll(rt,500)
for t in np.arange(0,N/sr,.09):
    if np.interp(t,T,room+book)>.5 and rg.random()<.2:add(fx,bp(nz(.02),1800,7000)*np.exp(-tt(.02)*220),t+rg.random()*.08,.035+.06*rg.random()**3,rg.uniform(-.5,.5))
# open air: wind; crickets before dawn
w=bp(rg.normal(size=N),180,800)*(.5+.5*np.sin(T*.29)**2);o=(pre+dawn+day)*.8;amb[:,0]+=w*o;amb[:,1]+=np.roll(w,900)*o
cr=np.sin(2*np.pi*5200*T)*(np.sin(2*np.pi*42*T)>0)*np.clip(np.sin(2*np.pi*2.3*T)*3-1,0,1);cr=lp(cr,9000)*pre*.03;amb[:,0]+=cr;amb[:,1]+=np.roll(cr,300)
# birds: a few at dawn, a whole chorus when he stops to listen
def bird(f0,d=.16,k=0):t=tt(d);return np.sin(2*np.pi*np.cumsum(f0+[900,-700,400][k%3]*np.sin(2*np.pi*(9+k*3)*t)+1200*t*(1 if k%2 else -1))/sr)*np.sin(np.pi*t/d)
song=env(S[4],S[6]+1.5,.6)
for t in np.arange(S[3],S[14],.12):
    d=np.interp(t,T,dawn);c=np.interp(t,T,song)
    if d>.4 and rg.random()<.08+.55*c:
        f0=2200+rg.random()*2400;k=rg.integers(0,6)
        for j in range(rg.integers(1,5)):add(fx,bird(f0,.12+rg.random()*.1,k),t+j*.15,.03+.04*c,rg.uniform(-.9,.9))
# frost chimes on the hilltop
for t in np.arange(S[13],S[14],.18):
    if rg.random()<.5:f=F(rg.choice([86,88,90,93,95,98]));d=tt(1.2);add(fx,np.sin(2*np.pi*f*d)*np.exp(-d*5),t,.025,rg.uniform(-.8,.8))
# footsteps: walking, running, carrying
def step(d=.09):return lp(nz(d),900)*np.exp(-tt(d)*45)
for a,b,dt,g in((S[3]+.2,S[4]-.3,.4,.2),(S[9]+.1,S[10]-.1,.25,.28),(S[14]+.1,S[15]-.2,.38,.2)):
    for t in np.arange(a,b,dt):add(fx,step(),t,g,rg.uniform(-.3,.3))
# breath while he runs
for t in np.arange(S[9]+.2,S[10]-.3,.5):d=.35;add(fx,bp(nz(d),400,2500)*np.sin(np.pi*tt(d)/d)**2,t,.05,0)
# a kneel: cloth on earth
for t in(S[7]+.1,P(12,3)+.05):add(fx,bp(nz(.4),200,2000)*np.exp(-tt(.4)*8),t,.25,0)
# roses falling: soft thuds and a rustle
def thud():d=.12;return lp(nz(d),500)*np.exp(-tt(d)*50)
for k in range(30):
    add(fx,thud(),SPILL+.45+rg.random()*.6,.18,rg.uniform(-.6,.6))
    add(fx,thud(),HOOK+(.45+rg.random()*.6)/.32,.10,rg.uniform(-.6,.6))
add(fx,bp(nz(1.4),1500,7000)*np.exp(-tt(1.4)*3),SPILL,.1,0)
# shimmer: a rising glissando of bright partials at each reveal
def shimmer(d=3.0,base=72):
    t=tt(d);s=np.zeros(len(t))
    for k,m in enumerate([0,4,7,11,12,16,19,24]):
        t0=k*.12;i=int(t0*sr);q=t[:len(t)-i];s[i:]+=np.sin(2*np.pi*F(base+m)*q)*np.exp(-q*1.6)
    return s/np.abs(s).max()
add(hit,shimmer(),HOOK+.2,.12);add(hit,shimmer(4,74),S[6]+.1,.12);add(hit,shimmer(3,72),S[10]+.2,.1);add(hit,shimmer(4,76),P(12,1)-.2,.14)
def boom(d=3,f=40):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.2*np.exp(-t*18)))/sr)*np.exp(-t*2)+.35*lp(nz(d),180)*np.exp(-t*4)
add(hit,boom(),P(0,5,'e')+.15,.6);add(hit,boom(3.5,36),P(12,1)-.1,.55)
# bells of the city when he carries the roses, and the bishop's house
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
for k in range(3):add(fx,bell(F(57),6),S[14]+.5+k*1.1,.06,.5)
add(fx,bell(F(52),8),S[19]+.3,.08,-.2)
# the book: a page turns
add(fx,bp(nz(.5),800,6000)*np.sin(np.pi*tt(.5)/.5)**2,S[18]+.3,.18,.2)
# the basilica: pilgrims murmuring under a big room
mm=np.zeros(N)
for k in range(14):
    d=1.5+rg.random()*2;f=bp(nz(d),250,1400)*(.5+.5*np.sin(2*np.pi*(3+rg.random()*3)*tt(d)))*np.sin(np.pi*tt(d)/d)
    i=int((S[19]+rg.random()*(S[21]-S[19]))*sr);n=min(len(f),N-i);mm[i:i+n]+=f[:n]
mm=verb(mm,2.6,.6)*.1;amb[:,0]+=mm;amb[:,1]+=np.roll(mm,1500)
# ===== music: D major / B minor
holy=env(S[6],S[8],.8)+env(S[10],S[13],.8)+env(S[16],S[21]+1,1.2)
def pad(ms,g):
    for m in ms:
        f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.1*T+m)))/sr;s=np.zeros(N)
        for k in range(1,8):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
        s=lp(s,800)*g;mu[:,0]+=s;mu[:,1]+=np.roll(s,240)
pad((38,45),.2*(1-.6*env(S[8],S[10],.5)))
pad((47,54),.14*env(S[8],S[10],.6))
pad((50,57,62),.1*holy)
# plucked strings (Karplus-Strong), a gentle walking pattern
def pluck(m,d=1.6,b=.996):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);o=np.zeros(int(d*sr))
    for i in range(len(o)):o[i]=buf[i%n];buf[i%n]=b*.5*(buf[i%n]+buf[(i+1)%n])
    return lp(o,3500)*np.exp(-tt(d)*1.2)
cache={}
def pk(m):
    if m not in cache:cache[m]=pluck(m)
    return cache[m]
prog=[(50,[62,66,69,74]),(55,[62,67,71,74]),(47,[62,66,71,74]),(57,[61,64,69,73])]
def strum(a,b,beat=.42,g=.1,minor=False):
    t=a;k=0
    while t<b-.3:
        r,ch=prog[(k//8)%4] if not minor else [(47,[62,66,71,74]),(43,[62,67,71,74]),(45,[61,64,69,73]),(42,[61,66,69,73])][(k//8)%4]
        if k%8==0:add(mu,pk(r-12),t,g*1.2,0)
        n=ch[[0,1,2,3,2,1,2,1][k%8]];add(mu,pk(n),t,g*.8,rg.uniform(-.5,.5));t+=beat;k+=1
strum(S[3]+.1,S[6],.42,.09)
strum(S[8],S[10],.36,.08,True)
strum(S[14],S[15]+.5,.4,.09)
strum(S[19]+.4,S[21]+.5,.5,.07)
# a wordless choir
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,500+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,250,400)*.5
    return o*np.clip(x/.25,0,1)*np.clip((d-x)/.4,0,1)
def chord(t,ms,d,g):
    for m in ms:
        for dt in(-.06,.05):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
chord(P(0,5,'e')+.1,(50,57,62,66),2.2,.03)
chord(S[6]+.1,(50,57,62,66,69),5.5,.035)
chord(S[10]+.2,(55,62,67,71),3.8,.03);chord(S[11]+.3,(50,57,62,66),5.5,.03)
chord(S[13]+.2,(52,59,64,68),5.5,.025)
chord(P(12,1)-.2,(50,57,62,66,69,74),6.5,.04)
chord(S[20]+.2,(47,54,62,66),4.0,.03);chord(P(16,0)-.1,(50,57,62,66,69),6.5,.04)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.6*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6+hit*.7)*.55
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
