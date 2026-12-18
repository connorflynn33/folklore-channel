import numpy as np,json,soundfile as sf,re
from scipy.signal import butter,sosfilt,resample_poly
# Original sound for this episode: a night storm at sea (wind, rain, breaking waves, thunder, a creaking outrigger,
# a swinging lantern), the crucifix plunging underwater (muffled roar, bubbles), the calm after, a tropical dawn on
# Baranura (soft surf, island birds), footsteps in sand, the crab's clicking legs, a candlelit room with a quill, dusk surf.
# Music: a low string drone in D Dorian, a gong-and-bell pentatonic motif for the islands, a rising wordless choir that
# turns to D major when the crab brings the cross back, and bells at the end.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(1546)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']]+[J['total']];FL0,FL1,FL2,DIP,WAVE,SLIP,EMERGE,ARRIVE,KNEEL,TAKE,BACKT,KISS=C['knocks']
SET=[m.split(':')[0]+(':'+m.split(':')[1] if ':' in m else '') for m in re.findall(r"^add\([^']*'([a-z:]+)'",open('ep.js').read(),re.M)]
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
storm=zone(('sea:storm',));deep=zone(('deep',));dawn=zone(('beach:dawn','sea:dawn'));after=zone(('sea:after',));oath=zone(('oath',));dusk=zone(('beach:dusk',))
st2=lambda x,g,z,d=900:(amb.__setitem__((slice(None),0),amb[:,0]+x*g*z),amb.__setitem__((slice(None),1),amb[:,1]+np.roll(x,d)*g*z))
# storm wind with gusts, rain hiss, waves heaving and breaking
g=.5+.5*np.sin(2*np.pi*T/6+np.sin(T*.5))**2
st2(lp(rg.normal(size=N),380)*g,.5,storm+after*.25,1100)
st2(bp(rg.normal(size=N),3000,9000),.08,storm,500)
sw=np.clip(np.sin(2*np.pi*T/3.7),0,1)**3;st2(lp(rg.normal(size=N),700)*(.3+sw),.45,storm+after*.5,2500)
# a creaking hull and a lantern squeak
def creak(d):
    t=tt(d);f=90+40*np.sin(2*np.pi*.8*t);ph=2*np.pi*np.cumsum(f)/sr;s=np.sign(np.sin(ph))*.5+np.sin(3*ph)*.3;return bp(s,150,1600)*np.sin(np.pi*t/d)*(.5+.5*np.sin(2*np.pi*7*t)**2)
for t in np.arange(0,N/sr,1.9):
    if np.interp(t,T,storm+after)>.5:add(fx,creak(.7+rg.random()*.5),t+rg.random()*.6,.06,rg.uniform(-.6,.6))
# thunder
def thunder(d=5.0,near=1.0):
    t=tt(d);r=lp(nz(d),120+60*near)*np.exp(-t*.7)*(1+.6*np.sin(2*np.pi*1.3*t)**2);c=hpf(nz(.25),900)*np.exp(-tt(.25)*18)*near
    o=r*1.4;o[:len(c)]+=c;return o*np.minimum(1,t/.03)
for z in(FL0,FL1,FL2):add(hit,thunder(5.5,1),z+.05,.7,rg.uniform(-.4,.4))
add(amb,thunder(5,.2),S[8]+1.5,.3,.5)
# the crash of the wave over the bow
add(hit,lp(nz(2.5),1500)*np.exp(-tt(2.5)*1.6)*np.minimum(1,tt(2.5)/.05),WAVE-.05,1.0,.2);add(hit,lp(nz(1.2),180)*np.exp(-tt(1.2)*3),WAVE,1.0,0)
# a small splash as the crucifix drops, and when it was dipped
def splash(d=.5,f=2500):return bp(nz(d),400,f)*np.exp(-tt(d)*9)
add(fx,splash(.5,4000),DIP-.05,.3,.4);add(fx,splash(.6,3500),SLIP+.5,.45,.3)
# underwater: a muffled roar and bubbles
st2(lp(rg.normal(size=N),160),.55,deep,300)
def bubble():d=.06+rg.random()*.06;t=tt(d);f=500+900*rg.random();return np.sin(2*np.pi*f*t*(1+2*t/d))*np.exp(-t*40)
for t in np.arange(0,N/sr,.07):
    if np.interp(t,T,deep)>.5 and rg.random()<.5:add(fx,bubble(),t,.05,rg.uniform(-.7,.7))
