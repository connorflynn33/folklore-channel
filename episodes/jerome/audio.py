import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: a stone courtyard at dusk in Bethlehem (crickets, a far dog, an oil-lamp flicker),
# hot pastures by day (cicadas, wind, a lark), the padding steps of a lion, a donkey's bray, camel bells and a caravan,
# a roar, running feet, a quiet cell at night (lamp, a reed pen scratching), and a still night hill.
# Music: a warm modal score in D (Phrygian-dominant colour for the desert, D major for the close): a low drone,
# a plucked lute, a breathy reed flute, frame-drum pulses for the chase, and a soft choir with bells for Bethlehem.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(420)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];HOOK,ROAR,PULL,LIFT,THORN,SAW,DONK,LAST=C['knocks']
SET=re.findall(r"^add\([^']*'([a-z:]+)'",open('ep.js').read(),re.M)
assert len(SET)==len(S)-1,(len(SET),len(S))
Z=lambda:np.zeros((N,2));mu,fx,amb,hit=Z(),Z(),Z(),Z()
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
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
eve=zone(('yard:eve','hills:dusk'));yday=zone(('yard:day',));day=zone(('hills:day','hills:gold'));night=zone(('hills:night',));cell=zone(('cell',))
# wind
st2(bp(rg.normal(size=N),180,1200)*(.5+.5*np.sin(2*np.pi*T/7)**2),.06,eve+day+night+yday*.6,2400)
# crickets at dusk and night
cr=np.sin(2*np.pi*4100*T)*(np.sin(2*np.pi*T*26)>.55)*(np.sin(2*np.pi*T*1.1)>0)
st2(cr,.006,eve+night*1.3,700);st2(np.sin(2*np.pi*4700*T)*(np.sin(2*np.pi*T*31+1)>.6)*(np.sin(2*np.pi*T*.8+2)>0),.004,eve+night,300)
# cicadas in the hot pasture
cic=bp(rg.normal(size=N),4200,7000)*(.55+.45*np.sign(np.sin(2*np.pi*T*41)))*(.6+.4*np.sin(2*np.pi*T*.21)**2)
st2(cic,.012,day*(1-env(ROAR-.3,ROAR+1.5,.3)),300)
# a lark now and then
def lark(d=1.2):t=tt(d);f=3000+900*np.sin(2*np.pi*7*t)+400*np.sin(2*np.pi*13*t);return np.sin(2*np.pi*np.cumsum(f)/sr)*(np.sin(2*np.pi*t*9)>0)*np.sin(np.pi*t/d)
for t in np.arange(S[15]+.5,S[-1],3.7):
    if np.interp(t,T,day)>.5:add(amb,lark(),t+rg.random(),.012,rg.uniform(-.6,.6))
# a far dog at dusk
def bark():t=tt(.18);return bp(np.sin(2*np.pi*(520-600*t)*t)+.5*rg.normal(size=len(t)),300,2200)*np.exp(-t*14)
for t in(S[3]+1.2,S[3]+1.6,S[21]+2.0):add(amb,bark(),t,.03,-.7)
# room tone in the cell
st2(lp(rg.normal(size=N),200),.09,cell,250)
# reed pen scratching
def scratch(d):t=tt(d);return bp(rg.normal(size=len(t)),2500,7000)*(.5+.5*np.sin(2*np.pi*t*7)**2)*np.sin(np.pi*t/d)
for a in(S[4]+.3,S[4]+2.0,S[38]+.4,S[38]+2.8,S[38]+5.6):add(fx,scratch(1.2),a,.05,.2)
# footsteps
def step(lo=500,hi=5000,d=.11):return bp(nz(d),lo,hi)*np.exp(-tt(d)*32)*(.6+.4*rg.random())
def walkfx(a,b,dt,g,lo=500,hi=5000,p=0):
    for k,t in enumerate(np.arange(a,b,dt)):add(fx,step(lo,hi),t,g,p+(.15 if k%2 else -.15))
