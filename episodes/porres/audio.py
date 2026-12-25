import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: a Lima cloister (fountain, doves, small birds), a quiet linen room by day and with crickets by night,
# a broom, sandals, scissors, cloth, mice squeaking and pattering, bells.
# Music: a colonial guitar (plucked), a quena-like flute, a cajon for the march of the mice, a soft choir and bells.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1639)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];MICE,POI,HOLES,OPEN,LINE,LAST=C['knocks']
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
cl=zone(('cl:day','cl:dawn','cl:gold'));dusk=zone(('cl:dusk',));rmd=zone(('rm:day',));rmn=zone(('rm:night',))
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
# ===== ambience
# cloister: a fountain's trickle, doves and small birds, a far murmur of the city
fnt=bp(rg.normal(size=N),900,5000)*(.6+.4*np.sin(2*np.pi*T*1.7)*np.sin(2*np.pi*T*.37))
st2(fnt,.022,cl+dusk*.6,700)
st2(lp(rg.normal(size=N),300)*(.6+.4*np.sin(2*np.pi*T/7)),.05,cl+dusk,2400)
def chirp(d=.09,f0=3800):t=tt(d);f=f0*(1+.25*np.sin(np.pi*t/d))+rg.uniform(-300,300);ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)*np.sin(np.pi*t/d)
def coo(d=.9):t=tt(d);f=520-90*t/d;ph=2*np.pi*np.cumsum(f)/sr;return lp(np.sin(ph)+.3*np.sin(2*ph),900)*np.sin(np.pi*t/d)**2*(.6+.4*np.sin(2*np.pi*5*t))
for t in np.arange(0,J['total'],.37):
    z=np.interp(t,T,cl+rmd*.25)
    if z>.3 and rg.random()<.35:
        for k in range(rg.integers(1,4)):add(amb,chirp(rg.uniform(.05,.11),rg.uniform(3000,5200)),t+k*.1,.01*z,rg.uniform(-.8,.8))
for t in np.arange(1,J['total'],4.3):
    if np.interp(t,T,cl)>.5:add(amb,coo(),t+rg.random(),.03,rg.uniform(-.6,.6));add(amb,coo(.7),t+1.1,.025,rg.uniform(-.6,.6))
# rooms: a low room tone; at night crickets through the window
st2(lp(rg.normal(size=N),200),.03,rmd+rmn,500)
cr=np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*T*28)>.3)*(np.sin(2*np.pi*T*1.1)>-.2)
st2(cr,.006,rmn+dusk*.8,300)
# ===== effects
def squeak(d=.12,f0=3200):t=tt(d);f=f0*(1+.35*np.sin(np.pi*t/d*1.3))*(1+.08*np.sin(2*np.pi*35*t));ph=2*np.pi*np.cumsum(f)/sr;return (np.sin(ph)+.2*np.sin(2*ph))*np.sin(np.pi*t/d)**1.5
def tick():x=tt(.012);return hpf(nz(.012),3000)*np.exp(-x*400)
def patter(a,b,rate=40,g=.04,p=0):
    for t in np.arange(a,b,1/rate):add(fx,tick(),t+rg.random()/rate,g*rg.uniform(.4,1),p+rg.uniform(-.5,.5))
def sweepS(d=.55):t=tt(d);return bp(nz(d),1500,7000)*np.sin(np.pi*t/d)**2
def step(g=.12,p=0,t=0):x=tt(.09);add(fx,bp(nz(.09),120,1800)*np.exp(-x*45),t,g,p)
# broom swishes: the sweep cycle of 3.2 rad/s, one stroke each half cycle
for a,b in((S[0],S[2]),(S[5],S[6]),(S[26],S[28])):
    for t in np.arange(a+.1,b,np.pi/3.2):add(fx,sweepS(),t,.06,.15)
# Martin's and the friars' sandals
for t in np.arange(S[0],S[2],.68):step(.05,.1,t)
for t in np.arange(S[4],S[5],.36):step(.08,rg.uniform(-.4,.4),t)
for t in np.arange(S[14],S[14]+1.4,.36):step(.12,.4,t)
for t in np.arange(S[26],S[28],.68):step(.06,0,t)
for t in np.arange(S[29],S[30],.7):step(.07,0,t)
# scissors
for t in np.arange(S[6]+.05,S[7],.22):x=tt(.05);add(fx,hpf(nz(.05),2500)*np.exp(-x*90),t,.12,.2);add(fx,np.sin(2*np.pi*5200*x)*np.exp(-x*120),t+.01,.03,.2)
# a cup set down by the sick bed
x=tt(.3);add(fx,(np.sin(2*np.pi*900*x)+.5*np.sin(2*np.pi*1450*x))*np.exp(-x*25),S[7]+.6,.05,.3)
# folding cloth
for a,b in((S[9],S[10]),(S[30],S[31])):
    for t in np.arange(a+.2,b,1.3):add(fx,bp(nz(.4),500,4000)*np.sin(np.pi*tt(.4)/.4)**2,t,.08,-.1)
