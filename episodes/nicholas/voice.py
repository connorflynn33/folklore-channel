import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("The executioner's sword|was already raised.|Then a bishop|grabbed the blade.",1.3),
("Myra,|on the coast of Lycia,|early in the fourth century.",.6),
("Three men of the town|had been condemned to death.|They had done nothing wrong.",.8),
("The governor, Eustathius,|had taken bribes|to find them guilty.",.9),
("They knelt at the place of execution,|eyes bound,|heads bowed.",.8),
("Then a man came running|through the crowd.|Nicholas,|the bishop of Myra.",.8),
("He took the sword|out of the executioner's hand,|and threw it to the ground.",.8),
("He untied the three men.",.8),
("Then he went to the governor.|Injustice.|Bribery.|He named every crime.",.8),
("Eustathius,|shaken,|begged forgiveness.|And Nicholas forgave him.",1.0),
("Three army officers|had watched it all.|Later, in Constantinople,|they were betrayed themselves.",.7),
("Jealous rivals bribed a prefect.|The emperor believed the lie.|They would die before sunrise.",.9),
("In the dark of their cell,|one of them|remembered Myra.",.6),
("God of Saint Nicholas,|he prayed,|have mercy on us.",1.1),
("That night,|the story says,|the emperor Constantine|saw a bishop by his bed.",.6),
("Free the three men|you have imprisoned.|I am Nicholas,|of Lycia.",1.0),
("At dawn,|the emperor set them free.|It is not I who frees you.|It is Nicholas.",.9),
("It is the oldest story|told of Saint Nicholas,|written around the year 400.|A legend,|but an ancient one.",.8),
("Long before he was known|for gifts,|he was known for this.",.7),
("He stood between the sword|and the innocent.",2.2)]
GAP={(0,1):.4,(0,2):.25,(5,2):.3,(8,0):.4,(8,1):.3,(8,2):.3,(9,0):.15,(9,1):.15,(13,0):.15,(15,1):.4,(16,1):.35,(16,2):.3,(17,2):.35,(18,1):.2,(19,0):.2}
SUB=[('Eustathius','Yoo-stay-thee-us'),('Lycia','Lissia'),('400','four hundred')]
pit=.97;sr=24000;LEAD=.6
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.04,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