def pad(d=.16):return lp(nz(d),400)*np.exp(-tt(d)*18)   # soft heavy paw
def lionsteps(a,b,dt,g):
    for k,t in enumerate(np.arange(a,b,dt)):add(fx,pad(),t,g*(1.3 if k%4==0 else 1),.1)
lionsteps(0,S[1],.6,.5);lionsteps(S[6],S[7],.6,.5);lionsteps(S[15],S[17],.56,.35);lionsteps(S[20],S[21],.6,.35);lionsteps(S[21],S[21]+1.6,.7,.35);lionsteps(S[25],S[26],.68,.35);lionsteps(S[32],S[33],.4,.35)
walkfx(S[1],S[2],.13,.1);walkfx(S[1]+.06,S[2],.15,.08,p=.4);walkfx(S[7],S[8],.12,.1);walkfx(S[7]+.05,S[8],.14,.08,p=-.4)
walkfx(S[9],S[9]+2.2,.45,.07);walkfx(S[15],S[17],.3,.06,300,3000)
walkfx(S[18],S[20],.4,.05,300,3000);walkfx(S[31],S[32],.12,.08,300,3000);walkfx(S[31]+.05,S[32],.14,.06,300,3000,p=.4)
# a little limp: a scrape on every other paw
for t in np.arange(.3,S[1],1.2):add(fx,bp(nz(.25),800,4000)*np.sin(np.pi*tt(.25)/.25),t,.025,.2)
# donkey bray
def bray(d=1.6):
    t=tt(d);o=np.zeros(len(t))
    for k in range(4):
        a,b=k*d/4,(k+1)*d/4;m=(t>=a)&(t<b);u=(t[m]-a)/(b-a);f=(560 if k%2==0 else 260)*(1+.15*u)
        ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(h*ph)/h for h in range(1,9));o[m]=s*np.sin(np.pi*u)**.5
    return bp(o,250,3200)
add(fx,bray(),S[16]+.6,.06,.2);add(fx,bray(1.3),S[19]+.3,.05,.3);add(fx,bray(1.8),DONK+.1,.07,-.2);add(fx,bray(1.4),S[37]+1.2,.05,-.3)
# camel bells and caravan
def cbell(f):t=tt(1.2);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.7*t))*np.exp(-t*4)*np.minimum(1,t/.002)
for a,b in((S[18],S[20]),(S[27],S[30]),(S[32],S[34])):
    for t in np.arange(a+.1,b,.55):add(amb,cbell(rg.uniform(1300,1900)),t+rg.random()*.2,.02,rg.uniform(-.6,.6))
# lion: a soft rumble when content, the huff when the thorn comes out, and the roar
def rumble(d,f=38):t=tt(d);return lp(np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*11*t))*(1+.6*rg.normal(size=len(t))*.3),300)*np.sin(np.pi*t/d)
add(fx,rumble(2.6),S[14]+.3,.25,.1);add(fx,rumble(2.0),S[34]+.4,.2,.1)
def huff(d=.5):return bp(nz(d),200,1500)*np.exp(-tt(d)*6)
add(fx,huff(),PULL+.05,.4);add(fx,huff(.4),LIFT+.4,.25)
def roar(d=1.7):
    t=tt(d);f=95+40*np.sin(np.pi*t/d)-30*t/d;ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(h*ph)/h**.7 for h in range(1,14))
    s=s*(1+.5*np.sin(2*np.pi*31*t))+1.6*bp(rg.normal(size=len(t)),200,2500);return lp(s,3500)*np.minimum(1,t/.06)*np.clip((d-t)/.6,0,1)
