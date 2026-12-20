import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("Christmas Eve, 1223.|A man looked into an empty manger,|and saw a child.|Asleep.",1.0),
("Greccio.|A mountain town|in the heart of Italy.",.8),
("Two weeks before,|Francis of Assisi|had come to his friend John,|the lord of Greccio.",.8),
("I want to see Bethlehem, he said.|With my own eyes.|How the Child lay in a manger,|on hay,|with an ox and a donkey.",.9),
("So John found a cave|in the rock above the town.|He brought a manger.|He carried in the hay.|He led in an ox,|and a donkey.",.9),
("On the holy night,|the friars came,|and the people of the valley,|climbing the hill|with torches and candles.",.8),
("The woods rang with their songs.|The night was as bright as day.",.9),
("A priest said Mass over the manger.|Francis, a deacon,|sang the Gospel.",.8),
("Then he preached.|And every time he spoke the words,|the Babe of Bethlehem,|his voice went soft,|like a lamb's.",1.0),
("And then,|John saw it.",.9),
("In the manger,|where there had only been hay,|lay a child.|Still.|As if asleep.",.9),
("Francis bent over the manger.|And the child stirred,|and woke.",1.2),
("This comes from his biographers,|Thomas of Celano|and Saint Bonaventure.|The vision rests on one man's word,|not proven history.",.8),
("But people kept the hay,|and told of healings.|And an altar was raised|over the manger.",.8),
("And every Christmas since,|somewhere,|someone sets out a little manger.",.9),
("Celano wrote|that the Child had been forgotten,|asleep in many hearts.|And at Greccio,|Francis woke Him.",2.2)]
GAP={(0,1):.3,(0,2):.35,(1,0):.35,(3,0):.35,(4,1):.3,(6,0):.3,(8,1):.15,(8,2):.3,(8,3):.15,(9,0):.4,(10,2):.35,(10,3):.4,(11,0):.35,(11,1):.2,(15,2):.3,(15,3):.35}
SUB=[('Greccio','Gretcho'),('Celano','Chelahno'),('Assisi','Asseezee'),('Bonaventure','Bonna-ventcher')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        q=q.replace('1223','twelve twenty-three')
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
