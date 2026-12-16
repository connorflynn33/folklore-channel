import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: night wind on the Boyne plain, an owl, the crackle and roar of the Easter fire,
# a flint strike, chariot hooves and wheels, an earthquake rumble, deer running at dawn with birdsong,
# a quill scratching in a scriptorium. Music: a plucked harp (Karplus-Strong) theme in D Dorian, a low drone,
# a frame drum for the chariots, a chant line for the psalm, warm chords and a bell for the ending.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(4317)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];STRIKE,SEEN,QUAKE,DARK,BLESS,DEER,CANDLE=C['knocks']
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
SET=['plain','tara','plain','tara','tara','tara','plain','plain','plain','tara','tara','tara','tara']+['plain']*10+['dawn']*4+['church','dawn','dawn','church']
assert len(SET)==len(S)-1,(len(SET),len(S))
def zone(names,f=.3):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e+=env(S[i],S[i+1],f)
    return np.clip(e,0,1)
night=zone(('plain','tara'));dawn=zone(('dawn',));church=zone(('church',))
# wind: slow gusts of filtered noise
g=.5+.5*np.sin(2*np.pi*T/9+np.sin(T*.3))**2
w=lp(rg.normal(size=N),500)*g;amb[:,0]+=w*(night*.5+dawn*.25);amb[:,1]+=np.roll(w,900)*(night*.5+dawn*.25)
# an owl at night
def owl():
    t=tt(1.4);o=np.zeros(len(t))
    for a,d,f in((0,.25,420),(.45,.5,400),(.95,.35,380)):
        q=tt(d);s=np.sin(2*np.pi*f*q*(1-.05*q/d))*np.sin(np.pi*q/d)**2;i=int(a*sr);o[i:i+len(s)]+=s
    return bp(o,250,900)
for t in(3.2,S[2]+1.2,S[13]-1.0,S[21]+1.5):add(amb,owl(),t,.05,-.6)
# fire crackle wherever the summit fire is near the camera
fireS=[0,7,8,29];fz=np.zeros(N)
for i in fireS:fz+=env(S[i],S[i+1],.3)
fz=np.clip(fz,0,1)*np.clip((T-STRIKE)/.8,0,1)+env(0,S[1],.3)*np.clip((T-.4)/.8,0,1)
roar=lp(rg.normal(size=N),300)*(.7+.3*np.sin(T*3.1));amb[:,0]+=roar*fz*.4;amb[:,1]+=np.roll(roar,500)*fz*.4
def crack():d=.03+rg.random()*.04;return hpf(nz(d),1200)*np.exp(-tt(d)*90)
for t in np.arange(0,N/sr,.06):
    k=np.interp(t,T,fz)
    if k>.1 and rg.random()<.5*k:add(fx,crack(),t+rg.random()*.05,.05+.08*rg.random(),rg.uniform(-.6,.6))
# flint strikes and the catch
def click():return bp(nz(.04),2500,9000)*np.exp(-tt(.04)*120)
for k,t in enumerate((STRIKE-1.0,STRIKE-.55,STRIKE-.05)):add(fx,click(),t,.35,.2)
add(hit,lp(nz(1.4),900)*np.exp(-tt(1.4)*2.5)*np.minimum(1,tt(1.4)/.2),STRIKE,.5,.1)
# hoofbeats and wheels for the chariot ride
def hoof():return lp(nz(.06),600)*np.exp(-tt(.06)*60)+np.sin(2*np.pi*90*tt(.06))*np.exp(-tt(.06)*50)*.5
for t in np.arange(S[13],S[14]+.2,.11):
    for j in range(2):add(fx,hoof(),t+(.03 if j else 0)+rg.random()*.01,.22,.2*(j*2-1))
