import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: a Mediterranean mountain at sunset (warm wind, cicadas, cowbells, goats' bells far off),
# a whistling arrow and its strange hum when it stops, a night town by the sea (waves, a single church bell), a stone room,
# a cave (drips, a hollow echo), candlelit footsteps on rock.
# Music: a modal piece in D dorian. A low drone and a plucked psaltery for the mountain, a hush and a rising glass tone for
# the arrow, slow organ-like chords for the town, a wide choir and bells for Michael, and a calm hymn-like close.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(490)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];HOOK,DRAW,SHOT,STOP,TURN,BACK,FOOT,FOUND,KNEEL,THIRD,CAME,MICH,MINE,GUARD,ALTAR,CLOTH,FOOTP,MYSELF,LAST=C['knocks']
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
eve=zone(('mount:eve','mount:today'));dusk=zone(('mount:dusk',));night=zone(('mount:night',));town=zone(('town',));room=zone(('room',));cave=zone(('cave:find','cave:today'));book=zone(('book',))
# warm mountain wind and cicadas
st2(bp(rg.normal(size=N),200,1400)*(.5+.5*np.sin(2*np.pi*T/6)**2),.07,eve+dusk*.8+night*.6,2400)
cic=bp(rg.normal(size=N),4200,6800)*(.55+.45*np.sign(np.sin(2*np.pi*T*38)))*(.6+.4*np.sin(2*np.pi*T*.23)**2)
st2(cic,.012,eve*(1-env(STOP-.3,BACK+1.2,.4)),300)
# crickets at dusk and night
cr=np.sin(2*np.pi*4300*T)*(np.sin(2*np.pi*T*28)>.6)*(np.sin(2*np.pi*T*1.3)>0)
st2(cr,.006,dusk+night+town*.4,700)
# cowbells for the herd
def cowbell(f=820,d=1.2):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.48*t)+.35*np.sin(2*np.pi*f*2.3*t))*np.exp(-t*5)*np.minimum(1,t/.002)
for k,t in enumerate(np.arange(S[3]+.2,S[5]-.4,.7)):add(amb,cowbell(rg.uniform(700,980)),t+rg.random()*.3,.022,rg.uniform(-.7,.7))
# sea waves at night
wv=lp(rg.normal(size=N),900)*(.35+.65*np.sin(2*np.pi*T/7.5)**4)
st2(wv,.12,town,2000)
# room tone, cave hollow and drips
st2(lp(rg.normal(size=N),180),.1,room+book,250);st2(lp(rg.normal(size=N),260),.14,cave,600)
def drip(f):t=tt(.25);return np.sin(2*np.pi*f*(1+2*t)*t)*np.exp(-t*30)
for t in np.arange(S[28]+.3,S[-1],1.15):
    if np.interp(t,T,cave)>.5:add(amb,drip(rg.uniform(900,1600)),t+rg.random()*.5,.04,rg.uniform(-.6,.6));add(amb,drip(rg.uniform(900,1600)),t+.18,.012,rg.uniform(-.6,.6))
# footsteps
def step(lo=500,hi=5000,d=.11):return bp(nz(d),lo,hi)*np.exp(-tt(d)*32)*(.6+.4*rg.random())
def walkfx(a,b,dt,g,lo=500,hi=5000,p=0):
    for k,t in enumerate(np.arange(a,b,dt)):add(fx,step(lo,hi),t,g,p+(.15 if k%2 else -.15))
