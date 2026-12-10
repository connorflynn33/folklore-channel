import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
sr=48000;J=json.load(open('vo.json'));C=json.load(open('cues.json'));N=int(round(J['total']*30)/30*sr);T=np.arange(N)/sr;rg=np.random.default_rng(8)
P=lambda i,j=0,k='s':J['lines'][i]['parts'][j][k]
S=[a for a,b in C['scenes']];amb=np.zeros((N,2));fx=np.zeros((N,2));mu=np.zeros((N,2));hit=np.zeros((N,2))
bp=lambda x,lo,hi,o=2:sosfilt(butter(o,[lo,hi],'band',fs=sr,output='sos'),x)
lp=lambda x,f,o=2:sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
nz=lambda d:rg.normal(size=int(d*sr));tt=lambda d:np.arange(int(d*sr))/sr
def add(b,s,t,g=1,p=0):
    i=int(t*sr)
    if i<0:s=s[-i:];i=0
    n=min(len(s),N-i)
    if n>0:b[i:i+n,0]+=s[:n]*g*np.cos((p+1)*np.pi/4);b[i:i+n,1]+=s[:n]*g*np.sin((p+1)*np.pi/4)
env=lambda a,b,f=.4:np.clip((T-a)/f,0,1)*np.clip((b-T)/f,0,1)
# wind outside, muffled and fire crackle inside
inside=env(-1,S[1],.15)+env(S[2],S[4],.15)+env(S[5],S[6],.15)+env(S[27],200,.15)
w1=rg.normal(size=N);w2=rg.normal(size=N)
gust=.45+.55*np.sin(T*.47+1)**2;wo=(bp(w1,240,700)*gust+.45*bp(w2,700,1500)*np.clip(np.sin(T*.8),0,1)**3);wi=lp(wo,260)*1.3
JUMP=P(19,0,'e')+.55;quiet=1-.95*env(P(19)-.5,JUMP,.4)-.6*env(S[16]+.1,S[16]+1.2,.3)
b=(wo*(1-inside)+wi*inside)*quiet;amb[:,0]+=b;amb[:,1]+=np.roll(b,int(.017*sr))
for t in np.arange(0,N/sr,.13):
    if np.interp(t,T,inside)>.5 and rg.random()<.4:add(fx,bp(nz(.02),1800,7000)*np.exp(-tt(.02)*220),t+rg.random()*.1,.12+.25*rg.random()**3,-.5)
# knocks on wood
def knock(g=1):t=tt(.4);return g*(1.4*np.sin(2*np.pi*(105*t+.8*(1-np.exp(-t*60))))*np.exp(-t*22)+.7*np.sin(2*np.pi*238*t)*np.exp(-t*38)+.6*bp(nz(.4),300,2200)*np.exp(-t*70))
for i,t in enumerate(C['knocks']):add(hit,knock(),t,.62+.08*(i%3)+(.15 if i>5 else 0),.05)
# door, running steps in snow
add(fx,bp(nz(.5),200,1400)*np.sin(np.pi*tt(.5)/.5)**2,S[6],.35)
def crunch(g=1):t=tt(.2);return g*bp(nz(.2),900,5200)*np.exp(-t*24)*(.4+.6*rg.random(len(t)))
for t in np.arange(S[6]+.5,S[7]-.5,.285):add(fx,crunch(),t,.4,.1*(-1)**int(t*4))
# hooves, muffled by snow
def hoof(g=1):t=tt(.32);return g*(1.2*np.sin(2*np.pi*(62*t+.8*(1-np.exp(-t*45))))*np.exp(-t*19)+.35*bp(nz(.32),600,3000)*np.exp(-t*30))
t=S[9];k=0
while t<S[17]:
    sl=t>S[16];g=.55 if t<S[12] else .33
    if not(S[15]+.2<t<S[15]+.9):add(fx,hoof(g*(.8+.3*(k%2))),t,1,.15*(-1)**k)
    t+=(.35 if k%2 else .33)*(1.8 if sl else 1)*.52*(1 if k%2 else 1.6);k+=1
