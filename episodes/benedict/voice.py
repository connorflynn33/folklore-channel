import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line
L=[
("They brought the abbot|a cup of wine.|It was poisoned.",.7),
("He blessed it.|And the glass exploded.",1.9),
("Italy,|around the year five hundred.|A young man named Benedict|lived alone in a cave|in the hills of Subiaco.",.8),
("For three years,|almost no one knew he was there.|He prayed,|and he listened for God.",.8),
("But holiness is hard to hide.|Monks from a nearby monastery|climbed up to find him.|Their abbot had died.|They wanted Benedict.",.8),
("He told them no.|Your ways and mine|will never agree.",.9),
("They begged,|and at last|he gave in.",.9),
("He asked for a real monastic life.|Prayer at its hours.|Work.|Silence.",.8),
("The monks came to hate him.|And they made a plan.",1.1),
("At supper,|by the custom of the house,|the abbot's cup was brought to him|to be blessed.",.7),
("Benedict raised his hand|and made the sign of the cross.",.5),
("The glass burst apart,|as if a stone had struck it.",1.5),
("Benedict understood.|That cup held death,|and death could not bear|the sign of life.",.9),
("He did not rage.|He rose calmly and said:|May God have mercy on you, brothers.|Go and find an abbot|to your liking.",.9),
("Then he walked back|to the solitude he loved.",1.0),
("Pope Gregory the Great|wrote this story down|about fifty years later.",.8),
("Benedict went on to write the Rule|that monks still live by.",.8),
("And his medal still shows|the broken cup,|with a warning to the devil.",.8),
("What you offer is evil.|Drink the poison yourself.",2.6)]
GAP={(1,0):.6,(7,1):.35,(7,2):.35,(10,0):.25,(11,0):.3,(13,1):.45,(18,0):.55}
SUB=[('Subiaco','Soobyahko')]
pit=.96;sr=24000;LEAD=1.0
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for s,g in L:
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        if q!=p:print(q,'->',ph)
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.06,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.27)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
