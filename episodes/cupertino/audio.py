# Original sound for Saint Joseph of Cupertino, the friar who flew: the friary kitchen (fire, a crash of plates), the sunny town
# (cicadas, swallows, voices), the church, the halls, the night cell and the hills; all synthesized here.
# Music in D: mandolin and harpsichord for the village, pizzicato for the clumsy friar, strings, a flute, choir and bells for the flights.
import numpy as np,json,soundfile as sf,re,math
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1663)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']]
LINES=re.findall(r"^add\(.*$",open('ep.js').read(),re.M)
SET=[re.search(r"'([a-z]+:[a-z]*)'",l).group(1) for l in LINES]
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

def verb(x,dec=2.2,g=.35):
    L=int(dec*sr);ir=rg.normal(size=L)*np.exp(-np.arange(L)/sr*6.9/dec);ir=lp(ir,3500);return x+g*fftconvolve(x,ir)[:len(x)]/np.sqrt(L)*8
def step(t,g=.05,p=0,soft=0):
    x=tt(.15);s=np.sin(2*np.pi*70*x)*np.exp(-x*45)+.5*bp(nz(.15),150 if not soft else 300,1200 if not soft else 3000)*np.exp(-x*(40 if not soft else 25));add(fx,s,t,g,p)
def rndj(i):v=math.sin(i*127.1+311.7)*43758.5453;return v-math.floor(v)

def crunch(t,g=.04,p=0):x=tt(.22);add(fx,bp(nz(.22),500,4000)*np.exp(-x*18)*(1+.6*np.sin(2*np.pi*90*x)),t,g,p)
def drum(t,g=.15,low=1):bodhran(t,g,low)
def hoof(t,g=.05,p=0):x=tt(.12);add(fx,np.sin(2*np.pi*95*x*(1-.5*x))*np.exp(-x*40)+.4*bp(nz(.12),200,1500)*np.exp(-x*50),t,g,p)
def gallop(a,b,g=.05,p=0,n=3,fade=0):
    for k in range(n):
        t=a+k*.13
        while t<b:
            gg=g*(1-(fade*(t-a)/(b-a)))
            for j,d in enumerate((0,.07,.15,.21)):hoof(t+d+rg.uniform(0,.02),gg*(1 if j%2 else .7),p+rg.uniform(-.3,.3))
            t+=.5+rg.uniform(-.03,.03)
def horn(t,m,d,g=.04,p=0):
    x=tt(d);f=F(m)*(1+.004*np.sin(2*np.pi*4*x));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/(k**.9) for k in range(1,14))
    add(mu,lp(s,1200)*np.clip(x/.35,0,1)*np.clip((d-x)/.6,0,1),t,g,p)
def war(a,b,g=.13,beat=.42):
    t=a;k=0
    while t<b:
        drum(t,g*(1.3 if k%4==0 else 1));
        if k%2:drum(t+beat/2,g*.5,0)
        t+=beat;k+=1
def fem(t,notes,beat,g=.04,end=1e9):   # women's unison
    for m,b_ in notes:
        if t>=end:break
        d=max(.3,min(b_*beat*1.05,end-t))
        if m:
            for dt,p in((-.05,-.3),(.05,.3)):add(mu,voice(m+dt,d,380),t,g/2,p)
        t+=b_*beat
def fchoir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d,380 if m>60 else 0),t,g/2,-.4 if dt<0 else .4)
def chime(t,g=.04):
    for k,m in enumerate((88,91,95,100,95,98)):add(mu,bell(F(m),3)*.5,t+k*.09,g,(k-2.5)*.3)
def crackle(z,g):
    c=np.zeros(N)
    for t in np.arange(0,J['total'],.02):
        if rg.random()<.3:i=int(t*sr);c[i:i+90]+=rg.normal(size=90)*np.exp(-np.arange(90)/16)*rg.uniform(.2,1)
    st2(hpf(c,1500),g,z,300)
def curve1(names,f=.12):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e[int(S[i]*sr):int(S[i+1]*sr)]=1
    k=int(f*sr);return np.convolve(e,np.ones(k)/k,'same')

L_=lambda i,j=0,k='s':P(i,j,k)
KIT,CHU,TOWN,TG,HALL,HI,CELD,CELN,HN,HG=[curve1(n) for n in (['kit:'],['church:m','church:a','church:s'],['town:td'],['town:tg'],['hall:b','hall:p'],['hall:i'],['cell:d'],['cell:n'],['hill:hn'],['hill:hg'])]
# ===== ambience
room=lp(rg.normal(size=N),260);st2(room,.03,KIT+HALL+HI+CELD,400);st2(lp(rg.normal(size=N),200),.035,CHU,700)
crackle(KIT,.05)
cic=hpf(rg.normal(size=N),4200)*(.5+.5*np.sin(2*np.pi*T*22))*(.6+.4*np.sin(2*np.pi*T*.3));st2(cic,.012,TOWN,300);st2(cic,.007,TG,300)
crk=bp(rg.normal(size=N),3800,4600)*(np.sin(2*np.pi*T*2.2)>.6);st2(crk,.02,CELN+HN,500)
wind=bp(rg.normal(size=N),160,1100)*(.55+.45*np.sin(2*np.pi*T*.09)*np.sin(2*np.pi*T*.05+1));st2(wind,.05,HN,1100);st2(wind,.07,HG,900);st2(wind,.02,TOWN+TG,700)
st2(bp(rg.normal(size=N),250,1100)*(.7+.3*lp(rg.normal(size=N),2)*8),.012,TOWN,800)
for a in np.arange(0,J['total'],.37):   # swallows over the town
    if rg.random()<.35:x=tt(.12);add(fx,np.sin(2*np.pi*(4200+900*np.sin(2*np.pi*30*x))*x)*np.exp(-x*20),a,.006*(TOWN[int(a*sr)]+TG[int(a*sr)]+HG[int(a*sr)]),rg.uniform(-.7,.7))
