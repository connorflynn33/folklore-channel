import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound: hall tone, candles, wind and birds in the hills, cave drips, whispers,
# two breaking glasses, quill scratches, bells, and a wordless chant written for this episode.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(23)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];XP1,XP2=C['knocks']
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
def saw(f,d):t=tt(d);return 2*((f*t)%1)-1
def verb(x,d=1.6,mix=.3):
    ir=rg.normal(size=int(d*sr))*np.exp(-tt(d)*4/d);ir=lp(ir,5000);y=np.convolve(x,ir)[:len(x)];return x+mix*y/np.abs(ir).sum()*40
# where we are
ref=env(-1,S[2],.15)+env(S[8],S[15],.15)
hill=env(S[2],S[3],.2)+env(S[4],S[8],.2);dusk=env(S[15],S[16],.3);cave=env(S[3],S[4],.2);desk=env(S[16],S[18],.2);medal=env(S[18],S[19]+1,.3)
plot=env(S[9],S[10],.2);END=P(18,1,'e')+2.2
# room tone of the hall, candles
rt=lp(rg.normal(size=N),300)*.35*ref;amb[:,0]+=rt;amb[:,1]+=np.roll(rt,500)
for t in np.arange(0,N/sr,.09):
    if np.interp(t,T,ref+desk)>.5 and rg.random()<.25:add(fx,bp(nz(.02),1800,7000)*np.exp(-tt(.02)*220),t+rg.random()*.08,.04+.08*rg.random()**3,rg.uniform(-.5,.5))
# hills: breeze and birds; dusk: crickets
w=bp(rg.normal(size=N),200,900)*(.5+.5*np.sin(T*.37)**2);amb[:,0]+=w*(hill+dusk)*.7;amb[:,1]+=np.roll(w,800)*(hill+dusk)*.7
def bird(f0,d=.18):t=tt(d);return np.sin(2*np.pi*np.cumsum(f0+900*np.sin(2*np.pi*11*t)+1500*t)/sr)*np.sin(np.pi*t/d)
for t in np.arange(S[2],S[8],.23):
    if np.interp(t,T,hill)>.5 and rg.random()<.35:
        f0=2400+rg.random()*1600
        for k in range(rg.integers(1,4)):add(fx,bird(f0),t+k*.2,.035,rg.uniform(-.8,.8))
cr=np.sin(2*np.pi*4600*T)*(np.sin(2*np.pi*38*T)>0)*np.clip(np.sin(2*np.pi*1.8*T)*3-1,0,1);cr=lp(cr,8000)*dusk*.035;amb[:,0]+=cr;amb[:,1]+=np.roll(cr,400)
# cave: drips in an echoing space
cv=np.zeros(N)
for t in np.arange(S[3],S[4],.55):
    if rg.random()<.7:
        d=tt(.25);s=np.sin(2*np.pi*(1300+500*rg.random())*(1+2*np.exp(-d*60))*d)*np.exp(-d*30);i=int((t+rg.random()*.3)*sr);cv[i:i+len(s)]+=s[:max(0,min(len(s),N-i))]
cv=verb(cv,2.2,.6)*.12;amb[:,0]+=cv+lp(rg.normal(size=N),200)*cave*.25;amb[:,1]+=np.roll(cv,1200)+lp(rg.normal(size=N),200)*cave*.25
# whispers of the plot
for k in range(9):
    d=.5+rg.random()*.7;t=tt(d);s=bp(nz(d),500,4000)*np.sin(np.pi*t/d)**2*(.5+.5*np.sin(2*np.pi*(4+rg.random()*4)*t));add(fx,s,S[9]+.2+k*.42,.1,rg.uniform(-1,1))
# a drop of poison
def plip(f=900):t=tt(.3);return np.sin(2*np.pi*f*(1+1.5*np.exp(-t*40))*t)*np.exp(-t*25)
for k in range(3):add(fx,plip(),P(8,1)+.55+k,.25,.2)
# footsteps of the cup bearer
for k in range(9):add(fx,lp(nz(.09),1200)*np.exp(-tt(.09)*40),P(9,1)+k*.4,.25,.1)
# glass shattering: many bright shards plus a crack
def glass(d=2.5,slow=1):
    t=tt(d);s=np.zeros(len(t))
    for k in range(90):
        f=(2500+rg.random()*7000)/slow;t0=rg.exponential(.06)*slow*3;i=int(t0*sr)
        if i>=len(t):continue
        q=t[:len(t)-i];s[i:]+=np.sin(2*np.pi*f*q)*np.exp(-q*(25+rg.random()*40)/slow)*(.3+rg.random())
    s+=hpf(nz(d),1500)*np.exp(-t*12/slow)*1.6+bp(nz(d),400,3000)*np.exp(-t*60)*2
    return s/np.abs(s).max()
