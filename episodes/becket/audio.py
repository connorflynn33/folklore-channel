import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound: Canterbury at dusk (wind, rooks, a far bell), knights' boots and mail on stone, the great door creaking and the bolt,
# a king's hall (fire, goblets, a thrown cup), hooves, a cheering crowd, a sword drawn, a candle snuffed.
# Music: D minor, low strings and drum for the knights, an original plainchant line for the monks, bells, a rising choir at the close.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1170)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];OPEN,BURST,FALL,LAST=C['knocks']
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
ext=zone(('ext:cd','ext:dawn','ext:night'));cat=zone(('cat:dusk','cat:night','cat:day'));hall=zone(('hall',))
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
def verb(x,dec=2.2,g=.35):
    L=int(dec*sr);ir=rg.normal(size=L)*np.exp(-np.arange(L)/sr*6.9/dec);ir=lp(ir,3500);from scipy.signal import fftconvolve;return x+g*fftconvolve(x,ir)[:len(x)]/np.sqrt(L)*8
wind=lp(rg.normal(size=N),450)*(.55+.45*np.sin(2*np.pi*T*.09)*np.sin(2*np.pi*T*.031+1))
st2(wind,.07,ext,1800);st2(lp(rg.normal(size=N),300),.03,cat,700)   # the big stone room hum
st2(lp(wind,250),.03,cat,2400)
cr=hpf(rg.normal(size=N),1200)*(rg.random(N)<.006)*rg.random(N)*3;st2(lp(cr,7000),.05,hall,300);st2(lp(rg.normal(size=N),180),.05,hall,600)  # fire
def rook(t,g=.03,p=0):
    x=tt(.22);f=520*(1-.3*x/.22);ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,9));add(fx,bp(s,500,2400)*np.sin(np.pi*x/.22)**1.5*(1+.4*np.sin(2*np.pi*30*x)),t,g,p)
for i,nm in enumerate(SET):
    if nm=='ext:cd':
        for t in np.arange(S[i]+.4,S[i+1]-.3,1.7):
            if rg.random()<.6:rook(t,.025,rg.uniform(-.7,.7))
# ===== effects
def step(t,g=.08,p=0,mail=1):
    x=tt(.15);add(fx,(np.sin(2*np.pi*70*x)*np.exp(-x*45)+.5*bp(nz(.15),150,1200)*np.exp(-x*40)),t,g,p)
    if mail:y=tt(.25);add(fx,hpf(nz(.25),4500)*np.exp(-y*14)*(1+np.sin(2*np.pi*60*y)),t+.01,g*.35,p)
def hoof(g=.12,p=0,t=0):x=tt(.12);add(fx,(np.sin(2*np.pi*90*x)*np.exp(-x*40)+.6*bp(nz(.12),200,1600)*np.exp(-x*35)),t,g,p)
def creak(t,d=1.4,g=.06,p=0,f0=180):x=tt(d);f=f0+60*np.sin(2*np.pi*.7*x)+40*rg.normal(size=len(x)).cumsum()/sr*3;ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,12))*(1+.6*np.sin(2*np.pi*23*x));add(fx,bp(s,250,2400)*np.sin(np.pi*x/d),t,g,p)
def thud(t,g=.2,p=0,f=55):x=tt(1.2);add(hit,verb(np.sin(2*np.pi*f*x*(1-.3*x))*np.exp(-x*5)+.5*lp(nz(1.2),500)*np.exp(-x*9),1.6,.5)[:len(x)],t,g,p)
def clank(t,g=.08,p=0):x=tt(.8);add(fx,(np.sin(2*np.pi*1180*x)+.6*np.sin(2*np.pi*2870*x)+.3*np.sin(2*np.pi*4410*x))*np.exp(-x*7)+.4*hpf(nz(.8),2000)*np.exp(-x*30),t,g,p)
def swoosh(d=.7):t=tt(d);return bp(nz(d),300,2500)*np.sin(np.pi*t/d)**2
def draw(t,g=.1):x=tt(.5);add(fx,hpf(nz(.5),2500)*np.sin(np.pi*x/.5)*np.exp(-x*2),t,g*.6,.2);y=tt(2.5);add(fx,(np.sin(2*np.pi*2460*y)+.5*np.sin(2*np.pi*3710*y)+.3*np.sin(2*np.pi*5230*y))*np.exp(-y*2.2),t+.45,g*.25,.2)
# knights walking (hook), in the cloister, bursting in
for k in range(4):
    for t in np.arange(S[0]+k*.17,S[2],.68):step(t,.06,(k-1.5)*.3)
