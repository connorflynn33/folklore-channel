import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: open Atlantic swell and wind, gulls and surf on a Kerry cove, the creak of an oxhide boat,
# oars, a monks' chant at sea, a campfire and a boiling cauldron, the groan and heave of the great fish, a huge splash and wash,
# a quiet night sea, and an Easter morning.
# Music: an Irish-modal score in D Dorian: a low drone, a plucked harp, a tin whistle, bodhran for the escape,
# a men's unison chant in the boat, and a warm choir with a bell for Easter on the fish's back.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(577)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];MOVE,RISE,REV,PULL,OFF,FLK,CURL,LAST=C['knocks']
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
coast=zone(('coast:morn',));sea=zone(('sea:day','sea:gold','sea:dawn','sea:sun','sea:dusk'));night=zone(('sea:night',))
# ===== ambience
# ocean swell: slow surges of low noise, and a hiss of small waves
sw=lp(rg.normal(size=N),420)*(.55+.45*np.sin(2*np.pi*T/6.3)**2)*(.7+.3*np.sin(2*np.pi*T/2.7+1))
st2(sw,.16,sea+night*.7+coast*.6,1800)
st2(bp(rg.normal(size=N),1800,6000)*(.5+.5*np.sin(2*np.pi*T/4.1)**2),.018,sea+coast+night*.5,500)
st2(bp(rg.normal(size=N),200,1100)*(.5+.5*np.sin(2*np.pi*T/8)**2),.05,sea+coast+night*.6,2600)   # wind
# surf breaking on the cove
for t in np.arange(S[2]+.2,S[8],3.1):add(amb,bp(nz(2.2),300,5000)*np.sin(np.pi*tt(2.2)/2.2)**3,t+rg.random()*.4,.12,rg.uniform(-.5,.5))
# gulls over the coast and by day at sea
def gull(d=.55):t=tt(d);f=1500+900*np.sin(np.pi*t/d)**.6-500*t/d;ph=2*np.pi*np.cumsum(f)/sr;return (np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*np.sin(np.pi*t/d)**.7
for t in np.arange(S[2]+.6,S[10],2.3):
    if np.interp(t,T,coast+zone(('sea:day',)))>.5:
        for k in range(rg.integers(1,4)):add(amb,gull(rg.uniform(.35,.6)),t+k*.45+rg.random()*.3,.012,rg.uniform(-.8,.8))
# night: a far, low swell only, and a lap at the hull
for t in np.arange(S[13],S[15],1.7):add(amb,lp(nz(.6),900)*np.exp(-tt(.6)*5),t+rg.random()*.3,.08,.3)
for t in np.arange(S[33],S[34],1.9):add(amb,lp(nz(.6),900)*np.exp(-tt(.6)*5),t+rg.random()*.3,.06,-.2)
# boat: creaks of hide and wicker, oar strokes and drips
def creak(d):t=tt(d);return bp(np.sign(np.sin(2*np.pi*(70+40*t/d)*t))*rg.normal(size=len(t))*.5,300,1800)*np.sin(np.pi*t/d)
for a,b in((S[8],S[10]),(S[10],S[12]),(S[22],S[28]),(S[33],J['total'])):
    for t in np.arange(a+.3,b,2.2):add(fx,creak(rg.uniform(.5,1.0)),t+rg.random()*.5,.035,rg.uniform(-.4,.4))
def oar():t=tt(.5);return bp(nz(.5),400,3500)*np.exp(-t*7)
for t in np.arange(OFF,S[23]+1,.98):add(fx,oar(),t,.12,-.3);add(fx,oar(),t+.04,.1,.3)
# tar: the brush
for t in np.arange(S[7]+.2,S[8],.98):add(fx,bp(nz(.35),1200,6000)*np.sin(np.pi*tt(.35)/.35),t,.04,.2)
# fire crackle and the boiling pot
fz=zone(('sea:dawn',))*(env(S[0],S[2],.2)+env(S[16],S[25],.3));fz=np.clip(fz,0,1)
for t in np.arange(0,J['total'],.07):
    if np.interp(t,T,fz)>.3 and rg.random()<.5:add(fx,hpf(nz(.02),2000)*np.exp(-tt(.02)*200),t,.12*rg.random(),rg.uniform(-.3,.3))
st2(bp(rg.normal(size=N),300,1400)*.6,.03,fz,700)
for t in np.arange(S[17],S[19],.06):
    if rg.random()<.6:x=tt(.05);add(fx,np.sin(2*np.pi*rg.uniform(300,700)*x*(1+3*x))*np.exp(-x*60),t,.05,rg.uniform(-.2,.2))
for t in np.arange(S[0]+.5,S[2],.12):
    if rg.random()<.4:x=tt(.05);add(fx,np.sin(2*np.pi*rg.uniform(300,700)*x*(1+3*x))*np.exp(-x*60),t,.025,.1)
# the great fish: a deep groan, a heave of water, a wash
def groan(d,f0=42):t=tt(d);f=f0*(1+.35*np.sin(np.pi*t/d))-6*t/d;ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(h*ph)/h for h in range(1,7));return lp(s*(1+.3*np.sin(2*np.pi*3*t)),500)*np.sin(np.pi*t/d)**.8
def heave(d=2.5):t=tt(d);return lp(nz(d),700)*np.sin(np.pi*t/d)**2
def wash(d=3):t=tt(d);return bp(nz(d),200,4000)*np.minimum(1,t/.05)*np.exp(-t*1.2)
add(hit,groan(2.6),MOVE-.1,.5);add(hit,heave(),MOVE,.5,.2)
add(hit,groan(3.2,36),RISE-.1,.55);add(hit,heave(3),RISE+.1,.55,-.2)
add(hit,groan(2.4,50),REV-.05,.55);add(hit,wash(3),REV,.4,.3);add(hit,lp(nz(.7),150)*np.exp(-tt(.7)*4),REV,.9)
add(hit,heave(2.5),S[22],.35);add(hit,groan(3,40),S[23]+.2,.35,.4)
add(hit,wash(3.5),FLK+.6,.45,.4);add(hit,lp(nz(.8),180)*np.exp(-tt(.8)*4),FLK+.6,.7,.4)
add(hit,groan(3.5,34),S[28]+.4,.3,-.3);add(hit,heave(3),S[28]+.6,.25,-.3);add(hit,groan(3.0,46),S[29]+.3,.25,.2)
add(hit,heave(4),LAST-1.4,.3,-.3);add(hit,groan(3.5,38),LAST-1.2,.25,-.3)
# running feet on stone, the scramble into the boat
for k,t in enumerate(np.arange(S[20],S[21]+.6,.13)):add(fx,bp(nz(.06),200,2500)*np.exp(-tt(.06)*50),t+rg.random()*.04,.12,rg.uniform(-.5,.5))
add(fx,bp(nz(.8),150,2500)*np.exp(-tt(.8)*4),PULL+.6,.25);add(fx,creak(.8),PULL+.7,.08)
def swoosh(d=.7):t=tt(d);return bp(nz(d),300,2500)*np.sin(np.pi*t/d)**2
add(fx,swoosh(.9),S[2]-.15,.2,-.3);add(fx,swoosh(.8),S[30]-.2,.18,.3)
# ===== music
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
# D Dorian: D E F G A B C
# hook: a hush, low drone, a lone whistle; then the heave
drone(0,S[2],[38,45],.045,500);whistle(.4,[(69,2),(67,1),(65,1),(64,2),(62,3)],.38,.024,end=MOVE)
add(mu,tone(51,S[2]-MOVE,600),MOVE,.04,0)
# title and the coast: harp and whistle, open and bright
drone(S[2],S[8],[38,45,50],.035,900);add(hit,bell(F(62),9),S[2]+.1,.07)
harp(S[2]+.2,S[8]-.2,[50,57,62,64,65,64,62,57],.3,.045)
whistle(S[3]+.2,[(74,2),(76,1),(77,1),(76,2),(74,1),(72,1),(69,3),(0,1),(72,2),(74,1),(76,1),(77,2),(76,1),(74,1),(74,4)],.36,.03,end=S[7])
whistle(S[7]+.1,[(69,1),(71,1),(72,2),(71,1),(69,1),(67,2),(69,4)],.36,.026,end=S[8])
# at sea: the brothers' chant over drone and harp
drone(S[8],S[10],[38,45],.035,800);harp(S[8],S[10]-.2,[50,0,57,0,62,0,57,0],.34,.035)
chant(S[8]+.3,[(62,2),(64,1),(65,1),(67,2),(65,1),(64,1),(62,2),(60,1),(62,1),(64,3),(0,1),(65,2),(67,1),(69,1),(67,2),(65,1),(64,1),(62,4)],.42,.05,end=S[10]-.1)
# dusk and night: low, eerie, open fifths, a far whistle
drone(S[10],S[15],[38,45,52],.04,600);add(mu,tone(81,S[13]-S[11],3000),S[11],.008,.4)
whistle(S[12]+.2,[(74,3),(72,1),(69,4)],.42,.018,end=S[13])
chant(S[13]+.2,[(62,3),(64,1),(62,2),(60,2),(62,4)],.5,.03,end=S[15]-.2)
harp(S[14],S[15],[62,0,0,69,0,0,74,0],.42,.03)
# dawn Mass and the fire: warm, hopeful
drone(S[15],S[17],[38,45,50,57],.035,1100);choir(S[15],(50,57,62,66),S[16]-S[15],.03);add(hit,bell(F(74),6),S[15]+.4,.035,.3)
harp(S[16],S[17],[62,66,69,74,69,66],.3,.045)
# boiling: a ticking unease, then the rising
drone(S[17],RISE,[38,39],.04,600)
for t in np.arange(S[17]+.3,RISE,.6):bodhran(t,.08,0)
drone(RISE,S[20],[33,40],.06,500)
for t in np.arange(RISE,REV,.42):bodhran(t,.12)
add(mu,tone(75,REV-RISE+1,3000),RISE,.015,.3)
# the escape: bodhran and fast harp
for k,t in enumerate(np.arange(REV+.4,S[23],.21)):bodhran(t,.2 if k%4==0 else .09,k%4==0)
drone(S[20],S[23],[38,45],.045,900);harp(S[20],S[23],[62,64,65,67,69,67,65,64],.16,.04)
# the fish swims away: awe, a long whistle line
drone(S[23],S[25],[38,45,50],.04,800);whistle(S[23]+.3,[(74,3),(76,1),(77,2),(76,1),(74,1),(69,4),(0,1),(72,2),(74,2),(69,6)],.4,.028,end=S[25])
# the brothers shake; Brendan smiles: tender
drone(S[25],S[28],[38,45,53],.035,800);harp(S[26],S[28],[62,0,65,69,0,74,0,69],.32,.04)
# it is a fish, the greatest in the ocean; its name; the curl
drone(S[28],S[31],[38,45,50,57],.04,1000);choir(S[28],(50,57,62),S[30]-S[28],.03)
whistle(S[29]+.2,[(69,2),(71,1),(72,1),(74,3),(0,1),(76,2),(74,1),(72,1),(71,2),(69,4)],.38,.028,end=S[31])
harp(S[30],S[31],[50,57,62,65,69,72,74,77],.22,.04)
# Easter on its back: choir, bells
drone(S[31],S[33],[38,45,50,57],.04,1200);choir(S[31],(50,57,62,66,69),S[33]-S[31],.04)
chant(S[31]+.3,[(62,1),(64,1),(66,2),(69,2),(66,1),(64,1),(62,2),(66,1),(69,1),(71,3),(69,1),(66,4)],.42,.04,end=S[33])
add(hit,bell(F(74),8),S[31]+.2,.06,.2);add(hit,bell(F(62),9),S[32]+.4,.05,-.2)
# the legend: night, quiet harp
drone(S[33],S[34],[38,45],.03,600);harp(S[33],S[34],[62,0,0,69,0,0,74,0,0,72,0,0],.36,.03)
# the close: sunrise, everything at once
drone(S[34],J['total'],[38,45,50,57],.045,1300);choir(S[34],(50,57,62,66,69),LAST-S[34],.035)
choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.4,.05);whistle(S[34]+.3,[(74,2),(76,1),(78,1),(81,3),(78,1),(76,2),(74,6)],.42,.026,end=J['total']-1)
add(hit,bell(F(62),10),P(17,3,'e')+.1,.12,0);add(hit,bell(F(74),9),P(17,3,'e')+.5,.06,.3);add(hit,bell(F(81),8),P(17,3,'e')+.9,.04,-.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.0
END=P(17,3,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
