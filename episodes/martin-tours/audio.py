import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound: winter wind and snow at a Roman gate, torches, hooves, a crowd, a sword drawn, cloth cut, a quiet barracks at night,
# a shimmering vision, a stone church with water poured, a quill, bells. Music: A minor strings and harp, a solo bowed melody, a chant, a choir.
# Original sound for this episode: a Lima cloister (fountain, doves, small birds), a quiet linen room by day and with crickets by night,
# a broom, sandals, scissors, cloth, mice squeaking and pattering, bells.
# Music: a colonial guitar (plucked), a quena-like flute, a cajon for the march of the mice, a soft choir and bells.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(397)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];DRAW,CUT,WRAP,VIS,VOICE,LAST=C['knocks']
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
gate=zone(('gate:win',));celn=zone(('cell:night',));celd=zone(('cell:day',));vis=zone(('vis',));ch=zone(('ch',));chx=zone(('chx:dawn','chx:night'))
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

# ===== ambience
wind=lp(rg.normal(size=N),500)*(.55+.45*np.sin(2*np.pi*T*.11)*np.sin(2*np.pi*T*.037+1))
gust=bp(rg.normal(size=N),700,2600)*np.clip(np.sin(2*np.pi*T*.07),0,1)**3
st2(wind,.09,gate+chx*.8,1800);st2(gust,.03,gate+chx*.6,900)
st2(lp(rg.normal(size=N),900)*.5,.04,celn,1200)   # wind outside the barracks
st2(lp(rg.normal(size=N),200),.03,celd+celn+ch,500)
cr=hpf(rg.normal(size=N),1500)*(rg.random(N)<.004)*rg.random(N)*3
st2(lp(cr,6000),.035,gate,300)   # torch crackle
st2(lp(rg.normal(size=N),400)*(.6+.4*np.sin(2*np.pi*T/5)),.025,gate,2500)  # far murmur of the town
shim=sum(np.sin(2*np.pi*f*T+i)*(.5+.5*np.sin(2*np.pi*T*(.13+i*.05))) for i,f in enumerate((1318,1568,1760,2093,2637)))
st2(shim,.004,vis,600)
# ===== effects
def crunch(g=.1,p=0,t=0):x=tt(.14);add(fx,bp(nz(.14),300,3000)*np.exp(-x*22)*(1+.6*rg.random(len(x))),t,g,p)
def hoof(g=.12,p=0,t=0):x=tt(.12);add(fx,(np.sin(2*np.pi*90*x)*np.exp(-x*40)+.6*bp(nz(.12),200,1600)*np.exp(-x*35)),t,g,p)
def snort(t,g=.06,p=0):x=tt(.6);add(fx,bp(nz(.6),300,2500)*np.sin(np.pi*x/.6)**2*(1+.5*np.sin(2*np.pi*14*x)),t,g,p)
for i in range(len(SET)):
    a,b=S[i],S[i+1]
    if SET[i]=='gate:win' and (i<=3 or i in (5,6,13,14,15) or i==len(SET)-1):
        rate=.33 if i in (5,6,len(SET)-1) or i==0 else 0
        if rate:
            for k,t in enumerate(np.arange(a,b,rate)):hoof(.06,(k%2-.5)*.3,t)
