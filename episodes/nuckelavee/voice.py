import json,sys,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
L=[
("In the islands of Orkney, there was one name the old people would not say at night.|Not without a prayer, right after.",1.0),
("It lived in the sea.|When it came ashore, its breath withered the crops,|and the cattle fell where they stood.",.9),
("They called it,|the Nuckle-a-vee.",2.4),
("One night, a man named Tammas was walking home.|The sea on one side.|A deep lake on the other.|And only one road between them.",.9),
("Far ahead, something was coming.",1.2),
("He thought it was a man on a horse.",1.3),
("But the rider had no legs.|He was growing out of its back.",1.2),
("His arms hung down to the ground.|His head rolled from side to side.|And neither of them had any skin.",1.2),
("The horse had one eye.|And it was looking at him.",1.4),
("Tammas knew the rule.|Never turn your back on it.|So he kept walking.",.8),
("Closer.|Closer.",1.0),
("It reached for him.|He stumbled, and his foot splashed the lake.",.7),
("And the thing screamed.",1.8),
("It cannot bear fresh water.|So he ran.",.9),
("Ahead of him, a stream.|Behind him, hooves.",.9),
("He jumped.",1.4),
("And its fingers closed,|on his hat.",1.5),
("It could not cross.|So it stood there, until morning, watching him.",1.3),
("They say it is still waiting.|It only needs one dry summer.",3.4)]
GAP={(0,0):.5,(2,0):.5,(10,0):.9,(13,0):.7,(16,0):.7,(18,0):.8}
v=sys.argv[1];sp=float(sys.argv[2]);pit=.95
out=[np.zeros(int(.5*24000))];t=.5;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        a,sr=k.create(p,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.42)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write(f'vo_{v}.wav',np.concatenate(out),24000);json.dump(dict(lines=T,total=t),open(f'vo_{v}.json','w'))
a=np.concatenate(out);f=np.abs(np.fft.rfft(a[12000:12000+96000]));print(v,round(t,2));[print([ (p['t'][:22],round(p['s'],2),round(p['e'],2)) for p in l['parts']]) for l in T]
