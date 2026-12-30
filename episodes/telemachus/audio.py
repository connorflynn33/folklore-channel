# Original sound: the amphitheatre (a vast crowd that murmurs, cheers, falls silent and rages), sword clashes, footsteps on sand,
# thrown stones, a Roman street on a feast day, desert wind at dawn, the emperor's chamber; all synthesized here.
# Music: D phrygian-dominant drones, oud-like plucks and frame drums for the East; horns and drums for the arena; organ and choir; bells.
import numpy as np,json,soundfile as sf,re,math
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(404)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];ST0,ST1=C['knocks']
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
# ===== crowd level per shot, read from each shot's crowd settings
lev=np.zeros(len(SET));ang=np.zeros(len(SET))
for i,l in enumerate(LINES):
    if not SET[i].startswith('arena') or SET[i]=='arena:ak':continue
    m=re.search(r"c:\{([^}]*)\}",l);d=m.group(1) if m else ''
    ch=re.search(r"cheer:([\d.]+)",d);lev[i]=float(ch.group(1)) if ch else .3
    if 'anger' in d:ang[i]=1;lev[i]=1
    if 'still:1' in d:lev[i]=.03
    if 'still:ss' in d:lev[i]=.15
def curve(v,f=.18):
    e=np.zeros(N)
    for i in range(len(SET)):a,b=int(S[i]*sr),int(S[i+1]*sr);e[a:b]=v[i]
    k=int(f*sr);return np.convolve(e,np.ones(k)/k,'same')
CL,AN=curve(lev),curve(ang)
arena=curve(np.array([1. if s.startswith('arena') and s!='arena:ak' else 0 for s in SET]),.1)
# crowd: many voices as band-limited noise with slow random swells, brighter and louder as they cheer
base=bp(rg.normal(size=N),250,1800)*(.7+.3*lp(rg.normal(size=N),2)*8);roar=bp(rg.normal(size=N),400,3200)*(.6+.4*np.abs(np.sin(2*np.pi*T*1.7)*np.sin(2*np.pi*T*.63)))
wav=sum(np.sin(2*np.pi*(1.3+k*.37)*T+k)*.25 for k in range(5))
st2(base,.05,arena*(.25+.75*CL),900);st2(roar,.07,arena*CL**1.5*(1+.25*wav),1300)
shout=bp(rg.normal(size=N),180,900)*(np.sin(2*np.pi*T*2.2)>.3);st2(shout,.09,arena*AN,700)
st2(lp(rg.normal(size=N),300),.03,arena*(1-CL*.5),500)
# evening wind in the empty arena, desert wind, the street, the chamber
ev=curve(np.array([1. if s=='arena:ak' else 0 for s in SET]),.1);ds=curve(np.array([1. if s.startswith('desert') else 0 for s in SET]),.1)
stt=curve(np.array([1. if s=='street:' else 0 for s in SET]),.1);pal=curve(np.array([1. if s=='palace:' else 0 for s in SET]),.1)
wind=bp(rg.normal(size=N),200,1400)*(.6+.4*np.sin(2*np.pi*T*.11)*np.sin(2*np.pi*T*.07+1));st2(wind,.05,ev,1500);st2(wind,.07,ds,1100)
st2(bp(rg.normal(size=N),300,2000)*(.7+.3*np.sin(2*np.pi*T*.9)),.04,stt,800)
crack=np.zeros(N)
for t in np.arange(0,J['total'],.03):
    if rg.random()<.22:i=int(t*sr);crack[i:i+60]+=rg.normal(size=60)*np.exp(-np.arange(60)/12)*rg.uniform(.3,1)
st2(hpf(crack,2000),.06,pal,300);st2(lp(rg.normal(size=N),220),.03,pal,800)
for k in range(10):
    t=S[9]+.5+k*.7
    if t<S[13]:x=tt(.25);add(fx,np.sin(2*np.pi*(2600+400*np.sin(2*np.pi*14*x))*x)*np.exp(-x*12),t,.006,.6)   # a small desert bird
# footsteps
for i,nm in enumerate(SET):
    if nm=='street:':
        for t in np.arange(S[i],S[i+1],.27):step(t,.02,rg.uniform(-.7,.7),1)
