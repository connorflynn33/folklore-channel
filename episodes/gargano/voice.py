import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("A man shot an arrow at his own bull.|And the arrow turned around in the air.",1.0),
("Mount Gargano, southern Italy.|Around the year 490.",.8),
("A rich man named Garganus|kept great herds on this mountain.|One evening, his finest bull|did not come home.",.8),
("He searched the slopes with his servants.|And at last, they found it.|High up, at the mouth of a cave.|Kneeling.",.9),
("Garganus was furious.|He would not climb into that dark place after it.|So he drew his bow,|and shot.",.7),
("But the arrow stopped.|It turned around in the air,|and flew back at the man who had shot it.",.6),
("In one telling,|it struck him in the foot.",1.0),
("His servants ran down the mountain|to the town of Siponto,|and to their bishop, Lawrence.|What did it mean?",.8),
("The bishop told the town|to fast and pray for three days.|And on the third night,|someone came to him.",1.0),
("I am Michael the Archangel.|I stand before God.|That cave is mine.|I have chosen it, and I will guard it.",1.0),
("So the bishop climbed the mountain|with his people, carrying candles,|to bless the cave as a church.",.8),
("But deep inside, in the dark,|an altar was already standing,|covered with a red cloth.|And in the rock,|the print of a foot.",1.0),
("Michael had told him,|you need not bless this place.|I have blessed it myself.",1.0),
("This is a legend,|written down centuries later,|in a book called The Apparition of Saint Michael.",.6),
("But pilgrims have climbed to this cave|for fifteen hundred years.|It is still a church today.",.8),
("The only church, they say,|that no bishop ever blessed.",.6),
("Because an angel got there first.",2.6)]
GAP={(0,0):.4,(1,0):.35,(3,1):.35,(3,2):.45,(4,0):.35,(4,2):.3,(5,0):.5,(5,1):.2,(6,0):.15,(7,2):.4,(8,2):.3,(9,0):.45,(9,1):.4,(9,2):.4,(11,0):.3,(11,2):.4,(11,3):.15,(12,0):.25,(12,1):.3,(14,1):.35,(15,0):.15}
SUB=[('490','four ninety'),('Garganus','Gar-gah-nus'),('Siponto','See-pon-toe'),('Gargano','Gar-gah-no')]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.05,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
