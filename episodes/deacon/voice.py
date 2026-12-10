import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; a part starting with * is spoken by the deacon
L=[
("If someone knocks, on Christmas Eve,|make them say your name.",2.6),
("Iceland.|A farm, beside a frozen river.",.7),
("Guthroon was waiting for the man she loved.|The deacon, from the other side.|He had promised to fetch her for Christmas.",.7),
("Nobody had told her,|the ice had broken.",1.9),
("She ran out so fast,|she only put one arm in her coat.",.7),
("He was waiting by his horse.|His hat pulled low.|He did not say hello.",.8),
("So they rode.",.9),
("He was cold.|But it was winter.|He was quiet.|But he was tired.",.8),
("Then the clouds opened,|and he spoke.",.8),
("*The moon is gliding.|*Death is riding.|*Do you see the white spot,|*on the back of my head?",.8),
("The horse stumbled.|His hat slipped.",1.0),
("It was bone.",2.6),
("He stopped at the churchyard,|beside an open grave.",.6),
("*Wait here.|*Garoon.",.9),
("That was not her name.|In her language, the first half of her name means God.|And the dead,|cannot say it.",1.0),
("He grabbed her coat,|and pulled.",.6),
("She caught the rope of the church bell,|and rang.",1.5),
("The empty sleeve slipped free.|And he went down,|alone.",1.8),
("They filled the grave.|But every night after that,|someone knocked.",2.5),
("*Garoon.",2.2)]
GAP={(0,0):.3,(3,0):.45,(7,1):.6,(9,1):.6,(14,2):.5,(17,1):.5}
pit=.95;sr=24000
out=[np.zeros(int(.7*sr))];t=.7;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        d=p[0]=='*';p=p.lstrip('*')
        ph=k.tokenizer.phonemize(p,'en-gb').replace('ɡʌθɹˈuːn','ɡˈʊðɹuːn').replace('ɡaɹˈuːn','ɡˈɑːɹuːn')
        a,_=k.create(ph,is_phonemes=True,voice='bm_george' if d else 'bm_lewis',speed=.92 if d else 1.04,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/(.8 if d else pit)))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr,d=d));gap=g if j==len(P)-1 else GAP.get((len(T),j),.32)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:26],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
