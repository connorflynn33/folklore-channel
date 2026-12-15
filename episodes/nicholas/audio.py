import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: sea and gulls and cicadas at Myra, the murmur of a crowd, a slow drum
# under the execution, the sword's ring and clatter on stone, coins, the harbour of Constantinople,
# a dripping cell with chains, the palace at night, a creaking cell door and birds at dawn.
# Music: a Byzantine-style drone (ison) on D with a chant line in a mode with an augmented second,
# low strings for the threat, warm choir and bells for the prayer, the vision and the ending.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(343)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];GRAB,THROW,HOOKGRAB,APP,OPEN=C['knocks']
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
env=lambda a,b,f=.4:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
SET=['myra']*16+['city','palace','palace','cell','cell','palace','palace','palace','celld','dawn','gold','gold','gold']
assert len(SET)==len(S)-1,(len(SET),len(S))
def zone(names,f=.3):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e+=env(S[i],S[i+1],f)
    return np.clip(e,0,1)
myra=zone(('myra','gold'));city=zone(('city',));pal=zone(('palace','dawn'));cell=zone(('cell','celld'));gold=zone(('gold',))
# sea: slow swells of filtered noise
sw=(.55+.45*np.sin(2*np.pi*T/6.5)**2)
sea=(lp(rg.normal(size=N),900)*.6+bp(rg.normal(size=N),1500,4000)*.15)*sw
amb[:,0]+=sea*(myra*.35+city*.6);amb[:,1]+=np.roll(sea,700)*(myra*.35+city*.6)
# cicadas in the Myra daylight (not at golden hour)
day=zone(('myra',))
def cicada(d):t=tt(d);return bp(np.sin(2*np.pi*4800*t)*(np.sin(2*np.pi*180*t)>0),3500,7000)*np.clip(t/.3,0,1)*np.clip((d-t)/.3,0,1)
for t in np.arange(0,N/sr,2.3):
    if np.interp(t,T,day)>.5:add(amb,cicada(1.8+rg.random()),t+rg.random(),.012,rg.uniform(-.9,.9))
# gulls
def gull(d=.5):t=tt(d);f=1400+700*np.sin(np.pi*t/d)**2*(1-t/d);ph=2*np.pi*np.cumsum(f)/sr;return bp(np.sin(ph)+.4*np.sin(2*ph),900,4000)*np.sin(np.pi*t/d)**1.5
for t in (2.0,8.2,11.0,S[16]+.8,S[16]+2.6,S[26]+1.5,S[26]+5.0,S[27]+1.0):add(fx,gull(.4+rg.random()*.3),t,.05,rg.uniform(-.7,.7))
# crowd murmur during the execution scenes; a gasp at the grab
crowd=sum(bp(rg.normal(size=N),250+k*90,600+k*140) for k in range(4))*(.6+.4*np.sin(T*1.1+np.sin(T*.37)))
ce=np.clip(env(S[3],S[16],.6)-.6*env(S[6],GRAB-.4,.3),0,1);amb[:,0]+=crowd*ce*.08;amb[:,1]+=np.roll(crowd,900)*ce*.08
def gasp(d=.8):t=tt(d);return bp(nz(d),500,3000)*np.exp(-t*4)*np.minimum(1,t/.05)
for k in range(6):add(fx,gasp(),GRAB+.05+rg.random()*.15,.07,rg.uniform(-.8,.8));add(fx,gasp(),HOOKGRAB+.05+rg.random()*.1,.04,rg.uniform(-.8,.8))
# footsteps of the running bishop on stone
def step(d=.09):return bp(nz(d),400,4000)*np.exp(-tt(d)*45)
for t in np.arange(S[7],S[8]+.6,.27):add(fx,step(),t+rg.random()*.02,.12,.1)
# the sword: a metallic ring when raised and grabbed, a whoosh when thrown, a clatter on stone
def ring(f=2100,d=1.4):t=tt(d);return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*dc) for r,dc in((1,3),(1.47,4),(2.09,5),(2.76,7)))/3
def whoosh(d=.45):t=tt(d);return bp(nz(d),500,3500)*np.sin(np.pi*t/d)**2
def clatter():
    o=np.zeros(int(1.2*sr))
    for k,(dt,g) in enumerate(((0,1),(.11,.6),(.19,.45),(.26,.3),(.31,.2))):
        i=int(dt*sr);s=ring(1800+300*k,.6)*.5;s[:2400]+=hpf(nz(.05),1500)*np.exp(-tt(.05)*60);o[i:i+len(s)]+=s[:len(o)-i]*g
    return o