# dawn: soft surf, island birds
sw2=np.clip(np.sin(2*np.pi*T/6.5),0,1)**2;st2(lp(rg.normal(size=N),1100)*(.2+.8*sw2),.32,dawn,3000);st2(lp(rg.normal(size=N),800)*(.2+.8*np.roll(sw2,sr*2)),.35,dusk,3000)
def bird(d=.16,f0=2600):t=tt(d);f=f0+1200*np.sin(2*np.pi*12*t);ph=2*np.pi*np.cumsum(f)/sr;return np.sin(ph)*np.sin(np.pi*t/d)
def coo():
    t=tt(.9);o=np.zeros(len(t))
    for a in(0,.32,.55):q=tt(.25);s=np.sin(2*np.pi*420*q*(1-.1*q))*np.sin(np.pi*q/.25)**2;i=int(a*sr);o[i:i+len(s)]+=s
    return bp(o,250,900)
for t in np.arange(0,N/sr,.35):
    if np.interp(t,T,dawn)>.5 and rg.random()<.35:add(amb,bird(.06+rg.random()*.12,2200+rg.random()*1500),t+rg.random()*.2,.012,rg.uniform(-.8,.8))
for t in(S[17]+1,S[21]+.5,S[26]+1.5,S[33]+.5):add(amb,coo(),t,.03,rg.uniform(-.6,.6))
# footsteps in sand
def step():return bp(nz(.15),500,4000)*np.exp(-tt(.15)*25)
for a,b in((S[17],S[18]),(S[18],S[20])):
    for t in np.arange(a+.2,b-.2,.36):add(fx,step(),t+rg.random()*.03,.12,rg.uniform(-.3,.3));add(fx,step(),t+.18+rg.random()*.03,.08,rg.uniform(-.3,.3))
# the crab's clicking legs
def click():d=.012;return hpf(nz(d),2500)*np.exp(-tt(d)*300)
for a,b in((S[2],S[3]),(EMERGE,ARRIVE),(BACKT,BACKT+3.2),(S[33],S[34])):
    for t in np.arange(a,b,.06):add(fx,click(),t+rg.random()*.02,.07+.05*rg.random(),rg.uniform(-.3,.3))
# the knees in the sand
add(fx,lp(nz(.3),400)*np.exp(-tt(.3)*15),KNEEL+.5,.5,0)
# oath room: hum, candle, quill
st2(lp(rg.normal(size=N),200),.12,oath,100)
for t in np.arange(S[29]+.3,S[30]-.3,.17):add(fx,bp(nz(.08),3000,8000)*np.sin(np.pi*tt(.08)/.08),t+rg.random()*.05,.05,-.2)
# ===== music
def strings(m,d,bright=1400):
    t=tt(d);f=F(m);s=np.zeros(len(t))
    for k in range(1,9):s+=np.sin(2*np.pi*f*k*t*(1+.003*np.sin(2*np.pi*(4.5+k*.1)*t)))/k
    return lp(s,bright)*np.clip(t/.6,0,1)*np.clip((d-t)/.9,0,1)
def pad(a,b,notes,g,bright=1200,pan=.35):
    for i,m in enumerate(notes):add(mu,strings(m,b-a,bright),a,g,pan*(1 if i%2 else -1))
