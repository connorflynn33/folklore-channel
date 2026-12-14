import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: wind over the plain, galloping and walking horses, a Hun horn,
# camp fires, a river, crickets by the walls of Rome, the gate, footsteps on paving stones;
# frame drums and low strings in E Phrygian for the Huns, a wordless chant in G for Leo,
# and a choir with bells in A for the legend.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(452)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];GATE,REVEAL,RAISE,TURN=C['knocks']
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
# where we are (scene index -> set)
SET=['dusk','rome','dusk','dusk','dusk','rome','rome','rome','rome','rome','rome','dusk','dusk','dusk','dusk','dusk','dusk','dusk','legend','legend','legend','legend','dusk','night','dawn']
def zone(names,f=.3):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e+=env(S[i],S[i+1],f)
    return np.clip(e,0,1)
plain=zone(('dusk','night'));rome=zone(('rome',));leg=zone(('legend',));dawn=zone(('dawn',))
river=np.clip(sum(env(S[i],S[i+1],.3) for i in range(11,22)),0,1)
# wind over the plain, the river, crickets at night by the walls
w=bp(rg.normal(size=N),180,900)*(.5+.5*np.sin(T*.23)**2)*(plain*.55+leg*.25+dawn*.3);amb[:,0]+=w;amb[:,1]+=np.roll(w,500)
rv=(bp(rg.normal(size=N),300,1600)*.5+bp(rg.normal(size=N),2000,5000)*.25)*(.6+.4*np.sin(T*1.7)**2)*river*.5;amb[:,0]+=np.roll(rv,300);amb[:,1]+=rv
def cricket(d=.35,f=4300):t=tt(d);return np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*28*t)>0)*np.sin(np.pi*t/d)
for t in np.arange(0,N/sr,.3):
    if np.interp(t,T,rome)>.5 and rg.random()<.5:add(amb,cricket(f=4000+rg.random()*700),t,.02,rg.uniform(-.8,.8))
# night: an owl
def owl(d=.6):t=tt(d);return np.sin(2*np.pi*(380-60*t/d)*t)*np.sin(np.pi*t/d)**3
for t in(S[23]+1.0,S[23]+2.0):add(fx,owl(),t,.06,-.6)
# camp fires crackle in the plain scenes
for t in np.arange(0,N/sr,.05):
    if np.interp(t,T,plain)>.5 and rg.random()<.25:add(fx,hpf(nz(.012),2200)*np.exp(-tt(.012)*300),t,.03+.05*rg.random()**2,rg.uniform(-.6,.6))
# hooves: a gallop is a triplet of thuds on dry earth
def hoof(d=.08):t=tt(d);return lp(nz(d),700)*np.exp(-t*55)+.6*np.sin(2*np.pi*95*t)*np.exp(-t*40)
H=hoof()
def gallop(a,b,n=6,g=.25,rate=2.6,p=0):
    for k in range(n):
        off=rg.random()*.4;pk=rg.uniform(-.7,.7)
        for t in np.arange(a+off,b,1/rate):
            for dt,gg in((0,1),(.07,.8),(.15,.9)):add(fx,H,t+dt+rg.random()*.01,g*gg/np.sqrt(n)*(.7+.6*rg.random()),pk*.6+p)
gallop(.2,S[1]+.3,10,.55);gallop(S[3],S[4]+.2,8,.45,p=-.3)
def fade(a,b,f0,f1):return lambda t:np.interp(t,[a,b],[f0,f1])
gallop(TURN+.3,S[18],9,.35);gallop(S[23],S[24]-.5,1,.3,2.2)
for t in np.arange(S[22],S[23],1/1.4):
    for k in range(4):add(fx,H,t+k*.23+rg.random()*.05,.08,rg.uniform(-.5,.5))
# a deep rumble of the host in the hook
rum=lp(rg.normal(size=N),120)*env(0,S[1]+.2,.3)*1.2;hit[:,0]+=rum;hit[:,1]+=rum
# snorts and harness jingles
def snort(d=.5):t=tt(d);return bp(nz(d),300,2500)*np.exp(-t*7)*np.minimum(1,t/.02)
def jingle(d=.3):t=tt(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*12) for f in(3100,4400,5200))/3
for t in(1.4,S[4]+.6,S[7]+.8,S[12]+1.2,S[13]+1.5,S[15]+.5,TURN):add(fx,snort(),t,.18,rg.uniform(-.5,.5))
for t in np.arange(S[12],S[13],.6):add(fx,jingle(),t+rg.random()*.3,.03,rg.uniform(-.7,.7))
# the Hun horn: a rough low call
def horn(d=2.4,f0=F(40)):t=tt(d);f=f0*(1+.04*np.exp(-t*3))*(1+.005*np.sin(2*np.pi*5*t));ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k**.8 for k in range(1,16));s=bp(s,70,1800)+.15*bp(rg.normal(size=len(t)),200,900);return s*np.clip(t/.15,0,1)*np.clip((d-t)/.5,0,1)
add(hit,horn(),.5,.25,.3);add(hit,horn(1.6,F(43)),2.6,.18,.3);add(hit,horn(2.6,F(40)),RAISE+.2,.26,-.2);add(hit,horn(2,F(45)),S[12]+.2,.15,.5)
# Rome: the gate (a groaning creak and a heavy thud), footsteps on stone
def creak(d=1.4):t=tt(d);f=140+60*np.sin(2*np.pi*.8*t);ph=2*np.pi*np.cumsum(f)/sr;return bp(np.sign(np.sin(ph))*(np.sin(2*np.pi*31*t)>-.2),200,2200)*np.sin(np.pi*t/d)
add(fx,creak(),GATE-.3,.12,-.3);add(fx,creak(1.2),GATE-.2,.1,.3);add(hit,lp(nz(.6),160)*np.exp(-tt(.6)*7),GATE+1.0,.6)
def step(d=.09):return bp(nz(d),400,4000)*np.exp(-tt(d)*45)
for a,b in((GATE+.6,S[9]),(S[24],S[24]+5.5)):
    for k,sp in enumerate((.48,.52,.5)):
        for t in np.arange(a+k*.15,b,sp):add(fx,step(),t+rg.random()*.03,.07,(k-1)*.4)
