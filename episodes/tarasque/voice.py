import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line
L=[
("Every summer, a town in France|drags a monster through its streets.",.7),
("Because once, they say,|it was real.",1.4),
("Seven hundred years ago,|the town was called Nerluc.|The Black Place.",.9),
("Its woods were dark,|and something lived in the river.",1.1),
("Travellers who crossed the Rhône|never reached the other side.",.8),
("Boats were found overturned.|The air stank of poison.",1.2),
("They called it|the Tarasque.",1.5),
("The head of a lion.|A shell like a turtle.|Six legs, with the claws of a bear.|And the tail of a serpent.",1.0),
("Armed men went out to kill it.|None of them came back.",1.4),
("Then a woman came from the Holy Land.|Her name was Martha.|Sister of Lazarus,|and friend of Jesus.",.9),
("The people begged her to help them.",.8),
("She walked into the woods alone.|No sword.|No armour.",1.2),
("She found the beast at the water's edge,|feeding.",1.3),
("It lifted its head.|And it saw her.",2.2),
("Martha raised a wooden cross,|and sprinkled it with holy water.",1.0),
("And the monster lay down|like a lamb.",1.6),
("She tied her belt around its neck,|and led it into town.",1.0),
("But the people were still afraid.|They fell on it with stones and spears.",.7),
("And it never fought back.",1.5),
("They renamed their town after it.|Tarascon.",1.2),
("And Martha stayed.|She is buried there still,|in a church above the river.",.9),
("Keeping watch.",2.4)]
GAP={(7,0):.45,(7,1):.45,(7,2):.6,(11,0):.55,(11,1):.4,(13,0):.8,(15,0):.5,(18,0):.5,(19,0):.6,(6,0):.45}
SUB=[('Nerluc','Nairluke'),('Tarascon','Tarasskon'),('Tarasque','Tarask'),('Rhône','Rone')]
pit=.95;sr=24000;LEAD=1.2
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        ph=ph.replace('tˈaɹaskən','taɹaskˈɒn').replace('tˈaɹask','taɹˈask')
        if q!=p:print(q,'->',ph)
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=.97,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.34)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
