import json,numpy as np,soundfile as sf
from scipy.signal import resample
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
# | splits a line into parts; the number is the pause after the line.
L=[
("In the worst winter anyone could remember,|a young soldier drew his sword at a city gate.|Not to fight.|To cut his own cloak in two.",.9),
("Amiens,|Roman Gaul.|The fourth century.",.7),
("His name was Martin.|A young cavalryman,|born in what is now Hungary.",.6),
("Not even baptized yet.|Only a catechumen,|still learning the faith.",.6),
("He had already given away almost everything.|All he had left|were his arms,|and one soldier's cloak.",.7),
("That winter,|the cold was killing people.",.6),
("And at the gate|sat a poor man with no clothes,|begging from everyone who passed.",.5),
("Everyone passed him by.",.7),
("Martin looked at him,|and understood.|This man had been left for him.",.7),
("He had nothing else to give.|So he drew his sword,|cut the cloak down the middle,|and wrapped one half around the stranger.",.6),
("The other half,|he put back on himself.",.7),
("Some of the crowd laughed.|A soldier in half a cloak.|Others were ashamed.|They had more,|and had given nothing.",.9),
("That night,|Martin dreamed.",.5),
("He saw Christ,|surrounded by angels,|wearing the half cloak|he had given away.",.5),
("And he heard him say:|Martin,|who is still only a catechumen,|has clothed me with this garment.",.9),
("Martin did not boast.|He hurried to be baptized.",.6),
("In time he left the army,|became a monk,|and then bishop of Tours.|He died in 397.",.7),
("His friend Sulpicius Severus wrote this down|while Martin still lived.",.7),
("The half he kept,|tradition says,|became a treasure of Frankish kings.|Its little shrine was called a capella.|A chapel.",.8),
("So every chapel in the world|is named for half a cloak,|given to a stranger|at a frozen gate.",2.5)]
GAP={(0,2):.28,(11,1):.35,(14,0):.35,(18,3):.4,(18,0):.15,(18,1):.15}
SUB=[('397','three ninety-seven'),('capella','ca-pella'),('Amiens','Ahmee-ahn'),('Sulpicius','Sul-pissius')]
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
        a,_=k.create(ph,is_phonemes=True,voice='bm_lewis',speed=1.13,lang='en-gb')
        i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-500):i[-1]+1500];a=resample(a,int(len(a)/pit))
        ch.append(dict(t=p,s=t,e=t+len(a)/sr));gap=g if j==len(P)-1 else GAP.get((len(T),j),.22)
        gap=gap if j<len(P)-1 or len(T)==len(L)-1 else max(.5,gap-.12)
        out+=[a,np.zeros(int(gap*sr))];t+=len(a)/sr+gap
    T.append(dict(start=a0,end=ch[-1]['e'],parts=ch))
sf.write('vo.wav',np.concatenate(out),sr);json.dump(dict(lines=T,total=t),open('vo.json','w'))
for i,l in enumerate(T):print(i,[(p['t'][:24],round(p['s'],2),round(p['e'],2)) for p in l['parts']])
print(t)
