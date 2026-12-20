import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: a frosty mountain night (wind, an owl, torches crackling, footsteps on a stony path,
# a crowd climbing), a cave (room tone, murmuring crowd, an ox, a donkey and a lamb), a hall with a log fire, a quill
# on parchment, a quiet room today with a music box.
# Music: a D Dorian drone with plucked psaltery and a recorder-like flute, a wordless hymn sung by the crowd, a choir that
# opens to D major for the vision, bells at the end.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1223)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];SEE,ASLEEP,MANG,HAY,OXIN,DONK,BRIGHT,HOST,LAMB,JSAW,CHILD,STIR,WAKE,ALTAR,WOKE=C['knocks']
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
night=zone(('hill:night',));dusk=zone(('hill:dusk',));mass=zone(('cave:mass',));cday=zone(('cave:prep','cave:after'));hall=zone(('hall:day','hall:night'));sill=zone(('sill',))
st2=lambda x,g,z,d=900:(amb.__setitem__((slice(None),0),amb[:,0]+x*g*z),amb.__setitem__((slice(None),1),amb[:,1]+np.roll(x,d)*g*z))
# mountain wind
st2(bp(rg.normal(size=N),180,1200)*(.5+.5*np.sin(2*np.pi*T/6)**2),.16,night+dusk*.9,2200)
def owl():
    o=np.zeros(int(1.6*sr))
    for a,d in((0,.35),(.55,.2),(.8,.5)):q=tt(d);s=np.sin(2*np.pi*(380-30*q/d)*q)*np.sin(np.pi*q/d)**1.5;i=int(a*sr);o[i:i+len(s)]+=s
    return lp(o,900)
for t in(S[0]+.4,S[13]+1.2,S[32]+.3):add(amb,owl(),t,.05,-.6)
# torches crackling
def crack(z,g):
    for t in np.arange(0,N/sr,.06):
        k=np.interp(t,T,z)
        if k>.1 and rg.random()<.35:add(amb,hpf(nz(.02),1500)*np.exp(-tt(.02)*200),t,g*k*rg.uniform(.3,1),rg.uniform(-.7,.7))
crack(night+mass,.05);crack(hall,.06)
st2(lp(rg.normal(size=N),300)*(.7+.3*np.sin(2*np.pi*T*.4)),.09,hall,300)
# footsteps on a stony path
def step():return bp(nz(.12),300,4000)*np.exp(-tt(.12)*30)*(.6+.4*rg.random())
for i in(12,):
    for t in np.arange(S[i]+.1,S[i+1]-.1,.48):add(fx,step(),t,.14,-.2);add(fx,step(),t+.24,.12,.2)
for t in np.arange(S[5]+.1,S[5]+2.3,.45):add(fx,step(),t,.1,.4)
# crowd murmur
mur=sum(bp(rg.normal(size=N),f,f*1.6)*(.5+.5*np.sin(2*np.pi*T*(.3+k*.13)+k)) for k,f in enumerate((250,400,650)))
st2(mur,.03,zone(('hill:night',))*0+env(S[13],S[14])+mass*.5,1300)
# cave room tone
st2(lp(rg.normal(size=N),160),.12,mass+cday,250)
# preparing the cave: the manger set down, hay, hooves, ox and donkey
add(fx,lp(nz(.25),400)*np.exp(-tt(.25)*18),MANG+.35,.5,0)
add(fx,bp(nz(1.2),1500,7000)*np.sin(np.pi*tt(1.2)/1.2)*(.6+.4*np.sin(2*np.pi*9*tt(1.2))),HAY,.16,-.1)
def hoof():return bp(nz(.08),200,1800)*np.exp(-tt(.08)*45)
for t in np.arange(OXIN-.3,OXIN+1.6,.33):add(fx,hoof(),t,.16,-.3)
for t in np.arange(DONK-.1,DONK+1.6,.26):add(fx,hoof(),t,.13,.3)
def low(d=1.4,f0=105):
    t=tt(d);f=f0-25*t/d;ph=2*np.pi*np.cumsum(f)/sr;s=np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph);return bp(s,80,700)*np.sin(np.pi*t/d)**.7