for t in np.arange(S[13],S[14],.5):step(t,.03,0,1)
for t in np.arange(S[23],S[24],.17):step(t,.05,.1,1)
for t in np.arange(S[18],S[19],.42):step(t,.025,-.3,1)
# sword clashes, read from the shots where the two men fight
def clank(t,g=.08,p=0):x=tt(1.0);f=rg.uniform(.9,1.15);add(fx,verb(np.concatenate([(np.sin(2*np.pi*1180*f*x)+.6*np.sin(2*np.pi*2870*f*x)+.3*np.sin(2*np.pi*4410*f*x))*np.exp(-x*9)+.5*hpf(nz(1.0),2000)*np.exp(-x*35),np.zeros(sr)]),1.4,.35)[:2*sr],t,g,p)
for i,l in enumerate(LINES):
    if 'fight(s,t' not in l:continue
    r=3.72 if 'fight(s,t*1.2' in l else 3.1;end=S[i+1]-(.12*(S[i+1]-S[i]) if 'ss(.85,1,u)' in l else 0)
    k=math.ceil((S[i]*r-math.pi/2)/math.pi)
    while (k*math.pi+math.pi/2)/r<end:
        t=(k*math.pi+math.pi/2)/r;g=.09 if i in(5,19,22,23) else .05;clank(t,g,rg.uniform(-.3,.3));k+=1
# Telemachus drops onto the sand
for i,l in enumerate(LINES):
    if 'climb(s,t,' in l:
        u0=0 if 'climb(s,t,u)' in l else .05;sc_=1 if 'climb(s,t,u)' in l else 1.1;tland=S[i]+(.75-u0)/sc_*(S[i+1]-S[i]);x=tt(.6);add(fx,lp(nz(.6),600)*np.exp(-x*12)+np.sin(2*np.pi*60*x)*np.exp(-x*20),tland,.12,.1)
# the stones: a whoosh as each flies, a dull thud as it lands
for i in range(46):
    ts=ST0+(ST1-ST0)*rndj(i*9.7);fl=1.1+rndj(i*2.9)*.5
    if ts>S[33]:continue
    x=tt(fl);add(fx,bp(nz(fl),600,2400)*np.sin(np.pi*x/fl)**3,ts,.012,rg.uniform(-.5,.5))
    x=tt(.35);add(fx,lp(nz(.35),400)*np.exp(-x*18)+.5*np.sin(2*np.pi*90*x)*np.exp(-x*25),ts+fl,.07,rg.uniform(-.4,.4))
# ===== music
A=lambda a,b,ns,g=.03,br=900:drone(a,b,ns,g,br)
def horn(t,m,d,g=.03,p=0):add(mu,tone(m,d,1800,3.5),t,g,p)
def drum(t,g=.15,low=1):bodhran(t,g,low)
def organ(t,ms,d,g=.02):
    for m in ms:
        x=tt(d);s=sum(np.sin(2*np.pi*F(m)*k*x)*a for k,a in((1,1),(2,.5),(3,.25),(4,.2),(6,.08)));add(mu,lp(s,2500)*np.clip(x/.25,0,1)*np.clip((d-x)/.5,0,1),t,g,(m%5-2)*.15)
oud=lambda a,b,seq,step=.25,g=.05:harp(a,b,seq,step,g)
PD=[62,63,66,67,69,70,72,74]
# hook: arena drums and a low horn
A(0,S[2],[26,33,38],.04,600)
for t in np.arange(.2,S[2],.42):drum(t,.1 if int(t/.42)%2==0 else .06,int(t/.42)%2==0)
horn(S[1]-.4,38,2.4,.03);horn(S[1]-.4,45,2.4,.025,.3)
# title: a fanfare of horns over the festival street
for k,(m,d) in enumerate([(50,.35),(50,.2),(57,.6),(55,.3),(57,1.6)]):pass
t=S[2]+.1
for m,d in [(50,.35),(50,.2),(57,.6),(55,.3),(57,1.6)]:horn(t,m,d+.2,.04,-.2);horn(t,m+7,d+.2,.03,.2);t+=d
A(S[2],S[3],[38,45,50],.03,1000);oud(S[2]+1.3,S[3],[62,66,69,74,69,66],.2,.04)
for t in np.arange(S[2],S[3],.3):drum(t,.05,int((t-S[2])/.3)%3==0)
# the chamber: organ chords
organ(S[3],(50,57,62,66),S[4]-S[3],.016)
# the gate: low brass, slow drum
A(S[4],S[5],[26,33,38],.045,500);horn(S[4]+.2,38,2.5,.035)
for t in np.arange(S[4],S[5],.7):drum(t,.09)
# the fights and the cheering crowd: driving drums and horns
def arenaMus(a,b,g=1):
    A(a,b,[26,33,38],.04*g,600)
    for t in np.arange(a,b,.21):drum(t,(.12 if int((t-a)/.21)%4==0 else .05)*g,int((t-a)/.21)%4==0)
    t=a+.1
    while t<b-.8:horn(t,50,.8,.022*g,-.3);horn(t,57,.8,.018*g,.3);t+=1.68
