import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: dawn over the Castilian fields (breeze, larks), oxen hooves and the plough scraping,
# a candlelit Romanesque church with a low chant drone, hoes in dry earth, a winter road (wind, crunching snow, doves cooing
# and wings), grain pouring, a mill wheel and water, a quill on parchment, Madrid's bells at dusk.
# Music: plucked guitar-like strings (Karplus-Strong) in E Phrygian over a string pad, a wordless choir that opens to
# E major when the white oxen appear, and bells at the end.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1130)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];PEEK,STAND,FREEZE,WIN,AWAY,BACK,POUR,FULL,HALO,REVEAL,HANDS=C['knocks']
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
fieldz=zone(('field:dawn','field:day','field:all'));dusk=zone(('field:dusk',));church=zone(('church',));snow=zone(('snow',));scribe=zone(('scribe',))
st2=lambda x,g,z,d=900:(amb.__setitem__((slice(None),0),amb[:,0]+x*g*z),amb.__setitem__((slice(None),1),amb[:,1]+np.roll(x,d)*g*z))
# breeze over the fields, larks
st2(lp(rg.normal(size=N),500)*(.6+.4*np.sin(2*np.pi*T/7)**2),.16,fieldz+dusk*.8,1500)
def lark(d):
    t=tt(d);f=3200+900*np.sin(2*np.pi*(9+4*rg.random())*t)+500*np.sin(2*np.pi*31*t);ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)*np.sin(np.pi*t/d)*(.5+.5*np.sign(np.sin(2*np.pi*14*t)))
for t in np.arange(0,N/sr,.5):
    if np.interp(t,T,fieldz)>.5 and rg.random()<.45:add(amb,lark(.25+rg.random()*.5),t+rg.random()*.3,.01,rg.uniform(-.8,.8))
# oxen hooves and the plough scraping through earth
def hoof():return bp(nz(.09),150,1400)*np.exp(-tt(.09)*45)
walkS=[i for i in(1,2,4,5,6,13,16,17,18,19,20,36)]
for i in walkS:
    for t in np.arange(S[i]+.1,S[i+1]-.1,.37):add(fx,hoof(),t+rg.random()*.04,.14,rg.uniform(-.4,.4))
scrape=lp(bp(rg.normal(size=N),200,2500)*(.6+.4*np.sin(2*np.pi*T*.7)**2),1800)
pl=np.zeros(N)
for i in(2,4,5,6,16,17,18,19,20):pl+=env(S[i],S[i+1],.2)
st2(scrape,.05,np.clip(pl,0,1),300)
def low(d=1.4):
    t=tt(d);f=110-25*t/d;ph=2*np.pi*np.cumsum(f)/sr;s=np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph);return bp(s,80,700)*np.sin(np.pi*t/d)**.7
add(fx,low(1.6),S[5]+.6,.12,.3);add(fx,low(1.2),S[13]+1.0,.1,-.3);add(fx,low(1.8),S[22]+.5,.08,.4)
def snort():return bp(nz(.35),300,1800)*np.exp(-tt(.35)*6)
for t in(S[16]+2,S[17]+1.2,S[35]+1):add(fx,snort(),t,.1,.3)
# hoes chopping
def chop():return bp(nz(.12),200,2500)*np.exp(-tt(.12)*35)
for t in np.arange(S[9],S[11],2*np.pi/2.2):add(fx,chop(),t+.6,.2,-.3)
# the knight rising from behind the wall: cloth and mail
add(fx,hpf(nz(.5),2500)*np.exp(-tt(.5)*6)*(.5+.5*np.sin(2*np.pi*30*tt(.5))),STAND,.12,.2)
# church: candle room tone and a low chant drone
st2(lp(rg.normal(size=N),180),.1,church,200)
def hum(m,d):
    x=tt(d);ph=2*np.pi*F(m)*x;s=sum(np.sin(k*ph)/k for k in range(1,10));return bp(s,200,900)*np.clip(x/.8,0,1)*np.clip((d-x)/.8,0,1)