add(fx,low(1.4),OXIN+1.3,.1,-.3);add(fx,low(1.2,95),S[14]+2.5,.05,-.4)
def snort():return bp(nz(.35),300,1800)*np.exp(-tt(.35)*6)
add(fx,snort(),DONK+1.4,.12,.4);add(fx,snort(),S[20]+.3,.06,.4)
def bleat(d=.7):
    t=tt(d);f=520*(1+.03*np.sin(2*np.pi*7*t));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,8));return bp(s,400,2500)*np.sin(np.pi*t/d)*(.7+.3*np.sign(np.sin(2*np.pi*14*t)))
add(fx,bleat(),LAMB+.25,.06,.3)
# quill on parchment
for t in np.arange(S[25]+.3,S[27]-.3,.17):add(fx,bp(nz(.08),3000,8000)*np.sin(np.pi*tt(.08)/.08),t+rg.random()*.05,.035,-.2)
# a quiet room today, snow hush
st2(hpf(rg.normal(size=N),3000),.012,sill,200)
# ===== music
def tone(m,d,bright=1400,vib=4.5):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k in range(1,9):s+=np.sin(2*np.pi*f*k*t*(1+.003*np.sin(2*np.pi*(vib+k*.1)*t)))/k
    return lp(s,bright)*np.clip(t/.6,0,1)*np.clip((d-t)/.9,0,1)
def pad(a,b,notes,g,bright=1200,pan=.35):
    for i,m in enumerate(notes):add(mu,tone(m,b-a,bright),a,g,pan*(1 if i%2 else -1))
def pluck(m,d=1.6,br=.6):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);L=int(d*sr);o=np.zeros(L)
    for i in range(L):o[i]=buf[i%n];buf[i%n]=.5*(buf[i%n]+buf[(i+1)%n])*.995
    return lp(o,2800+2500*br)*np.minimum(1,tt(d)/.002)
PL={}
def pk(m):
    if m not in PL:PL[m]=pluck(m)
    return PL[m]
def arp(a,b,chords,step=.3,g=.06,pat=(0,2,1,3,2,1)):
    t=a;k=0
    while t<b-.3:
        ch=chords[int((t-a)/(step*len(pat)*2))%len(chords)];add(mu,pk(ch[pat[k%len(pat)]]),t,g*(1.2 if k%len(pat)==0 else 1),(k%3-1)*.3);t+=step;k+=1
