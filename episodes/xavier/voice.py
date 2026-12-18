import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("He lost his crucifix|in a storm at sea.|The next day,|a crab brought it back.",1.1),
("The Spice Islands.|The year 1546.",.7),
("Francis Xavier,|a Jesuit priest from Navarre,|was sailing between the islands|to preach the Gospel.",.8),
("With him went a Portuguese man,|Fausto Rodrigues.",.8),
("Out on the open sea,|a storm broke over their boat.|The sailors were sure|they would drown.",.9),
("Xavier took the little crucifix|he always carried.|He leaned over the side,|and dipped it into the waves,|praying for them all.",.8),
("Then a wave struck.|The crucifix slipped from his hand,|and was gone.",1.0),
("They came through the storm alive.|But the cross|was at the bottom of the sea.",.9),
("The next morning,|they landed on the island of Baranura.",.7),
("Xavier and Rodrigues|walked along the shore.|About five hundred paces.",.9),
("Then something came up|out of the sea.",.8),
("A crab.|And held upright in its claws,|the crucifix.",1.1),
("It walked straight to Xavier,|and stopped in front of him.",.8),
("Xavier fell to his knees.|He took the cross,|and the crab went back|into the waves.",.9),
("He kissed the crucifix|again and again,|and stayed there in prayer|for half an hour.",.9),
("We have this from Rodrigues,|who swore to it under oath|when the Church examined Xavier's life.|It is a witness's testimony,|not proven history.",.8),
("Six years later,|Xavier died on an island off China,|still reaching for one more shore.",.9),
("He gave his cross to the sea.",.7),
("And the sea|gave it back.",2.2)]
GAP={(0,1):.3,(0,2):.3,(1,0):.3,(4,1):.3,(6,0):.4,(6,1):.3,(7,0):.4,(9,1):.35,(10,0):.15,(11,0):.55,(11,1):.3,(13,0):.35,(13,1):.25,(15,2):.35,(18,0):.35}
SUB=[('Navarre','Nuh-var'),('Baranura','Bara-noora'),('Fausto','Fowsto'),('Rodrigues','Rodreeghez'),('Jesuit','Jez-you-it'),("Xavier's",'Zay-veeyurs'),('Xavier','Zay-veeyur')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        q=q.replace('1546','fifteen forty-six')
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
