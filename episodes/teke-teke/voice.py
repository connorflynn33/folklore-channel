import json,sys,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
L=[
("On a dark road in Japan, if you hear this behind you,|do not look back.",1.0),
("A man had missed the last train.|He followed the tracks home, through the snow.",.9),
("The station was closed.|No one had worked there in years.|But one window was lit.",.9),
("A woman leaned there, on her elbows.|She was beautiful.|And she was smiling at him.",.9),
("Are you all right? he called.|Do you need help?",1.0),
("She only smiled.|A little wider.|And wider.",1.2),
("Then she climbed out.",1.6),
("There was nothing|below her waist.",1.4),
("They say she fell on these tracks, one winter, long ago.|The train cut her in two.|And the night was so cold, that she did not die.|Not at once.",.7),
("She called for help.|Nobody came.",1.3),
("Now, she runs on her hands.|And that is the sound they make.",1.7),
("The man ran.|Past the signal.|Over the bridge.|He did not look back.",1.2),
("He reached his own front door.|He locked it.|He held his breath.",2.2),
("The sound had stopped.",1.2),
("So he looked|out of the window.",2.3),
("In the morning, his door was still locked.|But nobody was home.",1.5),
("And they say, once you have heard her story,|she comes for you.|Within three days.",3.2)]
GAP={(0,0):1.9,(5,1):.8,(7,0):.6,(8,2):.7,(9,0):.9,(14,0):.5,(15,0):.7}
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
