import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original sound: night wind, knocks, scratching, fire, an organ drone and choir.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(11)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k];st=lambda i:J['lines'][i]['start']-.22
S=[a for a,b in C['scenes']];KN=C['knocks']
Z=lambda:np.zeros((N,2));mu,fx,amb,hit=Z(),Z(),Z(),Z()
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
nz=lambda d:rg.normal(size=int(d*sr));tt=lambda d:np.arange(int(d*sr))/sr;F=lambda m:440*2**((m-69)/12)
def add(b,s,t,g=1,p=0):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    n=min(len(s),N-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*np.cos((p+1)*np.pi/4);b[i:i+n,1]+=s[:n]*g*np.sin((p+1)*np.pi/4)
env=lambda a,b,f=.4:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
def saw(f,d):t=tt(d);return 2*((f*t)%1)-1
# where we are
out_=env(S[1],S[5],.2)+env(S[15],200,.2);room=env(-1,S[1],.2)+env(S[5],S[10],.2)+env(S[11],S[12],.2);church=env(S[10],S[11],.2)+env(S[13],S[14],.2);dawn=env(S[14],S[15],.3)
TT=P(1,1,'e')+.18;END=P(14,1,'e')+2.25;quiet=1-.9*env(P(14,1,'e')+.3,P(14,1,'e')+1.95,.3)
w1,w2=rg.normal(size=N),rg.normal(size=N);gust=.45+.55*np.sin(T*.43+1)**2;wo=bp(w1,220,700)*gust+.4*bp(w2,700,1600)*np.clip(np.sin(T*.7),0,1)**3
wind=(wo*out_*.9+lp(wo,250)*room*1.0)*quiet;amb[:,0]+=wind;amb[:,1]+=np.roll(wind,int(.017*sr))
cr=np.zeros(N)
for f,r,ph in((4300,2.2,0),(4700,1.7,2)):cr+=np.sin(2*np.pi*f*T)*(np.sin(2*np.pi*(f/120)*T)>0)*np.clip(np.sin(2*np.pi*r*T+ph)*3-1,0,1)
cr=lp(cr,7500)*out_*quiet*.05;amb[:,0]+=cr;amb[:,1]+=np.roll(cr,300)
ch=bp(rg.normal(size=N),120,900)*(.6+.4*np.sin(T*2.3)*np.sin(T*.9));amb[:,0]+=ch*church*.12;amb[:,1]+=np.roll(ch,900)*church*.12
def bird(f0):t=tt(.3);return np.sin(2*np.pi*np.cumsum(f0+600*np.sin(2*np.pi*7*t)-800*t)/sr)*np.sin(np.pi*t/.3)
for k in range(14):add(fx,bird(2200+rg.random()*1200),S[14]+.3+k*.33+rg.random()*.2,.05,rg.uniform(-.8,.8))
# candle and fire crackle
for t in np.arange(0,N/sr,.11):
    if np.interp(t,T,room)>.5 and rg.random()<.3:add(fx,bp(nz(.02),1800,7000)*np.exp(-tt(.02)*220),t+rg.random()*.1,.06+.12*rg.random()**3,-.4)
fire=env(S[11]+.2,S[12],.8);roar=lp(rg.normal(size=N),400)*(.7+.3*np.sin(T*3.1))*fire*.5;amb[:,0]+=roar;amb[:,1]+=np.roll(roar,700)
for t in np.arange(S[11],S[12],.05):
    if rg.random()<.5:add(fx,bp(nz(.03),1200,8000)*np.exp(-tt(.03)*150),t+rg.random()*.05,.15+.3*rg.random()**2,rg.uniform(-.7,.7))
# knocks on a wooden door
def knock(g=1):t=tt(.4);return g*(1.4*np.sin(2*np.pi*(98*t+.8*(1-np.exp(-t*60))))*np.exp(-t*22)+.7*np.sin(2*np.pi*226*t)*np.exp(-t*38)+.6*bp(nz(.4),300,2200)*np.exp(-t*70))
for i,t in enumerate(KN):add(hit,knock(),t,.7+(.2 if i>=9 else 0),.05)
# scratching, whispers, the curtain, the bed
def scratch(d):t=tt(d);return bp(nz(d),2500,7000)*(.5+.5*np.sign(np.sin(2*np.pi*(9+3*np.sin(t*5))*t)))*np.sin(np.pi*t/d)
for k in range(5):add(fx,scratch(.6+rg.random()*.4),P(5,2)-.1+k*.35,.22,-.3+k*.15)
for k in range(10):
    d=.5+rg.random()*.7;t=tt(d);s=bp(nz(d),400,3500)*np.sin(np.pi*t/d)**2*(.5+.5*np.sin(2*np.pi*(4+rg.random()*4)*t));add(fx,s,P(5,1)-.4+k*.28,.12,rg.uniform(-1,1))
add(fx,bp(nz(.5),600,6000)*np.exp(-tt(.5)*6),P(5,3)+.2,.5,-.3)
d=P(5,4,'e')-P(5,4)+.4;t=tt(d);add(fx,(lp(nz(d),300)*1.2+bp(nz(d),200,1200)*(.5+.5*np.sin(2*np.pi*13*t)))*np.sin(np.pi*t/d)**.5,P(5,4),.6,0)
# low hits
def boom(d=2.5,f=42):t=tt(d);return (np.sin(2*np.pi*np.cumsum(f*(1+1.5*np.exp(-t*20)))/sr)*np.exp(-t*2.2)+.4*lp(nz(d),200)*np.exp(-t*4))
add(hit,boom(3),TT-.02,1.0);add(hit,boom(2.5,38),P(6,1)-.05,.9);add(hit,boom(2,50),P(9,3)-.05,.6);add(hit,boom(3,34),P(14,1,'e')+1.7,1.1)
def growl(d,f0=50):t=tt(d);am=.6+.4*np.sin(2*np.pi*(17+5*np.sin(2*np.pi*.6*t))*t);return lp(bp(nz(d),f0,f0*6)*am+.5*np.sin(2*np.pi*f0*t)*am,800)*np.clip(t/.3,0,1)*np.clip((d-t)/.5,0,1)
add(fx,growl(2.6,46),P(6,1)-.3,.5,0);add(fx,growl(2.2,40),P(14,1,'e')+1.65,.55,0)
# footsteps of the runner, door burst
for k in range(8):add(fx,bp(nz(.08),150,1800)*np.exp(-tt(.08)*45),P(9,2)-.25+k*.24,.3,.1)
# bells at dawn
def bell(f,d=6):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.5),(1,1,.9),(1.19,.5,1.4),(1.5,.4,1.8),(2,.35,2.3),(2.74,.2,3),(3.76,.12,4)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
for k,t in enumerate(np.arange(S[14]+.2,S[15]-.3,1.6)):add(fx,bell(F(57 if k%2 else 52)),t,.13,-.3+.6*(k%2))
# music: organ drone, darker cluster under the attacks, a choir that warms the holy beats
dark=env(0,S[10],1)+env(S[15],END,.5);warm=env(S[8]+.5,S[9],1)+env(S[12],S[15],1.2)
for m,g in((33,.5),(40,.35),(45,.2)):
    f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.1*T+m)))/sr;s=np.zeros(N)
    for k in range(1,10):s+=np.sin(k*ph)/k*(1 if k%2 else .5)
    s=lp(s,600)*(.6+.3*np.sin(T*.27+m)**2)*g*(.55*dark+.3*warm+.25*fire);mu[:,0]+=s;mu[:,1]+=np.roll(s,200)
