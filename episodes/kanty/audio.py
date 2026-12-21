import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: a mountain forest road (birds, breeze, footsteps on gravel, running), a Krakow street at
# dusk (distant voices, a bell), a lecture hall, a pen-and-map trek, a snowy Christmas morning, a quiet night room.
# Music: a plucked lute and a fiddle in G with a bouncing two-beat, sneaking low plucks for the robbers, a running tune,
# a warm choir when everything is given back.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1473)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];CHASE,GOLD0,PURSE,NO,FELT,COIN,TURN,RUN,WAIT,HOLD,BACK,EVERY,KNEEL,SEAL,COAT,THERE,LAST=C['knocks']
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
st_=lambda i:P(i)-.22
out=zone(('pass',));eve=zone(('town:eve',));snow=zone(('town:snow',));hall=zone(('hall',));room=zone(('room:day','room:night'));mapz=zone(('map',))
# breeze in the pines and birds
st2(bp(rg.normal(size=N),250,1600)*(.5+.5*np.sin(2*np.pi*T/5)**2),.075,out,2200)
def bird(k):
    o=np.zeros(int(1.0*sr));t0=0
    for i in range(3+k%3):
        d=.09+.03*(k%2);q=tt(d);f0=3000+500*(k%4);s=np.sin(2*np.pi*(f0+(-1)**(i+k)*900*q/d)*q)*np.sin(np.pi*q/d);i0=int(t0*sr);o[i0:i0+len(s)]+=s[:len(o)-i0];t0+=d+.05
    return o
for k,t in enumerate(np.arange(.4,N/sr-1,1.9)):
    if np.interp(t,T,out)>.6 and not(PURSE-2.5<t<NO+2):add(amb,bird(k),t+rg.random()*.6,.022,rg.uniform(-.8,.8))
# winter wind, the hush of falling snow
st2(bp(rg.normal(size=N),300,1100)*(.5+.5*np.sin(2*np.pi*T/7)**2),.12,snow,1500);st2(hpf(rg.normal(size=N),4000),.012,snow,200)
# room tones, a street far off
st2(lp(rg.normal(size=N),200),.09,hall+room+mapz,250)
mur=sum(bp(rg.normal(size=N),f,f*1.6)*(.5+.5*np.sin(2*np.pi*T*(.3+k*.13)+k)) for k,f in enumerate((250,400,650)))
st2(mur,.016,eve+hall*.5,1300)
# footsteps on gravel, on cobbles, bare feet, running
def step(lo=500,hi=5000,d=.11):return bp(nz(d),lo,hi)*np.exp(-tt(d)*32)*(.6+.4*rg.random())
def walkfx(a,b,dt,g,lo=500,hi=5000,p=0):
    for k,t in enumerate(np.arange(a,b,dt)):add(fx,step(lo,hi),t,g,p+(.15 if k%2 else -.15))
walkfx(.1,CHASE-.2,.45,.07,p=-.4);walkfx(CHASE,GOLD0-.15,.285,.24)
walkfx(P(3,2),P(3,4,'e'),.63,.06,150,1200);walkfx(st_(4)+.2,P(4,2,'e'),.35,.06,900,5000)
walkfx(st_(5),P(5,1)-.1,.63,.15)
for p in(-.6,.1,.6):walkfx(P(5,1)+rg.random()*.1,P(5,1)+1.3,.39,.1,p=p)
walkfx(st_(7),st_(8),.71,.13);walkfx(RUN-.1,WAIT-.1,.285,.26);walkfx(WAIT,HOLD-.2,.285,.18)
walkfx(st_(14),COAT-.2,.63,.12,700,3500)
walkfx(LAST-.1,J['total']-.8,.71,.09)
# cloak swish on the turn, leather purse, coins
def swish(d=.5):return bp(nz(d),400,3000)*np.sin(np.pi*tt(d)/d)**2
add(fx,swish(),TURN+.1,.2,-.2);add(fx,swish(.35),PURSE+.2,.14,-.3);add(fx,swish(.7),COAT+.3,.2,.1);add(fx,swish(.9),P(3,2),.1)
def clink(f=4200,d=.5):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.7*np.sin(2*np.pi*f*1.47*t)+.4*np.sin(2*np.pi*f*2.13*t))*np.exp(-t*14)
def coins(t,n=6,g=.05,p=0):
    for i in range(n):add(fx,clink(rg.uniform(3300,5200)),t+i*.055+rg.random()*.03,g*rg.uniform(.5,1),p+rg.uniform(-.2,.2))
