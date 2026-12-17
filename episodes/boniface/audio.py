import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: storm wind and rustling autumn leaves in a Hessian grove, thunder,
# torches and a night owl, footsteps in leaves, a muttering crowd, axe strokes and chips, a rising wind from heaven,
# the crack of the crown, the creak and boom of the falling oak, a scriptorium quill, waves and gulls in Frisia, a chapel bell.
# Music: a low organ drone in A Aeolian with parallel-fifth organum, a heartbeat drum for the strokes,
# a wordless choir that turns to A major at the miracle, and bells at the end.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(723)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];HIT1,HIT2,WIND,SNAP,FALL,IMPACT,BURST,FL1,FL2,KNEEL,HEAVEN=C['knocks']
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
SET=['storm']*5+['night']*2+['storm']*18+['gold','scrip','scrip','shore','after','after']
assert len(SET)==len(S)-1,(len(SET),len(S))
def zone(names,f=.3):
    e=np.zeros(N)
    for i,s in enumerate(SET):
        if s in names:e+=env(S[i],S[i+1],f)
    return np.clip(e,0,1)
storm=zone(('storm','after'));night=zone(('night',));gold=zone(('gold',));scrip=zone(('scrip',));shore=zone(('shore',))
calm=np.clip((T-IMPACT-2)/3,0,1)*storm  # after the fall the storm eases
# storm wind with gusts, and leaves rustling
g=.55+.45*np.sin(2*np.pi*T/7+np.sin(T*.4))**2
w=lp(rg.normal(size=N),420)*g;lv=bp(rg.normal(size=N),2500,7000)*(.3+.7*g)**2
we=storm*(1-.6*calm)+night*.3+gold*.2
amb[:,0]+=w*we*.55+lv*we*.06;amb[:,1]+=np.roll(w,1100)*we*.55+np.roll(lv,700)*we*.06
# thunder: a crack then a long rolling rumble
def thunder(d=5.0,near=1.0):
    t=tt(d);r=lp(nz(d),120+60*near)*np.exp(-t*.7)*(1+.6*np.sin(2*np.pi*1.3*t)**2);c=hpf(nz(.25),900)*np.exp(-tt(.25)*18)*near
    o=r*1.4;o[:len(c)]+=c;return o*np.minimum(1,t/.03)
add(hit,thunder(6,1),FL1+.05,.75,-.3);add(hit,thunder(6,1),FL2+.08,.8,.3)
for t in(S[1]+1,S[9]+.5,S[11]+.6,S[29]+.5):add(amb,thunder(5,.2),t,.3,rg.uniform(-.5,.5))
# night: torches, an owl, quiet voices
def owl():
    t=tt(1.2);o=np.zeros(len(t))
    for a,d,f in((0,.35,360),(.55,.5,340)):
        q=tt(d);s=np.sin(2*np.pi*f*q*(1-.08*q/d))*np.sin(np.pi*q/d)**2;i=int(a*sr);o[i:i+len(s)]+=s
    return bp(o,220,800)
add(amb,owl(),S[5]+.8,.06,-.6);add(amb,owl(),S[6]+2.5,.05,.6)
def crack():d=.03+rg.random()*.04;return hpf(nz(d),1500)*np.exp(-tt(d)*90)
for t in np.arange(S[5],S[7],.05):
    if rg.random()<.45:add(fx,crack(),t,.03+.04*rg.random(),rg.uniform(-.7,.7))
tr=lp(rg.normal(size=N),260)*night;amb[:,0]+=tr*.25;amb[:,1]+=tr*.25
# footsteps in dry leaves
def step():return bp(nz(.12),800,6000)*np.exp(-tt(.12)*30)+lp(nz(.12),300)*np.exp(-tt(.12)*40)*.5
for t in np.arange(S[7]+.2,S[8]-.1,.36):
    for k in range(4):add(fx,step(),t+k*.09+rg.random()*.03,.1,rg.uniform(-.5,.5))
