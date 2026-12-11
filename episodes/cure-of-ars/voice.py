import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line
L=[
("For thirty-five years,|a priest in France|was attacked every night.",.6),
("Not by thieves.|By the devil.",1.8),
("His name was John Vianney,|the parish priest|of a tiny village called Ars.",.8),
("It began with knocking.|In the middle of the night,|on the door of his house.",1.0),
("He thought it was thieves,|so the village men stood guard.|They heard the pounding too.|But nobody was there.",1.1),
("Then it came inside.|Voices.|Scratching.|His bed curtains torn.|His bed dragged across the floor.",1.0),
("Vianney gave it a nickname.|The Grappin.|The Pitchfork.",1.0),
("And he noticed something.|The worst nights came|just before a great sinner|came to confession.",.9),
("So when the noise was loud,|he smiled.|It meant a big fish was coming.",1.2),
("One morning,|while he was hearing confessions,|someone ran into the church.|His bedroom was on fire.",1.0),
("The bed burned.|But the flames stopped in a straight line,|right beside the relic|of his favourite saint.",1.0),
("Vianney just shrugged.|He could not catch the bird,|so he burned the cage.",1.2),
("He kept hearing confessions,|up to sixteen hours a day,|for the rest of his life.",.9),
("Today he is the patron saint|of parish priests.",1.3),
("And the devil?|He never stopped knocking.",2.6)]
GAP={(1,0):.6,(5,0):.5,(5,1):.45,(5,2):.45,(6,0):.5,(6,1):.45,(8,1):.5,(10,0):.5,(11,0):.5,(14,0):.9}
SUB=[('Vianney','Veeannay'),('Ars','Arse'),('Grappin','Grappan')]
pit=.95;sr=24000;LEAD=1.2
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        ph=ph.replace('ˈɑːs','ˈɑːɹ').replace('vˈiːɐnˌeɪ','vjanˈeɪ').replace('ɡɹˈapan','ɡɹapˈan')
        if q!=p:print(q,'->',ph)
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=.97,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.34)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