add(hit,glass(),XP1-.01,.8);add(hit,verb(glass(4,1.8),2.5,.5)/2,XP2-.01,1.0)
def boom(d=2.5,f=42):t=tt(d);return (np.sin(2*np.pi*np.cumsum(f*(1+1.5*np.exp(-t*20)))/sr)*np.exp(-t*2.2)+.4*lp(nz(d),200)*np.exp(-t*4))
add(hit,boom(3),XP1,.8);add(hit,boom(3.5,36),XP2,1.0);add(hit,boom(2.5,40),P(1,1,'e')+.18,.7)
# a rising breath into the blessing
d=XP2-P(10,0)+.2;t=tt(d);add(fx,bp(nz(d),300,3000)*(t/d)**3,P(10,0),.35,0)
# monastery bell at "prayer at its hours", and at dusk
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
add(fx,bell(F(55)),P(7,1)-.05,.16,-.3);add(fx,bell(F(50),8),S[15]+.4,.12,.4);add(fx,bell(F(50),8),S[15]+2.8,.09,.4)
# work: a mallet; silence: nothing
add(fx,lp(nz(.15),900)*np.exp(-tt(.15)*30),P(7,2)+.02,.5,.2)
# quill on parchment
for t in np.arange(S[16]+.3,S[18]-.3,.26):
    if rg.random()<.75:d=.12+rg.random()*.1;add(fx,bp(nz(d),2500,8000)*np.sin(np.pi*tt(d)/d),t,.06,.2)
# medal shimmer
for k in range(10):add(fx,np.sin(2*np.pi*F(84+[0,3,7,10,12][k%5])*tt(2))*np.exp(-tt(2)*2.5),S[18]+.1+k*.18,.04,rg.uniform(-.7,.7))
add(fx,bell(F(62),7),P(18,0)-.5,.1,0)
# ===== music
# a low organ pad under the whole story, darker in the hook and the plot, warmer at the end
dark=env(0,S[2],.6)+env(S[9],S[13],.6);warm=env(S[2],S[9],1)+env(S[13],S[19],1.5)
def pad(ms,g):
    for m in ms:
        f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.1*T+m)))/sr;s=np.zeros(N)
        for k in range(1,8):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
        s=lp(s,700)*g;mu[:,0]+=s;mu[:,1]+=np.roll(s,240)
pad((38,45),.25*(dark*.9+warm*.5)*(1-.85*env(XP2,XP2+2.2,.3)))
pad((51,),.12*dark);pad((50,57),.12*warm*env(S[13],S[19],2))
# tension: two close notes beating in the plot
for m in(63,64):s=lp(saw(F(m),N/sr),1100)*.03*(plot+env(S[10],S[12],.5));mu[:,0]+=s;mu[:,1]+=s
# a wordless chant in D dorian, sung by a soft synthetic choir
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,600+v,900+v)*1.0+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,250,400)*.5
    return o*np.clip(x/.08,0,1)*np.clip((d-x)/.12,0,1)
def chant(t0,notes,g,beat=.55):
    t=t0
    for m,n in notes:
        for dt in(-.05,.04):add(mu,voice(m+dt,n*beat+.05),t,g/2,-.3 if dt<0 else .3)
        add(mu,voice(m-12,n*beat+.05,-150),t,g*.4,0);t+=n*beat
    return t
A=[(62,2),(64,1),(65,1),(67,2),(65,1),(64,1),(62,3),(60,1),(62,4)]
B=[(69,2),(67,1),(65,1),(67,2),(69,1),(67,1),(65,2),(64,2),(62,4)]
chant(S[3]+.1,A,.035,.52)
chant(S[11]+.2,[(62,2),(65,2),(67,3),(69,3)],.03,.6)
t=chant(S[13]+1.0,[(62,3),(60,1),(62,4)],.03,.6)
chant(S[15]+.2,B,.03,.6)
t=chant(S[18]+.2,A[:6],.04,.6);add(mu,sum(voice(m,4.5) for m in(50,57,62,65,69))*.5,t,.035)
# heartbeat under the plot and the carrying of the cup
def beat(f0=55):t=tt(.5);return np.sin(2*np.pi*np.cumsum(f0*(1+np.exp(-t*30)))/sr)*np.exp(-t*9)
t=S[9]+.3
while t<XP2-.3:add(mu,beat(),t,.45);add(mu,beat(48),t+.24,.28);t+=.95 if t<S[11] else .7
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.6*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6+hit*.7)*.55
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