add(fx,hoof(1.2),S[15]+.15,1);add(fx,hoof(1.1),S[15]+.32,1,.2);add(fx,crunch(1.4),S[15]+.2,1)
def snort(d=.7):t=tt(d);return bp(nz(d),250,1900)*(.5+.5*np.sign(np.sin(2*np.pi*31*t)))*np.sin(np.pi*t/d)**.8
for t in(S[7]+.5,S[15]+.5,S[17]+.8):add(fx,snort(),t,.3,-.5)
# ice groan and crack
t=tt(2.4);gr=np.sin(2*np.pi*np.cumsum(140*np.exp(-t*1.1)+38)/sr*1.0)*np.exp(-t*1.3);add(fx,gr+.3*bp(nz(2.4),200,900)*np.exp(-t*2),P(3,1)-.1,.45)
for q,g in((0,.9),(.09,.5),(.16,.7),(.4,.35)):add(hit,bp(nz(.16),1500,9000)*np.exp(-tt(.16)*60),P(3,1)+.35+q,g*.6,rg.uniform(-.6,.6))
# score: bowed low strings, cold glass bells, choir pad. D minor with a flat second
F=lambda m:440*2**((m-69)/12)
def pad(m,d,a=1.2,br=1500):t=tt(d);f=F(m);s=sum(np.sin(2*np.pi*f*(1+q)*k*t+2*np.sin(2*np.pi*.11*t+k))/k**1.5 for q in(-.0025,.0018) for k in range(1,9));return lp(s,br)*np.minimum(1,t/a)*np.minimum(1,(d-t)/min(1.6,d/2))
def glass(m,d=3.2):t=tt(d);f=F(m);return(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*3)+.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*7))*np.exp(-t*1.5)*np.minimum(1,t/.003)
def choir(m,d):t=tt(d);f=F(m)*(1+.006*np.sin(2*np.pi*4.7*t));s=2*((np.cumsum(f)/sr)%1)-1;return(bp(s,480,820)+.7*bp(s,950,1300)+.25*bp(s,2300,2900))*np.minimum(1,t/1.3)*np.minimum(1,(d-t)/1.4)
dr=sum(np.sin(2*np.pi*f*T+a*np.sin(2*np.pi*.06*T+f))*g for f,g,a in((36.7,1,2),(55,.5,3),(73.4,.4,4),(77.8,.22,5)))*(.3+.5*T/T[-1])*quiet;mu[:,0]+=dr*.3;mu[:,1]+=np.roll(dr,300)*.3
for t,ms,d in((S[1],(50,57,65),4.6),(S[2],(50,58,62),4.2),(S[3]+1,(48,55,64),4.4),(S[4],(45,51,57),4.2),(S[6],(50,57,62),4.6),(S[7],(38,45,51),8),(S[9],(50,57,65),3.4),(S[10],(48,56,63),7),(S[12],(45,52,61),5.2),(S[13],(38,50,51),9),(S[17],(38,45,50,53),4),(S[19],(41,45,51),5.4),(S[20],(38,44,50),6.3),(S[25]+.6,(38,45,53),2),(S[26],(50,57,62),3),(S[27],(38,45,51),5.6)):
    for m in ms:add(mu,pad(m,d),t,.085,rg.uniform(-.6,.6))
mel=[(S[1]+.1,(74,77,76,69)),(S[2]+.3,(74,77,81,79)),(S[3]+.5,(77,76,74,69,70)),(S[6]+.3,(74,77,81,82)),(S[9]+.2,(74,77,76,69)),(S[10]+.3,(70,69,65,64)),(S[26]+.2,(74,77,76)),(S[27]+.2,(69,70,69,62))]
for t,m in mel:
    for i,q in enumerate(m):add(mu,glass(q),t+i*.62,.12,(-1)**i*.45)
for t,m,d in((S[13],62,5),(S[13]+2.3,63,5),(S[14],68,4.8),(S[20],62,3),(S[20]+1.6,63,3.6),(S[26],57,4)):add(mu,choir(m,d),t,.16,rg.uniform(-.4,.4))
# hearts
def beat():t=tt(.3);return np.sin(2*np.pi*(48*t+1.1*(1-np.exp(-t*30))))*np.exp(-t*13)*np.minimum(1,t/.004)
def hearts(a,b,p0,p1,g):
    t=a
    while t<b:add(fx,beat(),t,g);add(fx,beat(),t+.2,g*.6);t+=p0+(p1-p0)*(t-a)/(b-a)
hearts(S[14],S[16]-.2,1.0,.75,.75);hearts(S[21],S[23],.6,.45,.7);hearts(S[28],JUMP-.5,.8,.6,.7)
# stingers
def strike(d=3,b=0):
    t=tt(d);s=np.sin(2*np.pi*(34*t+2.4*(1-np.exp(-t*14))))*np.exp(-t*1.9)*2.2
    for i,f in enumerate((554,587,622,831,880,932,1175,1245)):s+=.19*(2*((f*(1+b)*(1+.012*np.exp(-t*3))*t+rg.random())%1)-1)*np.exp(-t*(1.4+.15*i))
    return lp(s+.6*rg.normal(size=len(t))*np.exp(-t*28),5000)*np.minimum(1,t/.003)
