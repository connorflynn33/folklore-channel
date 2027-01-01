# Original sound for Saint Genevieve and the Huns: the burning plain (wind, fire, hooves), the Paris street (carts, sacks, a crowd),
# the baptistery, the road from Auxerre, the night road and the candle; all synthesized here.
# Music: a drone on E, women's chant, harp, flute, war drums and a horn for the Huns, choir and bells.
import numpy as np,json,soundfile as sf,re,math
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(451)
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
GS,GD,GM,GN,PD,PN,PM,BA=[curve1([n]) for n in ('gaul:gs','gaul:gd','gaul:gm','gaul:gn','paris:pd','paris:pn','paris:pm','bapt:')]
# ===== ambience
wind=bp(rg.normal(size=N),160,1100)*(.55+.45*np.sin(2*np.pi*T*.09)*np.sin(2*np.pi*T*.05+1))
st2(wind,.07,GS,1300);st2(wind,.04,GD+GM,900);st2(wind,.06,GN,1100);st2(wind,.03,PD+PM,700);st2(wind,.03,PN,700)
st2(lp(rg.normal(size=N),300),.05,GS,500)      # distant roar of fire
crackle(GS,.05);crackle(PN,.035)
st2(bp(rg.normal(size=N),250,1100)*(.7+.3*lp(rg.normal(size=N),2)*8),.016,PD,800)   # the street, people talking low
st2(bp(rg.normal(size=N),200,900)*(.6+.4*lp(rg.normal(size=N),3)*8),.026,PN,800)    # an angry crowd
st2(lp(rg.normal(size=N),220),.02,BA,500)
for i,s in enumerate(SET):   # birds on the road by day and at dawn
    if s in('gaul:gd','gaul:gm','paris:pm'):
        for k in range(int((S[i+1]-S[i])/.5)):
            if rg.random()<.45:t=S[i]+.2+k*.5;x=tt(.2);add(fx,np.sin(2*np.pi*(3200+700*np.sin(2*np.pi*16*x))*x)*np.exp(-x*14),t,.008,rg.uniform(-.6,.6))
# ===== effects
gallop(S[0],S[1]+.2,.06,0);gallop(S[5],S[6],.045,-.2);gallop(S[31],S[32],.04,.3,3,.9);gallop(S[38],S[39]+.2,.05,0)
for i in (4,5):
    for t in np.arange(S[i],S[i+1],.9):add(fx,lp(nz(1.2),400)*np.exp(-tt(1.2)*2),t,.03,rg.uniform(-.4,.4))
for t in np.arange(S[6],S[7],.2):step(t,.05,0)      # a man running in
x=tt(1.4);add(fx,bp(nz(1.4),300,1800)*np.sin(np.pi*x/1.4),S[6]+.5,.04,0)   # a cry goes through the street
for i in (1,7):
    for k in range(4):thud(S[i]+.3+k*.5,.06,rg.uniform(-.5,.5),80)   # sacks thrown on carts