coins(PURSE+.75,4,.03,-.3);coins(COIN+.1,8,.05);coins(GOLD0+.1,6,.05);coins(HOLD+.15,7,.055);coins(BACK+.8,5,.045);coins(EVERY,9,.05)
# chalk-and-paper scratch for the map line, soft thumps for its hops
st2(bp(rg.normal(size=N),2500,6000)*(.5+.5*np.sign(np.sin(2*np.pi*T*7))),.014,env(P(4),P(4,2,'e')),90)
# the lead seal set down
add(fx,lp(nz(.3),500)*np.exp(-tt(.3)*16),SEAL+.2,.4,0)
# door latch at home
add(fx,bp(nz(.09),300,2500)*np.exp(-tt(.09)*40),st_(14)+0*0+P(14,3)-st_(14)-.05,.3,.3)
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
def fiddle(m,d):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.6*x)*np.clip(x/.25,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,14))
    s=bp(s,280,3600)+.5*bp(s,900,1500);return s*np.clip(x/.05,0,1)*np.clip((d-x)/.07,0,1)
def tune(t,notes,beat,g=.04,p=.15,end=1e9):
    for m,b in notes:
        if t>=end:break
        if m:add(mu,fiddle(m,min(b*beat*.96,max(.1,end-t))),t,g,p)
        t+=b*beat
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.15,0,1)*np.clip((d-x)/.35,0,1)
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
def pizz(m):
    t=tt(.4);return (np.sin(2*np.pi*F(m)*t)+.5*np.sin(4*np.pi*F(m)*t)+.2*np.sin(6*np.pi*F(m)*t))*np.exp(-t*11)*np.minimum(1,t/.003)
