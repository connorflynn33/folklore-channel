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
C=json.load(open('cues.json'));SP,JUMP,GRAB,END,FACE=C['SP'],C['JUMP'],C['GRAB'],C['END'],C['face']
q1=1-.9*env(pt(10,1,'e')+.1,pt(11,0),.25);q2=1-.97*env(END+.45,T[-1]+1,.05);q3=1-.85*env(JUMP+.2,GRAB-.1,.3);Q=q1*q2*q3
hot=env(100.1,END+.45,.4)
wave=lp(nz,650)*(.35+.65*np.clip(np.sin(T*.95),0,1)**2)+.35*bp(n2,900,3800)*np.clip(np.sin(T*.95-.5),0,1)**3
near=.55+.45*env(0,8.7,1)-.25*env(78,94,1)
bed(wave*near*.75*(1-hot)*Q,1,.013)
wind=bp(n2,260,620)*(.4+.6*np.sin(T*.43)**2)+.5*bp(nz,600,1100)*(.5+.5*np.sin(T*.71+2))**3
bed(wind*.5*Q,1,.021)
dr=sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.07*T+f))*g for f,g,a in((36.7,1,2),(55,.55,3),(73.4,.4,4),(77.8,.28,5)))
bed(dr*(.28+.4*T/T[-1])*Q,.5,.004)
# cicadas of the dry summer
bed(bp(nz,4300,5600)*(.5+.5*np.sign(np.sin(2*np.pi*13*T)))*(.5+.5*np.sin(T*1.1)),.05*hot*(1-env(END+.4,200,.05)),.007)
# fiddle and drone pipes, low and sour (D minor)
def bow(m,d,g0=.4,vib=5.1):
    t=np.arange(int(d*sr))/sr;f=440*2**((m-69)/12);p=2*np.pi*f*t+.018*f/5*np.sin(2*np.pi*vib*t)*np.clip(t-.4,0,1);s=sum(np.sin(k*p)/k**1.1*(1 if k%3 else .5) for k in range(1,14))+.12*bp(rg.normal(size=len(t)),1200,5200)
    return lp(s,2900)*np.minimum(1,t/g0)*np.minimum(1,(d-t)/min(.8,d/2))
for t,m,d,g in((.2,62,3.2,.1),(3.2,65,1.4,.1),(4.5,64,3.4,.1),(9,57,3,.09),(11.8,58,3,.09),(14.6,56,2.4,.1),(22.4,62,2.2,.09),(24.5,65,1,.09),(25.4,69,2.6,.09),(28.2,68,2.2,.08),(30.6,64,2.8,.08),(59.8,50,4.2,.1),(64,51,4.6,.11),(94.4,62,2.6,.1),(96.9,61,3.4,.1),(100.5,62,2.2,.1),(102.8,56,2.8,.11)):add(fx,bow(m,d),t,g,rg.uniform(-.45,.45))
for t,d,g in((17.5,4.6,.16),(36.5,8.6,.1),(45.4,8.9,.14)):
    for m in(38,45,50.3):add(fx,bow(m,d,1.2,3),t,g,rg.uniform(-.6,.6))
def drum(f=52,d=1.1,dc=5):
    t=np.arange(int(d*sr))/sr;return np.sin(2*np.pi*(f*t+1.6*(1-np.exp(-t*25))))*np.exp(-t*dc)+.25*lp(rg.normal(size=len(t)),500)*np.exp(-t*30)
for t in(0,3.9,17.2,pt(2,1)-.02):add(fx,drum(),t,.8)
# its gait: wet, heavy, uneven
def hoof(g=1):
    n=int(.5*sr);t=np.arange(n)/sr;return g*(1.5*np.sin(2*np.pi*(58*t+.9*(1-np.exp(-t*40))))*np.exp(-t*15)+.5*lp(rg.normal(size=n),900)*np.exp(-t*26)+.22*bp(rg.normal(size=n),500,2400)*np.exp(-((t-.12)/.05)**2))