for t in np.arange(S[11],S[12]-.3,.5):add(fx,bp(nz(.1),200,2500)*np.exp(-tt(.1)*30),t+rg.random()*.05,.05,0)
# ===== music
def tone(m,d,bright=900,v=0):
    f=F(m);t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.003*np.sin(2*np.pi*4.8*t+v)))/sr;s=sum(np.sin(k*ph)/k*(1 if k%2 else .6) for k in range(1,9));return lp(s,bright)
def pad(ms,g,bright=800):
    for m in ms:
        f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.11*T+m)))/sr;s=np.zeros(N)
        for k in range(1,8):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
        s=lp(s,bright)*g;mu[:,0]+=s;mu[:,1]+=np.roll(s,240)
hunE=env(0,S[5],.6)+env(S[11],S[18],.8)+env(S[22],S[24],.8)
pad((40,47),.16*hunE);pad((52,53),.05*env(S[12],S[18],1.0))
pad((43,50,55,59),.07*rome*(1-env(S[3],S[6],.5)*.5),1000)
pad((45,52,57,61,64),.09*leg,1500)
pad((43,50,55,59,62),.08*dawn,1300)
# frame drums: a galloping pattern for the Huns
def drum(f=70,d=.5):t=tt(d);return np.sin(2*np.pi*f*t*(1+.5*np.exp(-t*30)))*np.exp(-t*9)+.25*bp(nz(d),200,1200)*np.exp(-t*25)
D1,D2=drum(),drum(110,.3)
def drums(a,b,g,beat=.36):
    k=0
    for t in np.arange(a,b,beat):
        if k%4 in(0,3):add(mu,D1,t,g)
        if k%4==2:add(mu,D2,t,g*.6,.3)
        k+=1
drums(.15,S[1],.5);drums(S[2],S[5],.38);drums(S[12],S[13],.25,.42);drums(RAISE-.1,S[18]-.3,.32)
# low strings, E Phrygian figure
def strings(a,b,g,seq,beat=.9):
    k=0
    for t in np.arange(a,b-.2,beat):
        m=seq[k%len(seq)];s=tone(m,beat*1.6,700,k)*np.clip(tt(beat*1.6)/.12,0,1)*np.clip((beat*1.6-tt(beat*1.6))/.4,0,1);add(mu,s,t,g,rg.uniform(-.3,.3));k+=1
strings(S[2],S[5],.05,[52,53,52,50,52,55,53,52])
strings(S[12],S[16],.04,[52,53,55,53,52,50,48,47],1.1)
# a wordless chant for Leo (G)
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,400+v,750+v)+bp(s,950,1250)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.12,0,1)*np.clip((d-x)/.25,0,1)
def chant(a,notes,g,beat=.55):
    t=a
    for m,l in notes:add(mu,voice(m,beat*l*1.05),t,g,rg.uniform(-.2,.2));t+=beat*l
CH=[(55,1),(57,1),(59,2),(57,1),(59,1),(60,1),(59,2),(57,1),(55,3)]
chant(S[8]+.2,CH,.05);chant(S[10]+.2,CH[:5]+[(55,3)],.045);chant(S[24]+.3,CH,.06,.6)
def chord(t,ms,d,g):
    for m in ms:
        for dt in(-.06,.05):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
chord(P(5,3,'s')-.1,(55,59,62,67),3.4,.035)
# the legend: shimmer, choir, a deep bell
def shimmer(d=3.0,base=69):
    t=tt(d);s=np.zeros(len(t))
    for k,m in enumerate([0,4,7,12,16,19,24,28]):
        t0=k*.09;i=int(t0*sr);q=t[:len(t)-i];s[i:]+=np.sin(2*np.pi*F(base+m)*q)*np.exp(-q*1.4)
    return s/np.abs(s).max()
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
add(hit,shimmer(4,69),S[18]+.2,.12);add(hit,shimmer(4,73),REVEAL+.2,.16);add(hit,bell(F(45),7),REVEAL+.35,.25);add(hit,lp(nz(2),200)*np.exp(-tt(2)*2.5),REVEAL+.3,.5)
chord(REVEAL+.2,(57,61,64,69,73),5.5,.045);add(hit,bell(F(52),6),P(13,0),.16);add(hit,bell(F(57),6),P(13,1),.16);chord(P(13,0)-.1,(57,64,69,73,76),3.6,.04)
# the ending: bells of Rome at dawn, a last chord
add(hit,bell(F(43),8),S[24]+.1,.18,-.3);add(hit,bell(F(55),7),P(16,1)-.05,.16,.3);chord(P(16,1)-.1,(43,50,55,59,62,67),6,.05)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*.4
END=P(16,1,'e')+2.2
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
