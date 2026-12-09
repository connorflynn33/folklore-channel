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
rev=pt(3,1)+1.05;seen=[pt(4,j) for j in range(3)];wipe=pt(7,2);out=pt(8,0,'e')-.35
quiet=1-.93*env(rev-.9,rev,.5)  # the world goes silent just before the sleeve drops
quiet2=1-.95*env(wipe-.25,out+1,.3)
# rain, wind, low drone
bed(bp(nz,2500,9000)*.10*env(0,37.6,.6)*quiet,1,.011);bed(bp(n2,250,700)*(.5+.5*np.sin(T*.7)**2)*.35*env(0,52,1)*quiet*quiet2,1,.02)
dr=sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.11*T+f))*g for f,g,a in((41,1,2),(61.7,.5,3),(82.6,.35,4),(87.2,.28,5)))
bed(dr*(.35+.4*T/T[-1])*quiet*quiet2,.5,.004)
hi=sum(np.sin(2*np.pi*f*T+6*np.sin(2*np.pi*.17*T+i)) for i,f in enumerate((1318,1397,1864)))
bed(hi*(.02*env(14,rev-.8,4)+.03*env(40,wipe-.2,6)),1,.007)
# sparse koto, in-scale (D Eb G A Bb), slightly detuned
def pluck(m,d=3.4):
    f=440*2**((m-69)/12)*1.004;k=int(sr/f);n=int(d*sr);o=np.zeros(n);o[:k]=lp(rg.uniform(-1,1,k),min(4200,f*10));g=.5**(1/(f*.8))
    for i in range(k,n,k):
        s=o[i-k:i];p=np.concatenate([[o[i-k-1] if i>k else 0],s[:-1]]);m2=min(k,n-i);o[i:i+m2]=(g*(.6*s+.4*p))[:m2]
    return o*np.minimum(1,(d-np.arange(n)/sr)/.4)
for t,m in((.15,50),(.55,51),(3.9,62),(6.5,57),(7.0,58),(9.4,50),(11.6,63),(12.7,62),(14.9,55),(17.5,51),(19.0,50),(19.6,51),(37.7,50),(40.5,51),(43.9,62),(44.3,63),(52.6,50)):add(fx,pluck(m),t,.55,rg.uniform(-.5,.5))
# breathy flute
def flute(m,d,bend=-.6):
    t=np.arange(int(d*sr))/sr;f=440*2**((m-69+bend*np.clip((t-d*.55)/(d*.45),0,1)+.25*np.sin(2*np.pi*4.6*t)*np.clip(t-.6,0,1))/12);p=2*np.pi*np.cumsum(f)/sr;e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.7)
    return (np.sin(p)+.25*np.sin(2*p)+.5*bp(rg.normal(size=len(t)),900,3200)*.6)*e
add(fx,flute(74,2.6),6.0,.1,-.4);add(fx,flute(75,2.4,-1),13.0,.1,.4);add(fx,flute(70,2.2,-1),40.2,.08,.3)
# sobbing: breathy falling moans through vowel formants
def sob(d,f0):
    t=np.arange(int(d*sr))/sr;f=f0*(1.12-.3*t/d)*(1+.03*np.sin(2*np.pi*7*t));p=np.cumsum(f)/sr;b=2*(p%1)-1+.7*rg.normal(size=len(t));s=bp(b,480,760)+.6*bp(b,950,1250)+.18*bp(b,2600,3100)
    return s*np.sin(np.pi*np.clip(t/d,0,1))**.7*(.65+.35*np.sin(2*np.pi*6.5*t))
for t0 in(.2,1.6,3.3,8.6,10.2,12.95,14.0,15.1,16.6,18.2):
    for k in range(3):add(fx,sob(.34+.12*rg.random(),rg.uniform(330,400)),t0+k*.36,.13*(1-.25*k),.25)
# wooden sandals walking, then running
def clack(f=900):t=np.arange(int(.09*sr))/sr;return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.62*t)+.5*rg.normal(size=len(t)))*np.exp(-t*70)
t0=7.0
while t0<11.6:add(fx,clack(rg.uniform(780,950)),t0,.2,-.3);t0+=np.pi/4.6
t0=28.95
while t0<37.3:add(fx,clack(rg.uniform(700,900)),t0,.26,-.1);t0+=np.pi/15
def beat():
    t=np.arange(int(.32*sr))/sr;return np.sin(2*np.pi*(46*t+1.1*(1-np.exp(-t*30))))*np.exp(-t*13)*np.minimum(1,t/.004)
