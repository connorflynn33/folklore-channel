import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(21)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']];REV,JUMP,END,KILL,STEP,OUT,BONE,TITLE=[C[k] for k in('REV','JUMP','END','KILL','STEP','OUT','BONE','TITLE')]
Z=lambda:np.zeros((N,2));amb,fx,mu,hit,wh=Z(),Z(),Z(),Z(),Z()
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
nz=lambda d:rg.normal(size=int(d*sr));tt=lambda d:np.arange(int(d*sr))/sr;F=lambda m:440*2**((m-69)/12)
def add(b,s,t,g=1,p=0):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    n=min(len(s),N-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*np.cos((p+1)*np.pi/4);b[i:i+n,1]+=s[:n]*g*np.sin((p+1)*np.pi/4)
env=lambda a,b,f=.4:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
# --- the whistle: do re mi fa rising, sol la si dropped below, never resolved
def whistle(st=.2,last=.75,trem=1):
    ms=[84,86,88,89,79,81,83];d=st*6+last;t=tt(d);m=np.zeros(len(t))
    for i,q in enumerate(ms):m+=q*((t>=i*st)&(t<(i+1)*st if i<6 else t<=d))
    k=int(.035*sr);m=np.convolve(np.pad(m,(k,k),'edge'),np.hanning(k)/np.hanning(k).sum(),'same')[k:-k]
    m=m-.35*np.clip((t-d+.3)/.3,0,1);vib=.12*np.sin(2*np.pi*5.6*t)*np.clip((t-st*6)/.2,0,1)
    f=F(m+vib+.03*lp(rg.normal(size=len(t)),12)*40);ph=2*np.pi*np.cumsum(f)/sr
    a=np.ones(len(t))
    for i in range(1,7):a*=1-.45*np.exp(-((t-i*st)/.018)**2)
    a*=np.minimum(1,t/.04)*np.minimum(1,(d-t)/.16);br=rg.normal(size=len(t));br=sosfilt(butter(2,[700,2600],'band',fs=sr,output='sos'),br)
    return (np.sin(ph)+.09*np.sin(2*ph)+.025*np.sin(3*ph)+.16*br)*a
W=[(.06,.19,.5,1.0,0,0),(7.55,.23,.8,.16,1,.5),(11.05,.2,.6,.12,1,.6),(18.2,.2,.7,.3,.6,-.3),(STEP,.27,1.0,1.15,0,-.75),(42.45,.2,.4,.55,.2,-.6),(45.6,.11,.3,.3,.1,-.6),(47.2,.2,.7,.62,.25,-.6),(50.55,.11,.3,.28,.5,-.5),(54.25,.2,.6,.3,.7,-.4),(56.5,.2,.6,.2,.85,-.3),(58.75,.17,.5,.13,1,-.2),(61.95,.2,.6,.085,1,0),(66.75,.2,.5,.06,1,.1),(88.6,.2,.6,.12,.8,.4),(103.15,.25,.9,.15,1,0)]
for t,st,la,g,far,p in W:
    s=whistle(st,la);s=s*(1-far)+lp(s,1500)*far*1.2;add(wh,s,t,g,p);add(wh,lp(s,1400),t+.31+.15*far,g*.28,-p);add(wh,lp(s,1100),t+.66+.2*far,g*.12,p*.5)
# --- night on the plains: wind in grass, crickets, frogs
inside=env(S[3],S[4],.1)+env(S[17],S[18]-.2,.2)+env(S[18],200,.1)*.7
quiet=1-.85*env(P(12,1,'e')+.1,REV,.5)-.93*env(P(17,1,'e')-.2,JUMP,.5)-.5*env(S[12]+2,P(12,1,'e')+.1,1)
w1,w2=rg.normal(size=N),rg.normal(size=N);g0=.4+.6*np.sin(T*.39+1)**2
wind=(bp(w1,220,620)*g0+.35*bp(w2,1600,4200)*np.clip(np.sin(T*.62),0,1)**2)*(1-.7*inside)*quiet;amb[:,0]+=wind;amb[:,1]+=np.roll(wind,int(.019*sr))
night=(env(5.5,12.2)+env(S[7],S[14],.6)+env(S[15],S[17],.5)+.35*env(S[17],200,.5))*quiet
for f,r,ph,pn,g in((4150,2.1,0,-.6,.16),(4620,1.63,2,.7,.13),(3480,2.7,4,.2,.08)):
    s=np.sin(2*np.pi*f*T)*(np.sin(2*np.pi*(f/125)*T)>0)*np.clip(np.sin(2*np.pi*r*T+ph)*3-1,0,1);s=lp(s,7000)*night*g;amb[:,0]+=s*(1-pn);amb[:,1]+=s*(1+pn)
def frog():t=tt(.16);return np.sin(2*np.pi*np.cumsum(620+900*t)/sr)*np.sin(np.pi*t/.16)**2*(.5+.5*np.sign(np.sin(2*np.pi*70*t)))
for t in np.arange(5.6,100,.9):
    if np.interp(t,T,night)>.5 and rg.random()<.55:
        for k in range(2):add(fx,frog(),t+rg.random()*.5+k*.2,.07,rg.uniform(-.9,.9))
day=env(S[2],S[3],.3)+env(S[14],S[15],.3)
amb+=(bp(w2,5200,6800)*(.5+.5*np.sign(np.sin(2*np.pi*17*T)))*day*.18)[:,None]
def bird(f0=2400):t=tt(.35);return np.sin(2*np.pi*np.cumsum(f0+700*np.sin(2*np.pi*6*t)-900*t)/sr)*np.sin(np.pi*t/.35)
for t in(12.6,13.4,17,77.6,78.1,79.9,80.2):add(fx,bird(2000+rg.random()*900),t,.07,rg.uniform(-.8,.8))
# --- music: llanos harp, cuatro, maracas, upright bass, all turned minor
def pluck(m,d=1.6,b=1.0):
    t=tt(d);f=F(m);o=0
    for k in range(1,12):
        if f*k<9000:o=o+np.sin(2*np.pi*f*k*(1+.00022*k*k)*t+rg.random())*abs(np.sin(np.pi*k*.21))/k**(1.15/b)*np.exp(-t*(2.0+.75*k))
    return o*np.minimum(1,t/.002)+.05*bp(nz(d),1500,5000)*np.exp(-t*160)
def strum(ch,t,g,up=0):
    for i,m in enumerate(ch[::-1] if up else ch):add(mu,pluck(m,.5)*np.exp(-tt(.5)*6),t+i*.011,g,.25)
def shaker(g,t,p=.5):add(mu,bp(nz(.07),4500,11000)*np.exp(-tt(.07)*62)*np.minimum(1,tt(.07)/.006),t,g,p)
def bass(m,t,g):
    q=tt(1.1);f=F(m);add(mu,(np.sin(2*np.pi*f*q)+.45*np.sin(4*np.pi*f*q)+.2*np.sin(6*np.pi*f*q))*np.exp(-q*3.4)*np.minimum(1,q/.005),t,g,0)
AM,DM,E7,FM=(57,60,64,69,72,76),(57,62,65,69,74,77),(56,59,64,68,71,74),(57,60,65,69,72,77);RT={AM:45,DM:38,E7:40,FM:41}
def joropo(a,b,e,chs,g=1,perc=1,harp=1,g1=None):     # 6/8 over 3/4; e = eighth note
    t=a;n=0;g1=g if g1 is None else g1
    while t<b-.05:
        u=(t-a)/(b-a);G=g+(g1-g)*u;ch=chs[(n//6)%len(chs)];k=n%6
        if harp:add(mu,pluck(ch[(0,2,3,4,5,3)[k]]+(12 if n%12>6 and k%2 else 0)),t,.16*G,-.35)
        if harp and k%2==0:add(mu,pluck(ch[(1,3,2)[k//2]]-0),t+e*.5,.07*G,-.5)
        if k in(0,2,4):bass(RT[ch]+(7 if k==4 else 0),t,.34*G if k!=2 else .18*G)
        if perc:shaker((.3 if k%3==0 else .15)*G*perc,t);(k in(1,4))and strum(ch[1:5],t,.05*G*perc,k==4)
        t+=e;n+=1
joropo(S[2]+.05,S[3]-.15,.185,(AM,DM,E7,AM),1.15,.9)
joropo(S[6]+.1,S[7]+.1,.25,(AM,FM),.6,.5)                  # from inside the cantina
joropo(S[9]+.3,S[11]-.1,.142,(AM,AM,DM,E7,FM,E7),1.15,1.2,1,.55)   # he runs
for i,(t,m) in enumerate(((S[4]+.1,45),(S[4]+1.2,44),(S[5]+.1,45),(S[5]+1.5,41),(S[5]+3,40))):bass(m,t,.5);add(mu,pluck(m+24,2.5),t,.15,-.3);add(mu,pluck(m+27,2.5),t+.4,.11,.3);add(mu,pluck(m+31,2.5),t+.8,.1,-.2)
for i,m in enumerate((76,72,71,68,69,64,65,64)):add(mu,pluck(m,2.2),S[11]+.2+i*.95,.1*(1-i*.07),(-1)**i*.4)
for i,m in enumerate((69,65,64,56)):add(mu,pluck(m,2.6),S[12]+.3+i*1.7,.1,(-1)**i*.4)
for i,m in enumerate((69,72,76,68)):add(mu,pluck(m,2.6),S[14]+.2+i*.75,.13,(-1)**i*.4)
for i,m in enumerate((64,65,68,64,60,62,59,56,57,53,52)):add(mu,pluck(m+(12 if i%3==0 else 0),2.4),S[15]+.2+i*1.22,.1,(-1)**i*.4)
for i,m in enumerate((69,68,65,64,56)):add(mu,pluck(m,2.6),S[17]+.9+i*1.5,.085,(-1)**i*.4)
def bow(m,d,a=1.0,br=1300):t=tt(d);f=F(m);p=2*np.pi*f*t+.02*f/5*np.sin(2*np.pi*4.6*t);return lp(sum(np.sin(k*p*(1+q))/k**1.2 for k in range(1,10) for q in(0,.002)),br)*np.minimum(1,t/a)*np.minimum(1,(d-t)/min(1.3,d/2))
for t,ms,d,g in((5.6,(33,45,52),6.6,.06),(S[3],(33,40,46),3,.08),(S[4],(33,45,51),7,.07),(STEP,(33,44,45),6.2,.085),(S[11],(33,45,51),7.8,.07),(S[12]+.2,(33,40,46,52),9.2,.06),(P(12,1),(45,51,52),5.2,.05),(S[15],(33,45,51),9,.07),(S[17],(33,44,50),9.8,.07),(S[18],(33,46),3.2,.045)):
    for m in ms:add(mu,bow(m,d),t,g,rg.uniform(-.5,.5))
# --- effects
def step(g,t,p=0):q=tt(.16);add(fx,(bp(nz(.16),350,2400)*np.exp(-q*34)+.8*np.sin(2*np.pi*80*q)*np.exp(-q*40)),t,g,p)
for t in np.arange(S[6]+.3,S[7],np.pi/4.6):step(.26,t,.2)
for t in np.arange(S[7]+.25,STEP,np.pi/4.94):step(.3,t)
for t in np.arange(S[9]+.1,S[10],np.pi/11):step(.55,t,.1*rg.choice([-1,1]))
for t in np.arange(S[11]+.2,S[12],np.pi/5.4):step(.12,t)
for t in np.arange(S[12]+.1,S[12]+1.4,.36):step(.28,t,-.2)
for t in np.arange(S[5]+.1,S[6]-.2,np.pi/3.1):step(.4,t);add(fx,bp(nz(.1),1400,4200)*np.exp(-tt(.1)*50),t+.06,.25)
def click(g,t,f=1250,p=0):q=tt(.2);add(hit,g*(np.sin(2*np.pi*f*q)*np.exp(-q*60)+.7*np.sin(2*np.pi*f*2.31*q)*np.exp(-q*85)+.5*np.sin(2*np.pi*f*.43*q)*np.exp(-q*42)+.3*bp(nz(.2),1500,7000)*np.exp(-q*130)),t,1,p)
for t in np.arange(S[5]+.2,S[6]-.3,.51):click(.12,t+rg.random()*.1,900+rg.random()*700,rg.uniform(-.4,.4))
for i in range(5):click(.42+.04*i,BONE+.72*i+.55,1250-60*i if i!=3 else 760,-.3+.15*i)
for i in range(7):click(.11,S[17]+.35+.72*i,1150+rg.random()*150,.6)
def creak(d,f0,f1):t=tt(d);f=f0+(f1-f0)*t/d+8*np.sin(2*np.pi*3*t);p=np.cumsum(f)/sr;b=np.diff(np.floor(p),prepend=0)*(.6+.8*rg.random(len(t)));return (bp(b,280,900)*3+bp(b,1200,2600)*1.5)*np.sin(np.pi*t/d)**.6*4
add(fx,creak(.9,26,42),P(11,1)+.9,.55,.3);add(fx,creak(1.1,20,34),P(12,0,'e')+.05,.6,.3);add(fx,creak(2.4,16,40),S[13]+.1,1.0,.2);add(fx,creak(1.5,30,14),REV+.9,.9)
add(fx,creak(1.3,22,36),S[15]+1,.45,.4);add(fx,bp(nz(.9),300,2400)*np.sin(np.pi*tt(.9)/.9)**2,P(14,2),.22,.5)
def gust(d,lo,hi):return bp(nz(d),lo,hi)*np.sin(np.pi*tt(d)/d)**2
add(fx,gust(2.6,180,900),S[13],.6);add(fx,gust(.5,500,3000),OUT-.12,.6);add(fx,gust(1.1,120,500),P(1,1)-.2,.8)
def breath(d):t=tt(d);return(bp(nz(d),250,1300)*(.6+.4*np.sin(2*np.pi*19*t)))*np.sin(np.pi*t/d)**1.4
for t,g in((REV+.8,.7),(S[17]+5,.3)):add(fx,breath(1.6),t,g)
def beat():t=tt(.3);return np.sin(2*np.pi*(47*t+1.1*(1-np.exp(-t*30))))*np.exp(-t*13)*np.minimum(1,t/.004)
def hearts(a,b,p0,p1,g):
    t=a
    while t<b:add(fx,beat(),t,g);add(fx,beat(),t+.2,g*.6);t+=p0+(p1-p0)*(t-a)/(b-a)
hearts(S[8],S[9],.6,.5,.8);hearts(P(12),REV-.5,.95,.55,.8);hearts(P(17,1,'e')+2.1,JUMP-.4,.75,.7,.35)
def strike(d=3,b=0):
    t=tt(d);s=np.sin(2*np.pi*(34*t+2.4*(1-np.exp(-t*14))))*np.exp(-t*1.9)*2.2
    for i,f in enumerate((523,554,622,831,880,988,1109,1319)):s+=.19*(2*((f*(1+b)*(1+.014*np.exp(-t*3))*t+rg.random())%1)-1)*np.exp(-t*(1.4+.15*i))
    return lp(s+.6*rg.normal(size=len(t))*np.exp(-t*28),5200)*np.minimum(1,t/.003)
def swell(d):t=tt(d);return(bp(nz(d),300,5200)*.5+sum(np.sin(2*np.pi*f*t) for f in(262,277,415))*.2)*(t/d)**4
def boom(f=44,d=1.6):t=tt(d);return np.sin(2*np.pi*(f*t+1.8*(1-np.exp(-t*22))))*np.exp(-t*3)
add(hit,boom(),TITLE,.9);add(hit,strike(1.6),TITLE,.28);add(hit,boom(55),P(2,2),.5)
add(hit,swell(.7),KILL-.7,.25);add(hit,strike(1.8),KILL,.6);add(hit,boom(40,2),KILL,.9);add(hit,boom(46),S[5],.5)
add(hit,boom(50),STEP,.8);add(hit,strike(1.2),S[8],.3)
add(hit,boom(38,2),P(12,1)-.35,.6);add(hit,swell(1.2),REV-1.2,.35);add(hit,strike(2.8),REV,1.0);add(hit,boom(36,2.2),REV,1.2)
for i in range(6):add(hit,bow(81+i*.7,1.6,.02,5000),REV+.02,.07,rg.uniform(-.7,.7))
add(hit,boom(42),OUT,.9);add(hit,swell(.5),JUMP-.48,.35);add(hit,strike(.95,.03),JUMP,1.5);add(hit,boom(36,1),JUMP,1.2)
t=tt(.9);o=0
for q,m in enumerate((1,1.06,1.5,1.59)):f=1046*m*(1+.35*np.minimum(1,t/.25)+.03*np.sin(2*np.pi*(8+q)*t));o=o+np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/sr))
add(hit,bp(o+1.5*nz(.9),700,4800),JUMP,.5)                  # the whistle, turned into a scream
def verb(x,d,w):
    t=tt(d);o=np.zeros_like(x)
    for c in(0,1):ir=lp(nz(d),3600)*np.exp(-t*5/d);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+w*o
v,_=sf.read('vo.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=sosfilt(butter(2,60,'high',fs=sr,output='sos'),v);v=v+.32*lp(v,180);v=np.tanh(1.9*v/np.abs(v).max())/np.tanh(1.9)
V=verb(np.stack([v,v],1),1.0,.05);fx=verb(fx,1.7,.22);mu=verb(mu,2.0,.22);hit=verb(hit,2.6,.28);wh=verb(wh,3.2,.45)
e=lp(np.abs(v),4);e=np.clip(e/np.percentile(e,80),0,1);dk=(1-.42*e)[:,None];rms=lambda x:np.sqrt((x**2).mean())
mix=V*.72+amb*dk*(.024/rms(amb))+mu*dk*(.06/rms(mu))+fx*dk*(.045/rms(fx))+hit*(1-.35*e)[:,None]*(.68/np.abs(hit).max())+wh*(1-.3*e)[:,None]*(.5/np.abs(wh).max())
mix*=np.clip((END+.05-T)/.04,0,1)[:,None];mix=np.tanh(mix*1.1);sf.write('mix.wav',mix/np.abs(mix).max()*.9,sr)
for a,b in((0,1.45),(STEP,STEP+2.5),(56.5,57.9),(61.95,63.3),(66.75,68),(REV,REV+1),(103.1,105.3),(JUMP,END)):print(round(a,1),round(20*np.log10(rms(mix[int(a*sr):int(b*sr)])),1))