for k in range(3):creak(S[8]+.2+k*1.0,1.1,.045,(k-1)*.4,140+k*20)   # cart wheels
for t in np.arange(S[8],S[9],.55):step(t,.03,.1)
for t in np.arange(S[9],S[9]+(S[10]-S[9])*.7,.5):step(t,.035,-.2,1)
for t in np.arange(S[21],S[23],.55):crunch(t,.03,.1)     # the archdeacon's steps on the road
for t in np.arange(S[34],S[35],.62):crunch(t,.025,0)
x=tt(1.6);add(fx,bp(nz(1.6),300,2500)*np.sin(np.pi*x/1.6)**2,S[35]+.1,.09,-.2)   # the gust that snuffs the candle
x=tt(.5);add(fx,bp(nz(.5),1500,6000)*np.exp(-x*8),S[35]+.75,.03,0)
chime(S[36]+(S[37]-S[36])*.45,.045)
x=tt(1.3);add(fx,bp(nz(1.3),300,1500)*np.sin(np.pi*x/1.3),S[36]+2.2,.03,0)   # the women gasp
# ===== music (E: drone on E, chant in the mode of E and A)
A_=lambda a,b,ns,g=.03,br=900:drone(a,b,ns,g,br)
C1=[(64,2),(66,1),(67,1),(69,2),(67,1),(66,1),(64,3),(0,1)]
C2=[(71,2),(69,1),(71,1),(72,2),(71,1),(69,1),(67,2),(66,1),(64,4)]
C3=[(64,1),(67,1),(69,2),(71,3),(69,1),(67,1),(66,1),(64,4)]
FL=[(76,2),(74,1),(71,1),(74,2),(76,1),(79,1),(76,3),(74,1),(71,2),(69,2),(71,4)]
# hook: war drums, a horn; then one voice for the woman
A_(0,S[2],[28,35,40],.045,500);war(.2,S[2]);horn(.4,40,2.2,.045);horn(1.9,43,1.8,.035)
A_(S[2],S[3],[40,47,52],.03,1000);fem(S[2]+.3,[(76,3),(74,1),(76,4)],.45,.035,end=S[3])
# title: harp, women's chant, a bell
A_(S[3],S[4],[40,47,52],.035,900);fem(S[3]+.2,C1,.36,.03,end=S[4]);harp(S[3],S[4],[64,67,71,76,71,67],.28,.03);add(hit,bell(F(64),7),S[3]+.1,.05,.2)
# Attila, fire, the news: drums and horn
A_(S[4],S[6],[28,35,40],.045,550);war(S[4],S[6],.12,.4);horn(S[4]+.1,40,1.6,.05);horn(S[5]+.1,39,1.8,.04)
add(hit,lp(nz(1.5),180)*np.exp(-tt(1.5)*3),S[4],.25,0)
A_(S[6],S[9],[28,35,40],.035,600);bow(S[6],[(52,2),(53,2),(52,2),(55,2),(53,2),(52,3)],.5,.02,end=S[9])
for t in np.arange(S[6],S[9],.55):drum(t,.05,0)
# Genevieve steps out: warmth, harp, a melody on strings, a swell for "God will spare this city"
A_(S[9],S[16],[40,47,52],.033,1000);harp(S[9],S[15],[64,68,71,76,71,68],.3,.03)
bow(S[11],[(64,3),(66,3),(68,6)],.35,.02,end=S[12]);bow(S[12],[(71,4),(69,2),(68,2),(66,4)],.3,.018,end=S[15])
fchoir(S[15],(52,59,64,68,71),S[16]-S[15]+.4,.05);add(hit,bell(F(64),7),S[15]+.2,.05,0)
# the baptistery: women's chant through the night
A_(S[16],S[18],[40,47],.035,800);fem(S[16]+.2,C3+C1,.4,.04,end=S[18]);harp(S[17],S[18],[64,71,76,79,76,71],.34,.022)
# night, fear turning ugly: low drone, heartbeat, a dark string
A_(S[18],S[21],[27,34,39],.05,450)
for t in np.arange(S[18],S[21],.75):drum(t,.1);drum(t+.22,.05)
bow(S[18],[(51,3),(52,3),(51,3),(50,4)],.5,.025,end=S[21])
add(hit,lp(nz(1.5),180)*np.exp(-tt(1.5)*3),S[20],.2,0)
# the road from Auxerre: a flute over harp; the memory of Germanus
A_(S[21],S[25],[40,47,52],.03,1100);harp(S[21],S[25],[64,67,71,74,71,67],.3,.03);whistle(S[21]+.3,FL,.32,.028,.1,end=S[23])
fchoir(S[23],(52,59,64,67),S[24]-S[23],.03);whistle(S[24]+.1,[(71,3),(69,1),(67,2),(64,4)],.34,.024,.1,end=S[25])
# "leave her alone": the choir builds; a bell as the halo comes
A_(S[25],S[27],[40,47,52,56],.035,1100);fchoir(S[25],(52,59,64,68),S[26]-S[25],.03);fchoir(S[26],(52,59,64,68,71,76),S[27]-S[26]+.5,.055)
add(hit,bell(F(52),9),S[26]+.6,.08,0);add(hit,bell(F(64),8),S[26]+1.1,.04,.3)
# the anger breaks: everyone sings
A_(S[27],S[30],[40,47,52],.035,1000);chant(S[27]+.1,C2,.33,.03,end=S[30]);fem(S[28],C1+C3,.33,.035,end=S[30])
# Attila turns away: a last horn, far off; hooves fade
A_(S[30],S[32],[28,35,40],.03,600);horn(S[30]+.2,40,2.2,.035,-.2);horn(S[31]+.5,40,3,.02,.3)
for t in np.arange(S[30],S[31]+1.5,.42):drum(t,.05*(1-(t-S[30])/(S[31]+1.5-S[30])))
# the Life; Paris at dawn: harp and bells
A_(S[32],S[34],[40,47,52],.028,900);harp(S[32],S[34],[64,67,71,76,79,76,71,67],.27,.026)
for k in range(6):add(hit,bell(F([64,71,68,76,64,71][k]),6)*.7,S[33]+.2+k*.55,.03,(k%3-1)*.4)
# the candle: night, a thin voice; the gust, silence; a chime and the choir as it lights
A_(S[34],S[36],[40,47],.025,700);fem(S[34]+.3,[(76,3),(74,2),(71,3)],.42,.022,end=S[35]+.3)
A_(S[36]+1.2,S[37],[40,47,52],.03,1100);fchoir(S[36]+1.3,(52,59,64,68,71,76),S[37]-S[36]-1.1,.05)
# patron and feast: bells and choir
A_(S[37],S[38],[40,47,52,56],.033,1300);fchoir(S[37],(52,59,64,68),S[38]-S[37],.035)
for k,m in enumerate((76,80,83,88,83,80)):add(mu,bell(F(m),4)*.6,S[37]+.3+k*.32,.03,(k-2.5)*.25)
# the close: drums for fear, a woman's voice for prayer, full choir and bells
A_(S[38],S[39],[28,35,40],.04,500);war(S[38],S[39],.1,.42);horn(S[38]+.1,40,1.8,.035)
A_(S[39],J['total'],[40,47,52,56],.035,1300);fem(S[39]+.1,[(76,3),(74,1),(76,4)],.42,.04,end=S[40]);fchoir(S[40],(52,59,64,68,71,76),J['total']-S[40]-.3,.055)
harp(S[40],J['total']-1.2,[64,68,71,76,71,68],.3,.028)
END=P(16,3,'e')
add(hit,bell(F(52),10),END+.1,.1,0);add(hit,bell(F(64),9),END+.5,.05,.3);add(hit,bell(F(71),8),END+.9,.035,-.3)
mu=np.stack([verb(mu[:,0],2.4,.28),verb(mu[:,1],2.4,.28)],1)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.62*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.7*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.75
END=P(16,3,'e')+1.8
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