walkfx(S[5],FOUND,.38,.08);walkfx(S[5]+.15,FOUND,.41,.05,p=.4)
walkfx(S[16],S[17],.17,.16);walkfx(S[16]+.08,S[17],.19,.1,p=.3)
walkfx(S[27],S[29],.45,.06,300,3000);walkfx(S[27]+.2,S[29],.5,.04,300,3000,p=.3)
walkfx(S[29],ALTAR-.3,.5,.06,300,2500);walkfx(S[35],S[36],.5,.05)
# bow creak, release thrum, the arrow's whistle, its humming stop, the turn and rush back
def creak(d):t=tt(d);return bp(np.sign(np.sin(2*np.pi*(60+40*t/d)*t))*rg.normal(size=len(t))*.5,300,2000)*np.sin(np.pi*t/d)
add(fx,creak(1.0),.15,.05);add(fx,creak(SHOT-DRAW),DRAW,.06)
def thrum(t0):t=tt(.5);add(fx,(np.sin(2*np.pi*110*t)+.5*np.sin(2*np.pi*220*t))*np.exp(-t*9),t0,.25);add(fx,bp(nz(.08),1500,6000)*np.exp(-tt(.08)*40),t0,.2)
thrum(1.15);thrum(SHOT+.15)
def whistle(d,f0=1800,f1=900):t=tt(d);f=np.linspace(f0,f1,len(t));return bp(rg.normal(size=len(t)),800,3500)*.4*np.sin(np.pi*t/d)+np.sin(2*np.pi*np.cumsum(f)/sr)*.15*np.sin(np.pi*t/d)
add(fx,whistle(1.3),1.2,.12,.2);add(fx,whistle(STOP+.35-SHOT-.15),SHOT+.15,.14,.2)
def hum(d,f=432):t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t)+.3*np.sin(2*np.pi*f*2.01*t))*np.clip(t/.4,0,1)*np.clip((d-t)/.6,0,1)*(1+.2*np.sin(2*np.pi*5*t))
add(hit,hum(3.4,432),2.5,.05);add(hit,hum(BACK-STOP,432),STOP+.3,.05)
def swoosh(d=.7):t=tt(d);return bp(nz(d),300,2500)*np.sin(np.pi*t/d)**2
add(fx,swoosh(.8),HOOK+.2,.25,-.3);add(fx,swoosh(.8),TURN+.1,.25,-.3);add(fx,whistle(1.15,900,2600),BACK,.2,-.2)
add(hit,lp(nz(.5),300)*np.exp(-tt(.5)*9),BACK+1.12,.9,0)
# a church bell in the town, the wings, the candles
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
add(hit,bell(F(50),9),S[17]+.3,.12,.2);add(hit,bell(F(50),9),S[21]+.4,.1,.2);add(hit,bell(F(50),9),S[21]+2.8,.07,.2)
add(fx,swoosh(1.4),MICH+.1,.3,.3);add(fx,swoosh(1.2),MICH+.4,.25,-.3)
add(fx,swoosh(.9),P(9,3)+.7,.18,0)
# ===== music
def tone(m,d,bright=1400,vib=4.5):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k in range(1,9):s+=np.sin(2*np.pi*f*k*t*(1+.003*np.sin(2*np.pi*(vib+k*.1)*t)))/k
    return lp(s,bright)*np.clip(t/.6,0,1)*np.clip((d-t)/.9,0,1)
def pad(a,b,notes,g,bright=1200,pan=.35):
    for i,m in enumerate(notes):add(mu,tone(m,b-a,bright),a,g,pan*(1 if i%2 else -1))
def pluck(m,d=1.8):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);L=int(d*sr);o=np.zeros(L)
    for i in range(L):o[i]=buf[i%n];buf[i%n]=.5*(buf[i%n]+buf[(i+1)%n])*.996
    return lp(o,4200)*np.minimum(1,tt(d)/.002)
PL={}
def pk(m):
    if m not in PL:PL[m]=pluck(m)
    return PL[m]
def arp(a,b,chords,step=.3,g=.06,pat=(0,2,1,3,2,1)):
    t=a;k=0
    while t<b-.3:
        ch=chords[int((t-a)/(step*len(pat)*2))%len(chords)];add(mu,pk(ch[pat[k%len(pat)]]),t,g*(1.2 if k%len(pat)==0 else 1),(k%3-1)*.3);t+=step;k+=1
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.15,0,1)*np.clip((d-x)/.35,0,1)
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
def organ(m,d):
    t=tt(d);s=sum(np.sin(2*np.pi*F(m)*r*t)*a for r,a in((1,1),(2,.5),(3,.25),(4,.2),(.5,.3)));return lp(s,2400)*np.clip(t/.15,0,1)*np.clip((d-t)/.4,0,1)
def chords(a,b,seq,g):
    d=(b-a)/len(seq)
    for i,c in enumerate(seq):
        for j,m in enumerate(c):add(mu,organ(m,d+.3),a+i*d,g,(j%2*2-1)*.3)
def melody(t,notes,beat,g=.035,p=.1,end=1e9):
    for m,b in notes:
        if t>=end:break
        if m:add(mu,tone(m,max(.3,min(b*beat*1.05,end-t)),2200,5.2),t,g,p)
        t+=b*beat