for k in range(4):
    for t in np.arange(S[20]+k*.17,S[21],.68):step(t,.07,.4+(k-1.5)*.15)
for k in range(4):
    for t in np.arange(BURST+.2+k*.15,S[26],.6):step(t,.08,(k-1.5)*.3)
# monks running, doors
for t in np.arange(S[2],S[3],.3):step(t,.04,rg.uniform(-.4,.4),0)
creak(S[2]+.2,1.3,.05,0,160);thud(S[3]-.1,.16);creak(OPEN-.15,1.6,.06,0,140)
creak(S[22]+.1,1.4,.05,0,170);thud(S[23]-.15,.14);clank(S[23]-.05,.05)
thud(BURST,.35,0,48);creak(BURST+.05,.8,.07,0,120)
draw(P(10,0)+.6,.12)
# hall: laughter-free clink, the cup thrown
clank(S[7]+.7,.04,.3);clank(S[7]+1.0,.035,-.2)
add(fx,swoosh(.4),S[15]+(S[16]-S[15])*.5,.12,.2);thud(S[15]+(S[16]-S[15])*.37,.1,0,90);clank(S[16]-.35,.09,.4);clank(S[16]-.15,.05,.5)
# crowd cheering
def cheer(a,b,g=.05):
    for j in range(7):
        t=a+rg.uniform(0,.3)
        while t<b-.4:
            x=tt(.5);f=rg.uniform(160,320)*(1+.2*np.sin(np.pi*x/.5));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,10))
            add(fx,(bp(s,500,1500)+.4*bp(nz(.5),800,3500))*np.sin(np.pi*x/.5),t,g/2,rg.uniform(-.7,.7));t+=rg.uniform(.4,.9)
cheer(S[14],S[15],.06)
# exile and penance: slow steps on the road
for t in np.arange(S[13],S[14],.5):step(t,.04,0,0)
for t in np.arange(S[35],S[36],.62):step(t,.035,0,0)
# riding
for k in range(4):
    for t in np.arange(S[18]+k*.08,S[19],.33):hoof(.05,(k-1.5)*.3,t)