def flute(m,d):
    x=tt(d);f=F(m)*(1+.004*np.sin(2*np.pi*5*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.sin(ph)+.15*np.sin(2*ph)+.05*np.sin(3*ph)+.02*bp(rg.normal(size=len(x)),F(m),F(m)*3)
    return s*np.clip(x/.06,0,1)*np.clip((d-x)/.12,0,1)
def melody(t0,notes,beat=.5,g=.05,p=.1):
    t=t0
    for m,b in notes:
        if m:add(mu,flute(m,b*beat*.95),t,g,p)
        t+=b*beat
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.15,0,1)*np.clip((d-x)/.35,0,1)
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
def hymn(t0,notes,beat,g,oct=(0,-12)):
    t=t0
    for m,b in notes:
        for o in oct:
            for dt in(-.06,.05):add(mu,voice(m+o+dt,b*beat*1.02),t,g/2,-.35 if dt<0 else .35)
        t+=b*beat
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
def mbox(m,g=1):t=tt(1.6);return (np.sin(2*np.pi*F(m)*t)+.3*np.sin(2*np.pi*F(m)*4.1*t)*np.exp(-t*8))*np.exp(-t*2.5)*np.minimum(1,t/.002)*g
D=[[50,57,62,65],[48,55,60,64],[46,53,58,62],[48,55,60,64]]  # Dm C Bb C, Dorian colour
# hook: a low drone and a hushed choir chord, a soft bell when the child is seen
pad(0,S[4],[38,45,50],.05,700);choir(SEE-.2,(50,57,62,66),ASLEEP-SEE+2,.035);add(hit,bell(F(74)),SEE,.06,0)
# Greccio and the hall: psaltery and flute
pad(S[4],S[9],[38,45,50,57],.035,1000);arp(S[4]+.1,S[9]-.2,D,.3,.055)
melody(S[5]+.5,[(62,2),(65,1),(67,1),(69,3),(67,1),(65,2),(64,2),(62,4),(0,2),(69,2),(72,1),(71,1),(69,3),(67,1),(65,2),(67,2),(69,4)],.42,.045)
# preparing the cave
pad(S[9],S[12],[38,45,50,53],.035,900);arp(S[9]+.2,S[12]-.1,[[50,57,62,65],[53,60,65,69]],.34,.045,(0,1,2,3,2,1))
# the holy night: the crowd's hymn, drone
pad(S[12],S[16],[38,45,50],.04,800)
H=[(62,1),(64,1),(65,2),(64,1),(62,1),(64,2),(60,2),(62,4),(65,1),(67,1),(69,2),(67,1),(65,1),(64,2),(62,4)]
hymn(S[12]+.3,H,.55,.03);hymn(S[14]+.1,H,.5,.05);add(hit,bell(F(62),6),BRIGHT,.07,.2);add(hit,bell(F(69),6),BRIGHT+.6,.05,-.2)
# Mass and the gospel: quiet, sustained
pad(S[16],S[20],[38,45,50,57,62],.03,900);add(hit,bell(F(81),4),HOST+.3,.04,0);add(hit,bell(F(81),4),HOST+1.1,.035,0)
melody(S[18]+.3,[(69,2),(67,1),(65,1),(64,3),(62,1),(64,2),(65,2),(62,4),(0,1),(57,1),(62,2),(64,2),(65,4)],.5,.035,-.1)
# John sees: hush, then the vision in D major
add(mu,tone(81,3,2500),JSAW-.1,.025,0)
pad(S[21],S[25],[38,45,50,54,57],.035,1300);choir(CHILD-.4,(50,57,62,66,69),STIR-CHILD+.6,.05);add(hit,bell(F(74),8),CHILD,.08,.2)
choir(WAKE-.2,(50,57,62,66,69,74),4.5,.06);add(hit,bell(F(78),8),WAKE,.09,-.2);add(hit,bell(F(86),6),WAKE+.4,.05,.3)
# the biographers: psaltery alone
pad(S[25],S[27],[45,52,57],.03,900);arp(S[25]+.2,S[27]-.2,[[50,57,62,65],[48,55,60,64]],.36,.04)
# the hay and the altar
pad(S[27],S[29],[38,45,50,54],.035,1100);arp(S[27]+.1,S[29]-.1,[[50,57,62,66],[55,62,67,71],[45,57,61,64],[50,57,62,66]],.32,.045)
# today: a music box plays the hymn
t=S[29]+.2
for m,b in H[:12]:add(mu,mbox(m+12),t,.05*np.interp(t,T,sill+1e-3)**0,rg.uniform(-.2,.2));t+=b*.36
pad(S[29],S[31],[50,57,62,66],.025,1500)
# Francis woke Him: full choir and bells
pad(S[31],J['total'],[38,45,50,54,57],.04,1400);choir(S[31]-.1,(50,57,62,66,69,74),S[32]-S[31]+3.5,.06)
add(hit,bell(F(74),9),WOKE,.1,0)
for k in range(5):add(hit,bell(F([62,66,69,74,69][k]),6),S[32]+.3+k*.55,.05,rg.uniform(-.5,.5))
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*1.3
END=P(15,4,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