# ===== effects
def crash(t,g=.1):
    for k in range(9):clank(t+k*.035+rg.uniform(0,.02),g*rg.uniform(.4,1),rg.uniform(-.6,.6))
    x=tt(.9);add(fx,hpf(nz(.9),1500)*np.exp(-x*6),t,g*.8,0)
crash(S[0]+(S[1]-S[0])*.62,.11)
for k in range(5):clank(S[2]+.2+k*.18,.015,rg.uniform(-.5,.5))   # a shard rattles
def whoosh(t,d=1.6,g=.07):x=tt(d);f=np.linspace(300,2200,len(x));add(fx,bp(nz(d),250,2600)*np.sin(np.pi*x/d)**2*(1+.5*np.sin(2*np.pi*np.cumsum(f)/sr*.002)),t,g,rg.uniform(-.3,.3))
for i,j in((0,4),(8,5),(10,1),(12,2),(14,2),(15,4)):whoosh(L_(i,j)-.2)
for t in np.arange(L_(2,0),L_(2,2),.45):step(t,.03,0,1)
for t in np.arange(L_(11,4),L_(12,0),.5):crunch(t,.025,-.1)
x=tt(1.3);add(fx,bp(nz(1.3),300,1500)*np.sin(np.pi*x/1.3),L_(8,5)+.4,.035,0)   # the friars gasp
x=tt(1.6);add(fx,bp(nz(1.6),250,1400)*np.sin(np.pi*x/1.6),L_(10,1)+.6,.05,0)   # the crowd gasps
x=tt(2.2);add(fx,bp(nz(2.2),200,1000)*(.6+.4*np.sin(2*np.pi*3*x))*np.sin(np.pi*x/2.2),L_(11,0),.06,0)   # a crowd murmurs at the door
thud(L_(11,1)-.1,.08,0,50)
def trem(t,notes,beat,g=.03,p=.2,end=1e9):   # mandolin tremolo
    for m,b in notes:
        if t>=end:break
        if m:
            d=min(b*beat,end-t);k=0
            while k*.06<d:add(mu,pk(m)[:int(.2*sr)]*np.exp(-tt(.2)*9),t+k*.06,g*(.8+.2*(k%2)),p);k+=1
        t+=b*beat
def hpsi(a,b,seq,step=.22,g=.03):   # a bright plucked keyboard
    t=a;k=0
    while t<b-.2:
        m=seq[k%len(seq)]
        if m:add(mu,hpf(pk(m),500)[:int(1.2*sr)],t,g,(k%2-.5)*.5)
        t+=step;k+=1
def pizz(t,notes,beat,g=.05):
    for m,b in notes:
        if m:add(mu,lp(pk(m),1800)[:int(.5*sr)]*np.exp(-tt(.5)*7),t,g,0)
        t+=b*beat
