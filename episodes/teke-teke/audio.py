import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo_bm_lewis.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(3)
pt=lambda i,j,k='s':J['lines'][i]['parts'][j][k]
amb=np.zeros((N,2));hit=np.zeros((N,2));fx=np.zeros((N,2))
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
def add(b,s,t,g=1,p=0):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    n=min(len(s),N-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*np.cos((p+1)*np.pi/4);b[i:i+n,1]+=s[:n]*g*np.sin((p+1)*np.pi/4)
env=lambda a,b,f=.5:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
def bed(s,g,w=0):amb[:,0]+=s*g;amb[:,1]+=np.roll(s,int(w*sr))*g
nz=rg.normal(size=N);n2=rg.normal(size=N)
C=json.load(open('cues.json'));STOP,RISE,FACE,LAND=C['STOP'],C['RISE']+.4,C['face'],C['land']
quiet=1-.94*env(STOP+.1,RISE-.02,.35);q0=1-.9*env(pt(5,2)+.9,pt(6,0)+.2,.4);tail=1-.97*env(pt(16,2,'e')+.15,T[-1]+1,.3)
Q=quiet*q0*tail
out_=(1-env(76.6,91.75,.15)*.75)
bed(bp(n2,250,800)*(.45+.55*np.sin(T*.6)**2)*.5*Q*out_,1,.02);bed(bp(nz,1800,5200)*(.5+.5*np.sin(T*.37+1)**2)*.05*Q*out_,1,.011)
dr=sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.09*T+f))*g for f,g,a in((38.9,1,2),(58.3,.5,3),(77.8,.35,4),(82.4,.3,5)))
bed(dr*(.3+.35*T/T[-1])*Q,.55,.004)
hi=sum(np.sin(2*np.pi*f*T+6*np.sin(2*np.pi*.15*T+i)) for i,f in enumerate((1245,1319,1760)))
bed(hi*(.026*env(33,38.6,4)+.016*env(52,62,4)+.022*env(98,104.5,4)),1,.007)
def pluck(m,d=3.6):
    f=440*2**((m-69)/12)*1.004;k=int(sr/f);n=int(d*sr);o=np.zeros(n);o[:k]=lp(rg.uniform(-1,1,k),min(3600,f*9));g=.5**(1/(f*.8))
    for i in range(k,n,k):
        s=o[i-k:i];p=np.concatenate([[o[i-k-1] if i>k else 0],s[:-1]]);m2=min(k,n-i);o[i:i+m2]=(g*(.6*s+.4*p))[:m2]
    return o*np.minimum(1,(d-np.arange(n)/sr)/.4)
for t,m in((.1,49),(7.4,50),(8.1,56),(10.5,61),(13.5,57),(14.2,49),(16.3,50),(19.0,62),(21.5,61),(24.6,69),(25.0,68),(26.0,64),(28.3,61),(32.5,50),(34.7,62),(36.6,63),(46.3,57),(48.2,61),(50.2,56),(54,50),(56.6,49),(58.5,57),(60.6,56),(62.2,49),(86.5,50),(91.9,61),(93.4,64),(94.9,57),(97.0,50),(98.2,49),(101.2,50),(102.9,56)):add(fx,pluck(m),t,.5,rg.uniform(-.5,.5))
def tone(fs,d,dc):t=np.arange(int(d*sr))/sr;return sum(np.sin(2*np.pi*f*t)/(i+1) for i,f in enumerate(fs))*np.exp(-t*dc)
# crossing bell, distant
def bell(a,b,g,per=.555):
    t=a
    while t<b:add(fx,tone([698,1047,1720],.5,9),t,g,.45);t+=per
bell(0,8,.085);bell(38.6,46.1,.04);bell(69.6,72.6,.16,.37);bell(98,104.2,.085)
# THE sound: bone on sleepers
def tek(f,g=1):
    t=np.arange(int(.11*sr))/sr;s=(np.sin(2*np.pi*f*t)+.7*np.sin(2*np.pi*f*1.71*t)+.35*np.sin(2*np.pi*f*2.9*t))*np.exp(-t*75)+1.1*bp(rg.normal(size=len(t)),900,5200)*np.exp(-t*120)+.7*np.sin(2*np.pi*120*t)*np.exp(-t*45);return s*g