for m in(40,47):add(amb,hum(m,S[9]-S[7]),S[7],.035*1.0,-.2 if m==40 else .2)
# winter: wind, crunching steps, doves
st2(bp(rg.normal(size=N),250,1800)*(.5+.5*np.sin(2*np.pi*T/5+1)**2),.2,snow,2000)
def crunch():return bp(nz(.16),800,5000)*np.exp(-tt(.16)*20)*(.6+.4*rg.random())
for t in np.arange(S[25]+.2,S[26]-.2,.52):add(fx,crunch(),t,.12,.1)
def coo():
    t=tt(.9);o=np.zeros(len(t))
    for a in(0,.3,.52):q=tt(.25);s=np.sin(2*np.pi*400*q*(1-.1*q))*np.sin(np.pi*q/.25)**2;i=int(a*sr);o[i:i+len(s)]+=s
    return bp(o,250,900)
for t in(S[25]+1.5,S[26]+.3,S[26]+2.0,S[27]+1,S[28]+.8,S[28]+2.2,S[29]+1.2):add(amb,coo(),t,.06,rg.uniform(-.6,.6))
def flap(d=.6):t=tt(d);return bp(nz(d),300,3000)*(.5+.5*np.sign(np.sin(2*np.pi*11*t)))*np.sin(np.pi*t/d)
for k in range(5):add(fx,flap(),POUR+.5+k*.35,.07,rg.uniform(-.5,.5))
# scraping snow, grain pouring
for t in np.arange(S[27]+.2,POUR-.3,.33):add(fx,bp(nz(.2),1500,7000)*np.exp(-tt(.2)*10),t,.08,-.2)
add(fx,bp(nz(3),2000,9000)*np.clip(tt(3)/.2,0,1)*np.clip((3-tt(3))/.8,0,1)*(.7+.3*np.sin(2*np.pi*13*tt(3))),POUR,.12,0)
# the mill: water and a creaking wheel
st2(bp(rg.normal(size=N),400,3000)*(.7+.3*np.sin(2*np.pi*T*1.3)),.12,env(S[30],S[31],.2),800)
def creak(d):
    t=tt(d);f=90+40*np.sin(2*np.pi*.8*t);ph=2*np.pi*np.cumsum(f)/sr;s=np.sign(np.sin(ph))*.5+np.sin(3*ph)*.3;return bp(s,150,1600)*np.sin(np.pi*t/d)
add(fx,creak(1.2),S[30]+.3,.04,.4)
# scriptorium: room tone, quill scratches
st2(lp(rg.normal(size=N),200),.1,scribe,100)
for t in np.arange(S[31]+.3,S[33]-.3,.17):add(fx,bp(nz(.08),3000,8000)*np.sin(np.pi*tt(.08)/.08),t+rg.random()*.05,.04,-.2)
# ===== music
def strings(m,d,bright=1400):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k in range(1,9):s+=np.sin(2*np.pi*f*k*t*(1+.003*np.sin(2*np.pi*(4.5+k*.1)*t)))/k
    return lp(s,bright)*np.clip(t/.6,0,1)*np.clip((d-t)/.9,0,1)
def pad(a,b,notes,g,bright=1200,pan=.35):
    for i,m in enumerate(notes):add(mu,strings(m,b-a,bright),a,g,pan*(1 if i%2 else -1))
def pluck(m,d=1.8,br=.5):
    f=F(m);n=int(sr/f);buf=rg.uniform(-1,1,n);L=int(d*sr);o=np.zeros(L)
    for i in range(L):o[i]=buf[i%n];buf[i%n]=.5*(buf[i%n]+buf[(i+1)%n])*.996
    return lp(o,2500+2000*br)*np.minimum(1,tt(d)/.002)
PL={}
def pk(m):
    if m not in PL:PL[m]=pluck(m)
    return PL[m]