[hoof(.06,(k%2-.5)*.3,t) for k,t in enumerate(np.arange(S[15],S[15]+1.0,.33))];snort(S[1]+.3,.05,-.2);snort(S[6]+1.0,.04,.3);snort(P(8,2)-.4,.05,-.2)
for t in np.arange(S[11],S[13],.45):crunch(.05,rg.uniform(-.5,.5),t)
for t in np.arange(P(16,0),P(16,1),.42):crunch(.07,0,t)
for t in np.arange(P(16,1),P(16,2),.42):crunch(.06,0,t)
# folk walking past the beggar
for t in np.arange(P(6,2),S[[i for i in range(len(SET)) if S[i]>=P(8,0)-.3][0]],.38):crunch(.05,rg.uniform(-.6,.6),t)
# the sword drawn: a scrape and a ring (twice: the hook and the gate)
def draw(t,g=.1):x=tt(.5);add(fx,hpf(nz(.5),2500)*np.sin(np.pi*x/.5)*np.exp(-x*2),t,g*.6,.2);y=tt(2.5);add(fx,(np.sin(2*np.pi*2460*y)+.5*np.sin(2*np.pi*3710*y)+.3*np.sin(2*np.pi*5230*y))*np.exp(-y*2.2),t+.45,g*.25,.2)
draw(P(0,1)+.6);draw(DRAW-.25,.12)
# the cut: a heavy swish, a rip of cloth, a soft chime
def swoosh(d=.7):t=tt(d);return bp(nz(d),300,2500)*np.sin(np.pi*t/d)**2
add(fx,swoosh(.35),CUT-.3,.25,0);x=tt(.6);add(fx,bp(nz(.6),800,6000)*np.exp(-x*6)*(1+.8*(rg.random(len(x))>.7)),CUT,.25,0)
add(fx,swoosh(.9),WRAP,.16,.3);add(fx,swoosh(.8),S[22]+.3,.14,-.2)
add(fx,swoosh(.6),P(0,3)+.3,.12,0)
# the crowd laughing: short voiced 'ha' bursts
def ha(t,f0,g,p):
    x=tt(.16);f=f0*(1-.15*x/.16);ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,12));add(fx,(bp(s,600,1300)+.5*bp(s,1700,2600)+.3*bp(nz(.16),1000,4000))*np.sin(np.pi*x/.16),t,g,p)
for j,(f0,p) in enumerate(((150,-.5),(190,.4),(125,-.1))):
    t=P(11,0)+.2+j*.15
    while t<P(11,2)-.3:
        ha(t,f0*rg.uniform(.95,1.08),.05,p);t+=rg.uniform(.17,.26)
        if rg.random()<.15:t+=.4
# barracks: candle flicker hiss; dawn birds absent (winter); a door creak for the giving
x=tt(1.2);add(fx,bp(np.sin(2*np.pi*np.cumsum(300+80*np.sin(2*np.pi*3*x))/sr),200,2000)*np.sin(np.pi*x/1.2),S[8]+.2,.04,-.4)
add(fx,bp(nz(.4),500,4000)*np.sin(np.pi*tt(.4)/.4)**2,P(4,3)+.3,.08,.1)   # the cloak picked up
# baptism: water poured into the font
x=tt(2.2);add(fx,bp(nz(2.2),900,6000)*(np.clip(x/.2,0,1)*np.clip((2.2-x)/.5,0,1))*(.7+.3*np.sin(2*np.pi*11*x)),P(15,1)+.5,.07,-.2)
# quill scratching
for t in np.arange(S[37]+.3,S[38]-.3,.15):
    if rg.random()<.75:add(fx,bp(nz(.07),2500,8000)*np.sin(np.pi*tt(.07)/.07),t,.025,-.2)