def run(ts,g0,g1,p0=0,p1=0,lpf=None):
    for i,t in enumerate(ts):
        u=i/max(1,len(ts)-1);s=tek((640 if i%2 else 500)*(1+rg.normal()*.02));s=lp(s,lpf) if lpf else s;add(fx,s,t,g0+(g1-g0)*u,p0+(p1-p0)*u)
run(C['T1'],.35,1.0);run(C['T2'],.9,1.2,-.5,.5)
run(list(np.arange(63.1,65.4,.232)),.22,.3);run(list(np.arange(65.5,67.6,.232)),.25,.3)
run(list(np.arange(69.9,76.4,.135)),.22,.75,-.6,-.2)
run(C['T5'],.6,.95,-.9,-.35,2600);run(C['T3'][:4],.7,1.0,-.3,.3);run(C['T3'][4:12],1.0,1.6,-.2,.2)
def crunch(t,g=.3,p=0):n=int(.17*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),700,4200)*(np.exp(-q*24)+.5*np.exp(-((q-.09)/.02)**2)),t,g,p)
for a,b,d,g in((8.1,14.0,np.pi/5,.3),(14.2,17.1,np.pi/5,.26),(28.5,30.0,np.pi/4,.26),(69.5,76.5,np.pi/14,.32),(46.2,50.1,np.pi/4,.15)):
    t=a
    while t<b:crunch(t,g,.15);t+=d
# trains
def train(a,d,g,p0,p1):
    n=int(d*sr);q=np.arange(n)/sr;e=np.sin(np.pi*q/d)**1.5;s=(lp(rg.normal(size=n),420)*1.5+.35*bp(rg.normal(size=n),900,3500))*e*(.7+.3*np.sign(np.sin(2*np.pi*4.6*q)));k=8
    for i in range(k):add(fx,s[i*n//k:(i+1)*n//k],a+i*d/k,g,p0+(p1-p0)*i/(k-1))
train(7.9,3.6,.4,0,.8)
K=pt(8,1);n=int(1.5*sr);q=np.arange(n)/sr;add(fx,sum(np.sin(2*np.pi*f*q*(1-.015*q)) for f in(370,440,554,622))*np.minimum(1,q/.05)*np.minimum(1,(1.5-q)/.3),K-1.7,.14,.4)
train(K-1.4,4.0,1.5,.7,-.8)
def beat():
    t=np.arange(int(.32*sr))/sr;return np.sin(2*np.pi*(45*t+1.1*(1-np.exp(-t*30))))*np.exp(-t*13)*np.minimum(1,t/.004)
def hearts(a,b,per,g):
    t=a
    while t<b:add(fx,beat(),t,g);add(fx,beat(),t+.22,g*.65);t+=per
hearts(33.2,37.6,.95,.6);hearts(63.2,69.3,.8,.5);hearts(69.5,76.5,.48,.8);hearts(77,STOP+.2,.75,.8);hearts(STOP+.4,RISE-.7,1.15,.75)
for k in range(9):
    n=int(.36*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),700 if k%2 else 1200,2600)*np.sin(np.pi*q/.36)**2,69.8+k*.7 if k<8 else 77,.15,.35)
for k,t in enumerate((77.0,77.6,78.3,79.0,84.2,86.0,88.0)):n=int(.5*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),600 if k%2 else 1100,2400)*np.sin(np.pi*q/.5)**2,t,.14,.45)
add(fx,tek(260,1)+0,pt(12,1)+.22,1.1,.5);add(fx,tone([1900,2850],.2,30),pt(12,1)+.26,.25,.5)
# flickering window, a dead voice calling
for t in(19.02,19.32,19.62):n=int(.1*sr);q=np.arange(n)/sr;add(fx,np.sign(np.sin(2*np.pi*120*q))*np.exp(-q*20),t,.14,.2)
def cry(d,f0):
    t=np.arange(int(d*sr))/sr;f=f0*(1.1-.25*(t/d)**2)*(1+.025*np.sin(2*np.pi*5.5*t));p=np.cumsum(f)/sr;b=2*(p%1)-1+.8*rg.normal(size=len(t));return (bp(b,500,800)+.6*bp(b,1000,1350)+.15*bp(b,2600,3100))*np.sin(np.pi*t/d)**.8