def walk(a,b,per,g0,g1,p0,p1):
    t=a;
    while t<b:
        u=(t-a)/(b-a);g=g0+(g1-g0)*u;p=p0+(p1-p0)*u;add(fx,hoof(),t,g,p);add(fx,hoof(.7),t+per*.31,g,p);t+=per
walk(33.4,36.4,1.35,.15,.3,0,0);walk(36.9,45,1.35,.45,.65,.5,.2);walk(45.4,54,1.5,.8,.85,.1,0);walk(59.5,66.3,1.3,.6,1.0,.6,.3);walk(67,69.6,1.2,1.05,1.2,.3,.2)
t0=78.6
while t0<JUMP+.5:
    g=.3+.75*min(1,(t0-78.6)/7)
    for k,o in enumerate((0,.11,.2,.36)):add(fx,hoof(.8+.2*(k%2)),t0+o,g,-.5+.3*min(1,(t0-78.6)/8))
    t0+=.56
# breathing: steam through a throat
def breath(d,lo=120,hi=700):
    n=int(d*sr);t=np.arange(n)/sr;return (bp(rg.normal(size=n),lo,hi)*(.6+.4*np.sin(2*np.pi*27*t))+.6*lp(rg.normal(size=n),180)*(np.sin(2*np.pi*33*t)>0))*np.sin(np.pi*t/d)**1.3
for t,d,g in((5.9,2.4,.5),(19.9,2.3,.9),(46,2.2,.6),(50,2.4,.7),(54.8,1.7,1.1),(57.2,2.2,1.2),(60.6,2,.5),(63.6,2,.6),(66,1.2,.9),(67.6,1.2,1.1),(95.3,2.5,.6),(98.5,2,.5)):add(fx,breath(d),t,g,.15)
def step(t,g,p=0):n=int(.15*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),400,2600)*np.exp(-q*32),t,g,p)
for a,b,d,g in((22.4,35.6,np.pi/4.4,.2),(59.4,69.2,np.pi/3.1,.2),(78,86.8,np.pi/14.5,.28)):
    t=a
    while t<b:step(t,g,-.1);t+=d
def beat():t=np.arange(int(.32*sr))/sr;return np.sin(2*np.pi*(46*t+1.1*(1-np.exp(-t*30))))*np.exp(-t*13)*np.minimum(1,t/.004)
def hearts(a,b,p0,p1,g):
    t=a
    while t<b:add(fx,beat(),t,g);add(fx,beat(),t+.21,g*.65);t+=p0+(p1-p0)*(t-a)/(b-a)
hearts(55,59,1,.9,.6);hearts(59.8,SP,.95,.55,.75);hearts(GRAB-1.2,GRAB,.5,.45,.8)
# wind-withered crops, falling cattle
n=int(3*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),2200,7500)*np.sin(np.pi*q/3)**2*(.4+.6*rg.random(n)),12.1,.14)
def low(d,f):t=np.arange(int(d*sr))/sr;p=np.cumsum(f*(1+.12*np.sin(np.pi*t/d)-.25*(t/d)**3))/sr;b=2*(p%1)-1;return (bp(b,180,420)+.5*bp(b,600,900))*np.sin(np.pi*t/d)**.7
add(fx,low(1.6,118),13.9,.4,.4);add(fx,low(1.1,104),15.5,.28,-.3)
for t in(15.1,15.45,15.8):add(fx,drum(64,.5,10),t,.6,.2)
# lake splash, then the scream
n=int(1.2*sr);q=np.arange(n)/sr;add(hit,bp(rg.normal(size=n),500,6500)*(np.exp(-q*7)*np.minimum(1,q/.01)),SP-.02,.32)
def scream(d=3.0,f0=520):
    t=np.arange(int(d*sr))/sr;o=0
    for m,w in((1,.9),(1.07,1.3),(.51,.7),(1.49,2.1)):
        f=f0*m*(1+.55*np.minimum(1,t/.35)-.45*(t/d)**2)*(1+.05*np.sin(2*np.pi*(9+w)*t)+.02*lp(rg.normal(size=len(t)),40)*20);p=np.cumsum(f)/sr;o=o+np.tanh(3*np.sin(2*np.pi*p))*(.6+.4*np.sign(np.sin(2*np.pi*(38+6*w)*t)))
    o=o+1.6*bp(rg.normal(size=len(t)),900,4200);return (bp(o,420,1500)+.7*bp(o,1900,3600))*np.minimum(1,t/.06)*np.minimum(1,(d-t)/1.1)