for t in np.arange(S[5]+.1,S[6]-.1,.42):add(fx,step(),t,.06,rg.uniform(-.5,.5))
for t in np.arange(S[11]+.1,S[11]+2.5,.12):add(fx,step(),t+rg.random()*.05,.05,rg.uniform(-.9,.9))
# a muttering crowd
def mutter(d):
    t=tt(d);f=110+30*np.sin(2*np.pi*3.1*t+rg.random()*6)+20*np.sin(2*np.pi*5.3*t);ph=2*np.pi*np.cumsum(f)/sr;s=sum(np.sin(k*ph)/k for k in range(1,12))
    s=bp(s,300,900)*(0.5+.5*np.sin(2*np.pi*(3+rg.random()*2)*t)**2);return s*np.sin(np.pi*t/d)
for k in range(9):add(fx,mutter(3.5+rg.random()),S[12]-.3+rg.random()*1.2,.05,rg.uniform(-.8,.8))
for k in range(5):add(fx,mutter(2.0),S[11]+rg.random()*2,.025,rg.uniform(-.8,.8))
# the axe: a whoosh, then a woody thunk and chips
def whoosh(d=.45):t=tt(d);return bp(nz(d),400,3000)*np.sin(np.pi*t/d)**3
def thunk():t=tt(.6);return np.sin(2*np.pi*95*t*(1+.5*np.exp(-t*40)))*np.exp(-t*9)+bp(nz(.6),600,2500)*np.exp(-t*25)*.8+hpf(nz(.6),3000)*np.exp(-t*60)*.4
for h in(HIT1,HIT2):add(fx,whoosh(),h-.4,.25,.2);add(hit,thunk(),h,.9,.1)
for k in range(10):
    for h in(HIT1,HIT2):add(fx,crack(),h+.05+rg.random()*.5,.04,rg.uniform(-.4,.6))
# the wind from heaven: a rising roar
wr=np.clip((T-WIND+.6)/1.6,0,1)*np.clip((IMPACT+1.5-T)/2.5,0,1);ww=bp(rg.normal(size=N),200,1500)*wr;amb[:,0]+=ww*.9;amb[:,1]+=np.roll(ww,600)*.9
lvx=bp(rg.normal(size=N),2000,8000)*wr;amb[:,0]+=lvx*.25;amb[:,1]+=np.roll(lvx,900)*.25
# the crown snaps; the trunk creaks, falls and booms; it splits in four
add(hit,hpf(nz(.5),700)*np.exp(-tt(.5)*12)+lp(nz(.5),300)*np.exp(-tt(.5)*6),SNAP,1.0,-.2)
def creak(d):
    t=tt(d);f=70+30*np.sin(2*np.pi*.7*t)-25*t/d;ph=2*np.pi*np.cumsum(f)/sr;s=np.sign(np.sin(ph))*.5+np.sin(3*ph)*.3;return bp(s,120,1500)*np.sin(np.pi*t/d)*(.6+.4*np.sin(2*np.pi*9*t)**2)
add(fx,creak(IMPACT-FALL),FALL,.25,-.3)
fall=bp(nz(IMPACT-FALL),300,4000)*(tt(IMPACT-FALL)/(IMPACT-FALL))**2;add(fx,fall,FALL,.4,-.5)
boom=lp(nz(4),90)*np.exp(-tt(4)*1.1)*2;add(hit,boom,IMPACT,1.2,-.3);add(hit,lp(nz(1),400)*np.exp(-tt(1)*5),IMPACT,1.2,-.3)
for k,d in enumerate((0,.18,.33,.5)):add(hit,hpf(nz(.4),500)*np.exp(-tt(.4)*15)+lp(nz(.4),200)*np.exp(-tt(.4)*8),BURST+d,.6,-.6+k*.2)
# calm after: birds return
def bird(d=.16):t=tt(d);f=2800+1400*np.sin(2*np.pi*14*t);ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)*np.sin(np.pi*t/d)
birds=np.clip(calm+gold,0,1)
for t in np.arange(0,N/sr,.3):
    if np.interp(t,T,birds)>.5 and rg.random()<.4:add(amb,bird(.08+rg.random()*.15),t+rg.random()*.2,.015,rg.uniform(-.8,.8))