add(fx,ring(),.4,.05,.3);add(fx,ring(2300,1.0),HOOKGRAB,.08,.1);add(fx,ring(2300,1.0),GRAB,.09,.1);add(fx,whoosh(),THROW-.2,.25,.3);add(hit,clatter(),THROW+.33,.35,.4)
add(fx,ring(1900,1.2),P(4,2,'s'),.05,.2)
# coins for the bribes
def coin(d=.25):t=tt(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*20) for f in(3800,5300,6900))/3
for base in(P(3,1)+.6,P(11,0)+.9):
    for k in range(7):add(fx,coin(),base+k*.05+rg.random()*.03,.06,rg.uniform(-.4,.4))
# rope untied
for k in range(3):add(fx,bp(nz(.35),800,5000)*np.sin(np.pi*tt(.35)/.35),P(7,0)+.4*k+.2,.08,(k-1)*.4)
# Constantinople: harbour bell and waves
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
add(fx,bell(F(50),5),S[16]+.3,.07,-.5)
# cell: drips, chains, distant steps
def drip(d=.12):t=tt(d);return np.sin(2*np.pi*(1200+2500*np.exp(-t*60))*t)*np.exp(-t*40)
for t in np.arange(0,N/sr,.9):
    if np.interp(t,T,cell)>.5 and rg.random()<.6:add(amb,drip(),t+rg.random()*.5,.05,rg.uniform(-.6,.6))
def chain(d=.5):
    o=np.zeros(int(d*sr))
    for k in range(6):i=int(rg.random()*d*.7*sr);s=coin(.15)*.7;o[i:i+len(s)]+=s[:len(o)-i]
    return o
add(fx,chain(),S[19]+.5,.08,-.4);add(fx,chain(),S[20]+.3,.06,.3)
celltone=lp(rg.normal(size=N),200)*cell*.25;amb[:,0]+=celltone;amb[:,1]+=celltone
# the cell door at dawn and birds
def creak(d=1.4):t=tt(d);f=140+60*np.sin(2*np.pi*.8*t);ph=2*np.pi*np.cumsum(f)/sr;return bp(np.sign(np.sin(ph))*(np.sin(2*np.pi*31*t)>-.2),200,2200)*np.sin(np.pi*t/d)
add(fx,creak(1.5),OPEN-.1,.12,-.5)
def bird(d=.18):t=tt(d);f=3200+900*np.sin(2*np.pi*14*t);ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)*np.sin(np.pi*t/d)
for t in np.arange(S[24]+.5,S[26],.45):
    if rg.random()<.6:add(amb,bird(),t+rg.random()*.2,.025,rg.uniform(-.8,.8))
# lamp hiss in the palace
lh=hpf(rg.normal(size=N),3000)*pal*.02;amb[:,0]+=lh;amb[:,1]+=np.roll(lh,300)
# ===== music
def tone(m,d,bright=900,v=0):
    f=F(m);t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.003*np.sin(2*np.pi*4.8*t+v)))/sr;s=sum(np.sin(k*ph)/k*(1 if k%2 else .6) for k in range(1,9));return lp(s,bright)
def pad(ms,g,bright=800):
    for m in ms:
        f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.11*T+m)))/sr;s=np.zeros(N)
        for k in range(1,8):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
        s=lp(s,bright)*g;mu[:,0]+=s;mu[:,1]+=np.roll(s,240)
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.12,0,1)*np.clip((d-x)/.25,0,1)
# the ison: a sung drone on D under the Myra story and the ending
ison=env(S[2],S[6]+.5,1.0)+env(S[11],S[16],1.0)+env(S[26],S[-1],1.0)
for m,g in((50,.05),(38,.04)):
    x=voice(m,N/sr);mu[:,0]+=x*ison*g;mu[:,1]+=np.roll(x,300)*ison*g