def gong(f,d=5):t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*2)+.3*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*4))*np.exp(-t*.9)*np.minimum(1,t/.004)
def bonang(f,d=1.4):t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*6))*np.exp(-t*3)*np.minimum(1,t/.002)
# storm opening: low drone and a gong
pad(0,S[2]+.4,[38,45],.07,500);add(hit,gong(F(38)),.05,.25,0)
# islands: pentatonic bonang motif in D (D E F# A B) over strings
pad(S[2],S[7]+.4,[50,57,62],.045,1100)
mot=[62,64,66,69,66,64,62,59,62,64,69,71,69,66,64,62]
for k,m in enumerate(mot*2):
    t=S[3]+.25+k*.42
    if t<S[7]-.3:add(mu,bonang(F(m+12)),t,.07,rg.uniform(-.4,.4))
add(hit,gong(F(50)),S[3]+.1,.15,-.3)
# storm: tense low drone, a pulse
pad(S[7],S[14]+.3,[38,45,51],.06,700)
def drum(f=55,d=.7):t=tt(d);return np.sin(2*np.pi*f*t*(1+.8*np.exp(-t*25)))*np.exp(-t*6)+.2*bp(nz(d),150,900)*np.exp(-t*30)
Dr=drum()
for t in np.arange(S[7],S[14],.9):add(mu,Dr,t,.25);add(mu,Dr*.5,t+.25,.25)
# the cross lost: a hollow sustained tone underwater
pad(S[14],S[17]+.3,[50,53,57],.05,700)
add(hit,gong(F(38),7),S[14]+.05,.2,0)
def voice(m,d,v=0):
    x=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*5.1*x)*np.clip(x/.3,0,1));ph=2*np.pi*np.cumsum(f)/sr;s=np.zeros(len(x))
    for k in range(1,14):s+=np.sin(k*ph)/k
    o=bp(s,450+v,800+v)+bp(s,1000,1300)*.6+bp(s,2400,2800)*.15+bp(s,220,380)*.5
    return o*np.clip(x/.15,0,1)*np.clip((d-x)/.35,0,1)
def choir(t,ms,d,g):
    for m in ms:
        for dt in(-.07,.06):add(mu,voice(m+dt,d),t,g/2,-.4 if dt<0 else .4)
# Baranura: gentle dawn strings and bells; suspense as something rises; D major choir at the crab
pad(S[17],S[21]+.3,[50,57,62,64],.04,1200)
for k,m in enumerate([62,66,69,71,69,66]):add(mu,bonang(F(m+12)),S[17]+.5+k*.9,.04,rg.uniform(-.4,.4))
pad(S[20],S[21]+.3,[49,56],.05,600)
choir(S[21]-.1,(50,57,62,66,69),5.5,.05);add(hit,gong(F(62),6),S[21],.12,0)
choir(S[23]-.1,(50,57,62,66),5.0,.04)
choir(TAKE-.3,(50,57,62,66,69,74),6.0,.055)
pad(S[26],S[28]+.3,[50,57,62,66],.045,1300)
# testimony: quiet strings
pad(S[28],S[30]+.3,[47,54,59],.04,900)
# dusk: a low drone, a single gong
pad(S[30],S[32]+.3,[43,50,55],.05,800);add(hit,gong(F(43),7),S[30]+.3,.13,0)
# the cross given to the sea; and given back: full choir and bells
pad(S[32],S[33]+.3,[50,53,57],.045,700)
def bell(f,d=7):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
choir(S[33]-.1,(50,57,62,66,69,74,78),6.5,.06);add(hit,bell(F(62),9),P(18,1)+.05,.15,-.3);add(hit,bell(F(74),9),P(18,1)+1.0,.1,.3)
for k,m in enumerate([74,78,81,86]):add(mu,bonang(F(m),2),P(18,1)+.3+k*.35,.05,rg.uniform(-.4,.4))
# ===== mix: duck under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.7*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.5+fx*.6*(1-.4*np.clip(e*12,0,1))[:,None]+hit*.7)*.8
END=P(18,1,'e')+2.1
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.5,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
