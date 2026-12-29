# Original sound: Rome at night (wind, a murmuring crowd, torches), the emperor's hall (braziers), a quiet room (crickets, a lamp),
# the cavern (dripping water, echoing steps, lanterns), the dragon (breathing, scales scraping, a growl and a roar), the seal, water and bells.
# Music: D dorian / D minor; low drones, lyre plucks, a men's chant, strings, a choir and bells, all synthesized here.
import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(335)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];MOVE,EYES,STENCH,NAME,STAY,TIE0,TIE1,SEAL,STILL,PETER,HALO,LAST,ALT=C['knocks']
SET=re.findall(r"^add\([^']*'([a-z:]+)'",open('ep.js').read(),re.M)
assert len(SET)==len(S)-1,(len(SET),len(S))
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
env=lambda a,b,f=.3:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
def zone(names,f=.25):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e+=env(S[i],S[i+1],f)
    return np.clip(e,0,1)
st2=lambda x,g,z,d=900:(amb.__setitem__((slice(None),0),amb[:,0]+x*g*z),amb.__setitem__((slice(None),1),amb[:,1]+np.roll(x,d)*g*z))
def tone(m,d,bright=1400,vib=4.5):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k in range(1,9):s+=np.sin(2*np.pi*f*k*t*(1+.003*np.sin(2*np.pi*(vib+k*.1)*t)))/k
    return lp(s,bright)*np.clip(t/.6,0,1)*np.clip((d-t)/.9,0,1)
def drone(a,b,notes,g,bright=900,pan=.35):
    for i,m in enumerate(notes):add(mu,tone(m,b-a,bright),a,g,pan*(1 if i%2 else -1))
def pluck(m,d=2.2):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);L=int(d*sr);o=np.zeros(L)
    for i in range(L):o[i]=buf[i%n];buf[i%n]=.5*(buf[i%n]+buf[(i+1)%n])*.997
    return lp(o,5200)*np.minimum(1,tt(d)/.002)
PL={}
def pk(m):
    if m not in PL:PL[m]=pluck(m)
    return PL[m]
def harp(a,b,seq,step=.3,g=.06):
    t=a;k=0
    while t<b-.3:
        m=seq[k%len(seq)]
        if m:add(mu,pk(m),t,g*(1.25 if k%4==0 else 1),(k%3-1)*.35)
        t+=step;k+=1
def whistle(t,notes,beat,g=.03,p=.15,end=1e9):
    for m,b in notes:
        if t>=end:break
        d=max(.25,min(b*beat*1.02,end-t))
        if m:
            x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.6*x)*np.clip((x-.15)/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr
            s=np.sin(ph)+.12*np.sin(2*ph)+.04*np.sin(3*ph)+.12*bp(rg.normal(size=len(x)),F(m)*.9,F(m)*2.5)
            add(mu,s*np.clip(x/.04,0,1)*np.clip((d-x)/.12,0,1),t,g,p)
        t+=b*beat
def bodhran(t,g=.25,low=1):x=tt(.3);s=np.sin(2*np.pi*(62 if low else 120)*x*(1-.4*x))*np.exp(-x*(10 if low else 22))+.35*bp(nz(.3),150,900)*np.exp(-x*25);add(mu,s,t,g,0)
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.005*np.sin(2*np.pi*5.0*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,350+v,700+v)+bp(s,900,1200)*.5+bp(s,2400,2800)*.12+bp(s,180,320)*.6
    return o*np.clip(x/.15,0,1)*np.clip((d-x)/.25,0,1)
def chant(t,notes,beat,g=.04,end=1e9):   # men's unison, two voices a hair apart
    for m,b in notes:
        if t>=end:break
        d=max(.3,min(b*beat*1.05,end-t))
        if m:
            for dt,p in((-.05,-.3),(.04,.3)):add(mu,voice(m+dt,d),t,g/2,p)
        t+=b*beat
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)

