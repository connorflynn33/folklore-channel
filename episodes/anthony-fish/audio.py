# Original sound: the Adriatic shore at Rimini (surf, gulls, wind), a town square (murmur, steps on stone, doors, laughter),
# a ship at sea (hull, ropes, a storm with rain and thunder), fish rising, bubbling, splashing and leaping.
# Music: G major / E minor; plucked lute and harp, a recorder tune, strings, a choir and bells, all synthesized here.
import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1223)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];MOVE,FUP,BIGUP,OPENT,BOWT,LEAP,HALO,LAST=C['knocks']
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
shore=zone(('shore:rim','shore:dsk'));town=zone(('town:day','town:eve'));sea=zone(('sea:lis','sea:afr','sea:sic'));storm=zone(('sea:storm',))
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
swell=.55+.45*np.sin(2*np.pi*T/6.5)**2
surf=lp(rg.normal(size=N),700)*swell+.35*bp(rg.normal(size=N),1500,5000)*swell**3
st2(surf,.07,shore,1400)
st2(lp(rg.normal(size=N),400)*(.6+.4*np.sin(2*np.pi*T*.2)),.06,sea,900)
st2(lp(rg.normal(size=N),900)*(.7+.3*np.sin(2*np.pi*T*.37)),.14,storm,1200);st2(hpf(rg.normal(size=N),3000),.05,storm,300)
mur=bp(rg.normal(size=N),250,900)*(.6+.4*np.sin(2*np.pi*T*.8)*np.sin(2*np.pi*T*.33));st2(mur,.035,town,700)
def gull(t,g=.025,p=0):
    for k in range(3):
        x=tt(.3);f=1400+700*np.sin(np.pi*x/.3)-400*x/.3;ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(j*ph)/j for j in range(1,6))
        add(fx,bp(s,900,4000)*np.sin(np.pi*x/.3)**2,t+k*.34,g,p)
for i,nm in enumerate(SET):
    if nm=='shore:rim' and i!=21:
        for t in np.arange(S[i]+.5,S[i+1]-.8,2.3):
            if rg.random()<.4:gull(t,.018,rg.uniform(-.7,.7))
    if nm.startswith('sea:') and nm!='sea:storm':
        creak(S[i]+.6,1.4,.03,.3,200);creak(S[i]+2.4,1.2,.025,-.3,170)
gull(S[21]+.4,.025,.5)
# ===== effects
def step(t,g=.05,p=0,soft=0):
    x=tt(.15);s=np.sin(2*np.pi*70*x)*np.exp(-x*45)+.5*bp(nz(.15),150 if not soft else 300,1200 if not soft else 3000)*np.exp(-x*(40 if not soft else 25))
    add(fx,s,t,g,p)
def plop(t,g=.06,p=0,f0=None):
    f0=f0 or rg.uniform(500,1200);x=tt(.25);f=f0*(1+2.5*x);ph=2*np.pi*np.cumsum(f)/sr
    add(fx,np.sin(ph)*np.exp(-x*22)+.4*bp(nz(.25),1500,6000)*np.exp(-x*30),t,g,p)
def splash(t,g=.1,p=0,big=1):
    x=tt(1.0);add(fx,(bp(nz(1.0),300*big**-.3,4000)*np.exp(-x*(5/big))+.6*lp(nz(1.0),400)*np.exp(-x*6)),t,g,p)
def thunder(t,g=.25):x=tt(4);s=lp(nz(4),200)*np.exp(-x*.9)*(1+np.sin(2*np.pi*.9*x))+.5*lp(nz(4),900)*np.exp(-x*3);add(hit,s,t,g,0)
def laughs(a,b,g=.05):
    for j,m in enumerate((52,57)):
        t=a+.15+j*.2
        while t<b-.3:
            add(fx,voice(m+rg.uniform(-1,1),.16,150),t,g,(-.4 if j==0 else .4));t+=rg.uniform(.19,.26)
def chime(t,m,g=.05,p=0):add(mu,bell(F(m),4)*.6,t,g,p)
# town: footsteps; walking away; doors; laughter
for t in np.arange(S[13]+.2,S[14],.36):step(t,.04,rg.uniform(-.5,.5))
for t in np.arange(S[10],S[11],.5):step(t,.03,0,1)
for t in np.arange(S[17],S[18],.5):step(t,.03,0,1)
for t in np.arange(S[1],S[2],.48):step(t,.035,0,1)
d15=S[16]-S[15];thud(S[15]+.5*d15,.22,.3,70);clank(S[15]+.5*d15+.02,.04,.3);thud(S[15]+.75*d15,.12,-.3,65)
laughs(S[16],S[17],.05)
# storm
for k in range(6):
    for t in np.arange(S[7],S[8]):pass