rum=lp(rg.normal(size=N),140)*env(S[13],S[14],.3);amb[:,0]+=rum*.6;amb[:,1]+=rum*.6
# horses stamping at the meeting
for t in(S[17]+.6,S[18]+1.2,S[19]+.4):add(fx,hoof(),t,.15,.5);add(fx,hoof(),t+.25,.12,.5)
# earthquake: a deep rumble and a crash of hooves, the company scattering
qe=np.clip((T-QUAKE)/.25,0,1)*np.clip((S[21]-T)/.8,0,1);qr=lp(rg.normal(size=N),70)*qe;hit[:,0]+=qr*1.6;hit[:,1]+=qr*1.6
add(hit,lp(nz(2.0),250)*np.exp(-tt(2)*1.5),QUAKE,.9)
def neigh():t=tt(1.1);f=700+300*np.sin(2*np.pi*7*t)*np.exp(-t*2)-300*t;ph=2*np.pi*np.cumsum(f)/sr;return bp(np.sign(np.sin(ph))*.5+np.sin(ph),400,3000)*np.sin(np.pi*t/1.1)
add(fx,neigh(),QUAKE+.3,.07,-.4);add(fx,neigh(),QUAKE+.9,.05,.5)
for t in np.arange(P(11,3),P(11,3,'e')+.8,.07):add(fx,hoof()*.6,t+rg.random()*.03,.1,rg.uniform(-.8,.8))
# deer running at dawn, and birds
for k in range(9):
    for t in np.arange(DEER+k*.18,DEER+4.4,.32):add(fx,hpf(hoof(),150)*.7,t+rg.random()*.04,.06,np.clip(-1+2*(t-DEER)/4.5,-1,1)*.8)
def bird(d=.16):t=tt(d);f=3000+1200*np.sin(2*np.pi*12*t);ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)*np.sin(np.pi*t/d)
for t in np.arange(0,N/sr,.35):
    if np.interp(t,T,dawn)>.5 and rg.random()<.45:add(amb,bird(.1+rg.random()*.15),t+rg.random()*.2,.02,rg.uniform(-.8,.8))
# scriptorium: quill scratching
for t in np.arange(S[27]+.3,S[28]-.3,.17):add(fx,bp(nz(.08),3000,8000)*np.sin(np.pi*tt(.08)/.08),t+rg.random()*.05,.05,-.3)
ch=lp(rg.normal(size=N),250)*church*.12;amb[:,0]+=ch;amb[:,1]+=ch
# ===== music
def harp(m,d=2.5,b=.996):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);o=np.zeros(int(d*sr))
    for i in range(len(o)):
        o[i]=buf[i%n];buf[i%n]=b*.5*(buf[i%n]+buf[(i+1)%n])
    return lp(o,3000)
HC={}
def H(m,d=2.5):
    if m not in HC:HC[m]=harp(m,d)
    return HC[m]
def arp(a,b,chords,g,beat=.3):
    t=a;k=0
    while t<b-.2:
        c=chords[(k//8)%len(chords)];m=c[[0,1,2,3,2,1,2,3][k%8]];add(mu,H(m),t,g,rg.uniform(-.5,.5));t+=beat;k+=1
Dm=(50,57,62,65);C_=(48,55,60,64);Am=(45,52,57,60);G_=(43,50,55,59);F_=(41,48,53,57);D=(50,57,62,66)
# opening and the Tara feast: a low drone and sparse harp
def drone(ms,g,bright=500,e=None):
    for m in ms:
        f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.13*T+m)))/sr;s=np.zeros(N)
        for k in range(1,8):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
        s=lp(s,bright)*g*(e if e is not None else 1);mu[:,0]+=s;mu[:,1]+=np.roll(s,240)
drone((38,45),.05,450,env(0,S[6],1.0)+env(S[9],S[13],1.0))
arp(S[2]+.2,S[6],[Dm,C_,Dm,Am],.05,.36)
# Patrick's fire: harp brightens and climbs, a warm chord at the catch
arp(S[6],S[9]-.3,[Dm,F_,C_,Dm],.06,.26)
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.12,0,1)*np.clip((d-x)/.25,0,1)
def chord(t,ms,d,g):
    for m in ms:
        for dt in(-.06,.05):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