add(hit,scream(3.1),SP+.4,.42,.2)
n=int(2.4*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),3000,9000)*np.exp(-q*1.4)*np.minimum(1,q/.05),SP+.3,.16,.2)  # flesh hissing
def swell(d):t=np.arange(int(d*sr))/sr;return (bp(rg.normal(size=len(t)),300,5000)*.5+sum(np.sin(2*np.pi*f*t) for f in(294,311,466))*.2)*(t/d)**4
def strike(d=3.2):
    t=np.arange(int(d*sr))/sr;s=np.sin(2*np.pi*(33*t+2.4*(1-np.exp(-t*14))))*np.exp(-t*1.9)*2.2
    for i,f in enumerate((554,587,622,831,880,932,1175,1245)):s+=.18*(2*((f*(1+.012*np.exp(-t*3))*t+rg.random())%1)-1)*np.exp(-t*(1.5+.15*i))
    return lp(s+.6*rg.normal(size=len(t))*np.exp(-t*28),4800)*np.minimum(1,t/.003)
add(hit,swell(1.4),pt(2,1)-1.4,.2);add(hit,strike(2.6),pt(2,1)+.02,.5)
add(hit,strike(2.4),pt(7,2)-.15,.6);add(hit,swell(.8),54.0,.2);add(hit,strike(1.8),54.85,.6);add(hit,drum(40,1.6,3),pt(8,1),.8)
n=int(1.3*sr);q=np.arange(n)/sr;add(fx,bp(rg.normal(size=n),300,1600)*np.sin(np.pi*q/1.3)**2,JUMP+.3,.25);add(hit,drum(44,1.5,3.5),GRAB,1.0);add(fx,bp(rg.normal(size=int(.3*sr)),600,4000)*np.exp(-np.arange(int(.3*sr))/sr*18),GRAB,.6)
# running stream
bed(bp(n2,700,3200)*(.6+.4*np.sin(T*7.3)*np.sin(T*4.1)),.16*env(84.5,100,.8),.01)
for i,t in enumerate(C['hoof']):add(hit,hoof(),t,.45+.17*i,-.4+.2*i)
add(hit,breath(.8),FACE-.75,.5);add(hit,strike(.7),FACE,1.1);add(hit,scream(.7,640),FACE,.5)
def verb(x,d,w):
    n=int(d*sr);t=np.arange(n)/sr;o=np.zeros_like(x)
    for c in(0,1):ir=lp(rg.normal(size=n),3600)*np.exp(-t*5/d);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+w*o
v,_=sf.read('vo_bm_lewis.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=sosfilt(butter(2,60,'high',fs=sr,output='sos'),v);v=v+.35*lp(v,180);v/=np.abs(v).max();v=np.tanh(1.9*v)/np.tanh(1.9)
V=verb(np.stack([v,v],1),1.1,.06);fx=verb(fx,2.4,.4);hit=verb(hit,3,.3)
e=lp(np.abs(v),4);e=np.clip(e/np.percentile(e,80),0,1);dk=(1-.45*e)[:,None]
rms=lambda x:np.sqrt((x**2).mean())
mix=V*.72+amb*dk*(.04/rms(amb))+fx*dk*(.062/rms(fx))+hit*(1-.35*e)[:,None]*(.62/np.abs(hit).max())
mix*=np.clip((FACE+.55-T)/.02,0,1)[:,None]
mix=np.tanh(mix*1.1);sf.write('mix.wav',mix/np.abs(mix).max()*.9,sr);print('ok')