def verb(x,dec=2.2,g=.35):
    L=int(dec*sr);ir=rg.normal(size=L)*np.exp(-np.arange(L)/sr*6.9/dec);ir=lp(ir,3500);from scipy.signal import fftconvolve;return x+g*fftconvolve(x,ir)[:len(x)]/np.sqrt(L)*8
def bow(t,notes,beat,g=.03,p=0,end=1e9):
    for m,b in notes:
        if t>=end:break
        d=max(.3,min(b*beat*1.03,end-t))
        if m:
            x=tt(d);f=F(m)*(1+.007*np.sin(2*np.pi*5.2*x)*np.clip((x-.2)/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k*(1 if k%2 else .7) for k in range(1,10))
            add(mu,lp(s,3000)*np.clip(x/.12,0,1)*np.clip((d-x)/.2,0,1),t,g,p)
        t+=b*beat

def creak(t,d=1.4,g=.06,p=0,f0=180):x=tt(d);f=f0+60*np.sin(2*np.pi*.7*x)+40*rg.normal(size=len(x)).cumsum()/sr*3;ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,12))*(1+.6*np.sin(2*np.pi*23*x));add(fx,bp(s,250,2400)*np.sin(np.pi*x/d),t,g,p)
def thud(t,g=.2,p=0,f=55):x=tt(1.2);add(hit,verb(np.sin(2*np.pi*f*x*(1-.3*x))*np.exp(-x*5)+.5*lp(nz(1.2),500)*np.exp(-x*9),1.6,.5)[:len(x)],t,g,p)
def clank(t,g=.08,p=0):x=tt(.8);add(fx,(np.sin(2*np.pi*1180*x)+.6*np.sin(2*np.pi*2870*x)+.3*np.sin(2*np.pi*4410*x))*np.exp(-x*7)+.4*hpf(nz(.8),2000)*np.exp(-x*30),t,g,p)

# ===== ambience
night=zone(('city:rn',));day=zone(('city:rd','city:ry','city:rk'));hall=zone(('hall:',));room=zone(('room:',));pit=zone(('pit:',))
st2(lp(rg.normal(size=N),500)*(.6+.4*np.sin(2*np.pi*T*.13)),.06,night,1100)
st2(bp(rg.normal(size=N),250,900)*(.6+.4*np.sin(2*np.pi*T*.8)*np.sin(2*np.pi*T*.33)),.03,day,700)
st2(lp(rg.normal(size=N),300),.025,day,500)
crack=np.zeros(N);
for t in np.arange(0,J['total'],.03):
    if rg.random()<.25:i=int(t*sr);crack[i:i+60]+=rg.normal(size=60)*np.exp(-np.arange(60)/12)*rg.uniform(.3,1)
st2(hpf(crack,1500),.08,hall,300);st2(lp(rg.normal(size=N),200),.04,hall,800)
st2(hpf(crack,2500),.03,night,500)
cri=np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*28*T)>0)*(np.sin(2*np.pi*.9*T)>.2);st2(cri,.006,room,2000)
cave=lp(rg.normal(size=N),160)*(.7+.3*np.sin(2*np.pi*T*.07));st2(cave,.12,pit,1500)
def verb(x,dec=2.2,g=.35):
    L=int(dec*sr);ir=rg.normal(size=L)*np.exp(-np.arange(L)/sr*6.9/dec);ir=lp(ir,3500);return x+g*fftconvolve(x,ir)[:len(x)]/np.sqrt(L)*8
def drip(t,g=.03,p=0):
    x=tt(1.5);f=900*(1+2*x[:int(.05*sr)].tolist().__len__()*0)
    s=np.sin(2*np.pi*rg.uniform(700,1400)*x*(1+1.5*x))*np.exp(-x*30);add(fx,verb(s,1.8,.6),t,g,p)
for i,nm in enumerate(SET):
    if nm=='pit:':
        for t in np.arange(S[i]+.3,S[i+1]-.3,.9):
            if rg.random()<.45:drip(t,.025,rg.uniform(-.8,.8))
