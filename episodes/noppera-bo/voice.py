import json,sys,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
L=[
("If you meet a woman crying on this road at night,|do not ask her to turn around.",1.0),
("An old merchant was walking home, when he saw her beside the moat.|Alone.|Sobbing into her sleeve.",.7),
("Please, he said. Don't cry.|Let me help you.",1.1),
("So she turned.|And she lowered her sleeve.",1.3),
("She had no eyes.|No nose.|No mouth.",.8),
("He ran. He ran blind, through the dark,|until he saw one small light.|A noodle seller, with a lantern.",.6),
("A woman, he gasped. By the moat.|Her face. I can't tell you what she showed me.",.9),
("Oh? said the noodle seller.|Was it anything,|like this?",1.5),
("And the light went out.",3.0)]
v=sys.argv[1];sp=float(sys.argv[2]);pit=.95
out=[np.zeros(int(.5*24000))];t=.5;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        a,sr=k.create(p,voice=v,speed=sp,lang='en-gb' if v[0]=='b' else 'en-us')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else .42
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write(f'vo_{v}.wav',np.concatenate(out),24000);json.dump(dict(lines=T,total=t),open(f'vo_{v}.json','w'))
a=np.concatenate(out);f=np.abs(np.fft.rfft(a[12000:12000+96000]));print(v,round(t,2));[print([ (p['t'][:22],round(p['s'],2),round(p['e'],2)) for p in l['parts']]) for l in T]
