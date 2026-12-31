import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("Obey the emperor,|or lose everything.|That was the choice|given to one frail bishop.",.8),
("Caesarea, in Cappadocia.|Around the year three hundred and seventy-one.",.7),
("The emperor Valens|backed a teaching|that denied Christ was truly God.",.6),
("He wanted every church in the East|to obey.|Many bishops gave way.",.7),
("But in Caesarea|there was a bishop named Basil.|He had given his fortune to the poor.|He was frail,|and he would not bend.",.8),
("So the emperor sent his prefect,|Modestus,|to break him.",.7),
("Modestus faced him from his high seat,|and named the punishments.|Confiscation.|Exile.|Torture.|Death.",.9),
("Take my goods?|I own an old cloak,|and a few books.",.6),
("Exile?|The whole earth is God's.|Wherever you send me,|I am at home.",.6),
("Torture?|This body is so weak,|the first blow would finish it.",.6),
("And death?|Death would be a kindness.|It would only bring me to God sooner.",1.0),
("Modestus stared.|No one, he said,|has ever spoken to me like this.",.9),
("Perhaps,|said Basil,|you have never met a bishop.",1.15),
("Modestus went back to the emperor.|We are beaten, he said,|by that bishop.",.8),
("So Valens came himself,|on the feast of the Epiphany.|The church was packed,|and the psalms rolled like thunder.",.7),
("Basil stood at the altar,|still as a pillar.|The emperor came forward with his gift,|and he staggered.|Someone reached out|to steady him.",.9),
("His closest friend,|Gregory of Nazianzus,|told this at Basil's funeral,|as he remembered it.",.8),
("Basil kept his church.|And the Church keeps his feast|on the second of January.",.8),
("They threatened to take everything.|But you cannot rob a man|who has already|given everything to God.",1.8)]
GAP={(0,1):.35,(6,1):.4,(6,2):.35,(6,3):.35,(6,4):.4,(7,0):.35,(8,0):.35,(9,0):.35,(10,0):.4,(11,0):.35,(12,0):.3,(12,1):.35,(18,0):.4,(18,2):.3}
SUB=[('Caesarea','Seezareea'),('Cappadocia','Kappadoesha'),('Modestus','Moddestus'),('Nazianzus','Nayzeeanzus'),('Valens','Vaylenz')]
PH=[]
pit=.97;sr=24000;LEAD=.5
out=[np.zeros(int(LEAD*sr))];t=LEAD;T=[]
for n,(s,g) in enumerate(L):
    P=s.split('|');a0=t;ch=[]
    for j,p in enumerate(P):
        q=p
        for a,b in SUB:q=q.replace(a,b)
        ph=k.tokenizer.phonemize(q,'en-gb')
        for x,y in PH:ph=ph.replace(x,y)
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.17,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