def step(t,g=.05,p=0,soft=0,cave=0):
    x=tt(.15);s=np.sin(2*np.pi*70*x)*np.exp(-x*45)+.5*bp(nz(.15),150 if not soft else 300,1200 if not soft else 3000)*np.exp(-x*(40 if not soft else 25))
    if cave:s=verb(np.concatenate([s,np.zeros(int(1.2*sr))]),1.6,.7)
    add(fx,s,t,g,p)
# ===== the dragon
def breath(t,d=2.2,g=.1,p=0,f=120):
    x=tt(d);e=np.sin(np.pi*x/d)**2;s=bp(nz(d),f*.5,f*4)*e+.6*lp(nz(d),90)*e;add(fx,s,t,g,p)
def growl(t,d=1.6,g=.12,p=0,f0=48):
    x=tt(d);f=f0*(1+.15*np.sin(2*np.pi*3.1*x))+8*rg.normal(size=len(x)).cumsum()/sr*20;ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,16))*(1+.5*np.sin(2*np.pi*27*x))
    s=lp(s,900)+.4*bp(nz(d),200,1200)*(1+np.sin(2*np.pi*27*x));add(hit,s*np.clip(x/.15,0,1)*np.clip((d-x)/.4,0,1),t,g,p)
def scrape(t,d=1.5,g=.06,p=0):x=tt(d);s=bp(nz(d),1200,5000)*(.5+.5*np.sin(2*np.pi*13*x)**2)*np.sin(np.pi*x/d);add(fx,s,t,g,p)
for i,nm in enumerate(SET):
    if nm=='pit:' and i in(1,5,14,15,16,17,33,34):
        for t in np.arange(S[i]+.2,S[i+1]-.5,2.6):breath(t,2.2,.09 if i in(1,5,17) else .04,-.2)