t0=15.5
while t0<rev-1:add(fx,beat(),t0,.5);add(fx,beat(),t0+.24,.35);t0+=1.05
t0=28.9
while t0<37.4:add(fx,beat(),t0,.8);add(fx,beat(),t0+.17,.5);t0+=.5
t0=40.8
while t0<wipe-.3:add(fx,beat(),t0,.6);add(fx,beat(),t0+.22,.4);t0+=.95-.25*(t0-40.8)/8
for k in range(11):   # panicked breath
    n=int(.34*sr);t=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),700 if k%2 else 1200,2600)*np.sin(np.pi*t/.34)**2,29.1+k*.5 if k<8 else 37.8+(k-8)*.9,.16,-.2)
# reverse swell into each reveal, then the strike
def swell(d):t=np.arange(int(d*sr))/sr;return (bp(rg.normal(size=len(t)),300,5000)*.5+sum(np.sin(2*np.pi*f*t) for f in(311,329,466))*.2)*(t/d)**4
def strike(d=3.2,g=1):
    t=np.arange(int(d*sr))/sr;s=np.sin(2*np.pi*(34*t+2.4*(1-np.exp(-t*14))))*np.exp(-t*1.9)*2.2
    for i,f in enumerate((587,622,659,880,932,988,1245,1319)):s+=.2*(2*((f*(1+.012*np.exp(-t*3))*t+rg.random())%1)-1)*np.exp(-t*(1.5+.15*i))*(.7+.3*np.sin(2*np.pi*(11+i)*t))
    return lp(s+.6*rg.normal(size=len(t))*np.exp(-t*28),5200)*np.minimum(1,t/.003)
add(hit,swell(1.0),rev-.95,.35);add(hit,strike(),rev+.12,1)
for j,s in enumerate(seen):
    t=np.arange(int(1.4*sr))/sr;add(hit,(np.sin(2*np.pi*(38*t+1.6*(1-np.exp(-t*18))))*1.8+.12*sum(np.sin(2*np.pi*f*t) for f in(932+j*55,988+j*55)))*np.exp(-t*3.2),s-.02,.75+.12*j)
n=int(1.3*sr);t=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),400,1500)*np.sin(np.pi*t/1.3)**2,wipe-.55,.22)  # palm over skin
add(hit,swell(.8),wipe-.1,.2);add(hit,strike(2.6),pt(7,2,'e')-.15,.8)
n=int(.5*sr);t=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),200,1800)*np.exp(-t*9)*np.minimum(1,t/.02),out,.6)   # breath on the flame
t1=out+1.2
for k in range(2):add(fx,sob(.4,350),t1+k*.42,.2)
def verb(x,d,w):
    n=int(d*sr);t=np.arange(n)/sr;o=np.zeros_like(x)
    for c in(0,1):ir=lp(rg.normal(size=n),3600)*np.exp(-t*5/d);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+w*o
v,_=sf.read('vo_bm_lewis.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=sosfilt(butter(2,60,'high',fs=sr,output='sos'),v);v=v+.35*lp(v,180);v/=np.abs(v).max();v=np.tanh(1.9*v)/np.tanh(1.9)
V=verb(np.stack([v,v],1),1.1,.06);fx=verb(fx,2.4,.4);hit=verb(hit,3,.3)
e=lp(np.abs(v),4);e=np.clip(e/np.percentile(e,80),0,1);dk=(1-.45*e)[:,None]
rms=lambda x:np.sqrt((x**2).mean())
mix=V*.72+amb*dk*(.04/rms(amb))+fx*dk*(.052/rms(fx))+hit*(1-.35*e)[:,None]*(.62/np.abs(hit).max())
end=out+2.28;mix*=np.clip((end+.1-T)/.06,0,1)[:,None]   # hard cut with the picture
mix=np.tanh(mix*1.1);sf.write('mix.wav',mix/np.abs(mix).max()*.9,sr);print(rms(V*.72),rev,wipe,out)