add(hit,roar(),ROAR-.05,.22);add(hit,lp(nz(.6),160)*np.exp(-tt(.6)*5),ROAR,.6)
# whoosh into the chase, the gate
def swoosh(d=.7):t=tt(d);return bp(nz(d),300,2500)*np.sin(np.pi*t/d)**2
add(fx,swoosh(.9),S[32]-.2,.25,-.3);add(fx,swoosh(.6),S[31],.2,.3)
def creak(d):t=tt(d);return bp(np.sign(np.sin(2*np.pi*(55+30*t/d)*t))*rg.normal(size=len(t))*.5,300,2000)*np.sin(np.pi*t/d)
add(fx,creak(1.2),S[33]+.1,.06,.2)
# ===== music
def tone(m,d,bright=1400,vib=4.5):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k in range(1,9):s+=np.sin(2*np.pi*f*k*t*(1+.003*np.sin(2*np.pi*(vib+k*.1)*t)))/k
    return lp(s,bright)*np.clip(t/.6,0,1)*np.clip((d-t)/.9,0,1)
def drone(a,b,notes,g,bright=900,pan=.35):
    for i,m in enumerate(notes):add(mu,tone(m,b-a,bright),a,g,pan*(1 if i%2 else -1))
def pluck(m,d=1.6):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);L=int(d*sr);o=np.zeros(L)
    for i in range(L):o[i]=buf[i%n];buf[i%n]=.5*(buf[i%n]+buf[(i+1)%n])*.995
    return lp(o,3200)*np.minimum(1,tt(d)/.002)
PL={}
def pk(m):
    if m not in PL:PL[m]=pluck(m)
    return PL[m]
def oud(a,b,seq,step=.28,g=.06):
    t=a;k=0
    while t<b-.3:
        m=seq[k%len(seq)]
        if m:add(mu,pk(m),t,g*(1.25 if k%4==0 else 1),(k%3-1)*.3)
        t+=step;k+=1
def ney(t,notes,beat,g=.03,p=.15,end=1e9):   # breathy reed flute
    for m,b in notes:
        if t>=end:break
        d=max(.3,min(b*beat*1.05,end-t))
        if m:
            x=tt(d);f=F(m)*(1+.008*np.sin(2*np.pi*5.2*x)*np.clip(x/.4,0,1));ph=2*np.pi*np.cumsum(f)/sr
            s=np.sin(ph)+.25*np.sin(2*ph)+.08*np.sin(3*ph)+.35*bp(rg.normal(size=len(x)),F(m)*.8,F(m)*3)
            add(mu,s*np.clip(x/.12,0,1)*np.clip((d-x)/.3,0,1),t,g,p)
        t+=b*beat