# the sheet shaken open, and the holes
add(fx,bp(nz(.5),300,3500)*np.sin(np.pi*tt(.5)/.5)**.5,P(5,1)+.1,.3,0);add(fx,bp(nz(.25),400,3000)*np.exp(-tt(.25)*12),P(5,1,'e')-.1,.2,0)
# mice: squeaks and the patter of small feet
for t in np.arange(MICE-.05,S[14],.21):
    if rg.random()<.6:add(fx,squeak(rg.uniform(.07,.14),rg.uniform(2600,4200)),t,.05 if t>S[13] else .07,rg.uniform(-.7,.7))
patter(S[13],S[14],30,.03)
for t in np.arange(MICE-.05,S[14],.12):add(fx,bp(nz(.05),2000,7000)*np.exp(-tt(.05)*60),t+rg.random()*.1,.015,rg.uniform(-.6,.6))  # nibbling
add(fx,squeak(.1,3500),S[17]+.5,.05,-.2);add(fx,squeak(.14,3100),S[17]+1.6,.05,-.2)
add(fx,squeak(.09,3800),S[18]+.4,.04,-.3);add(fx,squeak(.16,3000),P(9,1,'e')-.2,.05,0)
add(fx,squeak(.1,3600),S[20]+.6,.035,0);add(fx,squeak(.08,4000),S[21]+.8,.03,0)
add(fx,squeak(.1,3900),S[23]+.1,.05,-.3);patter(S[23],S[23]+1.6,34,.035,-.3)
patter(S[25],S[29],48,.03);patter(S[0],S[2],40,.022)
for t in np.arange(S[25],S[29],.4):
    if rg.random()<.5:add(fx,squeak(rg.uniform(.06,.12),rg.uniform(2800,4500)),t,.025,rg.uniform(-.8,.8))
for t in np.arange(S[32]+.5,S[32]+5,1.1):add(fx,squeak(rg.uniform(.06,.1),rg.uniform(3200,4200)),t,.025,rg.uniform(-.6,.6))
def swoosh(d=.7):t=tt(d);return bp(nz(d),300,2500)*np.sin(np.pi*t/d)**2
add(fx,swoosh(.8),S[2]-.2,.15,-.3);add(fx,swoosh(.9),S[18]-.3,.15,.3);add(fx,swoosh(.8),S[24]-.25,.15,-.2)
# ===== music
def cajon(t,g=.2,slap=0):x=tt(.25);s=(np.sin(2*np.pi*70*x*(1-.5*x))*np.exp(-x*18) if not slap else .6*bp(nz(.25),600,5000)*np.exp(-x*30)+.3*np.sin(2*np.pi*190*x)*np.exp(-x*30));add(mu,s,t,g,0)
def guitar(a,b,seq,step=.25,g=.05,acc=4):
    t=a;k=0
    while t<b-.25:
        m=seq[k%len(seq)]
        if m:add(mu,pk(m),t,g*(1.3 if k%acc==0 else 1),(k%3-1)*.3)
        t+=step;k+=1