for m in(52,53):
    s=lp(saw(F(m),N/sr),900)*.045*(env(S[5],S[8],1)+.6*env(S[0],S[1],1)+env(S[15],END,.5));mu[:,0]+=s;mu[:,1]+=s
def choir(ms,d):
    s=np.zeros(int(d*sr));x=tt(d)
    for m in ms:
        for dt in(-.08,0,.09):v=saw(F(m+dt)*(1+.004*np.sin(2*np.pi*(4.7+dt)*x)),d);s+=bp(v,650,1100)*.8+bp(v,250,420)*.6+bp(v,2300,2900)*.2
    return s*np.clip(x/1.5,0,1)*np.clip((d-x)/1.5,0,1)
for t0,d,chd,g in((S[8]+.3,S[9]-S[8]+.5,(45,52,57,61),.05),(S[12],S[13]-S[12],(45,52,57,60,64),.05),(S[13],S[15]-S[13]+.3,(41,48,57,60,65),.06)):add(mu,choir(chd,d),t0,g)
# a slow heartbeat under the hunt
def beat(f0=55):t=tt(.5);return np.sin(2*np.pi*np.cumsum(f0*(1+np.exp(-t*30)))/sr)*np.exp(-t*9)
for a,b in((S[2]+.5,S[5]-.2),(S[5]+.3,S[7]),(S[15]+.2,P(14,1,'e')+.6)):
    t=a
    while t<b:add(mu,beat(),t,.5);add(mu,beat(48),t+.24,.3);t+=1.0
# mix: duck everything but the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.convolve(np.abs(vo),np.ones(int(.25*sr))/int(.25*sr),'same');duck=1-.6*np.clip(e*12,0,1)
bed=((mu+amb)*duck[:,None]*.45+fx*.55+hit*.6)*.55
o=bed+np.stack([vo,vo],1)*1.25
o*=np.clip((END+.3-T)/.4,0,1)[:,None]
o/=np.abs(o).max()/.9
sf.write('mix.wav',o.astype(np.float32),sr)
b_=np.sqrt(np.mean(bed[e>.02,0]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice over bed dB',round(20*np.log10(v_/b_),1),N/sr)