add(fx,cry(1.3,420),59.95,.2,.3);add(fx,cry(1.5,380),61.9,.13,.4)
n=int(1.6*sr);q=np.arange(n)/sr
for a,f in((34.95,180),(36.85,150)):add(fx,bp(rg.normal(size=n),300,900)*np.sin(np.pi*np.minimum(1,q/1.2))**2*(np.sin(2*np.pi*31*q)>.2),a,.16)  # skin, stretching
def swell(d):t=np.arange(int(d*sr))/sr;return (bp(rg.normal(size=len(t)),300,5000)*.5+sum(np.sin(2*np.pi*f*t) for f in(311,329,466))*.2)*(t/d)**4
def strike(d=3.2):
    t=np.arange(int(d*sr))/sr;s=np.sin(2*np.pi*(34*t+2.4*(1-np.exp(-t*14))))*np.exp(-t*1.9)*2.2
    for i,f in enumerate((554,587,659,880,932,988,1245,1319)):s+=.2*(2*((f*(1+.012*np.exp(-t*3))*t+rg.random())%1)-1)*np.exp(-t*(1.5+.15*i))*(.7+.3*np.sin(2*np.pi*(11+i)*t))
    return lp(s+.6*rg.normal(size=len(t))*np.exp(-t*28),5200)*np.minimum(1,t/.003)
def thud(t0,g):t=np.arange(int(1.4*sr))/sr;add(hit,(np.sin(2*np.pi*(38*t+1.6*(1-np.exp(-t*18))))*1.8+.1*sum(np.sin(2*np.pi*f*t) for f in(932,988)))*np.exp(-t*3.2),t0,g)
thud(pt(5,1)-.02,.4);thud(pt(5,2)-.02,.6);add(hit,swell(1.2),LAND-1.2,.25);add(hit,strike(2.2),LAND,.7);thud(pt(7,0),.5);thud(pt(7,1),.85)
add(hit,strike(2.35),RISE,1.0);thud(pt(15,1),.5);add(hit,swell(1.2),FACE-1.2,.4);add(hit,strike(.6),FACE,1.25)
def verb(x,d,w):
    n=int(d*sr);t=np.arange(n)/sr;o=np.zeros_like(x)
    for c in(0,1):ir=lp(rg.normal(size=n),3600)*np.exp(-t*5/d);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+w*o
v,_=sf.read('vo_bm_lewis.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=sosfilt(butter(2,60,'high',fs=sr,output='sos'),v);v=v+.35*lp(v,180);v/=np.abs(v).max();v=np.tanh(1.9*v)/np.tanh(1.9)
V=verb(np.stack([v,v],1),1.1,.06);fx=verb(fx,2.4,.4);hit=verb(hit,3,.3)
e=lp(np.abs(v),4);e=np.clip(e/np.percentile(e,80),0,1);dk=(1-.45*e)[:,None]
rms=lambda x:np.sqrt((x**2).mean())
mix=V*.72+amb*dk*(.04/rms(amb))+fx*dk*(.06/rms(fx))+hit*(1-.35*e)[:,None]*(.62/np.abs(hit).max())
mix*=np.clip((C['RISE']+1.28-T)/.02,0,1)[:,None]+np.clip((T-91.7)/.05,0,1)[:,None]
mix*=np.clip((FACE+.43-T)/.02,0,1)[:,None]
mix=np.tanh(mix*1.1);sf.write('mix.wav',mix/np.abs(mix).max()*.9,sr);print(rms(V*.72),STOP,RISE,FACE)