chord(STRIKE+.1,(50,57,62,66,69),5.0,.045);chord(P(4,1)-.1,(50,57,62,66,69,74),4.5,.04)
# the king's anger and the druids: dark strings
def tone(m,d,bright=900,v=0):
    f=F(m);t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.003*np.sin(2*np.pi*4.8*t+v)))/sr;s=sum(np.sin(k*ph)/k*(1 if k%2 else .6) for k in range(1,9));return lp(s,bright)
def strings(a,b,g,seq,beat=.9):
    k=0
    for t in np.arange(a,b-.2,beat):
        m=seq[k%len(seq)];d=beat*1.6;s=tone(m,d,700,k)*np.clip(tt(d)/.12,0,1)*np.clip((d-tt(d))/.4,0,1);add(mu,s,t,g,rg.uniform(-.3,.3));k+=1
strings(S[9],S[13],.05,[38,39,38,36,37,38],.85);add(hit,lp(nz(1.4),160)*np.exp(-tt(1.4)*3),P(5,3)-.05,.5)
# chariots: frame drum gallop with low strings
def drum(f=70,d=.5):t=tt(d);return np.sin(2*np.pi*f*t*(1+.6*np.exp(-t*30)))*np.exp(-t*8)+.25*bp(nz(d),200,1200)*np.exp(-t*30)
Dr=drum()
for t in np.arange(S[13]-.3,S[14],.36):add(mu,Dr,t,.3);add(mu,Dr*.5,t+.12,.3);add(mu,Dr*.4,t+.24,.3)
strings(S[13]-.3,S[14]+.4,.05,[38,41,43,41],.72)
# the psalm: a chant line over a D drone
drone((50,57),.035,800,env(S[14],S[17],.8))
def chant(a,notes,g,beat=.5,b=None):
    t=a
    for m,l in notes:
        if b and t>b:break
        add(mu,voice(m,beat*l*1.05),t,g,rg.uniform(-.2,.2));t+=beat*l
CH=[(62,1),(64,1),(65,2),(64,1),(62,1),(60,1),(62,3),(65,1),(67,1),(69,2),(67,1),(65,1),(64,1),(62,3)]
chant(S[14]+.4,CH,.04,.48,S[17]);chord(P(9,3)-.1,(50,57,62,65,69),4.0,.04)
# Erc stands: harp returns, a major lift at his belief
arp(S[17],S[20],[Dm,C_,F_,D],.05,.3);chord(P(10,4)-.1,(50,57,62,66),3.5,.04)
# darkness and treachery
drone((26,33),.08,250,env(DARK,S[23],.8));strings(S[21],S[23],.05,[38,39,37,38],1.0)
# blessing and the deer: shimmer, harp runs at dawn
def shimmer(d=3.0,base=74):
    t=tt(d);s=np.zeros(len(t))
    for k,m in enumerate([0,3,7,12,15,19,24,27]):
        t0=k*.09;i=int(t0*sr);q=t[:len(t)-i];s[i:]+=np.sin(2*np.pi*F(base+m)*q)*np.exp(-q*1.4)
    return s/np.abs(s).max()
add(hit,shimmer(4,74),BLESS-.1,.12);chord(BLESS,(50,57,62,65,69),4.5,.04)
arp(S[24],S[27],[Dm,F_,C_,G_],.055,.18);add(hit,shimmer(3,79),DEER+1.6,.08)
chord(P(15,2)-.1,(50,57,62,66,69),4.0,.045)
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
# Muirchú and the ending
drone((50,57),.03,700,env(S[27],S[28],.8))
arp(S[28],S[30]+.5,[Dm,F_,C_,D],.055,.3)
chord(P(16,4)-.1,(50,57,62,66,69),4.5,.045)
add(hit,bell(F(50),8),P(17,0)-.05,.16,-.3);add(hit,bell(F(57),8),CANDLE+.15,.16,.3);chord(CANDLE,(38,50,57,62,66,69,74),6.5,.05)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*.8
END=P(18,0,'e')+2.0
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