# scriptorium: quill and room
for t in np.arange(S[26]+.3,S[27]-.3,.16):add(fx,bp(nz(.08),3000,8000)*np.sin(np.pi*tt(.08)/.08),t+rg.random()*.05,.05,-.2)
rm=lp(rg.normal(size=N),200)*scrip*.12;amb[:,0]+=rm;amb[:,1]+=rm
# shore: waves and gulls
wv=lp(rg.normal(size=N),900)*(.35+.65*np.clip(np.sin(2*np.pi*T/5.5),0,1)**2)*shore;amb[:,0]+=wv*.5;amb[:,1]+=np.roll(wv,3000)*.5
def gull():t=tt(.5);f=1300-500*t+200*np.sin(2*np.pi*6*t);ph=2*np.pi*np.cumsum(f)/sr;return bp(np.sign(np.sin(ph))*.3+np.sin(ph),700,3500)*np.sin(np.pi*t/.5)
for t in(S[28]+1.0,S[28]+3.6):add(amb,gull(),t,.03,.6)
# ===== music
def organ(m,d,bright=1200):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k,a in((1,1),(2,.5),(3,.3),(4,.2),(6,.1),(8,.08)):s+=a*np.sin(2*np.pi*f*k*t*(1+.0015*np.sin(2*np.pi*.3*t+k)))
    return lp(s,bright)*np.clip(t/.4,0,1)*np.clip((d-t)/.8,0,1)
def pad(a,b,notes,g,bright=900,pan=.3):
    d=b-a
    for i,m in enumerate(notes):add(mu,organ(m,d,bright),a,g,pan*(1 if i%2 else -1))
# A Aeolian organum: drones under the story
pad(0,S[5]+.5,[45,52],.06,700)
pad(S[5]-.3,S[7]+.3,[45,52,57],.045,500)
pad(S[7],S[11]+.3,[45,52,57,60],.04,800)
pad(S[11],S[14]+.4,[44,51],.06,600)   # tension: down a half step
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.15,0,1)*np.clip((d-x)/.35,0,1)
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
# a slow plainchant-like line while Boniface arrives
def chant(a,notes,g,beat=.55,b=None):
    t=a
    for m,l in notes:
        if b and t>b:break
        add(mu,voice(m,beat*l*1.05),t,g,rg.uniform(-.2,.2));t+=beat*l
chant(S[7]+.3,[(57,2),(59,1),(60,2),(62,1),(60,1),(59,1),(57,3),(64,2),(62,1),(60,1),(59,1),(57,4)],.035,.5,S[11])
# heartbeat drum under the strokes
def drum(f=55,d=.7):t=tt(d);return np.sin(2*np.pi*f*t*(1+.8*np.exp(-t*25)))*np.exp(-t*6)+.2*bp(nz(d),150,900)*np.exp(-t*30)
Dr=drum()
for t in np.arange(S[12],S[17],.85):add(mu,Dr,t,.35);add(mu,Dr*.6,t+.22,.35)
pad(S[14],S[17]+.3,[33,40],.07,300)
# silence before the wind, then the choir rises and turns to A major
choir(WIND-.2,(45,52,57,61,64),6.5,.05);choir(SNAP-.2,(45,57,64,69),4.0,.035)
choir(BURST+.4,(50,57,62,66,69),5.0,.045)
choir(KNEEL-.2,(45,52,57,61,64,69),5.5,.05)
pad(S[25],S[26]+.4,[45,52,57,61],.045,1000)
pad(S[26],S[28]+.3,[45,52,57],.035,600)
pad(S[28],S[29]+.4,[38,45,50,57],.04,900)
pad(S[29],S[30]+.3,[44,51],.05,500)
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
add(hit,bell(F(57),7),S[25]+.6,.12,-.4);add(hit,bell(F(64),7),S[25]+2.2,.09,.4)
choir(HEAVEN-.1,(45,52,57,61,64,69,73),6.5,.06);add(hit,bell(F(57),9),HEAVEN+.1,.16,-.3);add(hit,bell(F(69),9),HEAVEN+1.2,.1,.3)
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*.8
END=P(17,0,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
