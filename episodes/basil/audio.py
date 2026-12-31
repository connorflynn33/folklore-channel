# Original sound: the prefect's hall (braziers, a cold draught, chains, a chest, a drawn blade), Caesarea in winter (wind, snow underfoot),
# the valley at dawn, the map room, Basil's cell, the church at Epiphany (a packed nave chanting psalms); all synthesized here.
# Music: a held drone (ison) with chant in D, low strings and slow drums for the hall, choir and bells for the church.
import numpy as np,json,soundfile as sf,re,math
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(371)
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
# ===== ambience per set
Z1=lambda names:curve1(names)
def curve1(names,f=.12):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e[int(S[i]*sr):int(S[i+1]*sr)]=1
    k=int(f*sr);return np.convolve(e,np.ones(k)/k,'same')
CT,CY,VL,MP,CL,CH,CF=[curve1(n) for n in (['court:'],['city:cw'],['valley:vd'],['maproom:'],['cell:'],['church:'],['church:f'])]
wind=bp(rg.normal(size=N),180,1200)*(.55+.45*np.sin(2*np.pi*T*.09)*np.sin(2*np.pi*T*.05+1))
st2(wind,.07,CY,1300);st2(wind,.05,VL,900);st2(bp(rg.normal(size=N),400,2400)*(.6+.4*np.sin(2*np.pi*T*.13)),.012,CL,600)
st2(lp(rg.normal(size=N),250),.035,CT,700);st2(lp(rg.normal(size=N),200),.02,MP,500)
crack=np.zeros(N)
for t in np.arange(0,J['total'],.025):
    if rg.random()<.25:i=int(t*sr);crack[i:i+80]+=rg.normal(size=80)*np.exp(-np.arange(80)/14)*rg.uniform(.3,1)
st2(hpf(crack,1800),.07,CT,300);st2(hpf(crack,2200),.03,MP+CL,400)
# church: the murmur of a packed nave
st2(bp(rg.normal(size=N),200,1000)*(.7+.3*lp(rg.normal(size=N),2)*8),.02,CH+CF,800)
# a few birds over the valley at dawn
for k in range(12):
    for i,s in enumerate(SET):
        if s=='valley:vd':
            t=S[i]+.3+k*.55
            if t<S[i+1]-.3 and rg.random()<.5:x=tt(.2);add(fx,np.sin(2*np.pi*(3000+600*np.sin(2*np.pi*18*x))*x)*np.exp(-x*14),t,.008,rg.uniform(-.6,.6))
# footsteps in snow (crunch) and on stone
def crunch(t,g=.04,p=0):x=tt(.22);add(fx,bp(nz(.22),500,4000)*np.exp(-x*18)*(1+.6*np.sin(2*np.pi*90*x)),t,g,p)
for i in (8,):
    for t in np.arange(S[i]+.1,S[i+1],60/(3.4/(2*math.pi)*60)/2 if False else .46):crunch(t,.045,.1)
for i in (33,):
    for t in np.arange(S[i],S[i+1],.3):crunch(t,.025,rg.uniform(-.5,.5))
for i in (31,):
    for t in np.arange(S[i],S[i]+(S[i+1]-S[i])*.8,.52):step(t,.04,.2)
for i in (36,):
    for t in np.arange(S[i],S[i+1],.6):step(t,.035,0,1)
# the punishments: a chest lid creaks open, chains rattle, irons hiss in the coals, a blade is drawn
creak(S[14]+.15,1.0,.07,-.3,150)
for k in range(9):clank(S[15]+.05+k*.1+rg.uniform(0,.04),.03*(1-k/12),.3)
x=tt(1.1);add(fx,hpf(nz(1.1),3000)*np.exp(-x*3)*.6+bp(nz(1.1),800,3000)*np.exp(-x*5),S[16]+.05,.05,.2)
x=tt(1.4);add(fx,verb(bp(nz(1.4),2000,9000)*np.clip(x/.5,0,1)*np.exp(-np.clip(x-.5,0,9)*6)+.3*np.sin(2*np.pi*3150*x)*np.exp(-np.clip(x-.55,0,9)*3)*(x>.5),1.8,.4)[:len(x)],S[17]+.05,.06,.1)
for i,tt_ in ((14,0),(15,0),(16,0),(17,0)):thud(S[i]+.02,.22,0,48)
# the emperor staggers: a gasp of the crowd, the gift rattles
x=tt(1.3);add(fx,bp(nz(1.3),300,1800)*np.sin(np.pi*x/1.3),S[37]+.2,.05,0);clank(S[37]+.45,.025,.1)
# ===== music
A=lambda a,b,ns,g=.03,br=900:drone(a,b,ns,g,br)
def organ(t,ms,d,g=.02):
    for m in ms:
        x=tt(d);s=sum(np.sin(2*np.pi*F(m)*k*x)*a for k,a in((1,1),(2,.5),(3,.25),(4,.2),(6,.08)));add(mu,lp(s,2500)*np.clip(x/.25,0,1)*np.clip((d-x)/.5,0,1),t,g,(m%5-2)*.15)