# chant line: D Eb F# G A Bb C# D (a mode with an augmented second)
def chant(a,notes,g,beat=.55,b=None):
    t=a
    for m,l in notes:
        if b and t>b:break
        add(mu,voice(m,beat*l*1.05),t,g,rg.uniform(-.2,.2));t+=beat*l
CH=[(62,1),(63,1),(66,2),(67,1),(66,1),(63,1),(62,3),(66,1),(67,1),(69,2),(67,1),(66,1),(63,1),(62,3)]
chant(S[2]+.3,CH,.035,.55,S[6]);chant(S[11]+.2,CH,.035,.55,S[16]-.5);chant(S[26]+.3,CH,.04,.6)
# the threat: low strings and a slow drum building to the sword
def strings(a,b,g,seq,beat=.9):
    k=0
    for t in np.arange(a,b-.2,beat):
        m=seq[k%len(seq)];s=tone(m,beat*1.6,700,k)*np.clip(tt(beat*1.6)/.12,0,1)*np.clip((beat*1.6-tt(beat*1.6))/.4,0,1);add(mu,s,t,g,rg.uniform(-.3,.3));k+=1
strings(0,S[2],.05,[38,39,38,37]);strings(S[5],GRAB,.05,[38,39,42,39,38,37],.8);strings(S[17],S[19],.045,[38,39,38,36,37],1.0)
def drum(f=62,d=.6):t=tt(d);return np.sin(2*np.pi*f*t*(1+.5*np.exp(-t*30)))*np.exp(-t*7)+.2*bp(nz(d),150,900)*np.exp(-t*25)
D=drum()
for t in np.arange(.3,S[2]-.3,.9):add(mu,D,t,.35)
k=0;t=S[6]
while t<GRAB-.1:add(mu,D,t,.25+.3*(t-S[6])/(GRAB-S[6]));t+=max(.22,.75-.06*k);k+=1
add(hit,lp(nz(1.6),180)*np.exp(-tt(1.6)*3),GRAB,.6)
# release after the grab: a major chord
def chord(t,ms,d,g):
    for m in ms:
        for dt in(-.06,.05):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
chord(THROW+.4,(50,57,62,66),4.5,.04);chord(P(9,3)-.1,(50,57,62,66,69),4.0,.04)
# Constantinople: a cold pad; the cell: a dark drone that warms during the prayer
pad((45,52,57,60),.05*city,900);pad((38,45),.07*cell*(1-env(S[20],S[21],.6)*.6),500)
pad((50,57,62,66),.07*env(S[20]+.6,S[21]+.5,1.0),1100)
chord(P(13,0)-.1,(50,57,62,66,69),4.6,.035)
# the vision: shimmer, a bell, choir
def shimmer(d=3.0,base=74):
    t=tt(d);s=np.zeros(len(t))
    for k,m in enumerate([0,4,7,12,16,19,24,28]):
        t0=k*.09;i=int(t0*sr);q=t[:len(t)-i];s[i:]+=np.sin(2*np.pi*F(base+m)*q)*np.exp(-q*1.4)
    return s/np.abs(s).max()
pad((38,45,50),.05*env(S[21],S[22],.6),600)
add(hit,shimmer(4,74),APP,.14);add(hit,bell(F(50),7),APP+.15,.2);chord(APP,(50,57,62,66,69,74),5.0,.04)
chord(P(15,2)-.1,(52,59,64,68),3.2,.03)
# dawn and the ending: bells and the last chord
add(hit,bell(F(57),6),OPEN+.2,.12,.3);chord(P(16,3)-.1,(50,57,62,66,69),4.5,.045)
pad((50,57,62,66),.06*gold,1200)
add(hit,bell(F(50),8),P(19,0)-.05,.18,-.3);add(hit,bell(F(62),7),P(19,1)-.05,.14,.3);chord(P(19,1)-.1,(38,50,57,62,66,69,74),6,.05)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*.55
END=P(19,1,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
