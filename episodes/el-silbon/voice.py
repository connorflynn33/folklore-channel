import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line
L=[
("If you hear whistling at night,|and it sounds close,|you are safe.",.8),
("When it sounds far away,|he is right behind you.",1.5),
("On the plains of Venezuela,|they call him El Silbón.|The Whistler.",1.6),
("He was a spoiled son,|who killed his own father.",.9),
("So his grandfather cursed him.|Walk these plains forever.|And carry your father's bones.",1.0),
("They say he hunts men who drink,|and walk home alone.",.8),
("One night, a ranch hand named Ramiro|heard it, on the road.",2.9),
("It was loud.|It was close.|So he ran.",1.6),
("And the whistle grew quieter.|He smiled.|He thought he was getting away.",1.5),
("Quieter.|Quieter.",1.1),
("Until he could hardly hear it at all.",1.5),
("He stopped,|and leaned against a tree.",1.4),
("Then he remembered.|There are no trees on that road.",5.4),
("In the morning, they found his hat.",1.4),
("But the Whistler visits houses, too.|He sits by the door,|opens his sack,|and counts the bones.",1.8),
("If you hear him counting,|nothing happens.",.7),
("If nobody hears him,|someone in that house never wakes up.",1.3),
("So listen.|Do you hear anything?",2.4),
("No?",1.9)]
GAP={(0,1):.45,(1,0):.45,(2,1):.5,(7,0):.5,(7,1):.6,(8,0):.5,(9,0):1.5,(11,0):.5,(12,0):.9,(13,0):.5,(16,0):.5,(17,0):.8}
pit=.95;sr=24000;LEAD=1.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        ph=k.tokenizer.phonemize(p.replace('El Silbón','Silbone').replace('Ramiro','Rameero'),'en-gb')
        if 'Silb' in p or 'Ramiro' in p:print(ph)
        ph=ph.replace('sˈɪlbəʊn','ɛl siːlbˈɔːn').replace('sɪlbˈəʊn','ɛl siːlbˈɔːn').replace('ɹamˈiəɹəʊ','ɹamˈiːɹəʊ')
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=.98,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.34)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:26],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