def tock(f=700):t=tt(.08);return np.sin(2*np.pi*f*t)*np.exp(-t*60)
def oompah(a,b,ch,beat,g=.06):
    t=a;k=0
    while t<b-.15:
        c=ch[(k//4)%len(ch)]
        if k%2==0:add(mu,pizz(c[0]-12 if k%4==0 else c[0]-5),t,g*1.5,-.1)
        else:
            for i,m in enumerate(c):add(mu,pk(m),t+.012*i,g*.75,.25)
        t+=beat;k+=1
G_=[[55,59,62],[60,64,67],[57,62,66],[55,59,62]];Em=[[52,55,59],[57,60,64],[59,63,66],[52,55,59]]
RUNT=[(74,.5),(76,.5),(74,.5),(71,.5),(67,1),(71,.5),(74,.5),(76,.5),(79,.5),(76,.5),(74,.5),(71,1),(69,1),(67,.5),(69,.5),(71,.5),(74,.5),(76,1),(74,1),(71,.5),(69,.5),(67,2)]
# hook: a tired fiddle slide, then the running tune
tune(.3,[(67,1),(66,1),(64,2)],.42,.04);pad(0,CHASE,[40,47,52],.04,700)
oompah(CHASE,GOLD0-.05,G_,.2,.07);tune(CHASE,RUNT,.4,.045,end=GOLD0-.05)
for i,m in enumerate((67,71,74,79)):add(mu,pk(m),GOLD0+i*.06,.09,(i-1.5)*.2)
choir(GOLD0,(55,62,67),1.3,.025)
# Krakow: slow lute, a tower bell
add(hit,bell(F(50),8),S[3]+.15,.12,-.2);add(hit,bell(F(57),7),S[3]+1.5,.07,.3)
pad(S[3],S[7],[43,50,55,59],.03,1000);arp(S[3]+.1,S[7]-.2,[[55,59,62,67],[52,59,64,67],[60,64,67,72],[57,62,66,69]],.29,.055)
tune(S[4]+.2,[(71,1),(74,1),(72,1),(71,1),(69,2),(67,1),(69,1),(71,2),(74,2),(76,1),(74,1),(72,1),(71,1),(69,4)],.41,.03)
# the shoes: tender
pad(S[7],S[11],[40,47,52,55,59],.032,1000);arp(S[7]+.1,S[11]-.2,[[52,55,59,64],[60,64,67,72],[55,59,62,67],[57,62,66,69]],.34,.05,(0,1,2,3,2,1))
tune(S[8],[(76,2),(74,1),(71,1),(72,2),(71,1),(69,1),(71,3),(67,1),(69,2),(66,1),(69,1),(67,4)],.4,.03)
# the road to Rome: walking tune
oompah(S[11]+.05,S[13]-.1,G_,.33,.06);tune(S[11]+.1,[(67,1),(71,1),(74,1),(71,1),(76,1.5),(74,.5),(71,2),(72,1),(71,1),(69,1),(67,1),(69,2),(62,2),(67,1),(71,1),(74,2)],.33,.035,end=S[13]-.1)
# robbers: sneaking low plucks and wood knocks
pad(P(5,1)-.1,S[17],[40,46,52],.032,600)
for k,t in enumerate(np.arange(P(5,1),S[17]-.4,.36)):add(mu,pizz([40,43,46,45,40,43,47,46][k%8]),t,.14,-.1);k%2 and add(hit,tock(600+120*(k%4)),t,.05,.3)
add(hit,lp(nz(.6),220)*np.exp(-tt(.6)*7),P(5,1)+.05,.7,0);add(hit,lp(nz(.6),220)*np.exp(-tt(.6)*7),P(6,2)-.1,.55,0)
# empty hands
pad(S[17],S[18],[40,47,52,55],.03,800);tune(S[17]+.2,[(64,2),(62,1),(59,1),(60,2),(59,4)],.42,.032)
# he remembers
add(mu,pk(76),FELT+.35,.1);add(mu,pk(83),FELT+.5,.1);pad(COIN-.1,S[20],[43,50,55,62],.035,1500);choir(COIN,(55,62,67,71),2.4,.03);add(hit,bell(F(79),6),COIN+.1,.06)
pad(S[20],S[21],[40,47,52,55,59],.035,800);tune(P(8,4),[(71,1.5),(69,.5),(67,1),(66,3)],.45,.03)
arp(S[21],TURN-.1,[[52,55,59,64]],.33,.05)
# he runs
oompah(TURN+.05,HOLD-.12,G_,.2,.075);tune(TURN+.05,RUNT+RUNT[:12],.4,.045,end=HOLD-.12)
pad(HOLD,S[25],[43,50,55,59],.035,1400);choir(HOLD,(55,62,67),S[25]-HOLD,.028)
# they stare: silence and three plucks
for i,t in enumerate((.5,1.1,1.7)):add(mu,pizz([55,54,52][i]),S[25]+t,.12)
pad(S[26],S[27],[40,47,52,57],.03,900)
# given back
pad(BACK-.1,S[31],[43,50,55,59,62],.04,1400);choir(EVERY-.1,(55,59,62,67,71),1.6,.05);add(hit,bell(F(67),8),EVERY,.1,.2)
arp(BACK,S[29]-.1,[[55,59,62,67],[60,64,67,72]],.28,.055);choir(KNEEL-.1,(52,59,64,67),2.1,.04);choir(KNEEL+1.9,(55,62,67,71,74),2.4,.045);add(hit,bell(F(74),8),P(12,4)+.2,.07,-.2)
# the decree
arp(S[31]+.2,S[33]-.2,[[52,59,64,67],[48,55,60,64],[55,59,62,67],[50,57,62,66]],.34,.045);pad(S[31],S[33],[40,47,52],.028,800)
# Christmas snow: small bells and lute, then wonder
pad(S[33],S[35],[43,50,55,62],.03,1200)
def tink(m):t=tt(1.4);return (np.sin(2*np.pi*F(m)*t)+.35*np.sin(2*np.pi*F(m)*2.76*t)*np.exp(-t*6))*np.exp(-t*3.2)*np.minimum(1,t/.002)
t=S[33]+.2
for k,m in enumerate([79,83,86,83,84,83,81,79,81,78,74,78,79,83,86,91,88,86,83,86]):
    if t<S[35]-.2:add(mu,tink(m),t,.035,rg.uniform(-.4,.4))
    t+=.33
pad(S[35],THERE,[52,59,64],.028,900);choir(THERE-.1,(55,62,67,71,74),3.2,.055);add(hit,bell(F(79),8),THERE,.09,.1);pad(THERE,S[37],[43,50,55,59],.04,1500)
# Christmas Eve, 1473: one bell, a fiddle alone
add(hit,bell(F(43),10),S[37]+.1,.14,0);pad(S[37],S[39-1]+3.0,[43,50,55],.022,700);tune(S[37]+.7,[(67,2),(71,1),(74,1),(72,2),(71,1),(69,1),(67,4)],.48,.028)
# last line: the tune comes home
oompah(S[-3] if 0 else P(16)-.1,LAST-.1,G_,.33,.05);choir(LAST-.1,(55,62,67,71,74),J['total']-LAST-.6,.05);pad(LAST-.1,J['total'],[43,50,55,59,62],.04,1500)
arp(LAST,J['total']-.6,[[55,59,62,67],[60,64,67,72]],.28,.05);tune(P(16,1,'e')-.1,[(74,1),(76,1),(74,1),(71,1),(67,5)],.3,.04)
add(hit,bell(F(67),8),P(16,1,'e')+.1,.1,0)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*1.3
END=P(16,1,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