def flute(t,notes,beat,g=.03,p=.15,end=1e9):whistle(t,notes,beat,g,p,end)
# D major / D minor, a colonial guitar, a quena-like flute, cajon for the march
# hook: the little march
drone(0,S[2],[38,45],.03,700)
guitar(0.2,S[2]-.1,[50,57,62,57,54,57,62,57,55,59,62,59,57,61,64,61],.25,.05)
for k,t in enumerate(np.arange(.2,S[2]-.1,.5)):cajon(t,.12 if k%2==0 else .07,k%2)
flute(1.0,[(74,1),(76,1),(78,2),(76,1),(74,1),(73,2),(74,1),(76,1),(78,1),(81,1),(79,2),(78,2),(76,4)],.25,.026,end=S[2])
# title: bell and an open arpeggio
add(hit,bell(F(62),9),S[2]+.1,.08);drone(S[2],S[3],[38,45,50],.035,900);guitar(S[2]+.2,S[3],[50,57,62,66,69,66,62,57],.3,.045)
# his life: gentle guitar, the flute's song
drone(S[3],S[9],[38,45],.03,800)
guitar(S[3],S[9]-.1,[50,57,62,57,47,54,59,54,43,50,55,50,45,52,57,61],.3,.042)
flute(S[3]+.4,[(74,2),(73,1),(71,1),(69,3),(0,1),(71,2),(73,1),(74,1),(76,4),(0,2),(78,2),(76,1),(74,1),(73,2),(71,2),(69,4),(0,2),(71,2),(74,2),(73,2),(74,6)],.34,.026,end=S[8])
choir(S[8],(50,57,62,66),S[9]-S[8],.03);add(hit,bell(F(74),6),S[8]+.3,.05,.3)
guitar(S[9],S[11],[62,0,66,0,69,0,66,0],.3,.035)
# holes: everything stops, a low sting
add(hit,tone(38,2.5,500)+tone(39,2.5,500),HOLES-.05,.06,0)
# mice everywhere: nervous pizzicato in D minor
drone(S[12],S[14],[38,44],.03,600)
guitar(S[12],S[14],[62,65,62,69,62,65,70,69],.14,.035,8)
# poison: low and dark
drone(S[14],S[16],[33,40,46],.05,500);add(hit,tone(34,2.2,400),POI-.05,.08,0);add(mu,tone(75,S[16]-POI,2500),POI,.008,.3)
# mercy: warm and tender
drone(S[16],S[18],[38,45,50],.03,900);guitar(S[16]+.1,S[18],[50,57,62,66,62,57],.32,.04)
# night: a lullaby, high plucks like a music box, the flute low
drone(S[18],S[24],[38,45,57],.03,700)
guitar(S[18],S[24]-.2,[74,0,78,0,81,0,78,0,76,0,79,0,74,0,0,0],.28,.03)
flute(S[19]+.2,[(69,2),(71,1),(73,1),(74,3),(0,1),(76,2),(74,1),(73,1),(71,2),(69,4),(0,2),(66,2),(69,2),(71,2),(69,6)],.4,.024,end=S[23])
add(hit,bell(F(81),5),OPEN+.5,.03,.3)
# morning: the full march, cajon and flute
drone(S[24],S[28],[38,45,50],.035,1000)
guitar(S[24],S[28],[50,57,62,57,54,57,62,57,55,59,62,59,57,61,64,61],.25,.05)
for k,t in enumerate(np.arange(S[24],S[28],.25)):cajon(t,.16 if k%4==0 else .06,k%4==2)
flute(S[25],[(74,1),(76,1),(78,2),(76,1),(74,1),(73,2),(74,1),(76,1),(78,1),(81,1),(79,2),(78,2),(76,2),(74,1),(76,1),(78,2),(81,2),(83,1),(81,1),(78,2),(76,2),(74,4)],.25,.03,end=S[28])
# the promise kept: warm, the choir comes in
drone(S[28],S[31],[38,45,50,57],.035,1000);choir(S[28],(50,57,62,66),S[30]-S[28],.025)
guitar(S[28],S[31],[50,57,62,66,69,66,62,57,47,54,59,62,66,62,59,54],.28,.04)
flute(S[29],[(78,2),(76,1),(74,1),(76,3),(0,1),(74,2),(73,1),(71,1),(69,4)],.36,.024,end=S[31])
# the legend: low and quiet
drone(S[31],S[32],[38,45],.03,600);guitar(S[31],S[32],[50,0,57,0,62,0,57,0],.4,.03)
# close: everything, then bells
drone(S[32],J['total'],[38,45,50,57],.04,1200);choir(S[32],(50,57,62,66,69),LAST-S[32],.03);choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.4,.045)
guitar(S[32],J['total']-1,[50,57,62,66,69,74,69,66],.3,.04)
flute(S[32]+.6,[(74,2),(76,1),(78,1),(81,3),(78,1),(76,2),(74,6)],.44,.026,end=J['total']-1)
add(hit,bell(F(62),10),P(18,3,'e')+.1,.12,0);add(hit,bell(F(74),9),P(18,3,'e')+.5,.06,.3);add(hit,bell(F(81),8),P(18,3,'e')+.9,.04,-.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.45
END=P(18,3,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