# swords raised, the candle snuffed
for k in range(4):draw(S[32]+.5+k*.22,.07)
x=tt(.6);add(fx,bp(nz(.6),300,2500)*np.exp(-x*9),FALL-.02,.12,0)
draw(S[37]+.2,.09)
# ===== music: D minor
def bow(t,notes,beat,g=.03,p=0,end=1e9):
    for m,b in notes:
        if t>=end:break
        d=max(.3,min(b*beat*1.03,end-t))
        if m:
            x=tt(d);f=F(m)*(1+.007*np.sin(2*np.pi*5.2*x)*np.clip((x-.2)/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k*(1 if k%2 else .7) for k in range(1,10))
            add(mu,lp(s,3000)*np.clip(x/.12,0,1)*np.clip((d-x)/.2,0,1),t,g,p)
        t+=b*beat
A=lambda a,b,ns,g=.035,br=800:drone(a,b,ns,g,br)
def horn(t,m,d,g=.03,p=0):add(mu,tone(m,d,1800,3.5),t,g,p)
def drum(t,g=.2):x=tt(.6);add(mu,np.sin(2*np.pi*48*x*(1-.35*x))*np.exp(-x*7)+.3*lp(nz(.6),300)*np.exp(-x*12),t,g,0)
# hook: low drone and a drum pulse for the knights, a held chord at "open them"
A(0,S[4],[26,33,38],.04,600)
for t in np.arange(.2,P(0,2),.68):drum(t,.14)
horn(P(0,3)-.1,50,2.4,.03);horn(P(0,3)-.1,57,2.4,.025,.3)
add(hit,bell(F(50),9),OPEN+.05,.1,0)
# title: bell, chant fragment
A(S[5],S[6],[26,38,45],.035,900);chant(S[5]+.3,[(62,1),(64,1),(65,2),(64,1),(62,1),(60,1),(62,3)],.4,.03,end=S[6])
# his life: pizzicato-like psaltery, a warm horn line
A(S[6],S[11],[38,45],.03,900);harp(S[6],S[11],[62,69,74,69,65,72,77,72,60,67,72,67,62,69,74,69],.34,.034)
bow(S[7]+.3,[(74,2),(72,1),(70,1),(69,3),(0,1),(70,2),(69,1),(67,1),(65,4),(0,1),(67,2),(69,2),(70,2),(72,2),(74,6)],.38,.022,end=S[11])
# the hair shirt: a lone chant in the dark
A(S[11],S[12],[38,45],.025,500);chant(S[11]+.2,[(62,2),(65,1),(64,1),(62,2),(60,1),(62,3)],.36,.03,end=S[12])
# conflict and exile
A(S[12],S[15],[26,33,38,41],.035,700)
for t in np.arange(S[12],S[13],.9):drum(t,.08)
bow(S[13]+.2,[(69,3),(67,1),(65,2),(64,2),(62,6)],.42,.024,end=S[14])
harp(S[14],S[15],[62,66,69,74,69,66],.22,.035)
# rage, the turbulent priest, the riders: drum, low brass
A(S[15],S[19],[26,33,39],.04,600)
for t in np.arange(S[15],S[19],.68):drum(t,.12 if t<S[18] else .16)
horn(S[16]+.1,38,3,.03);horn(S[16]+.1,45,3,.025);horn(S[17],39,2.6,.03)
# vespers: the monks' chant (in the stone room)
CH=[(62,1),(62,1),(64,1),(65,2),(64,1),(65,1),(67,2),(65,1),(64,1),(62,2),(0,1),(65,1),(67,1),(69,2),(67,1),(65,1),(64,1),(62,3)]
ch=np.zeros((N,2));mu_=mu;mu=ch;chant(S[19],CH,.42,.05,end=S[20]+.8);mu=mu_
mu[:,0]+=verb(ch[:,0],2.6,.5);mu[:,1]+=verb(ch[:,1],2.6,.5)
A(S[20],S[24],[26,33,38],.035,600)
for t in np.arange(S[20],S[24],.9):drum(t,.08)
horn(S[23],50,2.5,.025);horn(S[23],57,2.5,.02,.3)
# burst in: hit; standoff: tense drone and tolling
add(hit,tone(26,2.5,400)+tone(38,2.5,600),BURST,.09,0)
A(S[24],S[30],[26,33,39,44],.035,700)
for t in np.arange(S[26],S[30],2.4):add(hit,bell(F(38),5),t,.04,0)
bow(S[27]+.1,[(62,2),(65,2),(69,4),(67,2),(65,2),(64,4)],.45,.02,end=S[30])
# last words: hushed choir; the fall: silence, then one deep bell
choir(S[30],(50,57,62,65),FALL-.4-S[30],.04)
A(S[30],FALL-.3,[26,38],.03,500)
add(hit,bell(F(38),10),FALL+.4,.13,0)
# saint and penance: D major dawns
A(S[34],S[37],[38,45,50,54],.035,1100);choir(S[34],(50,57,62,66),S[36]-S[34],.035)
harp(S[34],S[37],[62,66,69,74,78,74,69,66],.3,.035)
bow(S[35]+.3,[(74,2),(76,1),(78,1),(76,3),(74,1),(73,2),(74,6)],.42,.022,end=S[37])
# the close: four swords (low), the door, the choir rises
A(S[37],S[38],[26,33,38],.035,600);horn(S[37],38,2.2,.03)
A(S[38],J['total'],[38,45,50,57],.04,1200);choir(S[38],(50,57,62,66),LAST-S[38],.035);choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.4,.05)
harp(S[38],J['total']-1,[50,57,62,66,69,74,69,66],.3,.035)
bow(LAST+.3,[(74,2),(76,1),(78,1),(81,3),(78,1),(76,2),(74,6)],.42,.024,end=J['total']-1)
END=P(18,4,'e')
add(hit,bell(F(50),10),END+.1,.12,0);add(hit,bell(F(62),9),END+.5,.06,.3);add(hit,bell(F(69),8),END+.9,.04,-.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.45
END=P(18,4,'e')+2.0
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