A_=lambda a,b,ns,g=.03,br=900:drone(a,b,ns,g,br)
MAN=[(74,1),(76,1),(78,2),(76,1),(74,1),(73,1),(71,1),(69,2),(71,1),(73,1),(74,4)]
# 0 hook: a clumsy pizzicato; a hush; choir and chimes as he rises
pizz(.5,[(62,1),(0,1),(57,1),(0,1),(55,1),(54,1)],.28,.05);pizz(L_(0,1),[(59,1),(57,1),(0,1),(55,2)],.26,.045);pizz(L_(0,2),[(57,1),(56,1),(55,1),(54,1),(50,3)],.24,.05)
A_(L_(0,3),L_(1,0),[38,45,50],.03,900);fchoir(L_(0,4)-.1,(50,57,62,66,69),L_(1,0)-L_(0,4)+.3,.05);chime(L_(0,4)+.3,.04)
# 1-2 title and village: mandolin over harpsichord in D
A_(L_(1,0),L_(3,0),[38,45],.025,800);hpsi(L_(1,0),L_(3,0),[62,66,69,74,69,66],.22,.022);trem(L_(1,0)+.2,MAN,.3,.02,end=L_(2,0));add(hit,bell(F(62),7),L_(1,0)+.1,.04,.2)
trem(L_(2,0)+.2,MAN,.3,.016,end=L_(3,0))
pizz(L_(2,2),[(69,1),(71,1),(69,1),(0,1),(66,1),(0,1)],.2,.03)
# 3 sent away: strings turn minor
A_(L_(3,0),L_(4,0),[38,45,50],.03,700);bow(L_(3,0),[(62,3),(60,3),(58,3),(57,4),(0,1),(62,2),(61,2),(62,4)],.32,.022,end=L_(4,0))
# 4-6 the exams: a ticking harpsichord; a chime at the verse; a happy cadence
A_(L_(4,0),L_(7,0),[38,45],.025,800);hpsi(L_(4,0),L_(5,3),[62,0,65,0,69,0,65,0],.2,.02)
chime(L_(4,4)+.2,.035);fchoir(L_(4,4),(50,57,62,66),L_(5,0)-L_(4,4),.025)
pizz(L_(5,0),[(62,1),(0,1),(64,1),(0,1),(65,1),(0,1),(67,1),(0,1)]*2,.2,.03)
chime(L_(5,3),.045);fchoir(L_(5,3),(50,57,62,66,69),L_(6,0)-L_(5,3)+.2,.04)
hpsi(L_(6,0),L_(7,0),[62,66,69,74,69,66],.2,.022);trem(L_(6,3),[(74,1),(78,1),(81,3)],.25,.025,end=L_(7,0))
# 7 ordination: organ chord, bell
A_(L_(7,0),L_(8,0),[38,45,50,54,57],.03,1400);fchoir(L_(7,2),(50,57,62,66,69,74),L_(8,0)-L_(7,2)+.3,.05);add(hit,bell(F(50),9),L_(7,2)+.2,.07,0)
# 8-10 the wonders: strings rise, choir swells on each flight
A_(L_(8,0),L_(11,0),[38,45,50],.03,1100);bow(L_(8,0),[(62,2),(64,2),(66,2),(67,2),(69,4)],.34,.02,end=L_(8,5))
fchoir(L_(8,5)-.1,(50,57,62,66,69,74),L_(9,0)-L_(8,5)+.4,.055);chime(L_(8,5)+.2,.04)
fchoir(L_(9,0),(50,57,62,66),L_(9,2)-L_(9,0),.03);hpsi(L_(9,2),L_(10,0),[62,66,69,74,78,74,69,66],.2,.022);add(hit,bell(F(57),7),L_(9,2)+.1,.04,-.3)
harp(L_(10,0),L_(11,0),[62,66,69,74,69,66],.25,.025);fchoir(L_(10,1),(50,57,62,66,69,74,78),L_(11,0)-L_(10,1)+.3,.06);chime(L_(10,3),.04)
# 11 the crowds, the Inquisition, the hiding: low strings and a slow drum
A_(L_(11,0),L_(12,0),[33,40,45],.04,500);bow(L_(11,1),[(50,3),(48,3),(46,3),(45,5)],.4,.025,end=L_(12,0))
for t in np.arange(L_(11,1),L_(12,0),.8):drum(t,.05)
# 12 he kept on rising: a flute, then the choir
A_(L_(12,0),L_(13,0),[38,45,50],.03,900);whistle(L_(12,0),[(74,2),(73,1),(71,1),(69,3)],.32,.025,.1,end=L_(12,2));fchoir(L_(12,2),(50,57,62,66,69),L_(13,0)-L_(12,2)+.3,.045)
# 13 death and the testimony: a bell tolls; quiet keyboard; choir for the saint
A_(L_(13,0),L_(14,0),[38,45],.025,700);add(hit,bell(F(45),10),L_(13,0),.07,0);hpsi(L_(13,2),L_(13,5),[62,0,69,0,66,0,62,0],.26,.016)
fchoir(L_(13,5),(50,57,62,66,69,74),L_(14,0)-L_(13,5)+.3,.05);add(hit,bell(F(62),8),L_(13,5)+.2,.05,.2)
# 14 patron of students and of all who fly
A_(L_(14,0),L_(15,0),[38,45,50],.03,1200);harp(L_(14,0),L_(15,0),[62,66,69,74,69,66],.24,.025);fchoir(L_(14,2),(50,57,62,66,69,74,78),L_(15,0)-L_(14,2)+.3,.055)
# 15 the close: the village mandolin, then the full choir and bells
A_(L_(15,0),J['total'],[38,45,50],.03,1200);trem(L_(15,0)+.1,MAN[:6],.3,.018,end=L_(15,2));fchoir(L_(15,2),(50,57,62,66,69),L_(15,4)-L_(15,2),.035)
fchoir(L_(15,4),(50,57,62,66,69,74,78),J['total']-L_(15,4)-.3,.065);chime(L_(15,4)+.3,.045)
END=P(15,4,'e')
add(hit,bell(F(50),10),END+.1,.1,0);add(hit,bell(F(62),9),END+.5,.05,.3);add(hit,bell(F(69),8),END+.9,.035,-.3)
mu=np.stack([verb(mu[:,0],2.4,.28),verb(mu[:,1],2.4,.28)],1)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.62*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.7*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.75
END=P(15,4,'e')+1.8
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