for q in (.55,2.9,4.6):
    for base in np.arange(0,140,5.3):
        tq=base+q
        if S[7]<=tq<S[8]:thunder(tq+.35,.2)
creak(S[7]+.4,1.6,.05,.2,140);creak(S[7]+1.7,1.4,.05,-.2,120)
# the water stirs: bubbling, then fish rise in a rush of plops and splashes
for t in np.arange(MOVE-.3,FUP+.5,.05):
    if rg.random()<.6*np.clip((t-MOVE+.3)/1.5,0,1):plop(t,.03*rg.uniform(.5,1),rg.uniform(-.8,.8),rg.uniform(250,600))
for t in np.arange(FUP,FUP+4.2,.04):
    if rg.random()<.55:plop(t,.045*rg.uniform(.5,1),rg.uniform(-.9,.9))
for k in range(9):splash(FUP+.1+k*.45+rg.uniform(0,.3),.05,rg.uniform(-.8,.8),.6)
for k in range(10):splash(BIGUP-.2+rg.uniform(0,1.3),.07,rg.uniform(-.8,.8),1.6)
# mouths open: a chorus of tiny pops; bow: a soft water rush
for k in range(40):plop(OPENT+rg.uniform(0,.9),.025,rg.uniform(-.9,.9),rg.uniform(900,1800))
x=tt(1.6);add(fx,bp(nz(1.6),300,3000)*np.sin(np.pi*x/1.6)**2,BOWT,.08,0)
# the town runs down to the shore
for k in range(8):
    for t in np.arange(S[32]+k*.06,S[33],.3):step(t,.025,(k-3.5)*.2,1)