# vision: a swell of light
add(hit,swoosh(2.5)*.6+bp(nz(2.5),2000,9000)*np.linspace(0,1,int(2.5*sr))**2*.4,VIS-1.6,.12,0)
# ===== music: A minor, strings, harp, a bowed solo; D major for the vision and the close
def bow(t,notes,beat,g=.03,p=0,end=1e9):
    for m,b in notes:
        if t>=end:break
        d=max(.3,min(b*beat*1.03,end-t))
        if m:
            x=tt(d);f=F(m)*(1+.007*np.sin(2*np.pi*5.2*x)*np.clip((x-.2)/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k*(1 if k%2 else .7) for k in range(1,10))
            add(mu,lp(s,3000)*np.clip(x/.12,0,1)*np.clip((d-x)/.2,0,1),t,g,p)
        t+=b*beat
A=lambda a,b,ns,g=.035,br=800:drone(a,b,ns,g,br)
# hook: cold drone, a low pulse, the bow theme
A(0,S[4],[33,40,45],.04,700)
for t in np.arange(.3,S[4]-.2,1.2):bodhran(t,.12)
bow(1.0,[(69,2),(72,1),(71,1),(69,3),(67,1),(64,4),(0,1),(69,2),(72,1),(74,1),(76,4)],.42,.028,.15,end=S[4])
add(hit,tone(33,2.5,400)+tone(45,2.5,600),P(0,3)-.05,.07,0)
# title: harp and bell
add(hit,bell(F(57),9),S[4]+.1,.08);A(S[4],S[5],[33,40,45,52],.035,900);harp(S[4]+.2,S[5],[57,64,69,72,76,72,69,64],.3,.05)
# his story: harp ostinato, the bow sings
A(S[5],S[14],[33,40],.03,800)
harp(S[5],S[14],[57,64,69,64,53,60,65,60,55,62,67,62,52,59,64,59],.32,.042)
bow(S[5]+.5,[(76,2),(74,1),(72,1),(71,3),(0,1),(72,2),(71,1),(69,1),(67,4),(0,2),(69,2),(72,2),(71,2),(67,2),(69,6),(0,2),(64,2),(67,2),(69,2),(72,2),(71,6),(0,2),(69,2),(71,1),(72,1),(74,2),(72,2),(69,8)],.36,.025,end=S[13])
# cold gate: sparse, low; the beggar
A(S[11],S[16],[33,40,44],.035,600);harp(S[13],S[16],[69,0,0,72,0,0,71,0,0,64,0,0],.3,.035)
# the decision and the cut: rising strings, then a held major chord
A(S[16],CUT,[33,40,45,48],.035,900)
bow(S[17],[(64,1),(67,1),(69,2),(72,1),(74,1),(76,4)],.45,.025,end=CUT)
choir(CUT,(45,52,57,61,64),WRAP+2-CUT,.035);add(hit,bell(F(69),6),CUT+.05,.06,.2)
A(CUT,S[25],[33,45,52],.035,1000);harp(WRAP,S[23],[57,61,64,69,73,69,64,61],.28,.045)
# the crowd: a little dissonance under the laugh, then a sad turn
harp(S[23],S[24],[69,72,70,72,69,72,70,72],.18,.03)
bow(S[24]+.2,[(72,2),(71,1),(69,1),(67,3),(64,3)],.4,.022,end=S[25])
# night: a lullaby of high harp notes
A(S[25],S[26],[33,40,52],.03,700);harp(S[25],S[26],[81,0,76,0,79,0,72,0],.3,.03)
# the vision: D major choir, bright harp, bells
A(S[26],S[31],[38,45,50,57],.04,1300)
choir(S[26],(50,57,62,66,69),S[28]-S[26],.045);choir(S[28],(50,57,62,66,69,74),S[31]-S[28],.05)
harp(S[26],S[31],[62,66,69,74,78,74,69,66],.22,.04)
add(hit,bell(F(74),8),VIS+.2,.07,-.3);add(hit,bell(F(81),7),VOICE+.1,.05,.3)
# baptism and his later life: warm, the bow returns in D
A(S[31],S[37],[38,45,50],.035,1000);harp(S[31],S[37],[50,57,62,66,62,57],.32,.04)
bow(S[32]+.3,[(74,2),(76,1),(78,1),(76,3),(74,1),(71,2),(69,4),(0,1),(71,2),(74,2),(73,2),(74,6)],.38,.025,end=S[37])
add(hit,bell(F(62),8),P(16,3)+.1,.05,0)
# Sulpicius: quiet, low chant
A(S[37],S[38],[38,45],.03,600);chant(S[37]+.2,[(62,2),(62,1),(64,1),(66,2),(64,1),(62,1),(61,2),(62,4)],.38,.03,end=S[38])
# the shrine and the chapel: everything gathers
A(S[38],J['total'],[38,45,50,57],.04,1200);harp(S[38],J['total']-1,[50,57,62,66,69,74,69,66],.3,.04)
choir(S[38],(50,57,62,66),LAST-S[38],.03);choir(LAST,(50,57,62,66,69,74),J['total']-LAST-.4,.045)
bow(S[41]+.5,[(74,2),(76,1),(78,1),(81,3),(78,1),(76,2),(74,6)],.44,.026,end=J['total']-1)
END=P(19,3,'e')
add(hit,bell(F(62),10),END+.1,.12,0);add(hit,bell(F(74),9),END+.5,.06,.3);add(hit,bell(F(81),8),END+.9,.04,-.3)
for k in range(5):add(hit,bell(F(69),6),S[41]+.6+k*1.6,.025,(-1)**k*.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.6)*1.45
END=P(19,3,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