def swell(d):t=tt(d);return(bp(nz(d),300,5200)*.5+sum(np.sin(2*np.pi*f*t) for f in(294,311,466))*.2)*(t/d)**4
def boom(f=44,d=1.6):t=tt(d);return np.sin(2*np.pi*(f*t+1.8*(1-np.exp(-t*22))))*np.exp(-t*3)
title=P(0,1,'e')+.18;add(hit,swell(.9),title-.9,.2);add(hit,strike(2.2),title,.6);add(hit,boom(),title,.9)
add(hit,boom(50),S[7],.6);add(hit,boom(46),S[8],.6)
REV=S[16]+(S[17]-S[16])*.71
for i in range(16):add(hit,bp(nz(.05),700,5000)*np.exp(-tt(.05)*120),S[16]+(S[17]-S[16])*(.3+.4*i/16)+rg.uniform(-.02,.02),.35+.2*rg.random(),.2) # vertebrae
add(hit,swell(1.3),REV-1.3,.3);add(hit,strike(2.6),REV,.95);add(hit,boom(38,2),REV,1.1)
add(hit,boom(42),S[18],.5);add(hit,swell(.6),S[21]-.6,.2);add(hit,strike(1.6,.06),S[21],.5);add(hit,boom(),P(15,1),.8)
# church bell
def bell(d=5):t=tt(d);return sum(a*np.sin(2*np.pi*392*r*t+i)*np.exp(-t*k) for i,(r,a,k) in enumerate(((.5,.8,.5),(1,1,.8),(1.19,.6,1.1),(1.5,.4,1.3),(2,.55,1.8),(2.74,.3,2.6),(3.76,.2,4),(5.4,.12,7))))*np.minimum(1,t/.002)
for i,t in enumerate(np.arange(S[23]+.22,S[26]-.4,np.pi/5.2)):add(fx,bell(),t,.3 if t<S[24] else .17,(-1)**i*.25)
# sleeve tears, he falls
RIP=S[24]+(S[25]-S[24])*.5;add(hit,bp(nz(.4),1500,9000)*(rg.random(int(.4*sr))>.4)*np.exp(-tt(.4)*5),RIP-.05,.5)
add(fx,bp(nz(1),200,1200)*np.sin(np.pi*tt(1))**2,S[25],.5);add(hit,boom(36,2),S[25]+.95,1.2);add(hit,lp(nz(.6),900)*np.exp(-tt(.6)*9),S[25]+.95,.8)
for i in range(22):add(fx,lp(nz(.25),1300)*np.exp(-tt(.25)*18),S[25]+1.4+i*.1+rg.random()*.06,.5+.3*rg.random(),rg.uniform(-.5,.5))
# end
add(hit,swell(.55),JUMP-.5,.5);add(hit,strike(.8,.03),JUMP+.02,1.5)
t=tt(.75);o=0
for m,w in((1,.9),(1.07,1.3),(.51,.7),(1.49,2.1)):
    f=610*m*(1+.5*np.minimum(1,t/.2));o=o+np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/sr))*(.6+.4*np.sign(np.sin(2*np.pi*(38+6*w)*t)))
add(hit,bp(o+1.6*bp(nz(.75),900,4200),420,3600),JUMP+.02,.7)
def verb(x,d,w):
    t=tt(d);o=np.zeros_like(x)
    for c in(0,1):ir=lp(nz(d),3800)*np.exp(-t*5/d);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+w*o
v,_=sf.read('vo.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=sosfilt(butter(2,60,'high',fs=sr,output='sos'),v);v=v+.32*lp(v,180)
dm=np.zeros(N)
for l in J['lines']:
    for p in l['parts']:
        if p['d']:dm=np.maximum(dm,env(p['s']-.05,p['e']+.1,.05))
dv=v*dm;v=v*(1-dm);dv=dv+.5*np.interp(np.arange(N)*1.0,np.arange(N),np.roll(dv,int(.011*sr)))+.35*bp(dv*rg.normal(size=N)*2,900,5000)
n=lambda a:np.tanh(1.9*a/np.abs(a).max())/np.tanh(1.9)
V=verb(np.stack([n(v)]*2,1),1.0,.05)+verb(np.stack([n(dv)]*2,1),2.6,.38)*.95
fx=verb(fx,1.8,.25);mu=verb(mu,3.2,.5);hit=verb(hit,2.6,.28)
e=lp(np.abs(n(v+dv)),4);e=np.clip(e/np.percentile(e,80),0,1);dk=(1-.42*e)[:,None];rms=lambda x:np.sqrt((x**2).mean())
mix=V*.72+amb*dk*(.028/rms(amb))+mu*dk*(.05/rms(mu))+fx*dk*(.05/rms(fx))+hit*(1-.35*e)[:,None]*(.66/np.abs(hit).max())
mix*=np.clip((P(19,0,'e')+1.17-T)/.02,0,1)[:,None];mix=np.tanh(mix*1.1);sf.write('mix.wav',mix/np.abs(mix).max()*.9,sr);print('ok',N/sr,JUMP,REV)