x=tt(S[33]-S[32]);add(fx,bp(nz(S[33]-S[32]),300,1500)*np.clip(x/.5,0,1)*np.clip((S[33]-S[32]-x)/.4,0,1),S[32],.05,0)
# leaping away at dusk
for k in range(28):splash(LEAP+rg.uniform(0,4.8),.05,rg.uniform(-.8,.8),rg.uniform(.6,1.4))
for t in np.arange(S[36],S[37],.55):step(t,.025,0,1)
# ===== music
A=lambda a,b,ns,g=.03,br=900:drone(a,b,ns,g,br)
def horn(t,m,d,g=.03,p=0):add(mu,tone(m,d,1800,3.5),t,g,p)
def drum(t,g=.15,low=1):bodhran(t,g,low)
def lute(a,b,seq,step=.3,g=.04):harp(a,b,seq,step,g)
REC=lambda t,notes,beat,g=.026,end=1e9:whistle(t,notes,beat,g,.2,end)
# hook: E minor in town, then G major opens at the sea and the fish
A(0,S[1],[40,47,52],.03,700);lute(0,S[1],[64,67,71,67,64,67,71,74],.26,.032)
A(S[1],S[2],[40,47,52],.03,800);lute(S[1],S[2],[64,67,71,72,71,67],.26,.032)
A(S[2],S[3],[43,50,55,59],.035,1200);choir(S[2],(55,59,62,67),S[3]-S[2]+.3,.045);chime(S[2]+.05,79,.04);chime(S[2]+.25,83,.03,.3)
# title: the recorder tune over harp
TUNE=[(67,1),(71,1),(74,2),(72,1),(71,1),(69,2),(67,1),(69,1),(71,1),(72,1),(74,3)]
A(S[3],S[4],[43,50,55],.03,1000);lute(S[3],S[4],[55,62,67,71,74,71,67,62],.26,.035);REC(S[3]+.25,TUNE,.3,.028,end=S[4])
# his early life: lute ostinato in G and D
A(S[4],S[7],[43,50],.025,900);lute(S[4],S[7],[55,62,67,62,59,66,71,66,57,64,69,64,55,62,67,62],.3,.032)
bow(S[5]+.2,[(71,2),(72,1),(74,1),(76,3),(74,1),(72,2),(71,4)],.36,.02,end=S[7])
# storm: dark E minor, drums
A(S[7],S[8],[28,35,40,43],.045,500)
for t in np.arange(S[7],S[8],.42):drum(t,.14)
# Sicily dawn, Forli: warm, rising
A(S[8],S[10],[43,50,55,59],.03,1100);lute(S[8],S[10],[67,71,74,79,74,71],.24,.03)
bow(S[9]+.3,[(67,2),(71,2),(74,2),(76,1),(78,1),(79,5)],.38,.024,end=S[10]);choir(P(4,2)-.2,(55,62,67,71),S[10]-P(4,2)+.2,.035)
# Rimini turns away: sparse E minor, low plucks
A(S[10],S[17],[40,47],.03,700);lute(S[10],S[17],[52,0,59,0,55,0,59,0],.3,.03)
bow(S[12]+.2,[(64,3),(62,1),(60,2),(59,4)],.4,.018,end=S[14])
horn(S[15],40,2.2,.03);horn(S[16],39,2.4,.025)
# to the river mouth and the call
A(S[17],S[21],[40,47,52,55],.03,900);lute(S[17],S[18],[64,67,71,67],.3,.03)
horn(S[18],52,2.6,.03);horn(S[18]+.1,59,2.6,.025,.3);choir(S[19],(52,59,64,67),S[21]-S[19],.03)
# nothing: the music stops; only waves
# the water moves: a low pulse that grows
A(S[22],S[23],[28,35,40],.04,500)
for t in np.arange(S[22],S[23],.5):drum(t,.06+.1*(t-S[22])/(S[23]-S[22]))
# the fish come: G major blooms, harp, choir
A(S[23],S[27],[43,50,55,59],.035,1300);harp(S[23],S[27],[67,71,74,79,83,79,74,71],.13,.03)
choir(S[24],(55,62,67,71),S[26]-S[24],.035);horn(S[26],43,3,.035);horn(S[26],50,3,.03,.3);choir(S[26],(43,55,62,67,71),S[27]-S[26],.045)
# the sermon to the fish: recorder over lute
A(S[27],S[31],[43,50,55],.03,1000);lute(S[27],S[31],[55,62,67,71,74,71,67,62],.3,.03)
REC(S[27]+.2,TUNE+[(0,1),(74,1),(72,1),(71,1),(69,1),(67,2),(69,2),(71,4)],.36,.024,end=S[29])
bow(S[29]+.1,[(71,2),(74,2),(76,2),(74,1),(72,1),(71,4)],.4,.02,end=S[31])
# they open their mouths and bow: full choir and bells
choir(OPENT-.1,(55,62,67,71,74),S[32]-OPENT+.4,.055);A(S[31],S[32],[43,50,55,62],.04,1300)
for k,m in enumerate((79,83,86,91)):chime(BOWT+k*.18,m,.035,(k-1.5)*.3)
add(hit,bell(F(55),8),BOWT+.05,.07,0)
# the town comes running, falls silent
A(S[32],S[34],[40,47,52],.03,800)
for t in np.arange(S[32],S[33],.34):drum(t,.08,0)
choir(S[33],(52,59,64,67),S[34]-S[33],.028)
# kneeling and listening; the legend at dusk
A(S[34],S[36],[43,50,55,59],.032,1100);choir(S[34],(55,62,67,71),S[35]-S[34],.035);lute(S[34],S[36],[67,71,74,71],.32,.028)
REC(S[35]+.3,[(74,2),(72,1),(71,1),(69,2),(67,1),(66,1),(67,4)],.4,.022,end=S[36])
# his death and canonization: a gentle chant, then the halo chime
A(S[36],S[38],[40,47,52],.03,800);chant(S[36]+.1,[(64,1),(66,1),(67,2),(66,1),(64,1),(62,1),(64,3)],.4,.03,end=S[37]+.6)
for k,m in enumerate((74,79,83,86)):chime(HALO+k*.15,m,.04,(k-1.5)*.3)
choir(HALO,(55,62,67,71),S[38]-HALO,.035)
# the close
A(S[38],S[39],[40,47],.03,600);horn(S[38]+.1,40,1.8,.025)
A(S[39],J['total'],[43,50,55,59],.04,1300);lute(S[39],J['total']-1.2,[67,71,74,79,74,71],.26,.03)
choir(S[40],(55,62,67,71),LAST-S[40],.035);choir(LAST,(55,62,67,71,74,79),J['total']-LAST-.4,.055)
REC(LAST+.2,[(74,2),(76,1),(78,1),(79,6)],.4,.026,end=J['total']-1)
END=P(19,5,'e')
add(hit,bell(F(55),10),END+.1,.1,0);add(hit,bell(F(67),9),END+.5,.05,.3);add(hit,bell(F(74),8),END+.9,.035,-.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.45
END=P(19,5,'e')+2.0
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