def drum(t,g=.25,low=1):x=tt(.35);s=np.sin(2*np.pi*(70 if low else 140)*x*(1-.4*x))*np.exp(-x*(12 if low else 20))+.3*bp(nz(.35),200,1200)*np.exp(-x*30);add(mu,s,t,g,0)
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.2,0,1)*np.clip((d-x)/.4,0,1)
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
# D Phrygian dominant: D Eb F# G A Bb C
HJ=[62,63,66,67,69,70,72,74]
# hook: drone and a tense low pulse as the lion limps in
drone(0,S[2],[38,45],.05,500)
for t in np.arange(.2,S[1],.6):drum(t,.12)
add(mu,tone(75,2.2,2500),HOOK,.02,.3)
# title: reed flute over drone, a bell
drone(S[2],S[5],[38,45,50],.035,800);add(hit,bell(F(62),9),S[2]+.1,.08);add(hit,bell(F(74),8),S[2]+.5,.04,.3)
ney(S[2]+.4,[(69,2),(70,1),(69,1),(67,2),(66,1),(67,1),(69,4),(0,1),(74,2),(72,1),(70,1),(69,2),(67,1),(66,1),(62,4)],.36,.032,end=S[5])
oud(S[4],S[6]-.2,[62,0,69,66,0,69,67,66],.3,.04)
# the lion comes in: suspense
drone(S[6],S[9],[38,39],.045,500);add(mu,tone(81,S[9]-S[6],3200),S[6],.012,.4)
for t in np.arange(S[6],S[8],.6):drum(t,.1)
# Jerome stands, welcomes: warmth enters, major third
drone(S[8],S[10],[38,45,54],.04,1100);ney(S[9]+.2,[(66,2),(67,1),(69,3),(74,4)],.4,.028,end=S[10])
# the paw, the thorn: tender suspended chord
drone(S[10],S[12],[38,45,52,57],.035,1000);add(hit,bell(F(81),5),THORN+.1,.03,.3)
# washing and pulling: hush, then release at the pull
drone(S[12],PULL,[38,45,50],.035,700);choir(PULL,(50,57,62,66,69),S[15]-PULL,.035)
oud(S[14],S[15]-.2,[62,66,69,74,69,66],.3,.05)
# the job: light walking tune in D major
drone(S[15],S[17],[38,45],.03,900);oud(S[15],S[17]-.1,[62,66,69,66,64,67,71,67],.28,.05)
ney(S[15]+.3,[(74,1),(76,1),(78,2),(76,1),(74,1),(71,2),(69,1),(71,1),(74,4)],.34,.028,end=S[17])
# hot day, sleep: slow, sleepy plucks
drone(S[17],S[18],[38,45],.035,600);oud(S[17],S[18],[62,0,0,69,0,0,66,0],.36,.04)
# the merchants: hijaz colour, a sly tune
drone(S[18],S[20],[38,45],.035,800);oud(S[18],S[20]-.1,[62,63,66,67,69,67,66,63],.24,.05)
# searching, waiting ashamed, accused: minor and sad
drone(S[20],S[24],[38,45,53],.04,700);ney(S[20]+.3,[(69,2),(67,1),(65,1),(64,3),(62,1),(65,2),(64,2),(62,4)],.42,.028,end=S[22])
ney(S[22]+.2,[(65,2),(64,1),(62,1),(61,4)],.5,.025,end=S[24])
# Jerome's ruling and the lion's labour: patient
drone(S[24],S[26],[38,45,50],.035,900);oud(S[25],S[26],[62,0,65,0,69,0,65,0],.38,.045)
# the caravan seen: rising tension, drums
drone(S[26],ROAR,[38,39,45],.045,700)
for t in np.arange(SAW,ROAR,.42):drum(t,.14)
add(mu,tone(75,ROAR-DONK,3000),DONK,.018,.3)
# the chase: drums and fast oud in hijaz
for k,t in enumerate(np.arange(ROAR+1.0,S[33]+.4,.22)):drum(t,.18 if k%4==0 else .1,k%4==0)
drone(ROAR,S[34],[38,45],.045,900);oud(S[31],S[33]+.2,[62,63,66,67,69,70,69,67,66,63],.15,.05)
# arrival, bowing, forgiveness, the meal: joyous D major
drone(S[34],S[38],[38,45,50,57],.035,1200);oud(S[34],S[38]-.2,[62,66,69,74,69,66,64,67,71,74,71,67],.26,.045)
ney(S[35]+.2,[(74,2),(76,1),(78,1),(79,2),(78,1),(76,1),(74,3),(0,1),(71,2),(74,1),(76,1),(78,2),(76,2),(74,4)],.4,.03,end=S[38])
add(hit,bell(F(74),8),S[36]+.2,.05,.2)
# the cell: quiet, the legend
drone(S[38],S[40],[38,45,50],.03,700);oud(S[38],S[39],[62,0,66,0,69,0,74,0],.42,.035)
choir(S[39],(50,57,62,66),S[40]-S[39],.03);add(hit,bell(F(81),7),S[39]+.3,.04,.3)
# Bethlehem at night: choir swells, bells
choir(S[40],(50,57,62,66,69),LAST-S[40],.04);drone(S[40],J['total'],[38,45,50,57],.04,1300)
choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.4,.055);add(hit,bell(F(62),10),P(18,1,'e')+.1,.13,0);add(hit,bell(F(74),9),P(18,1,'e')+.5,.06,.3);add(hit,bell(F(81),8),P(18,1,'e')+.9,.04,-.3)
ney(S[40]+.4,[(74,3),(76,1),(78,4),(81,2),(78,2),(74,6)],.42,.024,end=J['total']-1)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*1.3
END=P(18,1,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