def arp(a,b,chords,step=.28,g=.06):
    t=a;k=0
    while t<b-.3:
        ch=chords[int((t-a)/(step*8))%len(chords)];m=ch[[0,1,2,3,2,1,2,3][k%8]];add(mu,pk(m),t,g*(1.2 if k%8==0 else 1),(k%3-1)*.3);t+=step;k+=1
E_PHR=[[40,52,55,59],[41,53,57,60],[43,55,59,62],[41,53,57,60]]  # Em F G F: the Andalusian-Phrygian colour
# hook: low strings and a held tension
pad(0,S[3],[40,47,52],.06,600)
def gong(f,d=5):t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*2))*np.exp(-t*.9)*np.minimum(1,t/.004)
add(hit,gong(F(40)),.05,.18,0)
# Madrid and the plough: guitar arpeggios
pad(S[3],S[7]+.3,[40,47,52,55],.04,1100);arp(S[3]+.2,S[7],E_PHR,.3,.07)
# church: quiet sustained strings, open fifths
pad(S[7],S[9]+.3,[40,47,52,59],.035,900)
# grumbling and the knight hiding: tense low pulse
pad(S[9],S[15]+.2,[40,46,52],.05,700)
def drum(f=60,d=.7):t=tt(d);return np.sin(2*np.pi*f*t*(1+.8*np.exp(-t*25)))*np.exp(-t*6)+.2*bp(nz(d),150,900)*np.exp(-t*30)
Dr=drum()
for t in np.arange(S[11],S[15],.85):add(mu,Dr,t,.18)
arp(S[13],S[15],[[40,52,55,59],[41,53,57,60]],.24,.05)
add(hit,drum(50,1.2),STAND+.05,.35,0)
# froze: silence but a high string
add(mu,strings(76,3.5,2500),FREEZE,.03,0)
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
# the white oxen: E major choir and a soft bell
choir(WIN-.2,(40,52,56,59,64),S[19]-WIN+.6,.055);pad(WIN,S[19]+.3,[40,47,52,56],.04,1500);add(hit,bell(F(76),7),WIN,.08,.2)
choir(S[18],(45,52,57,61,64),S[19]-S[18]+.5,.045)
# looked again: thin
pad(S[19],S[21]+.3,[40,47],.04,700)
# God alone / the knight's gift: warm strings, guitar
pad(S[21],S[25]+.3,[40,47,52,56,59],.04,1300);arp(S[22],S[25],[[40,52,56,59],[45,57,61,64],[47,59,63,66],[40,52,56,59]],.32,.05)
choir(HANDS-.3,(40,52,56,59),3.5,.035)
# winter: sparse plucks in E minor, cold pad
pad(S[25],S[30],[40,47,55],.035,800)
for k,m in enumerate([64,67,71,69,67,64,62,64,67,71,74,71]):add(mu,pk(m),S[25]+.4+k*.85,.045,rg.uniform(-.4,.4))
# the full sack: choir and bell
choir(FULL-.2,(40,52,56,59,64,68),4.0,.05);add(hit,bell(F(76),7),FULL,.09,-.2)
# scribe: quiet strings
pad(S[31],S[33]+.3,[45,52,57,60],.035,900)
# saint and patron: guitar returns in E major, bells of Madrid
pad(S[33],J['total'],[40,47,52,56],.04,1300);arp(S[33]+.1,S[35]-.2,[[40,52,56,59],[45,57,61,64],[47,59,63,66],[40,52,56,59]],.3,.06)
for k in range(6):add(hit,bell(F(64 if k%2 else 59),6),S[34]+k*.75,.05,rg.uniform(-.5,.5))
add(hit,bell(F(64),8),HALO,.06,0)
choir(REVEAL-.1,(40,52,56,59,64,68,71),5.5,.055);add(hit,bell(F(76),9),REVEAL+.1,.1,-.3);add(hit,bell(F(64),9),REVEAL+1.0,.09,.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*.8
END=P(17,2,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