arenaMus(S[5],S[7]);organ(S[7],(50,57,62,65),S[8]-S[7],.016);arenaMus(S[8],S[9])
# the desert: drone and oud in D phrygian dominant
A(S[9],S[13],[38,45,50],.03,800);oud(S[9]+.2,S[11],[62,63,66,67,69,67,66,63],.32,.045)
whistle(S[11]+.1,[(69,2),(70,1),(69,1),(67,2),(66,1),(63,1),(62,4)],.36,.02,.2,end=S[13])
oud(S[11],S[13],[62,0,66,0,69,0,66,0],.36,.035)
A(S[13],S[14],[38,45,50],.03,900);oud(S[13],S[14],[62,66,67,69,70,69,67,66],.22,.04)
# Rome: the street, frame drum and lyre, festive
A(S[14],S[17],[38,45,50,57],.03,1100);oud(S[14],S[17],[62,66,69,74,78,74,69,66],.2,.035)
for t in np.arange(S[14],S[17],.3):drum(t,.05,int((t-S[14])/.3)%2==0)
whistle(S[15]+.2,[(74,1),(76,1),(78,2),(76,1),(74,1),(73,2),(74,4)],.3,.02,-.2,end=S[17])
# the stands, the fighters walking out
A(S[17],S[19],[26,33,38],.035,700)
for t in np.arange(S[18],S[19],.42):drum(t,.08)
horn(S[18]+.1,38,2.2,.03)
# swords flashed, the crowd roared: full arena music; he stands up: strings rise
arenaMus(S[19],S[21],1.1)
A(S[21],S[24],[38,45,50],.04,800);bow(S[21]+.05,[(50,2),(53,2),(55,2),(57,2),(58,2),(62,4)],.24,.03,end=S[24])
for t in np.arange(S[22],S[24],.25):drum(t,.07+.06*(t-S[22])/(S[24]-S[22]))
# Stop!: a hit, then near silence; In the name of Christ: choir
add(hit,lp(nz(2),150)*np.exp(-tt(2)*2),P(11,0)-.02,.3,0);add(hit,bell(F(50),6),P(11,0),.08,0)
choir(P(11,1)-.1,(50,57,62,66),P(11,2,'e')-P(11,1)+1.2,.04)
add(hit,lp(nz(2),150)*np.exp(-tt(2)*2),P(11,2)-.02,.22,0)
# they froze; the whole arena went quiet: a single high string
bow(S[27],[(81,8)],.6,.012,end=S[29]);A(S[27],S[29],[50,57],.012,500)
# the crowd turns: low and dark; the stones; he lay still
A(S[29],S[32],[25,32,37],.05,450)
for t in np.arange(S[29],S[32],.5):drum(t,.08)
bow(S[30],[(58,3),(57,3),(55,3),(53,6)],.4,.02,end=S[32])
A(S[32],S[33],[38,45,50],.03,600);choir(S[32]+.3,(50,57,62,65),S[33]-S[32],.03)
# Honorius: organ; the martyr: choir in D major and bells
organ(S[33],(50,57,62,65),S[34]-S[33],.018)
A(S[34],S[35],[38,45,50,54],.03,1300);choir(S[34],(50,57,62,66,69),S[35]-S[34]+.3,.045)
for k,m in enumerate((74,78,81,86)):add(mu,bell(F(m),4)*.6,S[34]+.5+k*.16,.035,(k-1.5)*.3)
organ(S[35],(50,57,62,66),S[36]-S[35],.02);horn(S[35]+.2,50,2,.025);horn(S[35]+.2,57,2,.02,.3)
# the evening: the gate closes, the arena empty; the desert at dawn
x=tt(2.2);add(fx,bp(nz(2.2),200,900)*np.sin(np.pi*x/2.2),S[36]+.3,.05,-.3);x=tt(1.2);add(hit,lp(nz(1.2),300)*np.exp(-x*6)+np.sin(2*np.pi*55*x)*np.exp(-x*8),S[36]+(S[37]-S[36])*.8,.12,-.3)
A(S[36],S[38],[38,45,50],.03,800);chant(S[36]+.3,[(62,2),(64,1),(66,1),(67,2),(66,1),(64,1),(62,4),(0,1),(66,1),(67,1),(69,2),(67,1),(66,1),(64,1),(62,4)],.36,.026,end=S[38])
A(S[38],S[39],[38,45,50,57],.03,1100);oud(S[38],S[39],[62,66,69,74,69,66],.3,.03)
# the close: choir, oud, bells
A(S[39],J['total'],[38,45,50,54],.035,1300);choir(S[39],(50,57,62,66),P(16,2)-S[39],.035);choir(P(16,2),(50,57,62,66,69,74),J['total']-P(16,2)-.4,.05)
oud(S[39],J['total']-1.5,[62,66,69,74,69,66],.28,.03)
whistle(P(16,2)+.2,[(74,2),(76,1),(78,1),(74,6)],.4,.022,.2,end=J['total']-1)
END=P(16,3,'e')
add(hit,bell(F(50),10),END+.1,.1,0);add(hit,bell(F(62),9),END+.5,.05,.3);add(hit,bell(F(69),8),END+.9,.035,-.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.65*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.75
END=P(16,3,'e')+2.0
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