Dm=[[50,57,62,65],[48,55,60,64],[46,53,58,62],[45,52,57,61]]
# hook: low drone, tension, a glass tone rising as the arrow stops
pad(0,S[2],[38,45],.05,500);add(mu,tone(74,2.6,3000)*np.linspace(.2,1,int(2.6*sr)),2.4,.03,.3)
# title and herds: psaltery over a drone, dorian tune
pad(S[2],S[5],[38,45,50],.035,900);arp(S[2]+.1,S[5]-.2,[[62,65,69,74],[60,64,67,72],[62,65,69,74],[64,67,71,76]],.27,.05)
melody(S[2]+.6,[(69,2),(71,1),(72,1),(74,2),(72,1),(71,1),(69,3),(0,1),(67,2),(69,1),(71,1),(72,2),(71,1),(69,1),(67,4)],.4,.028)
# the search: walking plucks, then the find
arp(S[5],FOUND-.1,[[50,57,62,65]],.38,.05,(0,1,2,1));choir(FOUND+.1,(62,69,74),2.0,.03)
pad(S[7],S[9],[38,45,50,57],.045,1200);add(hit,bell(F(74),6),KNEEL,.05)
# fury and the dark cave
pad(S[9],DRAW,[37,44,50],.05,600);
for k,t in enumerate(np.arange(S[9],DRAW,.62)):add(mu,organ([38,38,39,38][k%4],.4)*np.exp(-tt(.4)*4),t,.08,0)
pad(DRAW,STOP,[38,44],.045,500)
# the arrow stops and turns: suspended glass and choir
choir(STOP+.2,(69,76),TURN-STOP,.022);choir(TURN,(70,77,81),BACK-TURN,.026);add(mu,tone(81,BACK-STOP,3200),STOP,.015,.4)
# the fall, the foot: a quiet, uneasy chord
pad(BACK+1.15,S[16],[38,45,53],.04,800)
# running to Siponto, night town: slow organ chords
arp(S[16],S[17],[[50,53,57,62]],.17,.05,(0,1,2,3))
chords(S[17],S[21],[[38,50,57,62,65],[36,48,55,60,64],[34,46,53,58,62],[33,45,52,57,61]],.022)
chords(S[21],THIRD,[[38,50,57,62],[41,53,57,60],[36,48,55,64],[38,50,57,62]],.02)
# third night: a rising tremble
pad(THIRD,MICH,[50,57],.04,1200);add(mu,tone(86,MICH-CAME,3500),CAME,.02,.2)
# Michael: full choir, bells
choir(MICH,(50,57,62,66,69),P(9,1)-MICH+.2,.05);add(hit,bell(F(62),9),MICH+.05,.12,-.1);add(hit,bell(F(74),8),MICH+.3,.06,.3)
choir(P(9,1),(48,55,60,64,67),P(9,2)-P(9,1)+.2,.05)
choir(MINE-.1,(46,53,58,62,65,70),GUARD-MINE+.2,.05);choir(GUARD,(50,57,62,66,69,74),S[27]-GUARD,.055);add(hit,bell(F(50),9),P(9,3,'e'),.14,0)
# the procession: hymn melody over plucks
pad(S[27],S[29],[38,45,50,57],.035,1000);arp(S[27],S[29]-.2,[[62,65,69,74],[58,62,65,70],[60,64,67,72],[57,61,64,69]],.32,.045)
melody(S[27]+.4,[(62,2),(65,1),(67,1),(69,3),(67,1),(65,2),(64,1),(62,1),(64,4),(65,2),(67,1),(69,1),(70,2),(69,2),(67,1),(65,1),(64,2)],.42,.03,end=S[29]-.2)
# inside the cave: hush, then the altar revealed
pad(S[29],ALTAR,[38,45],.04,500);choir(ALTAR,(50,57,62,65,69),CLOTH-ALTAR+.4,.045);add(hit,bell(F(74),8),ALTAR+.1,.07)
pad(CLOTH,S[33],[38,45,50,57,62],.035,1400);add(hit,bell(F(81),6),FOOTP+.1,.05,.3)
choir(S[33],(50,57,62,66),MYSELF-S[33],.035);choir(MYSELF,(50,57,62,66,69,74),S[34]-MYSELF,.05);add(hit,bell(F(62),9),MYSELF,.1)
# the book and today: gentle psaltery and drone
pad(S[34],S[37],[38,45,50],.03,900);arp(S[34]+.2,S[37]-.2,[[62,65,69,74],[60,64,67,72],[58,62,65,70],[57,61,64,69]],.34,.04)
melody(S[35]+.2,[(74,2),(72,1),(71,1),(69,3),(67,1),(69,2),(71,1),(72,1),(74,4)],.42,.026)
# last lines: choir swells, one bell
choir(S[37],(50,57,62,65,69),LAST-S[37],.04);pad(S[37],J['total'],[38,45,50,57],.04,1300)
choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.5,.055);add(hit,bell(F(62),10),P(16,0,'e')+.1,.13,0);add(hit,bell(F(74),9),P(16,0,'e')+.5,.06,.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*1.3
END=P(16,0,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
