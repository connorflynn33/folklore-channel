import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
# Original score: drone and chant in D dorian, tabor and shawm for the festival, choir and bells for the miracle.
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(C['total']*sr);T=np.arange(N)/sr;rg=np.random.default_rng(7)
S=[a for a,b in C['scenes']];c=lambda k:C[k]
Z=lambda:np.zeros((N,2));mu,fx,amb=Z(),Z(),Z()
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
hp=lambda x,f,o=2:sosfilt(butter(o,f,'high',fs=sr,output='sos'),x)
nz=lambda d:rg.normal(size=int(d*sr));tt=lambda d:np.arange(int(d*sr))/sr;F=lambda m:440*2**((m-69)/12)
def add(b,s,t,g=1,p=0):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    n=min(len(s),N-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*np.cos((p+1)*np.pi/4);b[i:i+n,1]+=s[:n]*g*np.sin((p+1)*np.pi/4)
env=lambda a,b,f=.6:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
def saw(f,d):t=tt(d);return 2*((f*t)%1)-1
def adsr(n,a=.02,r=.2):e=np.ones(n);ia=int(a*sr);ir=int(r*sr);e[:ia]=np.linspace(0,1,ia);e[-ir:]*=np.linspace(1,0,ir);return e
# --- sections
fest=env(0,S[1]+.3,.3)                       # the parade
dread=env(S[1],S[8],1.2)+env(S[11],S[13]+.5,1)+env(S[17],S[19],1)*.8
holy=env(S[8],S[11],1)+env(S[13],S[17],.8)+env(S[18],200,1.5)
# drone: D2+A2, slowly breathing, darker in dread
for m,g in((38,.5),(45,.35),(50,.18)):
    f=F(m);ph=2*np.pi*np.cumsum(f*(1+.002*np.sin(2*np.pi*.11*T+m)))/sr;s=np.zeros(N)
    for k in range(1,9):s+=np.sin(k*ph)/k
    w_=np.sin(T*.2)**2;s=(lp(s,500)*(1-w_)+lp(s,800)*w_)*(.35+.25*np.sin(T*.31+m)**2)
    amp=.12*fest+.55*dread+.35*holy;mu[:,0]+=s*g*amp;mu[:,1]+=np.roll(s,240)*g*amp
# dread cluster: a semitone rub that rises in the worst moments
for m in(51,52):
    s=lp(saw(F(m),N/sr),900)*(.5+.5*np.sin(T*.7+m));g=.05*(env(S[2],S[6],1.5)+env(S[11],S[13]+.3,1)+env(S[17],S[18]+.5,.8)*.6)
    mu[:,0]+=s*g;mu[:,1]+=s*g
# heartbeat drum under the hunt for the beast
def drum(f0=58,d=.7,g=1):t=tt(d);return (np.sin(2*np.pi*np.cumsum(f0*(1+1.2*np.exp(-t*30)))/sr)*np.exp(-t*7)+.3*lp(nz(d),300)*np.exp(-t*20))*g
for a,b,per in((S[2],S[5],1.05),(S[6],S[7],.9),(S[11],c('SAW'),.8)):
    t=a+.3
    while t<b:add(mu,drum(52),t,.55,0);add(mu,drum(48),t+.22,.35,0);t+=per
# --- the festival: tabor, shawm tune in D mixolydian, bells
tune=[62,66,69,67,66,64,62,64,66,67,69,71,69,67,66,64,62,61,62,0]
t=.3;i=0
while t<S[1]-.3:
    for k,q in enumerate((0,.36,.54)):add(mu,drum(140,.25)*.7+bp(nz(.25),1500,5000)*np.exp(-tt(.25)*30)*.3,t+q,.32,-.3)
    t+=.72
t=.4
for i,m in enumerate(tune*2):
    if t>S[1]-.4:break
    d=.36 if i%4!=3 else .72
    if m:
        f=F(m);x=tt(d);ph=2*np.pi*f*x+.4*np.sin(2*np.pi*5*x)*np.clip(x/.15,0,1);s=np.zeros(len(x))
        for k in range(1,10):s+=np.sin(k*ph)*(.6 if k%2 else 1)/k**.8
        s=bp(s,400,4000)*adsr(len(x),.015,.05);add(mu,s,t,.09,.35)
    t+=d
def bell(f,d=5):
    t=tt(d);s=0
    for r,a,dc in((.5,.6,.6),(1,1,1),(1.19,.5,1.6),(1.5,.4,2),(2,.35,2.6),(2.74,.2,3.5),(3.76,.12,4.5)):s=s+np.sin(2*np.pi*f*r*t+rg.random()*6)*a*np.exp(-t*dc)
    return s*np.minimum(1,t/.003)
for k,tb in enumerate(np.arange(.2,S[1],1.4)):add(mu,bell(F(74 if k%2 else 69),4),tb,.05,.6)
# crowd murmur during the parade and the stoning
cr=bp(rg.normal(size=N),300,1400)*(.5+.5*np.sin(T*3.1)*np.sin(T*1.7));crowd=fest*.6+env(S[9],S[10],.5)*.25+env(S[16],S[17]+.4,.4)*1.1
amb[:,0]+=cr*crowd*.08;amb[:,1]+=np.roll(cr,1200)*crowd*.08
# --- chant: a slow plainchant-like line on a breathy recorder over the holy sections
chant=[62,64,65,64,62,60,62,0,65,67,69,67,65,64,62,0,69,67,65,64,65,64,62,0]
def recorder(m,d):
    x=tt(d);f=F(m);ph=2*np.pi*f*x+.02*np.sin(2*np.pi*5.2*x)*np.clip(x/.3,0,1)*2*np.pi;s=np.sin(ph)+.12*np.sin(2*ph)+.05*np.sin(3*ph)
    return (s+.08*bp(nz(d),f*.8,f*3))*adsr(len(x),.08,.25)
for a,b in((S[8]+.4,S[11]-.3),(S[14]+.2,S[16]-.2),(S[18]+.3,c('END')-1)):
    t=a;i=0
    while t<b-.6:
        m=chant[i%len(chant)];d=.95 if m else .6
        if m:add(mu,recorder(m,d+.1),t,.07,-.2)
        t+=d;i+=1
# a sadder line, alone, when it never fights back
for i,m in enumerate([69,67,65,64,62]):add(mu,recorder(m,1.4),c('NOFIGHT')-.6+i*1.2,.08,-.1)
# --- choir: formant-filtered voices on D minor / F major / G / D
def choir(ms,d):
    s=np.zeros(int(d*sr))
    for m in ms:
        for dt in(-.08,0,.09):
            f=F(m+dt);x=tt(d);v=saw(f*(1+.004*np.sin(2*np.pi*(4.7+dt)*x)),d);s+=bp(v,650,1100)*.8+bp(v,250,420)*.6+bp(v,2300,2900)*.2
    return s*np.clip(tt(d)/1.2,0,1)*np.clip((d-tt(d))/1.5,0,1)
for t0,d,ch,g in((S[8]+.2,9,(50,57,62,65),.05),(c('CROSS')-.2,6,(53,57,60,65),.06),(c('LAMB')-.4,8,(50,57,62,66,69),.08),(S[19],c('END')-S[19]+.8,(50,57,62,65),.05)):add(mu,choir(ch,d),t0,g,0)
# --- sound effects
def growl(d,f0=55,g=1):
    x=tt(d);am=.6+.4*np.sin(2*np.pi*(18+6*np.sin(2*np.pi*.7*x))*x);s=bp(nz(d),f0,f0*6)*am+.6*np.sin(2*np.pi*np.cumsum(f0*(1+.2*np.sin(2*np.pi*1.3*x)))/sr)*am
    return lp(s,900)*np.clip(x/.25,0,1)*np.clip((d-x)/.6,0,1)*g
def splash(d=1.2):x=tt(d);return bp(nz(d),400,6000)*np.exp(-x*4)*np.minimum(1,x/.01)
def thud(f=90):x=tt(.4);return (np.sin(2*np.pi*f*x)*np.exp(-x*18)+.5*bp(nz(.4),150,1200)*np.exp(-x*35))
water=bp(rg.normal(size=N),200,1800)*(.6+.4*np.sin(T*.9)**2);wet=np.zeros(N)
for a,b in((S[1],S[6]),(S[7]+1.9,S[8]+.5),(S[8],S[9]),(S[11],S[13]),(S[18],200)):wet+=env(a,b,.6)
amb[:,0]+=water*wet*.035;amb[:,1]+=np.roll(water,800)*wet*.035
wind=bp(rg.normal(size=N),150,500)*env(S[1],S[6],1)*.03+bp(rg.normal(size=N),200,700)*env(S[10],S[13],1)*.035;amb[:,0]+=wind;amb[:,1]+=np.roll(wind,500)

add(fx,growl(1.4,60),c('REAL')-.1,.5,-.3);add(fx,splash(.8),c('RIVER')+.6,.15,.4);add(fx,growl(2,48),c('RIVER')+.8,.3,.4)
add(fx,thud(70),c('JOLT'),.6,0);add(fx,splash(1.4),c('JOLT')+.05,.35,0);add(fx,growl(2,45),c('JOLT')+.2,.4,0)
add(fx,drum(40,2,1.4),c('TITLE')-.05,.9,0);add(fx,growl(3,52),c('TITLE')-.4,.55,.2);add(fx,splash(1.5),S[5]+.3,.25,0)
for k in('HEAD',):add(fx,growl(1.6,62),c(k)+.1,.35,.3)
for i in range(3):add(fx,thud(120)*.6,S[7]+.4+i*.55,.25,-.4)
add(fx,drum(45,1.5,1.0),c('GONE')-.1,.5,0)
for i in range(8):add(fx,bp(nz(.12),300,2500)*np.exp(-tt(.12)*30),S[10]+.3+i*.55,.08,0)
for i in range(6):add(fx,bp(nz(.15),120,900)*np.exp(-tt(.15)*20),c('FEED')+.4+i*.5,.12,.4)
add(fx,growl(2.2,40),c('SAW')-1.8,.4,.3);add(fx,drum(36,2.5,1.5),c('SAW')+.05,1,0);add(fx,growl(2.5,58),c('SAW'),.7,.3)
for i in range(6):add(fx,bell(F(86+[0,3,5,7,10,12][i]),3),c('WATER')+.1+i*.12,.03,rg.uniform(-.7,.7))
add(fx,bell(F(62),7),c('LAMB')+.6,.08,0);add(fx,growl(2,70,.6),c('LAMB')-.2,.25,.3)
for i in range(10):add(fx,thud(85+rg.random()*40),c('STONES')+.5+i*.3+rg.random()*.1,.35,rg.uniform(-.2,.8))
for i in range(4):add(fx,thud(70),c('NOFIGHT')+.7*i+.5,.25,.3)
for k,tb in enumerate(np.arange(c('CHURCH')-.2,c('END')-1,2.6)):add(fx,bell(F(50),6),tb,.12,-.2)
add(fx,drum(34,3,1),c('WATCH')+.9,.6,0);add(fx,splash(2),c('WATCH')+.8,.12,.3)
# --- mix: duck music and ambience under the voice
v,vsr=sf.read('vo.wav');v=resample_poly(v,sr,vsr);vo=np.zeros(N);vo[:min(N,len(v))]=v[:N]
e=np.abs(vo);k=int(.25*sr);e=np.convolve(e,np.ones(k)/k,'same');duck=1-.6*np.clip(e*12,0,1)
bed=(mu+amb)*duck[:,None]+fx
vo2=np.stack([vo,vo],1)*1.0
out=bed*.33+vo2*1.25
vi=np.abs(vo)>0;w=int(.5*sr)
import sys
b_=np.sqrt(np.mean((bed[:,0]*.55*fade_ if False else bed[:,0]*.55)[e>.02]**2));v_=np.sqrt(np.mean((vo*1.25)[e>.02]**2));print('voice/bed dB',20*np.log10(v_/b_))
fade=np.clip((C['END']+.6-T)/.8,0,1)*np.clip(T/.1,0,1);out*=fade[:,None]
out/=np.abs(out).max()/.9
sf.write('mix.wav',out.astype(np.float32),sr)
print('ok',N/sr)