def drum(t,g=.15,low=1):bodhran(t,g,low)
# chant phrases in D (mode of D with B natural), sung over an ison on D
CH1=[(62,2),(64,1),(65,1),(67,2),(65,1),(64,1),(62,3),(0,1)]
CH2=[(69,2),(67,1),(69,1),(71,2),(69,1),(67,1),(65,2),(64,1),(62,4)]
CH3=[(62,1),(65,1),(67,2),(69,3),(67,1),(65,1),(64,1),(62,4)]
# hook: low drone, a slow drum like a heartbeat, a single bell of judgement
A(0,S[2],[26,33,38],.045,500)
for t in np.arange(.3,S[2],1.1):drum(t,.12);drum(t+.28,.06)
add(hit,bell(F(38),6),.4,.06,0)
bow(S[1],[(50,4),(49,4)],.45,.02,end=S[2])
# title over Caesarea: ison and chant, strings
A(S[2],S[3],[38,45,50],.035,900);chant(S[2]+.2,CH1,.38,.03,end=S[3]);add(hit,bell(F(62),7),S[2]+.1,.05,.2)
# the map room and the emperor: low brass-like tones, drums; lamps going out: high strings falling
A(S[3],S[7],[26,33,38],.04,600);bow(S[3],[(50,3),(53,3),(52,3),(50,4)],.4,.02,end=S[6])
for t in np.arange(S[3],S[6],.8):drum(t,.07)
for k in range(14):x=tt(.4);add(fx,lp(nz(.4),2500)*np.exp(-x*10),S[6]+(S[7]-S[6])*rndj(k*7.7),.012,rg.uniform(-.5,.5))
bow(S[6],[(74,2),(72,2),(70,2),(69,4)],.22,.018,end=S[7]+.4)
# the one lamp still burning, Basil in the snow: warm ison, chant, a pluck pattern
A(S[7],S[11],[38,45,50],.032,1000);chant(S[7]+.3,CH3,.4,.028,end=S[11]);harp(S[8],S[11],[62,65,69,74,69,65],.3,.035)
# the prefect is sent; the hall: tense strings and drums
A(S[11],S[14],[26,33,38],.045,550);bow(S[11],[(50,3),(51,3),(50,3),(49,3)],.5,.025,end=S[14])
for t in np.arange(S[11],S[14],.7):drum(t,.08+.04*(t-S[11])/(S[14]-S[11]))
# each punishment: a hit
for i in (14,15,16,17):add(hit,lp(nz(1.5),180)*np.exp(-tt(1.5)*3),S[i],.25,0)
A(S[14],S[18],[25,32,37],.05,450)
# Basil's answers: the drone turns warm; each answer gets a rising phrase
A(S[18],S[27],[38,45,50],.035,900)
harp(S[19],S[20],[62,65,69,72,69,65],.34,.03)
chant(S[21]+.2,CH2,.34,.03,end=S[23]);bow(S[21],[(62,4),(64,4),(66,6)],.32,.018,end=S[23])
bow(S[24],[(57,4),(55,4),(57,6)],.32,.02,end=S[25])
choir(S[26]+.2,(50,57,62,66,69),S[27]-S[26],.05);for_k=[add(mu,bell(F(m),4)*.6,S[26]+1+k*.18,.03,(k-1.5)*.3) for k,m in enumerate((74,78,81,86))]
# Modestus stares: one high string; the answer: silence, then choir and bells
bow(S[27],[(81,6)],.55,.012,end=S[29]);A(S[27],S[29],[50,57],.015,500)
A(S[29],S[31],[38,45,50,57],.03,1100);choir(S[30],(50,57,62,66,69,74),S[31]-S[30]+.6,.06)
add(hit,bell(F(50),9),S[30]+.3,.08,0);add(hit,bell(F(62),8),S[30]+.9,.04,.3)
# beaten: low, defeated
A(S[31],S[33],[26,33,38],.03,600);bow(S[31],[(50,3),(48,3),(46,3),(45,4)],.4,.018,end=S[33])
# Epiphany: bells over the snow, then the psalms like thunder: a great men's chorus and organ
for k in range(6):add(hit,bell(F([62,69,66,74,62,69][k]),6)*.7,S[33]+.2+k*.55,.035,(k%3-1)*.4)
A(S[34],S[37],[26,38,45,50],.045,1100);organ(S[34],(38,50,57,62),S[37]-S[34],.02)
for v in (0,12):chant(S[34]+.1,CH2+CH1,.3,.06 if v==0 else .025,end=S[37])
# the stagger: everything drops away to a held string; the hand: a soft chord
bow(S[37],[(74,4)],.4,.015,end=S[38]);A(S[38],S[39],[38,45,50],.03,900);organ(S[38],(50,57,62,66),S[39]-S[38],.018)
# the funeral: slow chant, low and soft
A(S[39],S[41],[38,45],.035,800);chant(S[39]+.2,CH3+CH1,.46,.03,end=S[41])
# the feast: bells and choir
A(S[41],S[43],[38,45,50,54],.03,1300);choir(S[42],(50,57,62,66),S[43]-S[42],.035)
for k,m in enumerate((74,78,81,86,81,78)):add(mu,bell(F(m),4)*.6,S[41]+.3+k*.3,.03,(k-2.5)*.25)
# the close: the empty seat in near silence, then the chant and full choir, a last bell
A(S[43],S[44],[38,45],.025,700);bow(S[43],[(62,4),(61,4)],.5,.014,end=S[44])
A(S[44],J['total'],[38,45,50,54],.035,1300);chant(S[44]+.1,CH1+CH2,.33,.03,end=P(18,3)-.1);choir(P(18,3)-.1,(50,57,62,66,69,74),J['total']-P(18,3)-.3,.055)
harp(S[44],J['total']-1.2,[62,66,69,74,69,66],.3,.028)
END=P(18,3,'e')
add(hit,bell(F(50),10),END+.1,.1,0);add(hit,bell(F(62),9),END+.5,.05,.3);add(hit,bell(F(69),8),END+.9,.035,-.3)
mu=verb(mu.T,2.6,.3).T if False else np.stack([verb(mu[:,0],2.4,.28),verb(mu[:,1],2.4,.28)],1)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.62*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.7*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.75
END=P(18,3,'e')+1.8
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