for k in range(4):scrape(MOVE-.2+k*.35,1.3,.07,rg.uniform(-.6,.6))
breath(MOVE+1.2,2.4,.12);growl(MOVE+.3,1.4,.06)
growl(EYES-.1,1.4,.09,0,42)
growl(STENCH-.1,2.6,.22,0,40);x=tt(2.4);add(hit,lp(nz(2.4),700)*np.sin(np.pi*x/2.4)**.5,STENCH,.18,0)
for t in(STENCH+1.3,STENCH+1.6):add(fx,verb(np.concatenate([lp(nz(.4),300)*np.exp(-tt(.4)*9),np.zeros(sr)]),1.4,.6),t,.12,.5)
for t in np.arange(S[20]+.3,S[21],2.2):breath(t,2,.08)
growl(S[21]+.4,1.8,.08,0,44)
for t in np.arange(S[22],STAY-.2,2):breath(t,1.8,.07)
x=tt(3);add(fx,lp(nz(3),250)*np.exp(-x*1.2),STAY+.2,.12,0);scrape(STAY+.3,1.6,.05)
for t in np.arange(TIE0+.2,TIE1,.45):x=tt(.3);add(fx,bp(nz(.3),2500,7000)*np.sin(np.pi*x/.3),t,.03,rg.uniform(-.3,.3))
breath(S[23]+.2,2.5,.05);breath(S[24]+.2,2.5,.04)
breath(STILL-.4,3.2,.07);x=tt(3.5);add(fx,lp(nz(3.5),120)*np.exp(-x*.9),STILL+.3,.1,0)
# steps
for t in np.arange(S[3],S[5],.55):step(t,.03,.3,1)
for t in np.arange(S[14],S[16],.45):step(t,.03,rg.uniform(-.4,.4),0,1)
for t in np.arange(S[16],S[17],.7):step(t,.018,.5,1,1)
for t in np.arange(S[7],S[7]+(S[8]-S[7])*.7,.42):step(t,.03,rg.uniform(-.4,.4))
for t in np.arange(S[26],S[27],.45):step(t,.035,0,0,0)
for t in np.arange(S[30],S[31],.6):step(t,.03,0,1)
for t in np.arange(S[6],S[7],.25):step(t,.02,rg.uniform(-.8,.8),1)
x=tt(S[7]-S[6]);add(fx,bp(nz(S[7]-S[6]),300,1500)*np.clip(x/.5,0,1)*np.clip((S[7]-S[6]-x)/.4,0,1),S[6],.04,0)
# lantern creaks in the pit
def creak(t,d=.6,g=.02,p=0,f0=900):x=tt(d);f=f0+200*np.sin(2*np.pi*1.3*x);ph=2*np.pi*np.cumsum(f)/sr;add(fx,bp(np.sign(np.sin(ph)),600,3000)*np.sin(np.pi*x/d)*.3,t,g,p)
for t in np.arange(S[14]+.4,S[17],1.3):creak(t,.5,.015,rg.uniform(-.5,.5))
# Peter: shimmer; the seal: a struck bell and a deep hit; baptism: water
def chime(t,m,g=.05,p=0):add(mu,bell(F(m),4)*.6,t,g,p)
for k in range(24):chime(PETER+k*.09+rg.uniform(0,.05),rg.choice([86,88,90,93,95,98]),.012,rg.uniform(-.8,.8))
add(hit,bell(F(50),9),SEAL+.02,.12,0);add(hit,bell(F(62),8),SEAL+.04,.06,.3);x=tt(2);add(hit,lp(nz(2),150)*np.exp(-x*3),SEAL,.25,0)
x=tt(2.6);add(fx,bp(nz(2.6),800,6000)*(.6+.4*np.sin(2*np.pi*9*x))*np.sin(np.pi*x/2.6)**.5,S[27]+(S[28]-S[27])*.25,.05,-.2)
# the altar fire goes out
x=tt(1.5);add(fx,bp(nz(1.5),1500,6000)*np.exp(-x*2.5),ALT+.2,.05,-.3)
# ===== music
A=lambda a,b,ns,g=.03,br=900:drone(a,b,ns,g,br)
def horn(t,m,d,g=.03,p=0):add(mu,tone(m,d,1800,3.5),t,g,p)
def drum(t,g=.15,low=1):bodhran(t,g,low)
lyre=lambda a,b,seq,step=.3,g=.04:harp(a,b,seq,step,g)
# hook: dark D minor drone, a low pulse; the breathing
A(0,S[2],[26,33,38],.045,500);horn(S[1],38,3.2,.03)
for t in np.arange(.4,S[2],1.3):drum(t,.08)
# title: lyre over drone, horn call
A(S[2],S[3],[38,45,50],.035,1000);lyre(S[2],S[3],[62,65,69,74,69,65],.22,.035);horn(S[2]+.1,50,2.6,.03);horn(S[2]+.1,57,2.6,.025,.3)
# Sylvester: warm D dorian, chant
A(S[3],S[5],[38,45,50,57],.03,1100);lyre(S[3],S[5],[62,0,69,0,71,0,69,0],.3,.03)
chant(S[3]+.2,[(62,2),(64,1),(65,1),(67,2),(65,1),(64,1),(62,3)],.38,.03,end=S[5])
# the dragon and the smoke
A(S[5],S[7],[26,33,38,41],.045,500)
for t in np.arange(S[5],S[7],.65):drum(t,.08)
bow(S[6]+.2,[(62,3),(60,1),(58,2),(57,4)],.4,.02,end=S[7])
# the emperor's hall: horns, frame drum
A(S[7],S[9],[33,40,45],.035,900)
for t in np.arange(S[7],S[9],.5):drum(t,.07,int(((t-S[7])/.5)%2==0))
horn(S[7]+.2,45,2.4,.03);horn(S[8]+.1,44,2.4,.025)
# the room: prayer, then Peter: choir in D major
A(S[9],S[10],[38,45,50],.025,700);chant(S[9]+.1,[(62,2),(60,1),(62,3)],.45,.022,end=S[10])
A(S[10],S[14],[38,45,50,54],.03,1400);choir(PETER,(50,57,62,66),S[12]-PETER,.04);choir(S[12],(50,57,62,66,69),S[14]-S[12],.038)
lyre(S[11],S[14],[62,66,69,74,69,66],.26,.028)
# the descent: dark, slow, a low pulse, a solo string
A(S[14],S[17],[26,33,38],.045,500)
for t in np.arange(S[14],S[17],.9):drum(t,.06)
bow(S[14]+.3,[(57,3),(58,1),(57,2),(55,2),(53,4),(52,2),(50,6)],.42,.02,end=S[17])
# something moved: silence then a hit; the roar
add(hit,lp(nz(1.5),120)*np.exp(-tt(1.5)*2),MOVE,.18,0)
A(S[18],S[20],[25,32,37],.05,450)
for t in np.arange(S[18],S[20],.4):drum(t,.05+.08*(t-S[18])/(S[20]-S[18]))
# Sylvester does not run: low strings rise, then the name of Christ: D major choir
A(S[20],S[22],[38,45,50],.04,700);bow(S[20]+.1,[(50,2),(53,2),(57,2),(62,4)],.4,.025,end=NAME)
choir(NAME-.1,(50,57,62,66,69),STAY-NAME+.4,.05);horn(NAME,38,3,.035);horn(NAME,45,3,.03,.3)
A(S[22],S[25],[38,45,50,54],.035,1100);choir(STAY,(50,57,62,66),S[25]-STAY,.03)
lyre(S[23],S[25],[74,0,69,0,66,0,69,0],.3,.024)
# the dragon never moved again
A(S[25],S[26],[38,45,50],.03,700);chant(S[25]+.3,[(62,2),(64,1),(66,1),(62,4)],.45,.025,end=S[26])
# daylight, baptism, the city saved: bright D major, lyre, recorder tune
TUNE=[(69,1),(71,1),(74,2),(72,1),(71,1),(69,2),(66,1),(67,1),(69,1),(71,1),(74,3)]
A(S[26],S[30],[38,45,50,57],.035,1300);lyre(S[26],S[30],[62,66,69,74,78,74,69,66],.2,.03)
whistle(S[26]+.3,TUNE,.3,.022,.2,end=S[28]);choir(S[27],(50,57,62,66,69),S[28]-S[27],.04)
for k,m in enumerate((74,78,81,86)):chime(S[27]+.3+k*.18,m,.03,(k-1.5)*.3)
bow(S[28]+.1,[(74,2),(76,2),(78,2),(76,1),(74,1),(69,4)],.38,.02,end=S[30])
# dusk: the legend, the real man; chant
A(S[30],S[32],[38,45,50],.03,900);chant(S[30]+.2,[(62,1),(64,1),(65,2),(64,1),(62,1),(60,1),(62,3),(0,1),(65,1),(67,1),(69,2),(67,1),(65,1),(64,1),(62,4)],.4,.028,end=S[32])
# New Year's Eve, the halo: bells
A(S[32],S[33],[38,45,50,54],.03,1100);choir(HALO,(50,57,62,66),S[33]-HALO,.035)
for k,m in enumerate((74,78,81,86)):chime(HALO+k*.15,m,.04,(k-1.5)*.3)
# the close
A(S[33],S[35],[26,33,38],.035,600);breath(S[33]+.4,2.6,.04)
A(S[35],J['total'],[38,45,50,54],.04,1300);lyre(S[35],J['total']-1.2,[62,66,69,74,69,66],.26,.03)
choir(S[35],(50,57,62,66),LAST-S[35],.035);choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.4,.055)
whistle(LAST+.2,[(74,2),(76,1),(78,1),(74,6)],.4,.024,.2,end=J['total']-1)
END=P(17,4,'e')
add(hit,bell(F(50),10),END+.1,.1,0);add(hit,bell(F(62),9),END+.5,.05,.3);add(hit,bell(F(69),8),END+.9,.035,-.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.45
END=P(17,4,'e')+2.0
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
